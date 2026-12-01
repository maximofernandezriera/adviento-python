# Adviento.py — Error 25: Navidad no encontrada

Calendario de adviento de Python para alumnado principiante. La actividad es voluntaria, no cuenta para nota y combina retos diarios autocorregibles en Google Colab con una clasificación pública por equipos.

## Qué contiene este repositorio

- Web estática para GitHub Pages: calendario, reglas, ranking y soluciones.
- Notebooks de los días 1-7, listos para abrir en Colab.
- Plantilla de notebook para crear los retos restantes.
- Script de Google Apps Script para montar el formulario, la hoja privada de entregas y la hoja pública de clasificación.

## Publicar la web

1. En GitHub, entra en **Settings → Pages**.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera uno o dos minutos.

La web quedará en una dirección parecida a:

`https://maximofernandezriera.github.io/adviento-python/`

No hace falta GitHub Actions ni ningún servicio de pago.

## Montar la puntuación

1. Abre `google-apps-script/Code.gs`.
2. Copia su contenido en un proyecto nuevo de [Google Apps Script](https://script.google.com/).
3. Ejecuta `instalarAdviento()` y acepta los permisos.
4. El script crea:
   - un formulario público que no recoge correos;
   - una hoja privada con respuestas, equipos y códigos;
   - una hoja pública compartida como «cualquiera con el enlace puede ver», que solo muestra totales por equipo;
   - una actualización automática cada cinco minutos.
5. Abre la hoja privada y copia las URLs de la pestaña `CONTROL` en `data/config.json`:
   - `formularioUrl`
   - `hojaPublicaUrl`
6. Sube ese cambio al repositorio.

## Equipos y privacidad

Los equipos son distintos en cada grupo. La tabla pública muestra solo grupo, equipo, puntos medios, participación y número de miembros. Los alias individuales quedan en la hoja privada.

Edita `data/equipos.json` con los nombres reales de equipos cuando los tengas. En la hoja `EQUIPOS` del documento privado puedes registrar los alias de cada equipo para que la participación se calcule sobre la plantilla completa.

## Soluciones

Las soluciones de referencia se generan en el repositorio privado. La web está preparada para enlazar notebooks en `soluciones/` cuando haya pasado un día desde la apertura del reto. Antes de publicarlas, copia cada notebook resuelto desde el repositorio privado a la carpeta pública `soluciones/`.

## Estado actual

- Días 1-7: retos completos y validados con soluciones de referencia.
- Días 8-20: huecos visibles en el calendario, pendientes de una fase posterior.
- Ranking: estructura lista; muestra datos provisionales hasta conectar la hoja pública.

## Probar en local

Desde la raíz del repositorio:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Para ver todas las puertas preparadas aunque todavía no sea su fecha, usa `http://localhost:8000/?demo=1`.
