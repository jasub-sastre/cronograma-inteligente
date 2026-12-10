// Prueba la sincronización con DOS dispositivos (cada uno con su localStorage) y una "nube" simulada en memoria.
const fs=require('fs');const html=fs.readFileSync('index.html','utf8');
const logic=html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const ok=(c,m)=>{console.log((c?'OK  ':'FAIL')+' '+m);if(!c)process.exitCode=1};
const wait=()=>new Promise(r=>setTimeout(r,6));
function device(initial){const mem={};if(initial)mem.disciplina_v1=JSON.stringify(initial);
const ls={getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v,removeItem:k=>delete mem[k]};
const T=new Function('localStorage',logic+';;return {Store,weekDates,autofill,confirmWeek,prefill,stopTimer,realMin,parseBackup,goalsFor}')(ls);T.Store.load();T.mem=mem;return T}
// nube simulada: mismas tablas y restricciones que el SQL
const KEYS={config:['user_id'],weeks:['user_id','n'],logs:['user_id','id'],sleep:['user_id','date'],timers:['user_id','item_id']};
const cloud={config:[],weeks:[],logs:[],sleep:[],timers:[]};
const pg=x=>x.replace('Z','000+00:00'); // Postgres devuelve microsegundos y +00:00
function pull(){const c=JSON.parse(JSON.stringify(cloud));const f=r=>{r.updated_at=pg(r.updated_at);if(r.created_at)r.created_at=pg(r.created_at);if(r.started_at)r.started_at=pg(r.started_at);return r};
return{config:c.config.map(f)[0]||null,weeks:c.weeks.map(f),logs:c.logs.map(f),sleep:c.sleep.map(f),timers:c.timers.map(f)}}
function push(o){for(const t in o){const rows=o[t];if(!rows.length)continue;const k0=Object.keys(rows[0]).sort().join();
rows.forEach(r=>{if(Object.keys(r).sort().join()!=k0)throw Error('claves distintas en '+t);
if(t=='logs'&&!(Number.isInteger(r.minutes)&&r.minutes>0&&Number.isInteger(r.item_id)&&/^\d{4}-\d\d-\d\d$/.test(r.date)))throw Error('log inválido '+JSON.stringify(r));
if(t=='timers'&&!Number.isInteger(r.item_id))throw Error('timer inválido');
const i=cloud[t].findIndex(x=>KEYS[t].every(k=>x[k]==r[k]));if(i>=0)cloud[t][i]=r;else cloud[t].push(r)})}}
const UID='user-1';
function sync(d){const R=pull(),S=d.Store,first=!S.lastSync()||S.userId()!=UID,ch=S.merge(R,first);const p=S.diff(R,UID);push(p);S.markSynced(UID);return{ch,p}}
const count=o=>Object.values(o).reduce((a,x)=>a+x.length,0);

// ---- 1. Migración: datos reales de la Fase 2A suben a la nube vacía ----
const old={version:2,config:{startDate:'2026-12-14',weeks:6,dayMinMinutes:1,poolGoal:900,poolMinDays:5,poolItemMin:240,sleep:{bed:'22:45',wake:'06:45'},items:[{id:1,name:'A',type:'prog',start:85,inc:5},{id:2,name:'B',type:'prog',start:41,inc:3},{id:3,name:'C',goal:360,days:5},{id:4,name:'D',type:'pool'},{id:5,name:'E',type:'pool'},{id:6,name:'F',goal:450,days:6},{id:7,name:'G',type:'sleep'},{id:8,name:'H',goal:270,days:6},{id:9,name:'I',goal:240,days:2},{id:10,name:'J',goal:120,days:5},{id:11,name:'K',goal:120,days:3}]},
weeks:{1:{status:'active',planInitial:{'2026-12-14':{6:{min:60}}},planCurrent:{'2026-12-14':{6:{min:90}}},goals:null}},
logs:[{id:'a1',date:'2026-12-14',itemId:6,min:45,note:'x',source:'manual',createdAt:'2026-01-14T15:00:00.000Z',updatedAt:'2026-01-14T15:00:00.000Z'},{id:'a2',date:'2026-12-15',itemId:3,min:30,note:'',source:'timer',createdAt:'2026-01-15T15:00:00.000Z',updatedAt:'2026-01-15T15:00:00.000Z'}],
sleep:{'2026-12-15':{bed:'23:30',wake:'06:40',emergency:false,note:''}},timers:{1:'2026-12-15T20:00:00.000Z'}};
const A=device(old);
let r=sync(A);
ok(cloud.logs.length==2&&cloud.weeks.length==1&&cloud.sleep.length==1&&cloud.timers.length==1&&cloud.config.length==1,'migración 2A: todo sube a la nube vacía');
ok(cloud.logs.find(x=>x.id=='a1').item_id==6&&cloud.logs.find(x=>x.id=='a1').minutes==45,'log mapeado a item_id/minutes');
ok(count(sync(A).p)==0,'segunda sincronización sin cambios no sube nada');

// ---- 2. Dispositivo B nuevo recibe todo ----
const B=device();
B.prefill(1); // el prellenado automático NO debe pisar la nube
ok(count(B.Store.diff(pull(),UID))==0||B.Store.diff(pull(),UID).weeks.length==0,'prellenado en dispositivo nuevo no se sube');
sync(B);
ok(B.Store.getLogs().length==2&&B.Store.getWeek(1).status=='active'&&B.Store.getSleep('2026-12-15').bed=='23:30','B recibe logs, semana activa y sueño de A');
ok(B.Store.getWeek(1).planCurrent['2026-12-14'][6].min==90&&B.Store.getWeek(1).planInitial['2026-12-14'][6].min==60,'B recibe plan inicial y modificado');
ok(B.Store.getTimers()[1]=='2026-12-15T20:00:00.000Z','B recibe el cronómetro activo');
ok(B.Store.getConfig().items[0].name=='A','B adopta la config de A (no la por defecto)');
ok(count(B.Store.diff(pull(),UID))==0,'tras sincronizar, B no tiene nada por subir (formato de fecha de Postgres comparado bien)');

// ---- 3. Edición y borrado ----
(async()=>{
await wait();B.Store.updateLog('a1',{min:50});sync(B);
await wait();sync(A);ok(A.Store.getLogs().find(l=>l.id=='a1').min==50,'edición en B llega a A');
await wait();A.Store.deleteLog('a2');sync(A);sync(B);
ok(B.Store.getLogs().length==1&&!B.Store.getLogs().find(l=>l.id=='a2'),'borrado en A llega a B (tombstone)');
sync(A);sync(B);ok(A.Store.getLogs().length==1&&B.Store.getLogs().length==1,'el log borrado no resucita');
// conflicto: A edita, luego B borra (más reciente) => gana el borrado
await wait();A.Store.updateLog('a1',{min:70});await wait();B.Store.deleteLog('a1');sync(A);sync(B);sync(A);
ok(A.Store.getLogs().length==0&&B.Store.getLogs().length==0,'conflicto: gana el cambio más reciente (borrado)');
// conflicto inverso
await wait();const l=A.Store.addLog({date:'2026-12-16',itemId:8,min:20,note:'',source:'manual'});sync(A);sync(B);
await wait();B.Store.deleteLog(l.id);await wait();A.Store.updateLog(l.id,{min:25});sync(B);sync(A);sync(B);
ok(A.Store.getLogs().length==1&&B.Store.getLogs()[0].min==25,'conflicto: edición más reciente gana sobre borrado anterior');

// ---- 4. Sin conexión: cambios locales se acumulan y suben después ----
await wait();A.Store.addLog({date:'2026-12-17',itemId:9,min:15,note:'',source:'manual'});A.Store.addLog({date:'2026-12-17',itemId:10,min:10,note:'',source:'manual'});
A.Store.saveSleep('2026-12-17',{bed:'22:00',wake:'06:00',emergency:false,note:''});
ok(A.Store.diff(pull(),UID).logs.length==2,'cambios offline quedan pendientes (2 logs)');
sync(A);sync(B);ok(B.Store.getLogs().length==3&&B.Store.getSleep('2026-12-17').bed=='22:00','al volver la conexión suben y llegan a B');

// ---- 5. Cronómetro entre dispositivos ----
await wait();B.Store.startTimer(6);sync(B);sync(A);ok(!!A.Store.getTimers()[6],'cronómetro iniciado en B aparece en A');
await wait();const lg=A.stopTimer(6,'desde A',Date.now()+30*6e4);sync(A);sync(B);
ok(!B.Store.getTimers()[6]&&B.Store.getLogs().some(x=>x.id==lg.id),'al parar en A, B ya no lo tiene y recibe el registro');

// ---- 6. Sueño borrado ----
await wait();A.Store.delSleep('2026-12-17');sync(A);sync(B);ok(!B.Store.getSleep('2026-12-17')&&!B.Store.getSleepAll()['2026-12-17'],'borrar sueño se propaga');

// ---- 7. Semana: gana la edición más reciente ----
await wait();let w=A.Store.getWeek(1);w.planCurrent['2026-12-14'][6].min=100;A.Store.saveWeek(1,w);sync(A);sync(B);
ok(B.Store.getWeek(1).planCurrent['2026-12-14'][6].min==100,'edición del plan en A llega a B');

// ---- 8. Primera sync: semana borrador local no pisa la de la nube ----
const C=device();C.Store.saveWeek(2,Object.assign(C.Store.getWeek(2),{planCurrent:{'2026-12-21':{6:{min:30}}}}));C.Store.saveWeek(1,Object.assign(C.Store.getWeek(1),{planCurrent:{'2026-12-14':{3:{min:5}}}}));
sync(C);ok(C.Store.getWeek(1).status=='active'&&C.Store.getWeek(1).planCurrent['2026-12-14'][6].min==100,'primera sync: la semana activa de la nube gana sobre un borrador local');
ok(cloud.weeks.some(x=>x.n==2),'la semana 2 (solo local) sí sube');

// ---- 9. Exportar / importar ----
const ex=A.Store.exportData();const json=JSON.stringify(ex);
ok(ex.data.logs.every(x=>!x.deleted)&&!('updatedAt' in ex.data.config)&&ex.version==3,'export: solo datos vivos y sin marcas internas');
const P=A.parseBackup(json);ok(!P.err&&P.info.logs==A.Store.getLogs().length,'import: lee su propio respaldo');
ok(!!A.parseBackup('no json').err&&!!A.parseBackup('{"a":1}').err,'import: rechaza archivos que no son respaldo');
const P2=A.parseBackup(JSON.stringify({config:old.config,logs:[{id:'z',date:'2026-12-14',itemId:6,min:10},{id:'bad',date:'14/12',itemId:6,min:10},{id:'neg',date:'2026-12-14',itemId:6,min:-5},{date:'2026-12-14',itemId:99,min:5}],weeks:old.weeks,sleep:{},timers:{}}));
ok(!P2.err&&P2.info.logs==1&&P2.info.bad==3,'import: acepta el formato crudo de la 2A y omite registros inválidos (3)');
// reemplazar en A: lo que no está en el respaldo se borra también en la nube y en B
await wait();A.Store.replaceAll(P2.data);sync(A);sync(B);
ok(A.Store.getLogs().length==1&&B.Store.getLogs().length==1&&B.Store.getLogs()[0].id=='z','importar reemplaza y propaga los borrados a B');
ok(Object.keys(B.Store.getSleepAll()).length==0,'importar sin sueño borra el sueño en B');
// ---- 10. Borrar todo ----
await wait();B.Store.reset();sync(B);sync(A);sync(C);
ok(A.Store.getLogs().length==0&&C.Store.getLogs().length==0&&A.Store.getWeek(1).status=='draft','"Borrar todos los datos" también limpia los otros dispositivos');
// persistencia al recargar
A.Store.addLog({date:'2026-12-18',itemId:6,min:5,note:'',source:'manual'});A.Store.load();ok(A.Store.getLogs().length==1&&A.Store.userId()==UID&&!!A.Store.lastSync(),'persisten datos y estado de sincronización al recargar');
})();
