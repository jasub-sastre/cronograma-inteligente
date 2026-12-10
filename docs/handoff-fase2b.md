# Handoff Fase 2B

## Qué se construyó
- **Login** con correo y contraseña contra Supabase (REST directo con `fetch`, sin librerías). Sin registro público: el usuario se creó a mano. Pantalla de login al abrir; "Seguir sin cuenta por ahora" la salta (flag `disciplina_nologin`). Sesión guardada en `disciplina_auth` y se refresca sola.
- **Sincronización offline-first**: todo se lee/escribe en local (como en la 2A); la nube se sincroniza en segundo plano.
  Cuándo: al abrir, 2,5 s después de cada cambio, al volver a la pestaña, al volver el internet, cada 2 min y con el botón "Sincronizar ahora" (Ajustes).
  Cómo: baja TODO (tablas pequeñas, paginado de 1000), mezcla, y sube solo lo local que sea más nuevo (upsert por lotes de 200).
- **Barra de estado** arriba: solo en el dispositivo / sincronizando / sincronizado a las HH:MM / cambios por subir / sin conexión / error / sesión vencida.
- **Exportar / importar JSON** (Ajustes). Importar REEMPLAZA los datos (y se propaga a la nube).
- **PWA mínima**: `sw.js` (red primero, caché si no hay red), `manifest.webmanifest` e iconos, para abrir la app sin internet e instalarla en el celular.
- "Borrar todos los datos" ahora también borra en la nube (vía tombstones).

## Pendiente o parcial
- Nada del plan de la 2B quedó fuera. La edición de registros sigue con `prompt()` (Fase 3).
- No hay estadísticas de los demás ítems (fuera de alcance, sección 10 del plan).

## Decisiones nuevas
- **Resolución de conflictos: gana el cambio más reciente por fila** (`updatedAt`): cada log, cada día de sueño, cada timer, la config y cada **semana completa** (si editas la misma semana en dos aparatos sin conexión, gana la última guardada entera, no se mezclan celdas). Depende de que los relojes de los aparatos estén bien.
- **Borrados = tombstones** (`deleted:true`) en logs y sueño; nunca se purgan. `getLogs()/getSleep()/getSleepAll()` los ocultan.
- **Primera sincronización de un dispositivo/cuenta** (`lastSync` nulo o `userId` distinto): la config de la nube gana, y las semanas de la nube ganan sobre semanas locales en *borrador*. Semanas activas/cerradas locales y logs/sueño usan la regla normal. Así un dispositivo nuevo no pisa lo ya guardado.
- **Migración desde 2A**: lo local sin `updatedAt` recibe un sello antiguo (`E0` = 2000-01-01) y sube solo si la nube no lo tiene (o lo tiene más viejo).
- El **prellenado automático** de Planear (`prefill`) guarda en silencio (`saveWeek(n,w,true)`: sin sello ni subida) para no pisar la nube; la semana se sella al primer cambio real.
- Cambiar de cuenta en un dispositivo pide confirmación y borra lo local de la cuenta anterior (`Store.wipe`).
- Si llegan cambios de la nube mientras escribes en un campo, no se redibuja hasta que sueltes el foco (`deferred`).
- Cerrar sesión deja los datos en el dispositivo.

## Cambios al modelo de datos
- localStorage `disciplina_v1`, `version:3`. Nuevos: `userId`, `lastSync`, `tmeta[itemId]` (sello de cada timer). Todos los registros llevan `updatedAt`; logs y sueño pueden tener `deleted:true`; `config.updatedAt`, `weeks[n].updatedAt`.
- Correspondencia con las tablas: `log.itemId/min` ↔ `item_id/minutes`; `sleep[d]` ↔ `data` jsonb (`bed,wake,emergency,note`); `weeks[n]` ↔ `data`; `timers[id]` ↔ `started_at` (null = parado). SQL en `docs/supabase.sql` (referencia).

## Estructura del código
- `<script id="logic">` (sin DOM): igual que antes + bloque **"CAPA DE DATOS"** reescrito: `Store` conserva su interfaz y suma `setHook, merge(R,first), diff(R,uid), markSynced, userId, lastSync, wipe, exportData, replaceAll, reset`; `parseBackup(txt)` valida importaciones.
- Segundo `<script>`: interfaz + bloque **"NUBE"**: `SB` (URL y publishable key), `Cloud` (auth, `pull`, `push`, `sync`, `schedule`), `syncBar`, `loginView/doLogin`, `acctView`, `doExport/doImport`, listeners de `online`/`visibilitychange`/intervalo y registro del service worker.
- Archivos: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `tests/`, `docs/`.

## Problemas conocidos
- Edición de registros con `prompt()`, render completo en cada cambio (Fase 3).
- Se baja todo en cada sincronización; con miles de registros convendría sincronización incremental.
- Si cambias la contraseña en Supabase, hay que volver a iniciar sesión.
- La clave `sb_publishable_` va en el código (es pública por diseño; la seguridad es RLS).
- Probado en Chromium (Playwright) con Supabase simulado; **no** contra tu proyecto real ni en celular físico.

## Cómo probar
- `node tests/logica.test.js` (17), `node tests/fase2a.test.js` (14), `node tests/fase2b.test.js` (30: dos dispositivos, conflictos, borrados, offline, cronómetro, sueño, import/export).
- A mano: abrir el enlace, entrar, registrar 30 min → Ajustes debe decir "Todo al día"; en Supabase → Table Editor → `logs` debe verse la fila. Abrir el enlace en otro aparato: mismos datos. Modo avión, registrar algo, quitar modo avión: sube solo.

## Siguiente chat (Fase 3 — visual)
No cambiar la lógica de `Store`/`Cloud`/`merge`/`diff`. Preguntar por colores o apps de referencia antes de diseñar. Si se tocan las clases `#sync`, `.login`, `.err`, conservar los ids (`sync, lm, lp, lmsg`). Aprovechar para reemplazar los `prompt()` de edición. Si se agregan archivos nuevos que la app deba abrir sin internet, añadirlos a la lista de `sw.js`.
