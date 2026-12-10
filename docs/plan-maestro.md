# Plan maestro: App de disciplina semanal (6 semanas)

*Documento de contexto y plan de construcción en 3 fases. Está escrito para que un chat de Claude que empieza de cero lo entienda todo sin haber visto la conversación original.*

## 0. Cómo usar este documento (instrucciones para Claude)

Estás recibiendo este documento para construir una de las 3 fases de un proyecto. La persona ya diseñó el sistema conversando con otro Claude; aquí está todo lo decidido. **No vuelvas a preguntar lo que ya está decidido.** Solo pregunta lo que aparece como pendiente en la sección 10.

**Forma de trabajar en cada chat:**

1. Lee todo este documento. Si es la Fase 2 o 3, lee también el *handoff summary* anterior y revisa el zip del proyecto antes de escribir código.
2. Construye únicamente la fase que te pidan. No adelantes trabajo de fases futuras, salvo dejar la estructura preparada para ellas.
3. Prueba lo que construyas (lógica de cálculo, casos borde) antes de entregar.
4. Al final entrega siempre tres cosas:
   - **Un zip** con todo el proyecto actualizado (archivo `index.html` y cualquier otro archivo necesario, más una carpeta `docs/` con este plan y los handoff summaries).
   - **Un handoff summary** de la fase (ver plantilla en la sección 9).
   - **Instrucciones para la persona**, si hay algo que tenga que hacer a mano (crear una cuenta, pegar claves, subir el archivo a un hosting, etc.), paso a paso.
5. Escribe a la persona en español colombiano informal y cercano (dice "parcero", "chévere"). Sé claro, directo y sin jerga innecesaria.

## 1. Contexto y objetivo del proyecto

La persona es un estudiante universitario colombiano que quiere aprovechar sus vacaciones para trabajar la disciplina en lugar de solo estar en casa. Diseñó un plan de **6 semanas** con **11 ítems semanales**, cada uno con una cantidad mínima de horas y una cantidad mínima de días por semana.

La idea central es que el plan **no es rígido**: lo fijo son las horas y los días mínimos de cada ítem por semana. El horario concreto se ajusta cada semana según lo que pase. Si surge una eventualidad, la persona debe poder ver cuántas horas de cada actividad le faltan todavía.

El software que se construye sirve para **planear cada semana, registrar lo que se hace, ver lo que falta y revisar el historial y las estadísticas** desde el primer día.

## 2. Los 11 ítems semanales

| # | Ítem | Meta semanal | Días mínimos | Notas |
| --- | --- | --- | --- | --- |
| 1 | Pasar más tiempo en profundidad e intimidad con Dios | Diario, progresivo (ver sección 3) | 7 | Va ligado al ítem 2 |
| 2 | Estudiar más a profundidad la Biblia | Diario, progresivo (ver sección 3) | 7 | Enfoque: cómo los profetas, la ley del Pentateuco y los Salmos se relacionan con la venida de Jesús (Jesús dijo que la ley, los profetas y los salmos hablaban de él) |
| 3 | Prepararme para ser excelente en el siguiente semestre de la universidad | 6 h | 5 | Las horas deben repartirse en 5 días, no concentrarse en uno |
| 4 | Llevar la empresa de mi papá al éxito | Comparte bolsa con el ítem 5 | 5 (entre 4 y 5) | Ver regla especial abajo |
| 5 | Investigar y trabajar para ganar dinero | Comparte bolsa con el ítem 4 | 5 (entre 4 y 5) | Ver regla especial abajo |
| 6 | Estudiar mucho más piano | 7,5 h | 6 | Un día de descanso |
| 7 | Dormir mejor | Diario (ver regla de sueño) | 7 | No se mide en minutos de actividad; se mide el horario |
| 8 | Solidificar mi segunda lengua | 4,5 h (\~45 min por día) | 6 |  |
| 9 | Dedicarle tiempo a la producción musical | 4 h | 2 |  |
| 10 | Concentración (rutina) | 2 h | 5 |  |
| 11 | Estudiar matemáticas | 2 h | 3 |  |

### Regla especial de los ítems 4 y 5 (bolsa compartida)

Entre los dos deben sumar **15 horas por semana**, distribuidas en **mínimo 5 días** (contando un día si se hizo cualquiera de los dos). Cada ítem tiene un **mínimo individual de 4 horas**. Ejemplo del caso extremo: 4 h del ítem 4 y 11 h del ítem 5 es válido, y 11 h del ítem 4 y 4 h del ítem 5 también. La app debe mostrar las dos cosas a la vez: el progreso de la bolsa de 15 h y el cumplimiento del mínimo de 4 h de cada uno.

### Regla de sueño (ítem 7)

Todos los días: acostarse **a las 10:45 p. m. o antes** y levantarse **a las 6:45 a. m. o antes**, salvo emergencias. La idea es dormir unas 8 horas. Se registra **qué días se cumplió**, y **si no se cumplió, a qué hora se acostó** (también la hora de levantarse), para sacar estadísticas. Debe existir la opción de marcar "emergencia" con una nota; un día marcado así no cuenta como fallo.

## 3. Progresión de los ítems 1 y 2

Ambos son diarios (lunes a domingo, sin descanso) y crecen cada semana. El ítem 1 arranca en **85 min** y suma **5 min** por semana. El ítem 2 arranca en **41 min** y suma **3 min** por semana.

| Semana | Ítem 1 (min/día) | Ítem 2 (min/día) | Total diario | Horas semanales aprox. |
| --- | --- | --- | --- | --- |
| 1 | 85 | 41 | 126 | 14,7 h |
| 2 | 90 | 44 | 134 | 15,6 h |
| 3 | 95 | 47 | 142 | 16,6 h |
| 4 | 100 | 50 | 150 | 17,5 h |
| 5 | 105 | 53 | 158 | 18,4 h |
| 6 | 110 | 56 | 166 | 19,4 h |

La semana 6 llega a 166 min diarios (casi 3 horas), cerca de 19,4 h semanales. Los valores iniciales y los incrementos deben ser **editables** en la configuración.

## 4. Funcionalidades decididas (diseño operativo)

### 4.1 Pantallas

1. **Hoy** (pantalla principal): lista de los ítems que tocan hoy, cada uno con su progreso del día (plan vs. real) y botones rápidos para registrar tiempo. Arriba, una tarjeta de sueño (hora a la que se acostó anoche y hora a la que se levantó). Si algún ítem tiene hora asignada, la lista se ordena por horario.
2. **Planear semana:** cuadrícula con los 7 días en columnas y los ítems en filas (ver 4.3).
3. **Semana:** los 11 ítems con barra de horas (hecho / meta) y barra de días (hechos / mínimo). Para cada uno muestra lo que falta, por ejemplo "te faltan 2 h 30 min y 2 días". Avisa si ya no alcanza a cumplir con los días que quedan.
4. **Historial:** navegación semana por semana y día por día **desde el primer registro** (no solo al final del plan). Muestra lo que se hizo, lo que faltó, y el plan inicial vs. el modificado.
5. **Sueño y estadísticas:** calendario de cumplimiento del sueño, hora promedio de acostarse, racha de días cumplidos, y qué días falló y a qué hora se acostó. Más adelante, estadísticas de los demás ítems.
6. **Plan y ajustes:** fecha de inicio, metas de cada ítem (editables a mitad de camino), y respaldo/sincronización de datos.

### 4.2 Cómo se registra lo hecho

No es un checkbox simple, porque lo que cuenta son minutos. Cada vez que termina una sesión se registra: **ítem, minutos y nota opcional**. El sistema calcula solo las horas acumuladas y los días cumplidos.

- **Dos formas de registrar, y ambas deben existir:**
  - **Registro manual:** botones rápidos (+15, +30, +60 min) y un campo para escribir el tiempo exacto. Sirve cuando la persona midió el tiempo en su reloj y no tenía la app a la mano.
  - **Cronómetro:** botón de play/stop por ítem. Debe guardar la **hora de inicio** (no un contador) para seguir corriendo aunque se cierre la app.
- Ambas formas producen **el mismo tipo de registro**; el sistema no distingue cómo se anotó.
- Los ítems diarios (1 y 2) muestran un **checkbox automático**: el día queda cumplido cuando se llega a la meta de minutos de esa semana.
- **Un día cuenta como "hecho"** para un ítem cuando hay al menos una sesión registrada ese día. Esta regla debe ser ajustable.
- Todo registro se puede **editar y borrar**.

### 4.3 Planear la semana

Antes de que empiece cada semana, la persona arma lo que va a hacer cada día, basándose en los requisitos de esa semana.

- **Cuadrícula** de 7 días × ítems. En cada celda van los **minutos planeados**. La **hora del día es opcional** (por ejemplo, 4:00 a 5:00 p. m.): la persona no quiere obligarse a definir franjas desde la planeación y solo la llena cuando quiere.
- Los ítems 1 y 2 vienen **prellenados** con la meta diaria de esa semana, pero se pueden cambiar.
- Botón **"Autollenar"**: reparte las horas de cada ítem entre sus días mínimos.
- Botón **"Copiar semana anterior"** como punto de partida.
- El ítem 7 (sueño) no entra a la cuadrícula en minutos; se maneja en su tarjeta.
- **Revisión automática** de cada ítem:
  - ✅ **Cuadra:** las horas y los días planeados cumplen la meta.
  - ⚠️ **Falta:** por ejemplo "planeaste 5 h de 6 h" o "solo 4 días de 5".
  - ➕ **Te pasaste:** planeó más de la meta (es informativo, no un error).
- Los ítems 4 y 5 se evalúan juntos (bolsa de 15 h, mínimo de 4 h cada uno, 5 días entre ambos).
- Se muestra el **total de horas por día** para detectar días sobrecargados, y un **resumen general** ("tu plan cumple todo" o lista de lo que falta).

### 4.4 Ciclo de vida de una semana

1. **Borrador:** la persona planea y revisa.
2. **Activa (al confirmar):** al confirmar, el **plan inicial se congela** (queda guardado tal cual).
3. **Durante la semana:** se registra tiempo y el plan se puede seguir editando (el "plan modificado").
4. **Cerrada:** queda en el historial con su resumen.

### 4.5 Edición durante la semana

- Los **días futuros** siguen editables.
- Los **días pasados** muestran plan vs. real lado a lado.
- Lo que no se hizo en un día **no desaparece**: se suma a lo que falta en la semana y la app indica cuánto hay que redistribuir en los días restantes.
- Cada semana guarda **dos versiones del plan: inicial y modificado**, para poder sacar estadísticas de cuánto varía la programación (qué ítems se mueven más, qué días se desordenan, cuántos minutos se desplazan por semana).

## 5. Reglas por defecto

- La semana va de **lunes a domingo**. La semana 1 empieza en la fecha de inicio que elija la persona (ver pendientes en la sección 10).
- Sueño: se compara con 10:45 p. m. y 6:45 a. m. Si cumplió, se marca; si no, se pide la hora real y se permite marcar "emergencia".
- Las metas de todos los ítems deben ser editables sin romper el historial (los cambios aplican a semanas futuras o a la semana en curso, y el historial conserva la meta que regía en ese momento).

## 6. Decisiones técnicas

- **Formato:** una app web en **un solo archivo HTML** (HTML + CSS + JS, sin necesidad de build), pensada primero para **celular** y que también funcione bien en computador.
- **Datos:** la persona quiere entrar desde **varios dispositivos** (celular, computador y otros). Se decidió la **opción 3**:
  - **Principal:** nube gratuita con **Supabase**, con inicio de sesión, y la app alojada en un enlace (**GitHub Pages o Netlify**) para abrir el mismo enlace desde cualquier aparato.
  - **Offline-first:** la app guarda una copia local y funciona sin internet; sincroniza cuando vuelve la conexión.
  - **Respaldo:** botón de **exportar e importar JSON** (por si algún día se necesita).
- **Almacenamiento local en la Fase 1:** usar localStorage o IndexedDB en el archivo abierto por la persona (el zip se abre en su navegador o se aloja). No depender de APIs exclusivas de la vista previa de claude.ai. Diseñar la capa de datos como un módulo aparte (con funciones tipo `getX/saveX`) para poder cambiar el almacenamiento por Supabase en la Fase 2 sin reescribir la lógica.
- **Fechas:** guardar fechas como `YYYY-MM-DD` y horas como `HH:MM`, y cuidar la zona horaria de Colombia (America/Bogota, UTC-5, sin horario de verano). El día de sueño que cruza la medianoche (acostarse tarde) debe asociarse bien al día correcto.
- **Modelo de datos sugerido** (se puede refinar, pero hay que documentar los cambios en el handoff):
  - `config`: fecha de inicio, número de semanas, ítems con meta de horas, días mínimos, y progresión (inicio e incremento).
  - `weeks`: por semana, estado (borrador/activa/cerrada), `planInitial`, `planCurrent`.
  - `plan`: por día e ítem, minutos y hora opcional.
  - `logs`: registros de tiempo (id, fecha, ítem, minutos, nota, origen manual o cronómetro, marcas de creación/edición).
  - `sleep`: por día, hora de acostarse, hora de levantarse, cumplió sí/no, emergencia sí/no, nota.
  - `timers`: cronómetros activos (ítem y hora de inicio).

## 7. Plan de construcción en 3 fases

**Principio:** cada fase termina con algo que la persona puede abrir y usar, para probar y corregir antes de pasar a la siguiente.

### Fase 1 (Parte A): el núcleo que ya funciona

Lógica completa del sistema con datos guardados solo en el dispositivo.

1. **Modelo de datos y configuración del plan:** fecha de inicio, las 6 semanas (lunes a domingo), los 11 ítems con sus metas, la progresión de los ítems 1 y 2 y las reglas especiales de los ítems 4 y 5. Capa de datos separada.
2. **Pantalla "Planear semana":** cuadrícula 7 días × ítems con minutos y hora opcional, prellenado de los ítems 1 y 2, "Autollenar", "Copiar semana anterior", revisión automática (✅ ⚠️ ➕), total de horas por día y flujo de estados borrador → activa → cerrada (al confirmar, la semana pasa a activa y se congela el plan inicial).
3. **Registro de tiempo manual:** ítem, minutos y nota opcional, editable y borrable.
4. **Pantalla "Hoy":** lista de lo que toca hoy, plan vs. real, botones +15/+30/+60 y minutos exactos.
5. **Pantalla "Semana":** barras de horas y de días por ítem, "te faltan X h Y min y Z días" y aviso si ya no alcanza.
6. **Pantalla "Plan y ajustes" básica:** fecha de inicio y metas editables.

**Fuera de la Fase 1:** cronómetro, sueño, historial completo, estadísticas, nube. (La estructura de datos debe dejar listo el espacio para ellos.)

**Criterios de aceptación:** se puede configurar la fecha de inicio, planear una semana, ver la revisión automática correcta (incluida la bolsa de los ítems 4 y 5), confirmarla, registrar tiempo, y ver el avance y lo que falta. Los números de la progresión de los ítems 1 y 2 coinciden con la tabla de la sección 3. Los datos persisten al recargar.

### Fase 2 (Parte B): lo que lo hace completo

1. **Cronómetro:** play/stop por ítem, guarda la hora de inicio, sigue corriendo aunque se cierre la app y termina en el mismo registro que el manual.
2. **Sueño:** tarjeta en "Hoy" para registrar hora de acostarse y de levantarse, comparación contra 10:45 p. m. y 6:45 a. m., hora real si no cumplió y opción "emergencia" con nota.
3. **Plan inicial vs. modificado:** edición del plan durante la semana, redistribución de lo pendiente en los días que quedan, y guardado de ambas versiones.
4. **Historial:** navegación por semana y por día desde el primer registro, con lo hecho, lo que faltó y el plan inicial vs. el modificado.
5. **Estadísticas:** de sueño (calendario de cumplimiento, hora promedio de acostarse, racha, días fallados) y de planeación (qué ítems y días se cambian más, minutos desplazados por semana).
6. **Sincronización y respaldo:** Supabase con inicio de sesión, copia local offline-first con sincronización al volver la conexión, y exportar/importar JSON. Guiar a la persona paso a paso para crear la cuenta gratuita, crear las tablas (entregar el SQL listo para pegar), pegar las claves y publicar la app (GitHub Pages o Netlify). Recordar activar Row Level Security para que cada usuario solo vea sus datos.

**Criterios de aceptación:** la persona puede usar la app en el celular y en el computador y ver los mismos datos; funciona sin internet y se sincroniza después; el cronómetro sobrevive al cierre de la app; las estadísticas de sueño y de planeación se calculan bien.

**Si la Fase 2 resulta demasiado grande, se parte en dos chats.** La **Fase 2A** incluye cronómetro, sueño, plan inicial vs. modificado, historial y estadísticas, todo con datos locales. La **Fase 2B** incluye la sincronización con Supabase, la copia offline-first y el exportar/importar JSON. El chat que reciba la Fase 2 revisa el código y decide si hace falta partirla; si es así, se lo avisa a la persona antes de empezar. Cada parte entrega su zip y su handoff summary, y la 2B se arranca como cualquier fase, con el handoff de la 2A. La Fase 3 empieza cuando la 2B está lista.

### Fase 3 (Parte C): lo visual

- Definir la dirección de diseño: paleta, tipografía y estilo general. **Preguntar a la persona si tiene colores o apps de referencia que le gusten** antes de decidir.
- Rediseñar las pantallas con barras de progreso y calendarios más claros.
- Detalles de uso: animaciones al completar, estados vacíos y modo oscuro.
- Que se vea muy bien en celular, que es donde más se va a usar.
- Pulido final y pruebas en celular y computador.

**Restricción:** no cambiar la lógica que ya funciona. Si algo se rompe al rediseñar, se corrige. La app debe seguir siendo un solo archivo HTML (o conservar la estructura que dejó la Fase 2).

## 8. Qué necesita la persona en cada etapa

- **Fase 1:** la **fecha en que arranca la semana 1** (pendiente, ver sección 10).
- **Fase 2:** una **cuenta gratuita de Supabase** (y una cuenta de GitHub o Netlify para alojar la app). El chat debe guiarla paso a paso.
- **Fase 3:** referencias visuales (colores, apps que le gusten).

## 9. Protocolo de entrega entre chats (handoff)

Al terminar su fase, cada chat entrega:

1. **Zip del proyecto completo** con la estructura clara. Nombrarlo con la fase, por ejemplo `proyecto-disciplina-fase1.zip`.
2. **Handoff summary** (también guardado dentro del zip en `docs/handoff-faseN.md`) con esta plantilla:
   - **Qué se construyó:** lista de funcionalidades terminadas de la fase.
   - **Qué quedó pendiente o parcial**, y por qué.
   - **Decisiones tomadas** que no estaban en el plan maestro (y la razón).
   - **Cambios al modelo de datos** respecto a la sección 6.
   - **Estructura del código:** cómo está organizado el archivo y dónde está cada módulo importante.
   - **Problemas conocidos o bugs** que se detectaron.
   - **Cómo probar** lo que se hizo (pasos cortos).
   - **Qué debe hacer el siguiente chat** (la siguiente fase), con advertencias importantes.
3. **Instrucciones para la persona**, si las hay: pasos manuales, cuentas por crear, cómo abrir o alojar la app.

**Cómo se arranca cada fase:**

- **Fase 1:** se pasa este plan maestro y se dice: "Inicia con la Fase 1 y entrégame un zip con los avances hasta ahora, un handoff summary de la fase e instrucciones de qué hacer en caso de tenerlas."
- **Fase 2 y 3:** se pasa este plan maestro, el **handoff summary de la fase anterior** y el **zip de todo el proyecto**, con la misma petición pero indicando la fase que toca.

El chat que recibe el zip debe **revisar el código existente antes de modificarlo**, respetar la estructura que dejó el chat anterior y no reescribir lo que ya funciona sin una razón clara que explique en el handoff.

## 10. Pendientes y decisiones abiertas

- **Fecha de inicio de la semana 1:** aún no definida. Debe preguntarse al empezar la Fase 1. Si la fecha no cae en lunes, aclarar con la persona cómo tratar la primera semana (por ejemplo, empezar a mitad de semana con metas proporcionales, o arrancar el lunes siguiente). Por defecto, la semana 1 empieza en la fecha elegida y las siguientes van de lunes a domingo.
- **Regla de "día hecho":** por defecto, al menos una sesión registrada ese día. Debe poder cambiarse.
- **Estadísticas de los demás ítems:** fuera del alcance inicial; se pueden sumar después de la Fase 2 si la persona lo pide.

## 11. Resumen de decisiones ya tomadas (no volver a preguntar)

- Valores iniciales: ítem 1 = 85 min (+5/semana), ítem 2 = 41 min (+3/semana). Plan de 6 semanas, terminando en 166 min diarios combinados.
- Sueño: registrar cumplimiento y, si no cumplió, la hora real de acostarse, para estadísticas. Con opción de emergencia.
- Historial disponible desde el primer día de registros.
- Registro de tiempo: manual y cronómetro, ambos.
- Planeación diaria editable antes y durante la semana, con revisión automática de lo que cuadra, falta o sobra.
- Se guardan plan inicial y plan modificado de cada semana, con estadísticas de variación.
- Hora del día por tarea: opcional.
- Almacenamiento: opción 3 (Supabase como principal + exportar/importar JSON como respaldo).
- Entrega en tres fases, cada una con zip y handoff summary.
