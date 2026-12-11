"""Extrae los textos en maya del código de MayaPlay a un CSV para revisión.

Uso (desde la raíz del proyecto): python scripts/extraer-maya.py src docs/revision-maya.csv
"""
import csv
import re
import sys
from pathlib import Path

src, salida = Path(sys.argv[1]), Path(sys.argv[2])

# Campos de datos con texto maya y su par en español más probable.
CAMPO_MAYA = re.compile(r'\b(maya|\w+Maya|respuestaMaya)\s*:\s*"((?:[^"\\]|\\.)*)"')
PARES = {
    "maya": ["es", "nombre", "titulo", "texto", "label", "title", "pregunta"],
}
CAMPO = re.compile(r'\b(\w+)\s*:\s*"((?:[^"\\]|\\.)*)"')
# Líneas JSX en cursiva (así se marca el maya en la interfaz).
JSX_ITALICA = re.compile(r'className="[^"]*\bitalic\b[^"]*"[^>]*>([^<{]+)<')

filas, vistos = [], set()
for archivo in sorted(src.rglob("*.js*")):
    rel = archivo.relative_to(src.parent).as_posix()
    lineas = archivo.read_text(encoding="utf-8").splitlines()
    for i, linea in enumerate(lineas):
        campos = dict(CAMPO.findall(linea))
        for clave, maya in CAMPO_MAYA.findall(linea):
            if not maya.strip():
                continue
            base = clave[:-4] if clave.endswith("Maya") else None
            candidatos = [base] if base else PARES["maya"]
            espanol = ""
            # busca el par en la misma línea y, si no, en las 6 anteriores
            for j in range(i, max(-1, i - 7), -1):
                cj = dict(CAMPO.findall(lineas[j])) if j != i else campos
                espanol = next((cj[c] for c in candidatos if c and c in cj), "")
                if espanol:
                    break
            filas.append([rel, i + 1, maya, espanol])
        m = JSX_ITALICA.search(linea)
        texto = (m.group(1) if m else "").strip()
        if not texto and re.search(r'className="[^"]*\bitalic\b', linea) and i + 1 < len(lineas):
            siguiente = lineas[i + 1].strip()
            if siguiente and not siguiente.startswith(("<", "{")):
                texto = siguiente
        # descarta expresiones JSX y cursivas que están solo en español
        if texto.startswith(('"{', ")}")) or not re.search(r"'|\bLe\b|Maaya", texto):
            texto = ""
        if texto:
            filas.append([rel, i + 1, texto, "(texto en la interfaz)"])

with salida.open("w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f)
    w.writerow(["archivo", "linea", "texto_maya", "espanol", "correcto (si/no)", "correccion", "comentario"])
    for archivo, linea, maya, es in filas:
        clave = (maya, es)
        w.writerow([archivo, linea, maya, es, "", "", "repetido" if clave in vistos else ""])
        vistos.add(clave)

print(len(filas), "filas;", len(vistos), "únicas")
