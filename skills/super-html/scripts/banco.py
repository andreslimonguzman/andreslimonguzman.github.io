#!/usr/bin/env python3
"""Banco de ideas (datos/banco.tsv). Escoge por lo que la idea HACE y para qué página sirve.

  python3 scripts/banco.py mezcla --para negocio --fuera salud [--n 2] [--semilla 7] [--sin P0012,P0329]
  python3 scripts/banco.py lista  --hace cerrar [--para evento] [--fuera eventos]
  python3 scripts/banco.py busca  "luz esperar abrir" [--para lugar] [--fuera comida]
  python3 scripts/banco.py categorias

--para   tipo de página: negocio, producto, lugar, evento, portafolio, historia (acepta varios con coma)
--fuera  mundos del mismo tema que la página, para que todo venga de lejos (acepta varios con coma)
"""
import argparse, csv, random, re, signal, sys, unicodedata
from collections import Counter
from pathlib import Path

if hasattr(signal, "SIGPIPE"): signal.signal(signal.SIGPIPE, signal.SIG_DFL)

HACE = {
    "abrir": "Abrir: qué pasa en los primeros tres segundos",
    "armarse": "Armarse: algo se construye frente a ti",
    "transformarse": "Transformarse: una cosa se vuelve otra",
    "recorrer": "Recorrer: viajas por un lugar o detrás de algo",
    "tocar": "Tocar: responde a la mano",
    "tuya": "Hacerla tuya: cambia con tus datos, tu hora o tus respuestas",
    "disfraz": "Disfrazarse: la página finge ser otro objeto",
    "letra": "Letra: las palabras actúan",
    "luz": "Luz y color",
    "sorprender": "Sorprender: lo que se cuenta después",
    "cerrar": "Cerrar: con qué te vas",
}
PARA = ["negocio", "producto", "lugar", "evento", "portafolio", "historia"]

def lee():
    with open(Path(__file__).resolve().parent.parent / "datos" / "banco.tsv", encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE))

def plano(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")

def partes(s): return [plano(x.strip()) for x in (s or "").split(",") if x.strip()]

def filtra(a, filas):
    """Un nombre mal escrito truena: si se ignorara, saldrían ideas del mismo tema sin aviso."""
    mundos = {plano(r["mundo"]) for r in filas}
    for dado, validos, que in ((partes(a.para), PARA, "--para"), (partes(a.fuera), mundos, "--fuera")):
        malos = [x for x in dado if x not in validos]
        if malos: sys.exit(f"{que}: no conozco {', '.join(malos)}. Hay: {', '.join(sorted(validos))}")
    p, f, sin = set(partes(a.para)), set(partes(a.fuera)), set(partes(a.sin))
    return [r for r in filas if (not p or p & set(r["para"].split(","))) and plano(r["mundo"]) not in f and r["id"].lower() not in sin]

def pinta(r):
    print(f"  {r['id']} {'★' if r['valor'] == '3' else '·'} [{r['mundo']}] {r['idea']}\n      Tradúcela: {r['hazlo']}")

def mezcla(a, filas):
    semilla = a.semilla if a.semilla is not None else random.randrange(10000)
    azar, usados = random.Random(f"{a.para}-{a.fuera}-{semilla}"), Counter()
    print(f"Semilla {semilla}. ★ = de las mejores. De todo esto entran de una a tres, no una por renglón.")
    for h, titulo in HACE.items():
        cand = [r for r in filas if r["hace"] == h]
        print("\n" + titulo + ("" if cand else "\n  Nada que valga para esta página: resuélvelo con el objeto del tema."))
        for _ in range(min(a.n, len(cand))):
            r = azar.choices(cand, [(3 if r["valor"] == "3" else 1) / (1 + 2 * usados[r["mundo"]]) for r in cand])[0]
            usados[r["mundo"]] += 1; cand.remove(r); pinta(r)

def raiz(p):
    """abrir -> abr; mover -> mov|muev: encuentra la idea aunque el verbo venga conjugado."""
    p = re.sub(r"(ar|er|ir)se$", r"\1", p)
    if len(p) > 4 and p.endswith("s"): p = p[:-1]
    if len(p) > 4 and re.search(r"(ar|er|ir)$", p):
        p = p[:-2]; r = {p}
        for v, d in (("e", "ie"), ("o", "ue"), ("e", "i")):
            i = p.rfind(v)
            if i > 0: r.add(p[:i] + d + p[i + 1:])
    else: r = {p[:-1] if len(p) > 4 and p[-1] in "aeo" else p}
    return re.compile(r"\b(" + "|".join(map(re.escape, r)) + ")")

def busca(a, filas):
    pal = [raiz(p) for p in plano(a.palabras).split() if len(p) > 2]
    con = [(sum(2 * bool(p.search(plano(r["idea"]))) + bool(p.search(plano(r["hazlo"]))) for p in pal), r) for r in filas]
    con = sorted((x for x in con if x[0]), key=lambda x: (-x[0], -int(x[1]["valor"]), x[1]["id"]))
    if not con: print("Nada. Prueba con lo que se VE que pasa: abre, cae, llena, luz, papel, revela.")
    for _, r in con[:a.n]: pinta(r)

def categorias(filas):
    print(f"{len(filas)} ideas\n" + " " * 15 + "".join(f"{p:>11}" for p in PARA) + f"{'total':>8}")
    for h in HACE:
        g = [r for r in filas if r["hace"] == h]
        print(f"{h:<15}" + "".join(f"{sum(p in r['para'].split(',') for r in g):>11}" for p in PARA) + f"{len(g):>8}")
    print("\nMundos: " + ", ".join(f"{m} {n}" for m, n in sorted(Counter(r["mundo"] for r in filas).items())))

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(dest="orden", required=True)
def orden(nombre, n):
    x = s.add_parser(nombre); x.add_argument("--n", type=int, default=n); x.add_argument("--sin", default="")
    return x
m = orden("mezcla", 2); m.add_argument("--para", required=True); m.add_argument("--fuera", required=True); m.add_argument("--semilla", type=int)
l = orden("lista", 99); l.add_argument("--hace", choices=HACE, required=True)
b = orden("busca", 10); b.add_argument("palabras")
for x in (l, b): x.add_argument("--para"); x.add_argument("--fuera")
s.add_parser("categorias")
a = p.parse_args(); filas = lee()
if a.orden == "categorias": categorias(filas); sys.exit()
filas = filtra(a, filas)
if a.orden == "mezcla": mezcla(a, filas)
elif a.orden == "busca": busca(a, filas)
else: [pinta(r) for r in [r for r in filas if r["hace"] == a.hace][:a.n]]
