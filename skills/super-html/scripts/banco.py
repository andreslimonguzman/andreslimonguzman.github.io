#!/usr/bin/env python3
"""Reparte ideas del banco (datos/banco.tsv) sacadas de temas DISTINTOS al de la página.

  python3 scripts/banco.py mezcla --tema "comida y bebida" [--n 4] [--semilla 7] [--sin P0012,P0349]
  python3 scripts/banco.py busca "abrir esperar pesado" [--tema "servicios"] [--pieza control] [--n 15]
  python3 scripts/banco.py temas
"""
import argparse, csv, random, re, signal, unicodedata
from pathlib import Path

if hasattr(signal, "SIGPIPE"): signal.signal(signal.SIGPIPE, signal.SIG_DFL)

PAPELES = {
    "conductor: lo que se queda en pantalla": ["objeto", "narrativa"],
    "entrada: cómo se arma la primera pantalla": ["entrada", "composicion", "color_luz"],
    "transformación: qué cambia al avanzar": ["transformacion", "recorrido", "dato"],
    "control: qué mueve el visitante": ["control", "navegacion"],
    "piel: letra y material": ["letra", "textura"],
    "remate: sorpresa o cierre": ["cierre", "sorpresa", "sonido"],
}

# Categorías de galería que no dicen de qué mundo viene la idea: valen, pero pesan menos.
VAGOS = {"por estilo", "diseno web", "agencias", "otros"}
CAMBIA = re.compile(r"\b(se )?(convierte|transforma|vuelve|deforma|deshace|desarma|arma|rearma|construye|crece|abre|cierra|parte|rompe|llena|vacia|enciende|apaga|derrite|funde|revela|descubre|recalcula|desdobla|despliega|gira|cae|sube|baja|pasa de)n?\b")
FINAL = re.compile(r"\b(al final|al terminar|cierra con|pie de pagina|despedida|ultima pantalla)\b")

def lee():
    ruta = Path(__file__).resolve().parent.parent / "datos" / "banco.tsv"
    with open(ruta, encoding="utf-8", newline="") as f:
        filas = list(csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE))
    return [r for r in filas if r["valor"] != "0"]

def plano(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")

def raices(palabra):
    """abrir -> abr; mover -> mov, muev; asi encuentra la idea aunque el verbo venga conjugado."""
    p = re.sub(r"(ar|er|ir)se$", r"\1", palabra)
    if len(p) > 4 and p.endswith("s"): p = p[:-1]
    verbo = len(p) > 4 and re.search(r"(ar|er|ir)$", p)
    if verbo: p = p[:-2]
    elif len(p) > 4 and p[-1] in "aeo": p = p[:-1]
    r = {p}
    if verbo:
        for v, d in (("e", "ie"), ("o", "ue"), ("e", "i")):
            i = p.rfind(v)
            if i > 0: r.add(p[:i] + d + p[i + 1:])
    return re.compile(r"\b(" + "|".join(map(re.escape, r)) + ")")

def pinta(r):
    ojo = "  [movimiento supuesto]" if r["apoyo"] == "supuesto" else ""
    print(f"  {r['id']} ({'*' * int(r['valor'])}) {r['idea']}  <{r['tema']} · {r['pagina']}>{ojo}")

def mezcla(a, filas):
    temas = {plano(r["tema"]) for r in filas}
    if plano(a.tema) not in temas:
        print(f"Aviso: «{a.tema}» no es un tema del banco; no se excluye ninguno. Mira: banco.py temas")
    semilla = a.semilla if a.semilla is not None else random.randrange(10000)
    azar = random.Random(f"{plano(a.tema)}-{semilla}")  # el tema cuenta: misma semilla, otro reparto
    fuera = {x.strip() for x in a.sin.split(",") if x.strip()}
    libres = [r for r in filas if plano(r["tema"]) != plano(a.tema) and r["id"] not in fuera and r["valor"] != "1"]
    print(f"Semilla {semilla}. El anfitrión lo pone el tema de la página. De aquí salen de una a tres invitadas en total.")
    for papel, piezas in PAPELES.items():
        print("\n" + papel)
        cand, vistos = [r for r in libres if r["pieza"] in piezas], set()
        if papel.startswith("transf"): cand = [r for r in libres if r["pieza"] == "transformacion" or CAMBIA.search(plano(r["idea"]))]
        if papel.startswith("remate"): cand += [r for r in libres if r not in cand and FINAL.search(plano(r["idea"]))]
        for _ in range(a.n):
            op = [r for r in cand if r["tema"] not in vistos]
            if not op: break
            peso = [(4 if r["valor"] == "3" else 1) * (0.4 if r["apoyo"] == "supuesto" else 1)
                    * (0.4 if plano(r["tema"]) in VAGOS else 1) * (2 if CAMBIA.search(plano(r["idea"])) else 1) for r in op]
            r = azar.choices(op, peso)[0]
            vistos.add(r["tema"]); libres.remove(r); cand.remove(r); pinta(r)

def busca(a, filas):
    pal = [raices(p) for p in plano(a.palabras).split() if len(p) > 2]
    con = []
    for r in filas:
        if a.tema and plano(r["tema"]) == plano(a.tema): continue
        if a.pieza and r["pieza"] != a.pieza: continue
        t = plano(r["idea"]); n = sum(bool(p.search(t)) for p in pal)
        if n: con.append((n, int(r["valor"]), r))
    con.sort(key=lambda x: (-x[0], -x[1], x[2]["id"]))
    if not con: print("Nada. Prueba con lo que se VE que pasa: abre, cae, llena, luz, papel, espera, revela."); return
    print(f"{len(con)} ideas; se enseñan {min(a.n, len(con))}")
    for _, _, r in con[:a.n]: pinta(r)

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(dest="orden", required=True)
m = s.add_parser("mezcla"); m.add_argument("--tema", required=True); m.add_argument("--n", type=int, default=4)
m.add_argument("--semilla", type=int); m.add_argument("--sin", default="")
b = s.add_parser("busca"); b.add_argument("palabras"); b.add_argument("--pieza"); b.add_argument("--tema", help="el de tu página, para dejarlo fuera"); b.add_argument("--n", type=int, default=15)
s.add_parser("temas")
a = p.parse_args(); filas = lee()
if a.orden == "mezcla": mezcla(a, filas)
elif a.orden == "busca": busca(a, filas)
else: print(", ".join(sorted({r["tema"] for r in filas})))
