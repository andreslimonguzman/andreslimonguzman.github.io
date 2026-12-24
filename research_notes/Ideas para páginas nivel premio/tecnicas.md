# Técnicas visuales web con código abierto

Revisión: 24 de diciembre de 2026. "VISTO" = lo ejecuté en Chromium con WebGL por software y miré las capturas. "VISTO EN CAPTURA" = solo miré una imagen publicada por el repo. "NO VISTO" = no pude mirarlo. **Nada se probó en un iPhone real y no se midieron cuadros por segundo.** Capturas: `/tmp/claude-0/s/922822517955/scratchpad/premio/tecnicas/` (abreviado abajo como C01 a C14 por el número del archivo).

## ¿Qué técnicas dan el salto más grande sobre "foto + título"?

### Takeaway
Gana la foto que cambia de luz con el scroll: una imagen, un mapa de profundidad y unas 5 KB de código. Le siguen las costuras de material entre secciones (tinta, oro, niebla, raíces) y el agua o luz física. El orden es criterio propio: visible, propio del tema, sobrio y viable en un HTML.

### Cited Findings

| # | Técnica | Qué se vio | Código y licencia | Peso | iPhone y respaldo |
|---|---|---|---|---|---|
| 1 | **Reiluminar una foto por scroll** (amanecer → mediodía → tarde → noche), con sombras propias | VISTO. Demo original (C04) y prueba propia en un solo HTML (C01, C02, C03) | [codrops-relightning-images](https://github.com/DGFX/codrops-relightning-images), agosto 2026; [README dice MIT](https://raw.githubusercontent.com/DGFX/codrops-relightning-images/main/README.md), pero el archivo LICENSE al que apunta no está en el repo | Prueba propia: 201 KB total con foto y mapa; ~2.8 KB de código comprimido. Original con three.js: ~288 KB comprimido sin minificar | La prueba usa WebGL2 directo, sin librería. Respaldo: la foto fija; con movimiento reducido, un solo cuadro |
| 2 | **Costuras de material entre escenas**: la foto se deshace como tinta, niebla, oro kintsugi, curvas de nivel, mármol, raíces, hilos, texto | VISTO, 11 variantes en computadora y 3 en tamaño celular (C05 a C08) | [codrops/SeamTransitions](https://github.com/codrops/SeamTransitions), MIT ([LICENSE](https://raw.githubusercontent.com/codrops/SeamTransitions/main/LICENSE)); [GSAP tiene licencia aparte](https://gsap.com/community/standard-license/) | Tinta: 4.7 KB comprimido (motor + efecto). GSAP y complementos: 54 KB comprimidos | WebGL2. [Con movimiento reducido no carga la costura; si falla WebGL, el borde queda recto](https://raw.githubusercontent.com/codrops/SeamTransitions/main/AGENTS.md) |
| 3 | **Foto con volumen** (cámara 2.5D sobre una sola foto) | VISTO dentro de la prueba propia; repos [fake3d](https://github.com/akella/fake3d) ejecutado y GIF de SceneShift revisado. Movimiento sutil | [SceneShift](https://github.com/mert5961/SceneShift), MIT ([LICENSE](https://raw.githubusercontent.com/mert5961/SceneShift/main/LICENSE)) | Shader de [~4 KB](https://raw.githubusercontent.com/mert5961/SceneShift/main/src/lib/shader.ts), más foto y mapa | [El autor avisa](https://raw.githubusercontent.com/mert5961/SceneShift/main/README.md): con desplazamientos fuertes el fondo se estira. No es un vuelo de cámara. La inclinación del iPhone pide permiso |
| 4 | **Agua real con cáusticas** (luz que baila en el fondo) | VISTO (C10). La demo se ve de 2011; hay que cambiar azulejo, luz y encuadre | [evanw/webgl-water](https://github.com/evanw/webgl-water), MIT [declarada en el código](https://raw.githubusercontent.com/evanw/webgl-water/master/main.js), sin archivo LICENSE | ~26 KB comprimido, sin librería externa | Pide texturas flotantes y derivadas; sin probar en iPhone. Respaldo: imagen fija |
| 5 | **Luz volumétrica + vidrio con cáusticas** | VISTO con respaldo WebGL2 (C11). Muy cinematográfico | [webgpu_volume_caustics](https://github.com/mrdoob/three.js/blob/dev/examples/webgpu_volume_caustics.html), three.js MIT ([LICENSE](https://raw.githubusercontent.com/mrdoob/three.js/dev/LICENSE)) | [Interlude mide three.js en ~240 KB comprimidos](https://raw.githubusercontent.com/codrops/interlude/main/README.md), más modelo | Pesado. Mejor grabarlo a video o secuencia para celular |
| 6 | **Mar, cielo y sol calculados** | VISTO con respaldo WebGL2 (C12, C13) | [webgpu_ocean](https://github.com/mrdoob/three.js/blob/dev/examples/webgpu_ocean.html), [webgpu_water](https://github.com/mrdoob/three.js/blob/dev/examples/webgpu_water.html), MIT | ~240 KB + texturas | Reducir resolución. Respaldo: captura fija |
| 7 | **Interior 3D recorrible con sol, neblina y alberca** | VISTO EN CAPTURA del repo, 400×250 (C14). La demo exige WebGPU y no corrió aquí | [webgpu_demo_hall](https://github.com/mrdoob/three.js/blob/dev/examples/webgpu_demo_hall.html), MIT | ~240 KB + texturas; no medido | Referencia de techo visual, no primera opción para iPhone |
| 8 | **Lluvia sobre vidrio que refracta la escena** | VISTO (C09). Buen efecto, gráficos viejos | [codrops/RainEffect](https://github.com/codrops/RainEffect): [uso comercial integrado permitido; no revender tal cual](https://raw.githubusercontent.com/codrops/RainEffect/master/README.md). No es MIT | 65 KB comprimido, más imágenes | WebGL. Respaldo: foto con gotas |
| 9 | **Secuencia de cuadros ligada al scroll** | NO VISTO en esta revisión | [canvas-scroll-clip](https://github.com/m5kr1pka/canvas-scroll-clip) (sin dependencias) y [ayuda de GSAP](https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub); el primero es MIT ([LICENSE](https://raw.githubusercontent.com/m5kr1pka/canvas-scroll-clip/HEAD/LICENSE)); la licencia de GSAP es aparte | El peso está en las imágenes. Estimación propia: 60 cuadros de 50 KB = 3 MB | Dibujo 2D, amplia compatibilidad. Límite: memoria. Respaldo: 3 cuadros fijos |
| 10 | **Captura 3D fotográfica** (gaussian splat) | VISTO EN CAPTURA (leona en three.js) | [Spark](https://github.com/sparkjsdev/spark), MIT ([LICENSE](https://raw.githubusercontent.com/sparkjsdev/spark/main/LICENSE)) | Motor: 981 KB comprimido; escena aparte | [Spark recomienda 1 a 3 millones de puntos en iPhone](https://raw.githubusercontent.com/sparkjsdev/spark/main/docs/docs/performance.md). Respaldo: foto |
| 11 | **Transiciones entre fotos** | NO VISTO | [gl-transitions](https://github.com/gl-transitions/gl-transitions), MIT ([LICENSE](https://raw.githubusercontent.com/gl-transitions/gl-transitions/master/LICENSE)); 501 archivos, activo en diciembre de 2026 | Unos KB por efecto | WebGL. Elegir una; la mayoría parecen trucos de editor de video. Respaldo: corte directo |
| 12 | **Texto o foto que se vuelve polvo o pétalos** | NO VISTO: la demo no arrancó aquí | [Clair Obscur Gommage](https://github.com/WallabyMonochrome/WebGPU-clair-obscur-gommage-codrops), MIT ([LICENSE](https://raw.githubusercontent.com/WallabyMonochrome/WebGPU-clair-obscur-gommage-codrops/main/LICENSE)) | three.js + ~450 KB de fuente MSDF en ese ejemplo | Un solo momento por página. Respaldo: texto HTML normal |

- [Interlude](https://github.com/codrops/interlude) (MIT, noviembre 2026) trae 21 transiciones entre páginas, entre ellas telón, papel rasgado y tinta. VISTO EN CAPTURA. Está hecho para Astro, no para un solo HTML — [README](https://raw.githubusercontent.com/codrops/interlude/main/README.md)
- [Paper Shaders](https://github.com/paper-design/shaders) trae vidrio acanalado, textura de papel, agua y grano; Apache 2.0, uso comercial sin crédito visible — [README](https://raw.githubusercontent.com/paper-design/shaders/main/README.md). NO VISTO.
- [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) da atmósfera y nubes volumétricas, MIT; la migración de nubes a WebGPU sigue en proceso — [README](https://raw.githubusercontent.com/takram-design-engineering/three-geospatial/main/README.md). NO VISTO; 4.1 MB desempaquetado en npm solo el paquete de nubes.
- La demo de tela de three.js exige WebGPU: aquí mostró aviso de incompatibilidad — [código](https://github.com/mrdoob/three.js/blob/dev/examples/webgpu_compute_cloth.html). VISTO EN CAPTURA.

### Inferences
- **Clichés, por criterio propio:** partículas sueltas sin significado, esferas líquidas, degradados morados, cursor que deja fluido, vidrio esmerilado en tarjetas, desplazamiento al pasar el mouse, aberración cromática y bloom fuerte. Además, los efectos de mouse no existen en iPhone.
- El salto viene de que el efecto **signifique algo del tema**: SeamTransitions usa oro para reparar cerámica y raíces para agua que se filtra.
- Grano, bloom y enfoque selectivo son acabado, no protagonista. CSS scroll-driven y View Transitions son mecanismo, no estilo.
- La muestra rechazada ya tenía buenas fotos y serif grande. Le faltaba que la imagen **cambiara de estado**.

### Gaps
- Codrops (tympanus.net) y el foro de three.js están bloqueados: no se leyeron los artículos.
- No hay medición de cuántos sitios premiados usan cada técnica.
- La búsqueda global de repos por API fue bloqueada; la lista no es exhaustiva.

## ¿La número 1 cabe de verdad en un solo HTML?

### Takeaway
Sí. Hice una prueba con WebGL2 directo, sin three.js: 201 KB con foto incluida. Archivo: `premio/tecnicas/prueba_luz_por_scroll.html`.

### Cited Findings
- La luz usa relieve, 12 pasos de sombra y alisado del mapa de profundidad — [normal.js](https://raw.githubusercontent.com/DGFX/codrops-relightning-images/main/src/effect/nodes/normal.js), [shadow.js](https://raw.githubusercontent.com/DGFX/codrops-relightning-images/main/src/effect/nodes/shadow.js), [blur.js](https://raw.githubusercontent.com/DGFX/codrops-relightning-images/main/src/lib/blur.js). La prueba porta esa idea a GLSL y añade el movimiento de cámara de [SceneShift](https://raw.githubusercontent.com/mert5961/SceneShift/main/src/lib/shader.ts).
- El mapa se crea antes, una vez por foto. [Depth Anything V2 **Small** es Apache 2.0; Base y Large son no comerciales](https://raw.githubusercontent.com/DepthAnything/Depth-Anything-V2/main/README.md). [Depth Anything 3 Small, Base y Mono-Large aparecen como Apache 2.0](https://raw.githubusercontent.com/ByteDance-Seed/Depth-Anything-3/main/README.md).

### Inferences
- **Comprimir el mapa con pérdida rompe la sombra en bloques** (observado). Conviene PNG y alisado. Aun así quedan bordes pixelados en sombras rasantes, visibles en C03: hay que corregirlos antes de mostrarlo como terminado.
- Funciona mejor con piedra, arquitectura, comida, producto o tela con luz pareja. Fotos con sol duro ya traen sombras y se contradicen.
- En una foto con mucho cielo, el cielo no cambia con esta técnica; necesita máscara o segunda foto.

### Gaps
- No se generó un mapa de una foto de Andrés; se usaron las imágenes de la demo. **Su origen no está acreditado en el repo: sirven para prueba, no para publicar.**

## ¿Qué funciona en Safari de iPhone y cómo se degrada?

### Takeaway
Usar WebGL2 como base y WebGPU solo como mejora. Un solo canvas activo, resolución limitada y foto real debajo.

### Cited Findings
- WebGL2: Safari 15 — [MDN](https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/WebGL2RenderingContext.json).
- WebGPU: Safari e iOS 26 — [MDN](https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/GPU.json).
- Animación CSS por scroll: Safari 26 — [MDN](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/animation-timeline.json). View Transitions en el mismo documento: Safari 18 — [MDN](https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/Document.json).
- Lusion explica que el scroll nativo y el dibujo WebGL se desincronizan, sobre todo en celular, y recomienda un solo canvas compartido; su solución es MIT — [WebGL-Scroll-Sync](https://github.com/lusionltd/WebGL-Scroll-Sync).
- TSL (el lenguaje de efectos de three.js) cayó a WebGL2 correctamente en cinco demos que ejecuté: relieve, mar, alberca, cáusticas y niebla. Dos ejemplos (tela y salón) exigieron WebGPU.

### Inferences
- Topes propuestos, no medidos: un canvas, densidad máxima 1.5, foto de 1600 px, pausa fuera de pantalla. La prueba no incluye todavía la pausa.

### Gaps
- Hay reportes de memoria y parpadeo en iOS 26, pero solo vi extractos de búsqueda; no se confirman.
- Falta probar fluidez, batería y calor en iPhone real.

## ¿Qué licencias son trampa?

### Takeaway
MIT cubre el código, no las fotos o modelos. Revisar cuatro casos.

### Cited Findings
- **Apple SHARP** (foto a escena 3D): el modelo es [solo para investigación, sin uso comercial](https://raw.githubusercontent.com/apple/ml-sharp/main/LICENSE_MODEL).
- **Demos viejas de Codrops** ([fake3d](https://raw.githubusercontent.com/akella/fake3d/master/README.md), [RainEffect](https://raw.githubusercontent.com/codrops/RainEffect/master/README.md), [interactive-particles](https://raw.githubusercontent.com/brunoimbrizi/interactive-particles/master/README.md)): se pueden integrar en proyectos comerciales, pero no redistribuir tal cual. No conviene meter su código literal en una skill pública.
- **Sin licencia visible en la copia revisada:** [morph-particles](https://github.com/MisterPrada/morph-particles) y [codrops-dreamy-particles](https://github.com/DGFX/codrops-dreamy-particles). Solo estudiar.
- [SeamTransitions dice que sus fotos fueron generadas para la demo](https://raw.githubusercontent.com/codrops/SeamTransitions/main/README.md).

### Inferences
- Para una skill propia: reescribir o portar desde repos MIT y conservar sus avisos.

### Gaps
- No se leyó la licencia completa de GSAP. Las costuras se pueden mover con un cálculo propio de scroll, pero no se probó esa versión.
