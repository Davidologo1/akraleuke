"""Une las traducciones de i18n/tr/<lengua>-<nn>.json en public/js/i18n/<lengua>.js.
Comprueba que se conservan las etiquetas HTML y los marcadores {n}, {t}, {X}.
Uso: python3 build.py            (todas las lenguas)
"""
import json, re, glob, os, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, "..", "public", "js", "i18n")
LENGUAS = ["va", "en"]

fuente = {}
for f in sorted(glob.glob(os.path.join(AQUI, "src", "*.json"))):
    fuente.update(json.load(open(f, encoding="utf-8")))
ui = json.load(open(os.path.join(AQUI, "ui-keys.json"), encoding="utf-8"))["ui"]

etiquetas = lambda t: sorted(re.findall(r"</?([a-z0-9]+)", t))
marcas = lambda t: sorted(re.findall(r"\{[a-zX]\}", t))

os.makedirs(SALIDA, exist_ok=True)
problemas = 0
for lg in LENGUAS:
    tr = {}
    for f in sorted(glob.glob(os.path.join(AQUI, "tr", lg + "-*.json"))):
        tr.update(json.load(open(f, encoding="utf-8")))
    out = {"ui": {}, "attr": {}, "html": {}, "data": {}}
    faltan = 0
    for k, es in fuente.items():
        v = tr.get(k)
        if not isinstance(v, str) or not v.strip():
            faltan += 1
            continue
        if etiquetas(v) != etiquetas(es) or marcas(v) != marcas(es):
            problemas += 1
            print(f"  [{lg}] {k}: etiquetas o marcadores distintos", file=sys.stderr)
        if k.startswith("u"):
            out["ui"][ui[int(k[1:])]] = v
        elif k.startswith("A."):
            out["attr"][k[2:]] = v
        elif k.startswith("H."):
            out["html"][k[2:]] = v
        elif k.startswith("D."):
            out["data"][k[2:]] = v
    for k, v in tr.items():
        if k.startswith("U:"):
            out["ui"][k[2:]] = v
    with open(os.path.join(SALIDA, lg + ".js"), "w", encoding="utf-8") as fh:
        fh.write("/* Ákra Leuké · traducción: " + lg + " */\nwindow.AL_I18N=")
        fh.write(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
        fh.write(";\n")
    print(f"{lg}: {len(fuente) - faltan}/{len(fuente)} textos")
print("avisos:", problemas)
