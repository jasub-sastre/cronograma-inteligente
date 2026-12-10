# Handoff Fase 3

## Qué se construyó

- Seis paisajes que acompañan la semana visible, desde el suelo vacío al atardecer hasta el árbol frondoso de la mañana. Hoy toma la semana de la fecha mostrada. Planear, Semana e Historial toman la semana seleccionada.
- Paletas semanales, Nunito local, modo oscuro según el dispositivo, transiciones que respetan la preferencia de movimiento reducido y una cuadrícula con desplazamiento horizontal en pantallas estrechas.
- El arte y la fuente se sirven desde `assets/`. El service worker incluye estos archivos en la lista de recursos para abrir la app sin conexión.

## Decisiones y alcance

El paisaje se muestra en una franja propia para dejar visibles el suelo, la planta y el cielo. La escena del primer atardecer proviene de la referencia del usuario y las otras cinco se adaptaron a partir de las referencias y las instrucciones escritas. Las seis escenas se sirven en WebP. Si el plan se extiende, las semanas posteriores usan la última escena.

Los cambios de `index.html` se concentran en CSS, marcado y la función de presentación `paintLandscape()`. El modelo de datos, las reglas y los mecanismos de almacenamiento y sincronización conservan su implementación. La edición de registros conserva los diálogos nativos de la Fase 2B.

## Verificación y pendientes

- Pasaron las 61 pruebas de `tests/logica.test.js`, `tests/fase2a.test.js` y `tests/fase2b.test.js`.
- En Chrome se probaron los seis temas, las seis pantallas a 360 px, la planificación, el registro manual, el inicio del cronómetro, el modo oscuro, el movimiento reducido y la recarga sin conexión con el arte y la fuente disponibles.
- Queda por verificar en un celular físico y con una cuenta Supabase real.

## Cómo abrir y probar

Descomprime el ZIP y abre `index.html` para ver el rediseño. En Planear, cambia entre las semanas 1 y 6 para recorrer los paisajes. Para probar la instalación o la recarga sin conexión, abre primero la app en un servidor local o alojamiento HTTPS y deja que termine de cargar.
