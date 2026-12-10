# Handoff Fase 1

## Qué se construyó
- `index.html` único, guarda en localStorage (clave `disciplina_v1`). Inicio: lunes 14 dic 2026, 6 semanas (hasta 24 ene 2027).
- Planear: cuadrícula días × ítems (minutos + hora opcional), prellenado de ítems 1 y 2, Autollenar, Copiar semana anterior, revisión ✅ ⚠️ ➕ (incluye bolsa 4+5 y mínimo de 4 h c/u), total por día, resumen general. Estados: borrador → activa → cerrada.
- Hoy: selector de fecha, ítems ordenados (planeados primero, por hora), plan vs. real, +15/+30/+60, minutos exactos con nota, editar/borrar registros.
- Semana: barras de horas y días, "te faltan…", aviso de "ya no alcanzas", bolsa con mínimos individuales.
- Ajustes: fecha de inicio, nº de semanas, metas, progresión, bolsa, minutos mínimos para "día hecho", borrar datos.

## Pendiente
Cronómetro, sueño, historial, estadísticas, Supabase, exportar/importar JSON (todo Fase 2).

## Decisiones nuevas
- "Confirmada" y "activa" son un solo estado (`active`): al confirmar se congela `planInitial`.
- Semana 1 parcial (si el inicio no es lunes): metas proporcionales a los días, redondeadas a 5 min.
- Ítems 1 y 2: día hecho solo al llegar a la meta diaria; el resto usa `config.dayMinMinutes` (por defecto 1 = cualquier sesión).
- Metas: se calculan en vivo desde `config`; al cerrar la semana se congelan en `week.goals`.
- Autollenar reparte en días espaciados, en múltiplos de 5, y reemplaza horas que ya estuvieran en esas celdas.
- Prellenado de 1 y 2 ocurre una vez (`week.prefilled`).

## Modelo de datos
`{version, config, weeks:{n:{status,planInitial,planCurrent,goals,prefilled}}, logs:[{id,date,itemId,min,note,source,createdAt,updatedAt}], sleep:{}, timers:{}}`. Plan: `plan[YYYY-MM-DD][itemId]={min,time}`. `config`: startDate, weeks, dayMinMinutes, poolGoal, poolMinDays, poolItemMin, items (`type`: prog | pool | sleep | normal).

## Estructura del código
- `<script id="logic">`: config por defecto, `Store` (capa de datos, único lugar que toca localStorage), fechas `D`, metas, plan/revisión, avance. Sin DOM.
- Segundo `<script>`: interfaz; cada pantalla es `V.<nombre>()` y devuelve HTML; `render()` redibuja.

## Problemas conocidos
- Cambiar la fecha de inicio con datos ya guardados desalinea planes (están guardados por fecha).
- Si cambias la progresión después de prellenar una semana en borrador, esa semana no se actualiza sola.
- Editar registros usa `prompt()`; mejorar en Fase 3.

## Cómo probar
`node tests/logica.test.js` (17 pruebas). A mano: abrir index.html → Planear → Autollenar → Confirmar → Hoy → +30 → Semana.

## Siguiente chat (Fase 2)
Cambiar solo `Store` por Supabase + caché local. Usar `sleep` y `timers` ya reservados. Historial con `planInitial` vs `planCurrent`.
