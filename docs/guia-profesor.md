# Guía rápida del profesorado

## Antes de empezar

1. Publica el repositorio con GitHub Pages desde `main` y carpeta raíz.
2. Ejecuta el script de `google-apps-script/Code.gs` una sola vez.
3. Copia las URLs generadas en `data/config.json`.
4. Sustituye los equipos de ejemplo en `data/equipos.json` y en la hoja `EQUIPOS`.
5. Comprueba el día 1 con `?demo=1` antes de proyectarlo.

## Uso diario

1. Proyecta la portada y abre la puerta del día.
2. Lee la historia o deja que la lea un alumno.
3. Los alumnos trabajan en parejas durante 10-15 minutos.
4. Al pasar los tests, copian el código de completación en el formulario.
5. Revisa la clasificación una o dos veces por semana; no hace falta comentarla cada día.

La hoja se recalcula cada cinco minutos. Si necesitas actualizarla al momento, abre el proyecto de Apps Script y ejecuta `recalcularClasificacion()`.

## Publicación de soluciones

Las soluciones están pensadas para aparecer al día siguiente.

1. Copia `soluciones/dia-XX.ipynb` desde el repositorio privado.
2. Pégalo en la carpeta `soluciones/` de este repositorio público.
3. Haz commit y push.
4. La página de soluciones lo enlazará automáticamente cuando corresponda.

## Qué hacer si alguien se adelanta

El desbloqueo por fecha es una barrera visual, no un sistema de seguridad. Si un alumno inspecciona la web y se adelanta, no estropea nada importante: los puntos dependen de entregar códigos y la actividad no cuenta para nota.

## Qué hacer si alguien copia un código

El sistema no está pensado como control de evaluación. Si aparecen entregas dudosas, puedes ignorarlas manualmente en la hoja privada o añadir una columna de revisión en una versión posterior. Para esta primera edición conviene tratarlo como juego de práctica.

## Ajustes útiles

- Si un grupo empieza tarde, recuerda que solo cuentan las 12 mejores jornadas.
- Si un equipo es más pequeño, la media evita ventaja por número de integrantes.
- Si quieres reducir competitividad, proyecta la participación y no los puntos.
- Si quieres más colaboración, concede menciones a equipos que expliquen soluciones sin dictar código.
