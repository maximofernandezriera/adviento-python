# Configuración del formulario y la hoja de puntos

La forma recomendada es ejecutar el script incluido en `google-apps-script/Code.gs`. Crea el formulario, las hojas y las fórmulas de clasificación sin necesidad de montarlo a mano.

## Pasos

1. Entra en [Google Apps Script](https://script.google.com/) con la cuenta del profesorado.
2. Crea un proyecto nuevo.
3. Copia dentro el contenido de `google-apps-script/Code.gs`.
4. Ejecuta `instalarAdviento()`.
5. Acepta los permisos. Son necesarios para crear el formulario, las hojas y el disparador de actualización.
6. Cuando termine, abre la hoja privada `Adviento.py — respuestas privadas`.
7. En la pestaña `CONTROL` encontrarás:
   - la URL del formulario;
   - la URL de la hoja pública;
   - la URL de la hoja privada.
8. Copia las dos primeras en `data/config.json`.

## Qué crea el script

### Formulario

Campos:

- Clase o grupo
- Equipo
- Alias
- Día del reto
- Tipo de reto: base o bonus
- Código de completación

No recoge correos electrónicos.

### Hoja privada

Contiene:

- respuestas del formulario;
- pestaña `EQUIPOS`, donde puedes registrar miembros;
- pestaña `CODIGOS`, con los códigos válidos de los días 1-20;
- pestaña `CONTROL`, con las URLs importantes.

### Hoja pública

Contiene solo:

- posición dentro de cada grupo;
- clase o grupo;
- equipo;
- puntos medios;
- participación;
- número de miembros registrados;
- hora de actualización.

Se comparte como «cualquiera con el enlace puede ver». Los alias no aparecen en ella.

## Si prefieres montarlo manualmente

No lo recomiendo: el cálculo de las 12 mejores jornadas y las medias por equipo es mucho más fácil de mantener con el script. Aun así, puedes crear un formulario con los mismos campos y usar la pestaña `CODIGOS` como referencia.
