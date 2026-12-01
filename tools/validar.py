"""Comprobaciones estáticas del material público de Adviento.py.

Ejecutar desde la raíz del repositorio:
    python3 tools/validar.py
"""

import json
import pathlib
import re
import sys

import nbformat

ROOT = pathlib.Path(__file__).resolve().parents[1]
errores = []

for ruta in ROOT.glob("data/*.json"):
    try:
        json.loads(ruta.read_text())
    except Exception as exc:
        errores.append(f"{ruta.relative_to(ROOT)}: JSON inválido: {exc}")

for ruta in ROOT.glob("notebooks/*.ipynb"):
    try:
        notebook = nbformat.read(ruta, as_version=4)
        nbformat.validate(notebook)
        if any(celda.get("outputs") for celda in notebook.cells):
            errores.append(f"{ruta.relative_to(ROOT)}: contiene outputs guardados")
    except Exception as exc:
        errores.append(f"{ruta.relative_to(ROOT)}: notebook inválido: {exc}")

ruta_calendario = ROOT / "data" / "calendario.json"
if ruta_calendario.exists():
    calendario = json.loads(ruta_calendario.read_text())
    if calendario.get("diasListos") != 20:
        errores.append("data/calendario.json: diasListos no es 20")
    if len(calendario.get("dias", [])) != 20:
        errores.append("data/calendario.json: no hay 20 días")
    for dia in calendario.get("dias", []):
        if dia.get("estado") == "listo" and not (ROOT / dia.get("notebook", "")).exists():
            errores.append(f"data/calendario.json: falta el notebook del día {dia.get('dia')}")

script_puntuacion = ROOT / "google-apps-script" / "Code.gs"
if script_puntuacion.exists():
    texto_script = script_puntuacion.read_text()
    for dia in range(1, 21):
        ruta = ROOT / "notebooks" / f"dia-{dia:02d}.ipynb"
        if not ruta.exists():
            continue
        notebook = json.loads(ruta.read_text())
        contenido = "\n".join(
            "".join(celda["source"]) if isinstance(celda["source"], list) else celda["source"]
            for celda in notebook["cells"]
        )
        for tipo in ("BASE", "BONUS"):
            encontrados = re.findall(rf"AVP-{dia:02d}-{tipo}-[A-Z0-9-]+", contenido)
            if len(encontrados) != 1:
                errores.append(f"{ruta.relative_to(ROOT)}: código {tipo} ambiguo o ausente")
            elif encontrados[0] not in texto_script:
                errores.append(f"{ruta.relative_to(ROOT)}: código {tipo} no está en Code.gs")

for ruta in list(ROOT.glob("*.html")) + list((ROOT / "docs").glob("*.html")):
    texto = ruta.read_text()
    for enlace in re.findall(r'(?:href|src)="([^"]+)"', texto):
        if enlace.startswith(("http", "#", "mailto:")):
            continue
        local = enlace.split("#")[0].split("?")[0]
        if not local:
            continue
        destino = (ruta.parent / local).resolve()
        if not destino.exists():
            errores.append(f"{ruta.relative_to(ROOT)} -> {enlace}: no existe")

if errores:
    print("Validación con errores:")
    for error in errores:
        print("-", error)
    sys.exit(1)

print("Validación estática correcta.")
