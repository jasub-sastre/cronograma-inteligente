# Handoff Fase 2A

## Qué se construyó
- **Cronómetro** por ítem en Hoy (▶/⏹). Guarda la hora de inicio en `timers[itemId]` (ISO UTC), sobrevive al cierre de la app. Al parar crea un log normal con `source:'timer'`; la fecha es la del inicio en Bogotá (23:30 del 14 dic sigue siendo 14 dic). La nota del ítem se usa al parar.
- **Sueño**: tarjeta arriba en Hoy. Metas editables en Ajustes (`config.sleep.bed/wake`, por defecto 22:45 / 06:45). Estados: ✅ cumplió, ⚠️ falló (muestra la hora real), 🆘 emergencia con nota (no cuenta como fallo ni como cumplido).
- **Plan inicial vs. modificado**: en semana activa, Planear muestra lo pendiente de días pasados y el botón "Redistribuir lo que falta".
- **Historial**: por semana (resumen inicial / modificado / hecho / días) y por día (tabla + registros con nota y origen + sueño).
- **Stats**: sueño (conteos, hora promedio, racha, calendario por semanas, días fallados) y planeación (minutos cambiados por semana, ítems y días que más cambian).
- Aviso al cambiar la fecha de inicio si ya hay datos.

## Pendiente (todo Fase 2B)
Supabase + login, caché local offline-first con sincronización, exportar/importar JSON, SQL con RLS, publicar (GitHub Pages/Netlify).

## Decisiones nuevas
- Sueño se guarda por la **fecha de la mañana** en que te levantas; la noche es la del día anterior. Acostarse antes de las 12:00 se interpreta como pasada la medianoche (tarde).
- Un registro de sueño con solo una hora evalúa solo esa hora.
- Racha: cuenta días ✅ hacia atrás desde el último registro; 🆘 se salta; ❌ o día sin registro la corta.
- Hora promedio: solo noches con hora de acostarse y sin emergencia; las horas de madrugada se cuentan después de las 24:00.
- Redistribuir solo toca ítems 3–11 desde hoy en adelante (los 1 y 2 son diarios fijos). Reemplaza el plan futuro de esos ítems (quita la hora opcional de esas celdas), reparte en `días mínimos − días ya hechos` (mínimo 1, máximo los días que quedan), en múltiplos de 5, el resto en el último día. La bolsa 4+5 respeta el mínimo individual de cada uno. Si un ítem ya cumplió la meta, su plan futuro se vacía. Nunca toca `planInitial` ni días pasados.
- "Minutos cambiados" = Σ|modificado − inicial| por día e ítem.
- Planear no bloquea días pasados (como en Fase 1).

## Cambios al modelo de datos
- `config.sleep:{bed,wake}` nuevo. `sleep[YYYY-MM-DD]={bed,wake,emergency,note}` (`cumplió` se calcula, no se guarda). `timers[itemId]=ISO`. Clave localStorage sigue `disciplina_v1`, `version:2`; `Store.load` migra datos de Fase 1.

## Estructura del código
`<script id="logic">` (sin DOM): igual que Fase 1 + bloque "FASE 2A" (`stopTimer`, `sleepStatus`, `sleepStats`, `pending`, `redistribute`, `planStats`). `Store` suma `getSleep/saveSleep/delSleep/getSleepAll`, `getTimers/startTimer/stopTimer`, `hasData`. Segundo `<script>`: `V.historial`, `V.stats`, `sleepCard`, `tmr`, `redistUI`.

## Problemas conocidos
- Editar registros sigue con `prompt()` (Fase 3).
- Render completo en cada cambio: escribir en un campo y pulsar un botón de otro ítem pierde lo escrito.
- Cambiar la progresión después de prellenar una semana en borrador no la actualiza sola.
- No se probó en navegador real, solo lógica con Node y chequeo de sintaxis.

## Cómo probar
`node tests/logica.test.js` (17) y `node tests/fase2a.test.js` (14). A mano: Hoy → guardar sueño → ▶ cronómetro, cerrar y reabrir la pestaña → ⏹; Planear (semana activa) → Redistribuir; Historial y Stats.

## Siguiente chat (Fase 2B)
Cambiar solo `Store` (mantener su interfaz) por caché local + Supabase. Tablas sugeridas: config, weeks, logs, sleep, timers, con `user_id` y RLS. Los `id` de logs ya son únicos en cliente. Resolver conflictos con `updatedAt` (logs) y última escritura (resto). Exportar/importar JSON del objeto completo `s`.
