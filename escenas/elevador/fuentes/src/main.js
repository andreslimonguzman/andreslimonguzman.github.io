import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x) };
const sale = x => 1 - Math.pow(1 - cl(x), 3);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
let sem = 11; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;

const C = { rosa: '#d8557c', rosa2: '#b93d65', verde: '#1f6b5c', verde2: '#164f47', ocre: '#eeb03f', aqua: '#7cc4bd', coral: '#ee7350', crema: '#f6e6cb', madera: '#a8623a', madera2: '#7c4128', tinta: '#2c1530', laton: '#d9a441', azul: '#3d62b0', lila: '#b69ad6', rojo: '#d93a2f', blanco: '#fbf3e6', hoja: '#3f8a4b', acero: '#8d9aa5' };
const FH = 3, N = 6;

/* ---------- lienzo ---------- */
const lienzo = $('#lienzo');
let R;
try { R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' }) }
catch (e) { document.documentElement.classList.add('sin3d'); throw e }
document.documentElement.classList.add('con3d');
R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02;
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
const E = new T.Scene(); E.background = new T.Color(C.aqua);
const pm = new T.PMREMGenerator(R); E.environment = pm.fromScene(new RoomEnvironment(), .04).texture; E.environmentIntensity = .42;
const cam = new T.PerspectiveCamera(26, 1, .5, 160);
const cielo = new T.HemisphereLight('#fff4e0', '#b06a78', 1.15); E.add(cielo);
const sol = new T.DirectionalLight('#ffe2b8', 3.1); sol.castShadow = true; sol.shadow.bias = -.0006; sol.shadow.normalBias = .03;
E.add(sol, sol.target);

/* ---------- material con lámpara propia ---------- */
function mat(lamp = null, extra = {}) {
  const u = { uL: { value: lamp || new T.Vector3(0, -99, 0) }, uG: { value: 0 }, uC: { value: new T.Color('#ffb45e') } };
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .78, metalness: 0, ...extra }); m.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = 'varying vec3 vP;varying vec3 vNw;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(transformed,1.)).xyz;vNw=normalize(mat3(modelMatrix)*objectNormal);');
    s.fragmentShader = 'varying vec3 vP;varying vec3 vNw;uniform vec3 uL;uniform vec3 uC;uniform float uG;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nvec3 dL=uL-vP;float q=dot(dL,dL);float nl=max(dot(normalize(vNw),normalize(dL)),0.);totalEmissiveRadiance+=diffuseColor.rgb*uC*uG*(nl*2.6+.35)/(1.+q*.42);');
  };
  m.customProgramCacheKey = () => 'lamp'; return m;
}
const laton = new T.MeshStandardMaterial({ color: C.laton, metalness: 1, roughness: .27, envMapIntensity: 2.4 });
const acero = new T.MeshStandardMaterial({ color: '#aab4bd', metalness: 1, roughness: .36, envMapIntensity: 2 });

/* ---------- constructor de piezas ---------- */
class Obra {
  constructor() { this.g = [] }
  mete(g, c, x, y, z, r) {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv');
    if (r) g.rotateX(r[0] || 0), g.rotateY(r[1] || 0), g.rotateZ(r[2] || 0);
    g.translate(x, y, z); const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a[i * 3] = k.r, a[i * 3 + 1] = k.g, a[i * 3 + 2] = k.b;
    g.setAttribute('color', new T.BufferAttribute(a, 3)); this.g.push(g); return this
  }
  /* y es la base de la pieza */
  caja(x, y, z, w, h, d, c, r, b = .035) { b = Math.min(b, w / 2.2, h / 2.2, d / 2.2); return this.mete(b > .008 ? new RoundedBoxGeometry(w, h, d, 2, b) : new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, r) }
  tubo(x, y, z, a, b, h, c, r, n = 24) { return this.mete(new T.CylinderGeometry(a, b, h, n), c, x, y + h / 2, z, r) }
  bola(x, y, z, r, c, sy = 1) { const g = new T.SphereGeometry(r, 22, 16); g.scale(1, sy, 1); return this.mete(g, c, x, y, z) }
  aro(x, y, z, r, t, c, rot) { return this.mete(new T.TorusGeometry(r, t, 10, 40), c, x, y, z, rot) }
  mata(x, y, z, s, m = C.coral) { this.tubo(x, y, z, .16 * s, .11 * s, .26 * s, m); for (let i = 0; i < 9; i++) { const a = i * 2.4, k = .14 + .1 * (i % 3); const g = new T.SphereGeometry(.13 * s, 10, 8); g.scale(.55, 1.9, .3); g.rotateZ(-.7 - .2 * (i % 2)); g.rotateY(a); this.mete(g, i % 2 ? C.hoja : C.verde, x + Math.cos(a) * k * s, y + (.45 + .09 * (i % 4)) * s, z + Math.sin(-a) * k * s) } return this }
  malla(m, sombra = true) { const o = new T.Mesh(mergeGeometries(this.g), m); o.castShadow = sombra; o.receiveShadow = true; return o }
}

/* ---------- lo que se arma ---------- */
const arma = []; // {o, t, d, de:[x,y,z], giro}
function entra(o, t, d, de, giro = [0, 0, 0]) { o.userData = { p: o.position.clone(), t, d, de, giro }; arma.push(o); return o }

const cuartos = [];
const muebles = {
  '0a': b => { b[0].caja(.95, 0, .55, 1.5, .95, .6, C.verde).caja(.95, .95, .55, 1.6, .07, .72, C.crema); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) b[1].caja(.42 + i * .36, 1.35 + j * .3, .1, .31, .25, .14, j % 2 ? C.laton : C.ocre); b[2].mata(2.55, 0, .6, 1.7, C.azul) },
  '0b': b => { for (let i = 0; i < 5; i++) { const x = .4 + i * .52; b[0].tubo(x, 0, .8 + (i % 2) * .5, .19, .15, .5, [C.aqua, C.coral, C.crema, C.azul, C.ocre][i]); for (let k = 0; k < 7; k++) b[1].bola(x + Math.cos(k) * .15, .7 + .1 * (k % 3), .8 + (i % 2) * .5 + Math.sin(k) * .15, .1, [C.rojo, C.ocre, C.rosa, C.blanco, C.lila][(i + k % 2) % 5]) } b[2].caja(1.5, 1.95, .5, 2.6, .5, .08, C.verde2) },
  '1a': b => { b[0].caja(1.1, 0, .4, 1.9, .88, .62, C.aqua).caja(1.1, .88, .4, 2, .07, .7, C.blanco).tubo(.65, .95, .4, .17, .17, .2, C.rojo).tubo(1.4, .95, .4, .2, .16, .12, C.laton); b[1].caja(1.1, 1.72, .22, 1.9, .55, .36, C.verde); b[2].tubo(2.3, 0, 1.75, .06, .2, .7, C.madera2).tubo(2.3, .7, 1.75, .55, .55, .06, C.crema).bola(2.2, .84, 1.7, .1, C.rojo).bola(2.42, .83, 1.8, .09, C.ocre) },
  '1b': b => { b[0].caja(1.45, .28, .85, 1.5, .28, 2, C.blanco).caja(1.45, 0, .85, 1.6, .28, 2.1, C.madera).caja(1.45, .52, 1.2, 1.56, .12, 1.35, C.rosa).caja(1.45, 0, -.05, 1.7, 1.15, .1, C.madera2); b[1].caja(1.12, .56, .22, .55, .16, .36, C.crema).caja(1.78, .56, .22, .55, .16, .36, C.crema); b[2].tubo(2.7, 0, .4, .2, .2, .5, C.ocre).tubo(2.7, .5, .4, .04, .1, .3, C.laton).tubo(2.7, .75, .4, .11, .2, .26, C.crema) },
  '2a': b => { b[0].caja(1.25, 0, .55, 1.6, 1.15, .5, C.tinta).caja(1.25, .66, .95, 1.55, .1, .36, C.tinta).caja(1.25, .76, .97, 1.4, .025, .24, C.blanco); for (let i = 0; i < 10; i++) b[0].caja(.62 + i * .14, .78, .9, .05, .03, .14, C.tinta, null, .005); b[1].tubo(1.25, .42, 1.55, .26, .26, .09, C.rojo).tubo(1.25, 0, 1.55, .04, .16, .42, C.laton); b[2].caja(.8, 1.75, .06, .5, .62, .06, C.ocre).caja(1.55, 1.62, .06, .62, .8, .06, C.coral).mata(2.65, 0, .55, 1.3, C.crema) },
  '2b': b => { b[0].caja(1.45, 0, .3, 2.4, 2.15, .4, C.madera2); for (let j = 0; j < 4; j++) { b[0].caja(1.45, .14 + j * .5, .38, 2.2, .4, .3, '#5a2c1d', null, .01); let x = .45; while (x < 2.4) { const w = .06 + az() * .08; b[1].caja(x + w / 2, .15 + j * .5, .44, w, .24 + az() * .13, .26, [C.rojo, C.crema, C.ocre, C.aqua, C.azul, C.rosa][az() * 6 | 0], null, .01); x += w + .012 } } b[2].caja(1.6, 0, 1.7, .9, .42, .8, C.ocre, null, .1).caja(1.6, .3, 1.36, .9, .72, .22, C.ocre, null, .09) },
  '3a': b => { b[0].caja(1.4, 0, .75, 2, .42, .85, C.coral, null, .1).caja(1.4, .3, .4, 2, .72, .26, C.coral, null, .1).caja(.45, .3, .8, .24, .35, .85, C.coral, null, .1).caja(2.35, .3, .8, .24, .35, .85, C.coral, null, .1); b[1].caja(.95, .43, .7, .42, .4, .16, C.ocre, [-.25, 0, .1], .07).caja(1.85, .43, .7, .42, .4, .16, C.crema, [-.25, 0, -.12], .07); b[2].tubo(1.4, .3, 1.85, .5, .5, .06, C.madera2).tubo(1.4, 0, 1.85, .05, .26, .3, C.laton) },
  '3b': b => { b[0].caja(1.3, .75, .6, 1.9, .08, .75, C.madera); for (const x of [.45, 2.15]) b[0].caja(x, 0, .6, .09, .75, .6, C.tinta); b[1].caja(1.2, .83, .6, .7, .1, .26, C.tinta).caja(1.42, .93, .6, .18, .28, .2, C.tinta).caja(1.12, 1.17, .6, .76, .15, .2, C.tinta).tubo(.76, .93, .6, .05, .05, .24, C.laton); b[2].caja(2.05, .83, .7, .5, .05, .5, C.rosa).caja(2.05, .88, .7, .46, .05, .46, C.aqua).caja(2.62, 0, 1.4, .5, .8, .5, C.lila, null, .2) },
  '4a': b => { b[0].mete((() => { const g = new T.CapsuleGeometry(.45, 1.05, 10, 24); g.rotateZ(Math.PI / 2); g.scale(1, .75, 1); return g })(), C.blanco, 1.3, .52, .9).tubo(.75, 0, .9, .05, .08, .25, C.laton).tubo(1.85, 0, .9, .05, .08, .25, C.laton); for (let i = 0; i < 9; i++) b[1].bola(.75 + i * .14, .92 + .05 * (i % 2), .9 + .14 * Math.sin(i * 2), .13, '#ffffff'); b[2].tubo(2.55, 0, .5, .22, .16, .4, C.madera).mata(2.55, .3, .5, 1.5, C.verde) },
  '4b': b => { for (let i = 0; i < 3; i++) b[i % 3].mata(.55 + i * .95, 0, .6 + .5 * (i % 2), 1.5 + .4 * (i % 2), [C.coral, C.azul, C.crema][i]); b[1].caja(1.5, 1.7, .25, 2.5, .06, .35, C.madera); for (let i = 0; i < 4; i++) b[2].mata(.5 + i * .66, 1.76, .25, .75, [C.crema, C.rosa, C.ocre, C.aqua][i]) },
  '5a': b => { b[0].caja(1.5, .75, .9, 1.15, 1.25, .07, C.blanco, [-.14, 0, 0]).caja(1.05, 0, .95, .07, 2.1, .07, C.madera, [0, 0, -.07]).caja(1.95, 0, .95, .07, 2.1, .07, C.madera, [0, 0, .07]); b[1].tubo(1.32, 1.3, 1, .26, .26, .03, C.rojo, [Math.PI / 2 - .14, 0, 0]).caja(1.72, 1, 1, .4, .55, .03, C.azul, [-.14, 0, 0], .01).caja(1.5, .92, 1.03, .85, .12, .03, C.ocre, [-.14, 0, 0], .01); b[2].tubo(2.6, 0, 1.2, .19, .19, .5, C.madera2).tubo(2.52, .5, 1.2, .06, .05, .2, C.coral).tubo(2.68, .5, 1.2, .06, .05, .15, C.aqua) },
  '5b': b => { b[0].tubo(1.5, 0, 1.1, .08, .3, .72, C.tinta).tubo(1.5, .72, 1.1, .85, .85, .07, C.madera); for (let i = 0; i < 3; i++) { const a = 1 + i * 2.1, x = 1.5 + Math.cos(a) * 1.05, z = 1.1 + Math.sin(a) * .85; b[1].tubo(x, .4, z, .24, .24, .07, [C.rojo, C.ocre, C.aqua][i]).tubo(x, 0, z, .04, .15, .4, C.laton) } b[2].tubo(1.3, .79, 1.1, .17, .2, .05, C.blanco).tubo(1.75, .79, 1, .09, .07, .28, C.verde).bola(1.75, 1.15, 1, .13, C.rosa) }
};
const muros = { '0a': C.crema, '0b': C.ocre, '1a': C.ocre, '1b': C.azul, '2a': C.aqua, '2b': C.rosa, '3a': C.verde, '3b': C.crema, '4a': C.rosa, '4b': C.aqua, '5a': C.lila, '5b': C.coral };
const X0 = 1.36, RW = 3.12, RD = 2.9;
for (let f = 0; f < N; f++) for (const [j, l] of ['a', 'b'].entries()) {
  const k = f + l, x = X0 + j * (RW + .14), y = f * FH;
  const lamp = new T.Vector3(x + RW / 2, y + 2.15, .1), m = mat(lamp); m.u.pr = .15 + az() * .6; cuartos.push(m);
  const s = new Obra();
  s.caja(RW / 2, -.24, 0, RW + .14, .24, RD, C.blanco, null, .015).caja(RW / 2, 0, -RD / 2 + .06, RW + .14, FH - .24, .12, muros[k], null, .01);
  s.caja(RW + .03, 0, 0, .13, FH - .24, RD, muros[k], null, .01);
  if (f == 0) for (let a = 0; a < 6; a++) for (let c = 0; c < 6; c++) (a + c) % 2 && s.caja((a + .5) * RW / 6, -.005, -RD / 2 + .12 + (c + .5) * .46, RW / 6, .02, .46, C.tinta, null, 0);
  else s.caja(RW / 2, 0, .1, RW - .2, .025, RD - .5, f % 2 ? C.madera : '#c98a56', null, .005);
  s.tubo(RW / 2, 2.35, .1, .012, .012, .42, C.tinta).tubo(RW / 2, 2.14, .1, .07, .24, .22, [C.ocre, C.coral, C.blanco][f % 3]).bola(RW / 2, 2.13, .1, .08, '#fff6dd');
  s.caja(RW / 2, 0, -RD / 2 + .14, RW - .1, .12, .05, C.blanco, null, .01);
  const o = s.malla(m); o.position.set(x, y, 0); E.add(o);
  entra(o, .92 + (5 - f) * .1 + j * .06, .6, [16 + j * 5, 0, 0]);
  const b = [new Obra, new Obra, new Obra]; muebles[k](b);
  b.forEach((q, i) => { if (!q.g.length) return; const p = q.malla(m); p.position.set(x, y + .02, -RD / 2 + .22); E.add(p); entra(p, 1.3 + (5 - f) * .1 + j * .06 + i * .09, .5, [0, 7 + i * 2, 3], [.5 - i * .5, .8 * (i - 1), .4]) })
}

/* ---------- azotea, banqueta, cubo ---------- */
const mCiudad = mat(new T.Vector3(6.2, 20.3, .8)); cuartos.push(mCiudad); mCiudad.u.pr = .3;
{ const w = 2 * (RW + .14);
  let b = new Obra().caja(w / 2, -.24, 0, w + .2, .34, RD + .2, C.crema, null, .02).caja(w / 2, .1, -1.45, w + .2, .4, .14, C.rosa).caja(w + .02, .1, 0, .14, .4, RD + .1, C.rosa);
  let o = b.malla(mCiudad); o.position.set(X0 - .07, 18, 0); E.add(o); entra(o, 1.15, .5, [0, 9, 0]);
  b = new Obra(); for (const [x, z] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) b.caja(x, 0, z, .1, .9, .1, C.madera2); b.tubo(0, .9, 0, .75, .78, 1.05, C.tinta, null, 36).tubo(0, 1.95, 0, .3, .75, .28, C.tinta, null, 36).tubo(0, 2.23, 0, .26, .26, .08, C.tinta);
  for (let i = 0; i < 3; i++) b.aro(0, 1.12 + i * .3, 0, .775, .025, '#45304a', [Math.PI / 2, 0, 0]); o = b.malla(mCiudad); o.position.set(6.6, 18.1, -.4); E.add(o); entra(o, 2.2, .45, [0, 8, 0], [0, 1, .3]);
  b = new Obra().caja(0, 0, 0, .07, 1.7, .07, C.madera2).caja(2.5, 0, 0, .07, 1.7, .07, C.madera2).tubo(1.25, 1.6, 0, .01, .01, 2.5, C.tinta, null, 6); b.g.pop(); b.caja(1.25, 1.6, 0, 2.5, .015, .015, C.tinta, null, 0);
  [C.blanco, C.rojo, C.ocre, C.azul].forEach((c, i) => b.caja(.38 + i * .58, .75 + .12 * (i % 2), 0, .48, .86 - .12 * (i % 2), .03, c, [.06 * (i % 2 ? 1 : -1), 0, 0], .01)); o = b.malla(mCiudad); o.position.set(3.5, 18.1, -1.1); E.add(o); entra(o, 2.3, .4, [0, 7, 0], [0, -.6, 0]);
  b = new Obra().caja(3, -.7, .6, 15, .5, 7.4, C.verde, null, .05).caja(3, -.24, .5, 13.6, .2, 6, '#e9c9a4', null, .03); for (let i = 0; i < 8; i++) b.caja(-3 + i * 1.7, -.05, .5, .03, .02, 6, '#cfa67e', null, 0);
  o = b.malla(mCiudad); E.add(o); entra(o, 1.45, .5, [0, -9, 0]);
  [[-3.3, -1.3, 1.25, C.hoja], [8.7, 1.6, 1.5, C.verde], [9.1, -1.3, 1.1, C.hoja]].forEach(([x, z, s, c], i) => { const b = new Obra().tubo(0, 0, 0, .09, .14, 1.7 * s, C.madera2).bola(0, 2 * s, 0, .8 * s, c, 1.1).bola(.4 * s, 1.7 * s, .3, .5 * s, c).bola(-.42 * s, 1.85 * s, .1, .5 * s, c); const o = b.malla(mCiudad); o.position.set(x, -.04, z); E.add(o); o.userData.arbol = 1; entra(o, 1.75 + i * .12, .5, [0, -6, 0]); arma.at(-1).userData.arbol = 1 });
}
const mCubo = mat(new T.Vector3(0, 21.3, .3)); cuartos.push(mCubo); mCubo.u.pr = .05;
for (let f = 0; f < N; f++) {
  const b = new Obra(); for (const x of [-1.24, 1.2]) for (const z of [-1.42, 1.32]) if (!(x > 0 && z > 0)) b.caja(x, -.12, z, .12, FH, .12, C.verde2, null, .015);
  b.caja(-.02, -.18, -1.42, 2.5, .13, .13, C.verde2, null, .015).caja(-1.24, -.18, -.05, .13, .13, 2.8, C.verde2, null, .015).caja(-.02, -.18, 1.32, 2.5, .1, .1, C.verde2, null, .015);
  for (const s of [1, -1]) b.caja(-1.24, FH / 2 - .15, -.05, .04, .05, 3.85, C.verde2, [s * .81, 0, 0], .01);
  b.caja(-1.12, -.12, -.35, .06, FH, .1, C.acero, null, .01).caja(1.1, -.12, -.35, .05, FH, .1, C.acero, null, .01);
  const o = b.malla(mCubo); o.position.y = f * FH; E.add(o); entra(o, .9 + (5 - f) * .09, .5, [-9 - f, 0, 0]);
}

/* ---------- la cabina ---------- */
const cabina = new T.Group(); E.add(cabina);
const mCab = mat(new T.Vector3(), { roughness: .5 });
{ const b = new Obra();
  b.caja(0, -.2, 0, 2.08, .2, 2.2, C.madera2).caja(0, 0, 0, 2, .02, 2.1, C.crema, null, 0);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) (i + j) % 2 && b.caja(-.83 + i * .333, .012, -.85 + j * .34, .333, .012, .34, C.rojo, null, 0);
  b.caja(0, 0, -1.05, 2.08, 2.4, .08, C.madera); for (let i = 0; i < 3; i++) b.caja(-.65 + i * .65, .12, -.99, .56, .85, .05, C.madera2).caja(-.65 + i * .65, 1.12, -.99, .56, 1.12, .05, i == 1 ? C.aqua : C.madera2);
  b.caja(-1.02, 0, 0, .06, .95, 2.1, C.madera); b.caja(0, 2.4, 0, 2.16, .16, 2.24, C.verde).caja(0, 2.56, 0, 1.5, .1, 1.5, C.verde2);
  cabina.add(b.malla(mCab));
  const l = new Obra(); for (const x of [-1, 1]) for (const z of [-1, 1.04]) l.tubo(x, 0, z, .035, .035, 2.4, '#fff'); for (const y of [.98, 1.02]) l.caja(0, y, -.93, 1.9, .035, .05, '#fff'); l.caja(-.98, .98, 0, .05, .05, 2.05, '#fff').caja(0, -.03, 1.1, 2.1, .05, .06, '#fff').caja(1.05, -.03, 0, .05, .05, 2.2, '#fff').tubo(0, 2.3, 0, .32, .36, .08, '#fff').caja(0, 2.6, -.0, .5, .3, .2, '#fff'); cabina.add(l.malla(laton)); }
const foco = new T.Mesh(new T.SphereGeometry(.2, 24, 12), new T.MeshBasicMaterial({ color: '#fff3cf' })); foco.scale.y = .5; foco.position.y = 2.28; cabina.add(foco);
{ const b = new Obra().caja(-.45, .03, -.3, .85, .58, .34, C.azul, [0, .35, 0], .07).caja(-.45, .62, -.3, .3, .05, .05, C.laton, [0, .35, 0]).caja(-.62, .04, -.24, .07, .58, .36, C.ocre, [0, .35, 0], .01).caja(-.24, .04, -.38, .07, .58, .36, C.ocre, [0, .35, 0], .01); cabina.add(b.malla(mCab)) }
const globo = new T.Group(); { const g = new T.SphereGeometry(.34, 32, 24); g.scale(1, 1.18, 1); const o = new T.Mesh(g, new T.MeshPhysicalMaterial({ color: C.rojo, roughness: .22, clearcoat: 1, clearcoatRoughness: .15 })); o.position.y = 1.05; o.castShadow = true; const n = new T.Mesh(new T.ConeGeometry(.06, .09, 12), o.material); n.position.y = .63; const h = new T.Mesh(new T.CylinderGeometry(.007, .007, .62, 5), new T.MeshBasicMaterial({ color: C.crema })); h.position.y = .3; globo.add(o, n, h); globo.position.set(-.4, .66, -.3); cabina.add(globo) }

/* cables, contrapeso */
const cables = []; for (const z of [0, -1.3]) for (const x of [-.12, 0, .12]) { const o = new T.Mesh(new T.CylinderGeometry(.022, .022, 1, 8), acero); o.position.set(x, 0, z); o.castShadow = true; E.add(o); cables.push(o) }
const peso = new Obra().caja(0, 0, 0, 1.5, 1.8, .18, C.tinta).caja(0, .3, .03, 1.3, .3, .18, C.ocre).caja(0, .8, .03, 1.3, .3, .18, C.ocre).caja(0, 1.3, .03, 1.3, .3, .18, C.ocre).malla(mCubo); peso.position.set(0, 0, -1.3); E.add(peso);

/* ---------- la máquina ---------- */
const YM = 19.35, maq = new T.Group(); maq.position.set(0, YM, -.65); E.add(maq);
const pieza = (o, ex) => { o.userData.ex = ex; maq.add(o); return o };
function rueda(r, h, c, mm, ran = 0) { const p = [[.0, -h / 2], [r, -h / 2]]; if (ran) { for (let i = 0; i < ran; i++) { const a = -h / 2 + h * (i + .2) / ran, d = h / ran; p.push([r, a], [r - .07, a + d * .3], [r, a + d * .6]) } } p.push([r, h / 2], [0, h / 2]); const g = new T.LatheGeometry(p.map(q => new T.Vector2(...q)), 56); g.rotateZ(Math.PI / 2); g.computeVertexNormals(); const o = new T.Mesh(g, mm); o.castShadow = o.receiveShadow = true; return o }
const verdeM = new T.MeshStandardMaterial({ color: C.verde, roughness: .42, metalness: .15 }), rojoM = new T.MeshStandardMaterial({ color: C.rojo, roughness: .4 }), tintaM = new T.MeshStandardMaterial({ color: C.tinta, roughness: .5 });
const polea = pieza(new T.Group(), [-.35, .35, .3]); polea.add(rueda(.65, .52, 0, laton, 3)); { for (const s of [-1, 1]) { const d = rueda(.5, .02, 0, verdeM); d.position.x = s * .27; polea.add(d); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, h = new T.Mesh(new T.CylinderGeometry(.085, .085, .03, 20).rotateZ(Math.PI / 2), tintaM); h.position.set(s * .285, Math.cos(a) * .32, Math.sin(a) * .32); polea.add(h) } } }
const eje = pieza(rueda(.09, 3.1, 0, acero), [.6, 0, 0]); eje.position.x = .7; eje.userData.b = eje.position.clone();
const soporte = pieza(new Obra().caja(0, -.95, 0, .2, 1.05, .6, C.verde2).tubo(0, -.12, 0, .2, .2, .24, C.laton, [0, 0, Math.PI / 2]).malla(mCubo), [-.75, 0, .2]); soporte.position.x = -.52;
const tambor = pieza(rueda(.46, .34, 0, acero), [1.05, 0, .1]); tambor.position.x = .68;
const zap1 = pieza(new T.Mesh(new T.TorusGeometry(.52, .075, 12, 32, 2.3).rotateZ(Math.PI / 2 - 1.15).rotateY(Math.PI / 2), rojoM), [1.05, .75, .1]), zap2 = pieza(new T.Mesh(new T.TorusGeometry(.52, .075, 12, 32, 2.3).rotateZ(-Math.PI / 2 - 1.15).rotateY(Math.PI / 2), rojoM), [1.05, -.65, .1]); zap1.position.x = zap2.position.x = .68; zap1.castShadow = zap2.castShadow = true;
const motor = pieza(new T.Group(), [2.35, 0, .1]); motor.position.x = 1.75; { const c = rueda(.56, 1.25, 0, verdeM); motor.add(c); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, f = new T.Mesh(new T.BoxGeometry(1.05, .09, .03), verdeM); f.position.set(0, Math.cos(a) * .6, Math.sin(a) * .6); f.rotation.x = a; f.castShadow = true; motor.add(f) } const t = rueda(.5, .16, 0, laton); t.position.x = .7; motor.add(t); motor.add(new Obra().caja(0, .56, 0, .5, .24, .4, C.ocre).caja(0, -.95, 0, .9, .42, .9, C.verde2).malla(mCubo)) }
const base = pieza(new Obra().caja(.65, -1.2, .1, 4.1, .24, 1.7, C.madera2).caja(.65, -.98, -.35, 4, .1, .16, C.tinta).caja(.65, -.98, .4, 4, .1, .16, C.tinta).malla(mCubo), [.6, -.75, 0]);
for (const o of maq.children) o.userData.b = o.position.clone();
const caseta = new T.Group(); E.add(caseta); const ct = [];
{ const w = 4.5, h = 2.5, p = (b, d, r) => { const o = b.malla(mCubo); o.userData = { d, r }; caseta.add(o); ct.push(o) };
  p(new Obra().caja(0, 0, 0, w, h, .14, C.ocre), [0, 2, -9], [-1.2, 0, 0]); ct[0].position.set(.65, 18.25, -1.75);
  p(new Obra().caja(0, 0, 0, w + .3, .2, 3.4, C.rosa).caja(0, .2, 0, w - .1, .08, 3, C.crema), [2, 8, 0], [.2, 0, -.4]); ct[1].position.set(.65, 20.75, -.15);
  p(new Obra().caja(-1.55, 0, 0, 1.4, h, .14, C.ocre).caja(1.55, 0, 0, 1.4, h, .14, C.ocre).caja(0, 1.85, 0, 1.75, .65, .14, C.ocre).caja(0, 0, 0, 1.7, .5, .14, C.ocre).caja(0, .5, 0, 1.7, .07, .2, C.blanco), [-3, -2, 9], [1.3, 0, 0]); ct[2].position.set(.65, 18.25, 1.45);
  p(new Obra().caja(0, 0, 0, .14, h, 3.1, C.ocre), [-9, 1, 0], [0, 0, 1.2]); ct[3].position.set(-1.55, 18.25, -.15);
  p(new Obra().caja(0, 0, 0, .14, h, 3.1, C.ocre), [9, 1, 0], [0, 0, -1.2]); ct[4].position.set(2.85, 18.25, -.15);
  ct.forEach((o, i) => { o.userData.b = o.position.clone(); o.userData.i = i }) }

/* ---------- portada: muro, marco, reja, reloj ---------- */
const frente = new T.Group(); E.add(frente); const losas = [], mMuro = mat(new T.Vector3(-2.35, 17.55, 3)); mMuro.u.uG.value = 0;
{ const xs = [-10, -7, -4.6, -2.7, -1.12, 1.12, 2.7, 4.6, 7, 10], ys = [9.5, 12, 15, 17.5, 19.2, 22], z = 1.75;
  for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) { if (i == 4 && j == 2) continue;
    const w = xs[i + 1] - xs[i], h = ys[j + 1] - ys[j], b = new Obra(); b.caja(0, -h / 2, 0, w, h, .2, j < 2 ? C.verde2 : '#b8325f', null, 0);
    if (j == 2) { b.caja(0, -h / 2, .11, w, .95, .05, C.verde, null, 0).caja(0, -h / 2 + .95, .13, w, .07, .1, C.ocre, null, 0); const n = Math.round(w / .4); for (let k = 0; k < n; k++) b.caja(-w / 2 + (k + .5) * w / n, -h / 2 + .1, .14, w / n - .06, .76, .035, C.verde2, null, .012) }
    const o = b.malla(mMuro); o.position.set((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, z); const lado = o.position.x < 0 ? -1 : 1; o.userData = { b: o.position.clone(), t: 1 + .05 * Math.abs(i - 4) + .04 * j + az() * .12, d: [lado * (7 + az() * 9), (j - 2) * 5 + az() * 3 - 1, 7 + az() * 5], r: [az() * 2 - 1, lado * 1.4, az() * 1.6 - .8] }; frente.add(o); losas.push(o) }
  const piso = new Obra(); piso.caja(0, -.32, 0, 20, .32, 2.6, C.crema, null, 0); for (let i = 0; i < 34; i++) for (let k = 0; k < 4; k++) (i + k) % 2 && piso.caja(-9.9 + i * .6, 0, -.98 + k * .64, .6, .012, .64, C.verde2, null, 0); piso.caja(0, -.05, 1.32, 20, .08, .06, C.ocre, null, 0);
  const o = piso.malla(mMuro); o.position.set(0, 15, 3.12); o.userData = { b: o.position.clone(), t: 1, d: [0, -13, 4], r: [.7, 0, 0] }; frente.add(o); losas.push(o) }
{ const b = new Obra().caja(0, -.6, -2.9, 5, 5, .1, C.ocre).caja(-1.45, -.6, -1.4, .1, 5, 3, C.ocre).caja(1.45, -.6, -1.4, .1, 5, 3, C.ocre), o = b.malla(mMuro); o.position.set(0, 15, 1.62); o.userData = { b: o.position.clone(), t: .95, d: [0, 16, -3], r: [0, 0, .3] }; frente.add(o); losas.push(o) }
const marco = new T.Group(); marco.position.set(0, 15, 1.9); frente.add(marco);
{ const b = new Obra(); for (const s of [-1, 1]) b.caja(s * 1.2, 0, 0, .2, 2.62, .16, '#fff', null, .03).caja(s * 1.38, 0, -.03, .08, 2.72, .1, '#fff', null, .02); b.caja(0, 2.5, 0, 2.6, .2, .16, '#fff', null, .03).caja(0, 2.72, -.03, 2.86, .08, .1, '#fff', null, .02).caja(0, -.02, .05, 2.3, .05, .24, '#fff'); marco.add(b.malla(laton));
  const c = document.createElement('canvas'); c.width = 1024; c.height = 560; marco.userData.c = c;
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; marco.userData.tx = tx;
  const cara = new T.Mesh(new T.CircleGeometry(.84, 64, 0, Math.PI), new T.MeshStandardMaterial({ map: tx, roughness: .4 })); const uv = cara.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, (uv.getY(i) - .5) * 2 * (512 / 560) + 48 / 560); cara.position.set(0, 2.94, .05); marco.add(cara);
  const a = new T.Mesh(new T.TorusGeometry(.88, .055, 14, 64, Math.PI), laton); a.position.set(0, 2.94, .05); a.castShadow = true; marco.add(a);
  const n = new T.Mesh(new Obra().caja(0, -.05, 0, .035, .72, .025, C.rojo, null, .01).g[0], new T.MeshStandardMaterial({ color: C.rojo, roughness: .4 })); n.position.set(0, 2.98, .12); marco.add(n); marco.userData.n = n; const k = new T.Mesh(new T.SphereGeometry(.075, 20, 14), laton); k.position.copy(n.position); marco.add(k);
  const p = new Obra().caja(1.92, 1.12, .0, .3, .56, .05, '#fff'); marco.add(p.malla(laton)); const bt = new T.Mesh(new T.CylinderGeometry(.075, .075, .05, 28).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd77a' })); bt.position.set(1.92, 1.48, .04); marco.add(bt); const b2 = new T.Mesh(bt.geometry, tintaM); b2.position.set(1.92, 1.28, .04); marco.add(b2);
  marco.userData.b = marco.position.clone() }
function pintaReloj() { const c = marco.userData.c, x = c.getContext('2d'), q = 512; x.fillStyle = C.blanco; x.fillRect(0, 0, 1024, 560); x.translate(512, q); x.fillStyle = x.strokeStyle = C.tinta; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < 6; i++) { const a = Math.PI - (i + .5) * Math.PI / 6; x.font = '700 122px Bodoni'; x.fillText(i ? i : 'PB', Math.cos(a) * 372, -Math.sin(a) * 372 + 8) } x.lineWidth = 5; for (let i = 0; i <= 30; i++) { const a = i * Math.PI / 30, r = i % 5 ? 482 : 460; x.beginPath(); x.moveTo(Math.cos(a) * r, -Math.sin(a) * r); x.lineTo(Math.cos(a) * 502, -Math.sin(a) * 502); x.stroke() } x.setTransform(1, 0, 0, 1, 0, 0); marco.userData.tx.needsUpdate = true }

/* reja de tijera: el largo de cada tira no cambia, por eso sube y baja al cerrarse */
const NB = 9, FI = 4, gB = new T.InstancedMesh(new RoundedBoxGeometry(.034, 1, .03, 2, .01), laton, NB + 1), gT = new T.InstancedMesh(new RoundedBoxGeometry(1, .026, .014, 1, .005), laton, NB * FI * 2); gB.castShadow = gT.castShadow = true; gB.frustumCulled = gT.frustumCulled = false;
const reja = new T.Group(); reja.add(gB, gT); reja.position.set(0, 0, -.06); marco.add(reja); const M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), S3 = new T.Vector3(), EJZ = new T.Vector3(0, 0, 1);
function ponReja(ab, intro) { const w = mix(2.2, .42, ab), s = w / NB, L = .44, h = Math.sqrt(L * L - s * s), alto = 2.44;
  for (let i = 0; i <= NB; i++) { const k = sale((intro - i * .05) / .5); V.set(-1.1 + i * s, alto / 2 + .02 + (1 - k) * 3.2, 0); S3.set(1, alto, 1); gB.setMatrixAt(i, M.compose(V, Q.identity(), S3)) }
  let n = 0; for (let f = 0; f < FI; f++) for (let i = 0; i < NB; i++) for (const d of [1, -1]) { const k = sale((intro - .45 - i * .03 - f * .05) / .45); V.set(-1.1 + (i + .5) * s, .42 + f * .56, d * .017); Q.setFromAxisAngle(EJZ, d * Math.atan2(h, s) * k + (1 - k) * Math.PI / 2); S3.set(L * Math.max(k, .001), 1, 1); gT.setMatrixAt(n++, M.compose(V, Q, S3)) } Q.identity(); gB.instanceMatrix.needsUpdate = gT.instanceMatrix.needsUpdate = true }

/* ---------- guion ---------- */
const FIN = 13.6;
// u, x,y,z, alto visible (compu), ancho visible (cel), giro, altura, corrimiento compu x, cel y
const tomas = [
  [0, 0, 16.75, 1.8, 4.7, 3.55, 0, 5, .23, -.10], [.85, 0, 16.5, .6, 3.9, 3.0, 0, 3, .2, -.08], [1.05, 0, 16.5, .6, 4.1, 3.2, -4, 4, .2, 0],
  [2.35, 3, 9.9, 0, 28, 15.5, -26, 9, .2, .145], [2.85, 3, 9.9, 0, 27.500, 15, -19, 9, .2, .15],
  [3.6, .9, 16.1, 0, 6.6, 4.9, -17, 7, .13, .17], [4.4, .9, 13.3, 0, 6.4, 4.8, -13, 6, .13, .17], [5.4, .9, 10.2, 0, 6.2, 4.7, -18, 7, .15, .17], [6.4, .75, 4.1, .2, 5.2, 4.1, -10, 7, .22, .17], [6.75, .75, 4.1, .2, 5.2, 4.1, -10, 7, .22, .17],
  [7.75, .7, 19.7, 0, 6.6, 6.2, -30, 10, .16, .16], [8.4, 1.3, 19.5, 0, 7, 7.2, -33, 13, .21, .16], [9.35, 1.3, 19.5, 0, 6.8, 7.1, -22, 12, .21, .16],
  [10.2, .95, 4.05, .2, 4.9, 3.9, -10, 7, .22, .17], [11.9, .95, 4.05, .2, 4.7, 3.7, -7, 6, .22, .17], [12.9, 3, 9.6, 0, 28, 15.5, 22, 7, .2, .145], [FIN, 3, 9.900, 0, 27, 15, 14, 7, .2, .145]];
function toma(u) { let i = 0; while (i < tomas.length - 2 && u > tomas[i + 1][0]) i++; const a = tomas[i], b = tomas[i + 1], t = ss(a[0], b[0], u); return a.map((v, k) => (k == 4 || k == 5) ? Math.exp(mix(Math.log(v), Math.log(b[k]), t)) : mix(v, b[k], t)) }
const cielos = [[0, '#8ccbc2'], [2.85, '#8ccbc2'], [4, '#f3bb52'], [6.6, '#f08a62'], [8, '#8fc9d6'], [9.6, '#8fc9d6'], [10.6, '#f2a9a0'], [11.9, '#e98a86'], [12.9, '#3a2a63']].map(([u, c]) => [u, new T.Color(c)]), kC = new T.Color();
function color(u) { let i = 0; while (i < cielos.length - 2 && u > cielos[i + 1][0]) i++; return kC.copy(cielos[i][1]).lerp(cielos[i + 1][1], ss(cielos[i][0], cielos[i + 1][0], u)) }
const FALLA = -.44; let nivel = FALLA, vN = 0, jala = false, meta = FALLA, soltada = false, llamado = 0, abierta = 0, golpe = 0;
function piso(u) { let y;
  if (u < 3.95) y = 15 - .22 * (1 - ss(.9, 2, u));
  else if (u < 4.6) y = mix(15, 12, ss(3.95, 4.6, u));
  else if (u < 5.5) { const t = (u - 4.6) / .9, k = Math.floor(t * 4), r = t * 4 - k; y = mix(12, 9, (k + Math.pow(ss(.35, 1, r), 3)) / 4) }
  else if (u < 6.35) y = mix(9, 3 + FALLA, ss(5.5, 6.35, u)); else y = 3 + (u > 9.6 ? nivel : FALLA); return y }

/* ---------- textos ---------- */
const textos = $$('[data-a]').map(e => ({ e, a: +e.dataset.a, b: +e.dataset.b }));
const etiq = $$('[data-p]').map(e => ({ e, o: { polea, freno: zap1, motor, cables: null }[e.dataset.p], q: e.dataset.p }));
const caja = $('#bloque'), aguja = $('#aguja'), palanca = $('#palanca'), dicho = $('#dicho'), raiz = document.documentElement;
let W, H, port, dpr;
function mide() { W = innerWidth; H = lienzo.clientHeight || innerHeight; port = W / H < .85; dpr = Math.min(devicePixelRatio, port ? 2 : 1.5) * baja; R.setPixelRatio(dpr); R.setSize(W, H, false); cam.aspect = W / H; const s = port ? 1024 : 2048; if (sol.shadow.mapSize.x != s) { sol.shadow.mapSize.set(s, s); sol.shadow.map?.dispose(); sol.shadow.map = null } sucio = 3 }
let baja = 1, lentos = 0, sucio = 3, u = 0, uM = 0, t0 = performance.now(), ant = t0, intro = quieto ? 9 : 0, ab = 0, gx = 0, gv = 0, gy = 0, yA = 15, vA = 0;
const lee = () => { uM = cl(scrollY / innerHeight, 0, FIN) };

/* ---------- cuadro ---------- */
function cuadro(ah) {
  requestAnimationFrame(cuadro); const dt = Math.min(.05, (ah - ant) / 1000); ant = ah;
  if (document.hidden) return;
  const d = uM - u; u = quieto ? uM : Math.abs(d) < .0004 ? uM : u + d * (1 - Math.exp(-9 * dt));
  if (intro < 3) intro += dt;
  // reja
  const rA = Math.max(abierta, .3 * ss(1.5, 2.4, intro), ss(.12, .8, u)); ab += (rA - ab) * (quieto ? 1 : 1 - Math.exp(-7 * dt));
  // nivel
  if (u > 9.6) { const listo = u > 11.15; if (listo) { nivel += (0 - nivel) * (1 - Math.exp(-5 * dt)); vN = 0; if (Math.abs(nivel) < .002) nivel = 0 } else if (jala) { nivel += (meta - nivel) * (1 - Math.exp(-14 * dt)); vN = 0 } else if (nivel > FALLA) { vN -= 5.5 * dt; nivel += vN * dt; if (nivel <= FALLA) { nivel = FALLA; if (vN < -.3) golpe = 1; vN = 0 } } }
  else nivel = FALLA;
  let y = piso(u); if (llamado) { const k = ss(0, 3.4, (ah - llamado) / 1000); y = mix(y, 0, k); if (u < 12) llamado = 0 }
  golpe *= Math.exp(-6 * dt); const v = (y - yA) / Math.max(dt, .001), ac = cl(v - vA, -6, 6); vA = v; yA = y;
  gv += (-gx * 60 - gv * 2.2 + ac * 9 + golpe * 8) * dt; gx += gv * dt; gx = cl(gx, -.5, .5); gy += (cl(-v * .03, -.2, .2) - gy) * (1 - Math.exp(-6 * dt));
  if (quieto) gx = gy = 0;
  const vivo = Math.abs(d) > .0004 || intro < 3 || Math.abs(ab - rA) > .001 || Math.abs(gx) + Math.abs(gv) > .002 || jala || golpe > .01 || Math.abs(vN) > 0 || llamado && ah - llamado < 4200 || u > 11.1 && nivel != 0 && u > 9.6;
  if (vivo) sucio = 2; if (sucio <= 0) { lentos = 0; return } sucio--;
  lentos = dt > .026 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 25 && baja > .6) { baja -= .2; lentos = 0; mide() }
  pinta(y, ah)
}
const tmp = new T.Vector3();
function pinta(y, ah) {
  cabina.position.y = y + golpe * .015 * Math.sin(ah * .09); globo.rotation.set(gx * .35, 0, gx + .03 * Math.sin(ah * .0012)); globo.position.y = .66 + gy * .25;
  const top = YM; cables.forEach((o, i) => { const f = i < 3, y0 = f ? y + 2.8 : peso.position.y + 1.8; o.scale.y = Math.max(.01, top - y0); o.position.y = (top + y0) / 2 }); peso.position.y = 15.4 - y; cables.forEach((o, i) => { if (i >= 3) { const y0 = peso.position.y + 1.8; o.scale.y = Math.max(.01, top - y0); o.position.y = (top + y0) / 2 } });
  // luces
  const noche = ss(12, 12.9, u), tarde = ss(3, 6.5, u) * (1 - ss(7, 7.9, u)) * .5; const falla = (u > 4.65 && u < 5.5 && !quieto) ? (Math.sin(u * 90) > .55 ? .25 : 1) : 1;
  cielo.intensity = mix(1.15, .3, noche); cielo.color.set('#fff4e0').lerp(tC.set('#7f7cff'), noche); sol.intensity = mix(3.1, .55, noche); sol.color.set('#ffe2b8').lerp(tC.set('#ff9a5e'), tarde).lerp(tC.set('#8f9bff'), noche); E.environmentIntensity = mix(.42, .16, noche);
  cuartos.forEach(m => m.u.uG.value = 2.4 * ss(12.1 + m.u.pr, 12.3 + m.u.pr, u) + .12); mCab.u.uG.value = 1.15 * falla + noche; mCab.u.uL.value.set(0, y + 2, .2); foco.material.color.set('#fff3cf').multiplyScalar(falla < 1 ? .5 : 1); mMuro.u.uG.value = .55 * ss(.6, 1.6, intro);
  // portada
  const hayF = u < 2.4; frente.visible = hayF; if (hayF) { losas.forEach(o => { const q = o.userData, k = cl((u - q.t) / .85), e = k * k * (1.6 - .6 * k); o.position.set(q.b.x + q.d[0] * e, q.b.y + q.d[1] * e, q.b.z + q.d[2] * e); o.rotation.set(q.r[0] * e, q.r[1] * e, q.r[2] * e); o.visible = k < 1 }); const k = ss(1.05, 1.95, u); marco.position.set(0, 15 + k * k * 14, 1.9 + k * 3); marco.rotation.x = -k * .8; marco.visible = k < 1; ponReja(ab, intro); marco.userData.n.rotation.z = Math.PI / 2 - (mix(.2, 5.42, sale((intro - .5) / 1.6)) + .5 * gx) * Math.PI / 6 }
  // edificio
  const oculto = u < .88; arma.forEach(o => { const q = o.userData, k = sale((u - q.t) / q.d) * (q.arbol ? 1 - ss(2.95, 3.4, u) * (1 - ss(12, 12.6, u)) : 1), r = 1 - k; o.visible = !oculto && u > q.t; if (!o.visible) return; o.position.set(q.p.x + q.de[0] * r, q.p.y + q.de[1] * r, q.p.z + q.de[2] * r); o.rotation.set(q.giro[0] * r, q.giro[1] * r, q.giro[2] * r) });
  const arriba = u > 1.55; maq.visible = arriba; caseta.visible = arriba; const lleg = 1 - sale((u - 1.55) / .7), ex = ss(7.7, 8.45, u) * (1 - ss(9, 9.5, u)), ca = ss(7.1, 7.85, u) * (1 - ss(9.3, 9.9, u)); maq.position.y = YM + lleg * 12; cables.forEach(o => o.visible = u < 1 || lleg < .4);
  for (const o of maq.children) { const q = o.userData; o.position.set(q.b.x + q.ex[0] * ex, q.b.y + q.ex[1] * ex, q.b.z + q.ex[2] * ex) } polea.rotation.x = y / .65; tambor.rotation.x = eje.rotation.x = polea.rotation.x;
  for (const o of ct) { const q = o.userData, k = cl(ca * 1.5 - q.i * .1), e = k * k * (3 - 2 * k); o.position.set(q.b.x + q.d[0] * e, q.b.y + q.d[1] * e + lleg * (14 + q.i * 3), q.b.z + q.d[2] * e); o.rotation.set(q.r[0] * e, q.r[1] * e, q.r[2] * e); o.visible = k < .98 && u > 1.6 + q.i * .06 }
  // cámara
  const c = toma(u), alto = port ? Math.max(c[5] * H / W, c[4] * 1.55) : Math.max(c[4], c[4] * 1.45 / (W / H)), dis = alto / 2 / Math.tan(cam.fov * Math.PI / 360), a = c[6] * Math.PI / 180, el = c[7] * Math.PI / 180; tmp.set(c[1], c[2], c[3]); cam.position.set(tmp.x + Math.sin(a) * Math.cos(el) * dis, tmp.y + Math.sin(el) * dis, tmp.z + Math.cos(a) * Math.cos(el) * dis); cam.near = Math.max(.5, dis * .2); cam.far = dis + 60; cam.lookAt(tmp); cam.setViewOffset(W, H, port ? 0 : -c[8] * W, port ? (c[9] - (H < 700 ? .035 * (1 - ss(.7, 1.2, u)) : 0)) * H : 0, W, H);
  const rs = cl(alto * .75, 4.5, 15); sol.target.position.copy(tmp); sol.position.set(tmp.x - 7, tmp.y + 9, tmp.z + 13); const sc = sol.shadow.camera; if (Math.abs(sc.right - rs) > .05) { sc.left = -rs; sc.right = rs; sc.top = rs; sc.bottom = -rs; sc.near = .5; sc.far = 60; sc.updateProjectionMatrix() }
  const k = color(u); E.background.copy(k); const hex = '#' + k.getHexString(); if (hex != pinta.h) { pinta.h = hex; raiz.style.setProperty('--cielo', hex); $('meta[name=theme-color]').content = u < 1.2 ? '#d8557c' : hex } raiz.classList.toggle('dentro', u > 1.7); raiz.classList.toggle('noche', u > 12.42);
  const bl = port ? ss(1.35, 1.75, u) : 0, fr = Math.round(bl * .36 * innerHeight + (H - innerHeight) * bl);
  if (fr) { R.setScissorTest(false); R.setClearColor(k); R.clear(); R.setScissor(0, fr, W, H - fr); R.setScissorTest(true) } else R.setScissorTest(false);
  R.render(E, cam);
  // textos
  for (const t of textos) { const m = .13, vis = Math.min(t.a < 0 ? 1 : ss(t.a, t.a + m, u), t.b > FIN ? 1 : 1 - ss(t.b - m, t.b, u)); if (t.v !== vis) { t.v = vis; t.e.style.opacity = vis; t.e.style.visibility = vis > .01 ? 'visible' : 'hidden'; if (!quieto) t.e.style.transform = vis == 1 ? 'none' : `translateY(${(1 - vis) * (u < (t.a + t.b) / 2 ? 28 : -28)}px)` } }
  caja.style.transform = `translateY(${-fr}px)`; caja.style.opacity = bl; $('#reloj').style.opacity = ss(1.7, 2, u);
  aguja.style.transform = `rotate(${(y / 3 + .5) * 30 - 90}deg)`;
  const vE = ss(8.2, 8.5, u) * (1 - ss(8.95, 9.1, u)); for (const e of etiq) { e.e.style.opacity = vE; e.e.style.visibility = vE > .01 ? 'visible' : 'hidden'; if (vE > .01) { if (e.o) e.o.getWorldPosition(tmp); else tmp.set(0, YM - 1.45, 0); if (e.q == 'freno') tmp.y += .56; if (e.q == 'motor') tmp.y += .8; if (e.q == 'polea') tmp.y += .65; tmp.project(cam); const ex = cl((tmp.x + 1) / 2 * W, 44, W - 44), ey = (1 - tmp.y) / 2 * H; e.e.style.transform = `translate(${ex}px,${ey}px)` } }
  raiz.classList.toggle('ras', u > 11.15 && nivel > -.03); const tr = `translateY(${-(nivel - FALLA) / -FALLA * 84}px)`; palanca.style.transform = tr
}
const tC = new T.Color();

/* ---------- manos ---------- */
let ini = null; addEventListener('pointerdown', e => { if (u < .8 && !e.target.closest('a,button')) ini = [e.clientX, abierta || ab, e.clientY] }); addEventListener('pointermove', e => { if (ini) { abierta = cl(ini[1] - (e.clientX - ini[0]) / Math.min(W * .5, 320)); sucio = 3 } }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => ini = null);
let py = 0; palanca.addEventListener('pointerdown', e => { palanca.setPointerCapture(e.pointerId); jala = true; py = e.clientY; meta = nivel; const n0 = nivel; palanca.onpointermove = q => meta = cl(n0 + (py - q.clientY) / 84 * -FALLA, FALLA, 0); e.preventDefault() });
const suelta = () => { if (!jala) return; jala = false; palanca.onpointermove = null; if (nivel > FALLA + .08 && u < 11.1) { soltada = true; dicho.textContent = 'Con la mano no se queda.' } sucio = 3 }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) palanca.addEventListener(n, suelta);
palanca.addEventListener('keydown', e => { if (e.key == 'ArrowUp' || e.key == ' ' || e.key == 'Enter') { e.preventDefault(); jala = true; meta = 0; sucio = 3 } }); palanca.addEventListener('keyup', suelta);
let au; function campana() { try { au ||= new (window.AudioContext || window.webkitAudioContext)(); for (const [f, g] of [[1318, .12], [2637, .04], [3951, .015]]) { const o = au.createOscillator(), a = au.createGain(); o.frequency.value = f; a.gain.setValueAtTime(g, au.currentTime); a.gain.exponentialRampToValueAtTime(.0001, au.currentTime + 1.8); o.connect(a).connect(au.destination); o.start(); o.stop(au.currentTime + 1.9) } } catch { } }
$('#pide').addEventListener('click', () => { campana(); if (!llamado) llamado = performance.now(); sucio = 3; $('#aviso').textContent = 'Va para la planta baja. En la página real, este botón marca al taller.' });
$('#arriba').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: FIN * innerHeight, behavior: 'instant' }); setTimeout(() => $('#pide').focus({ preventScroll: true }), 1200) });
addEventListener('scroll', lee, { passive: true }); addEventListener('resize', mide);
lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); raiz.classList.replace('con3d', 'sin3d') }); lienzo.addEventListener('webglcontextrestored', () => location.reload());
window.__info = () => [R.info.render.calls, R.info.render.triangles, +baja.toFixed(1)];
window.__ir = (x, n) => { scrollTo({ top: x * innerHeight, behavior: 'instant' }); u = uM = x; intro = 9; ab = 1; if (n !== undefined) nivel = n; else if (x > 11.3) nivel = 0; sucio = 3 };
document.fonts.load('500 40px Bodoni', 'PB12345').catch(() => { }).then(() => { pintaReloj(); mide(); lee(); u = uM; if (u > .5) intro = 9; raiz.classList.add('lista'); requestAnimationFrame(t => { ant = t; cuadro(t) }) });
