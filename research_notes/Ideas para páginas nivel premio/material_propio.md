# Material visual propio para páginas nivel premio (diciembre 2026)

Convención: **[medido]** = lo corrí yo en este contenedor el 24-dic-2026 (4 núcleos Xeon 2.3 GHz, 15 GB, sin GPU). **[leído]** = viene de la fuente ligada, vista casi siempre como extracto de buscador (fal.ai, ai.google.dev y tympanus.net están bloqueados aquí, no abrí las páginas completas).

Carpeta de resultados (temporal, copiar si se va a usar): `/tmp/claude-0/s/922822517955/scratchpad/premio/material/`

## 1. ¿Blender/Cycles hace aquí imágenes de cine desde cero?

### Takeaway
Sí. Con geometría y texturas 100 % por código, sin una sola descarga, salieron escenas nocturnas que a primera vista pasan por fotografía, a 3-6 min por imagen grande. Es mucho mejor que foto de archivo en baja. La toma del teléfono con interfaz propia es la más fuerte.

### Cited Findings
- [medido] `bpy` 5.3.1 se instala en un virtualenv de Python 3.13 en segundos y rinde sin pantalla; trae Cycles y el limpiador de ruido OpenImageDenoise (OIDN), que funciona en CPU — [paquete bpy en PyPI](https://pypi.org/project/bpy/)
- [leído] Blender 5.3 salió el 10-nov-2026 — [notas oficiales 5.3](https://projects.blender.org/blender/blender-developer-docs/raw/branch/main/docs/release_notes/5.3/index.md). Su novedad de limpieza DLSS necesita GPU NVIDIA y es para la vista previa; no ayuda aquí — [Digital Production](https://digitalproduction.com/2026/06/03/nvidia-brings-dlss-denoising-to-blender-5-3/)
- Tiempos con OIDN incluido, todos [medido] con [bpy](https://pypi.org/project/bpy/):

| Toma | Tamaño | Muestras máx. / umbral | Segundos |
|---|---|---|---|
| Borrador | 960x600 | 64-96 | 28-38 |
| Lámpara | 1920x1200 | 256 / 0.02 | 384 |
| Lámpara vertical | 1080x1350 | 256 / 0.02 | 369 |
| Teléfono | 1920x1200 | 96 / 0.03 | 223 |
| Teléfono vertical | 1080x1350 | 96 / 0.03 | 156 |
| Solo ambiente / solo lámpara (dos pases) | 1920x1200 | 96 / 0.03 | 177 / 165 |
| Cuadro de secuencia | 1080x1350 | 32 / 0.05 | 33-79 en 12 cuadros, típico 35-40; los lentos coincidieron en parte con otros procesos |

- Iteraciones, mirando cada una [medido]: (1) composición buena, pero la pantalla de la lámpara parecía metal negro, demasiados círculos de luz y latón oxidado; (2) corregida la reflexión interna del vidrio opal, pero los edificios eran rectángulos negros; (3) montañas en capas con neblina en lugar de edificios, pantalla aún plana; (4) vidrio opal con foco difuso, madera con más veta, libros iluminados, acabado de película; (5) círculos de luz redondos y tenues, teléfono con interfaz real.
- Archivos: `telefono_1920x1200`, `telefono_1080x1350`, `lampara_1920x1200`, `lampara_1080x1350`, `luz_1/2/3` (apagada, media, encendida), `camara_000/006/011`, `luz_scrub_1280x800.mp4` (60 cuadros, 370 KB) y `fuente/` con los scripts reutilizables.

### Inferences
- **Juicio honesto.** Teléfono: nivel comercial, comparable con las tomas de producto de auday.ai. Lámpara, latón, vaso y fondo: creíbles a pantalla completa. Lo que todavía delata 3D al ampliar: libros demasiado perfectos y sin título, círculos de luz algo de cliché, pantalla opal muy uniforme, nada de polvo o huellas visibles, y borrones de grano en cielo de 32 muestras.
- Límite real: **no sirve para personas**. La mitad emocional de auday.ai (pareja en el café, hombre en el tren) son personas; hacerlas en Blender por código se vería amateur. Para eso hace falta video propio, foto buena o IA.
- Qué hizo la diferencia: lente de 60-80 mm con enfoque corto, luz cálida contra azul de anochecer, escala real en metros, bordes biselados, variación de brillo en cada material, tono AgX, y acabado leve (halo, viñeta, grano).
- **Truco más valioso:** la luz se suma. Con dos imágenes (ambiente y lámpara) se crean todos los cuadros del encendido mezclando: 60 cuadros a 1920x1200 en 38 s más 342 s de los dos pases, en vez de unas 3 h renderizando cada uno [medido, salvo las 3 h, que es cálculo].
- Un movimiento de cámara de 90 cuadros a 1080x1350 saldría en 55-95 min en segundo plano. Conviene usar movimientos cortos.
- Neblina: usé montañas en capas, no humo volumétrico. El script tiene la opción `fog`, sin probar; añade tiempo y ruido.

### Gaps
- No medí parpadeo entre cuadros con 32 muestras; comparé el primero y el 12 y se ven estables, pero no revisé la secuencia en movimiento.
- No comparé con descargas externas (HDRI o modelos) dentro de la escena.

## 2. ¿Qué alternativas hay, cuánto cuestan y con qué derechos?

### Takeaway
Para objetos y teléfonos, Blender cuesta 0 y el material es propio. Para personas, lo mejor es video propio de iPhone; luego IA, a centavos por imagen y entre unos 0.40 y 3.20 USD por clip de 8 s. Los modelos 3D gratis sirven, revisando la licencia de cada uno.

### Cited Findings
**Recursos gratis**
- [leído] Poly Haven: todo en CC0, uso comercial libre; no puedes decir que eres el autor original — [licencia](https://polyhaven.com/license). El sitio está bloqueado aquí.
- [medido/leído] `@pmndrs/assets` 1.7.0 en npm, licencia CC0-1.0, unos 19 MB; trae HDRI de Poly Haven reducidos a 512x512 (100-200 KB). Sirven para reflejos, no como fondo visible — [README](https://github.com/pmndrs/assets)
- [leído] Khronos glTF Sample Assets: la licencia cambia por modelo. CC0: BoomBox, SheenChair, GlassVaseFlowers, AntiqueCamera (su logo aparte). CC BY 4.0, exige crédito: ABeautifulGame, StainedGlassLamp, IridescenceLamp, GlassHurricaneCandleHolder, LightsPunctualLamp, ChronographWatch. Algunos incluyen logos protegidos — [repositorio](https://github.com/KhronosGroup/glTF-Sample-Assets)
- [leído] three.js es MIT como código (npm 0.188.0) — [LICENSE](https://github.com/mrdoob/three.js/blob/dev/LICENSE). Eso no garantiza que cada modelo o textura de ejemplo sea MIT; ver crédito de cada uno.
- [leído] Pexels: foto y video gratis, comercial y sin crédito; no se revende tal cual ni se sugiere respaldo de personas o marcas — [licencia Pexels](https://www.pexels.com/license/)
- [leído] Mixkit: hay clips con licencia gratis comercial y otros con licencia restringida; se revisa clip por clip — [Mixkit](https://mixkit.co/llm-info/)

**IA: imagen**
- [leído] Gemini API: Nano Banana Pro 0.134 USD en 1K/2K y 0.24 en 4K; Nano Banana 2.1 cerca de 0.034 (1K), 0.050 (2K) y 0.113 (4K) — [precios Google](https://ai.google.dev/gemini-api/docs/pricing)
- [leído] fal.ai: Nano Banana Pro 0.15 USD por imagen — [precios fal](https://fal.ai/pricing)
- [leído] FLUX.2 [pro]: desde 0.03 USD por megapixel; la propia BFL muestra dos esquemas (tarifa plana, o 0.03 el primero y 0.015 los demás), así que 4 MP cuestan 0.075-0.12 — [docs BFL](https://docs.bfl.ai/quick_start/pricing); en conflicto con [bfl.ai/pricing](https://bfl.ai/pricing)

**IA: video**
- [leído] Veo 3.1, por segundo: estándar 0.40 USD (4K 0.60), Fast 0.10 en 720p, 0.12 en 1080p, 0.30 en 4K. Datos de abril 2026 — [The Decoder](https://the-decoder.com/?p=33867)
- [leído] Veo 3.1 Lite: 0.05 por segundo según The Decoder; [WaveSpeed](https://wavespeed.ai/blog/cost-and-billing/google-veo-3-pricing/) dice 0.03 en 720p. Un usuario reportó 0.40 USD por 8 s, que cuadra con 0.05 — [foro Google](https://discuss.ai.google.dev/t/veo-3-1-lite-pricing-shows-0-05-per-video-but-actually-costs-8-times-more/143844)
- [leído] Kling v3 Pro en fal: 0.14 USD por segundo — [precios fal](https://fal.ai/pricing); terceros dan de 0.084 a 0.168.
- [leído] Derechos: para la Oficina de Copyright de EE. UU., lo generado solo con instrucciones de texto no tiene protección; la selección y la edición humana sí pueden tenerla — [resumen Sidley](https://www.sidley.com/en/pdf/insights/newsupdates/2025/02/us-copyright-office-issues-report-on-artificial-intelligence-and-copyrightability?lettersize=a4). Cualquiera podría copiar esa imagen.
- [leído] ElevenLabs ofrece imagen y video (Veo, Sora, Kling, etc.). Existe como conector, pero el usuario canceló su uso; **no lo llamé** — [términos](https://elevenlabs.io/image-and-video-terms)

**Teléfono y reloj en 3D**
- [medido] Teléfono modelado por código, con pantalla sacada de un HTML real a 1179x2556: texto legible, reflejo y borde metálico convincentes. Cambiar la interfaz es cambiar un PNG y volver a renderizar 2.5-4 min ([bpy](https://pypi.org/project/bpy/)).
- [leído] Apple pide que las ilustraciones genéricas de dispositivos no incluyan detalles propios de su hardware y que el uso no sugiera relación con Apple — [guías de marketing](https://developer.apple.com/app-store/marketing/guidelines/)

**Skills y MCP de Blender (solo evaluados, no instalados)**
- [leído] `butchorpeza/3d-blender-scene-from-reference`: el flujo más parecido: un script, sin pantalla, borrador de 500 px, comparar con la referencia, render final y acabado — [repo](https://github.com/butchorpeza/3d-blender-scene-from-reference)
- [leído] `EL4CTEO/blender-skills` (flujos para 5.3) y `alexbatista/blender-product-render` (producto electrónico) — [repo 1](https://github.com/EL4CTEO/blender-skills), [repo 2](https://github.com/alexbatista/blender-product-render)
- [leído] `prateekmulye/blender-gpu-mcp` está pensado para GPU de Mac; `eerraa/blender-render-workbench` para NVIDIA — [repo 1](https://github.com/prateekmulye/blender-gpu-mcp), [repo 2](https://github.com/eerraa/blender-render-workbench)

### Inferences
| Vía | Costo | Mejor para | Riesgo |
|---|---|---|---|
| Blender por código | 0 | Objetos, teléfono, luz que cambia, cámara corta | Personas no; requiere varias rondas mirando |
| Video propio de iPhone | 0 | Personas, manos, lugares reales | Temblor, luz mala; grabar en trípode y de noche con lámpara |
| Pexels/Mixkit | 0 | Atmósfera secundaria | Se ve repetido; usar el original más grande y dar un mismo tono |
| IA imagen | 0.03-0.24 USD | Personas, ambientes | Piel o manos raras, sin derecho exclusivo |
| IA video, 8 s | Veo: 0.40 (Lite) a 3.20 (estándar) USD; Kling unos 1.12 | Escena humana corta | Varios intentos: presupuestar 3-5 por clip útil |

- Un MCP de Blender no hace falta aquí: `bpy` directo es más simple y repetible. Conviene crear skill propia con los scripts de `fuente/`.
- En un sitio público, el teléfono debe quedar genérico: mi modelo copia el recorte superior y los botones de iPhone. Para una app de iPhone, usar los marcos oficiales o quitar esos rasgos.

### Gaps
- Precios de Seedream, GPT Image y Seedance no confirmados: fuentes ausentes o contradictorias.
- No encontré el costo por imagen de ElevenLabs ni leí los términos de propiedad de Google.
- ambientCG sin verificar. No revisé licencia ni popularidad de los repos de skills (la API de GitHub no está disponible en esta sesión).
- No hice reloj; solo teléfono. El método sería el mismo, pero no está probado.

## 3. ¿Qué flujo da nivel auday.ai al menor costo y cuánto pesa en iPhone?

### Takeaway
Flujo híbrido: Blender para objetos y teléfono (0 USD), video propio para personas, e IA solo donde falte. En escenas oscuras y desenfocadas el peso es bajísimo: 90 cuadros de 1080x1350 rondan 1.3-1.8 MB. Un cambio de luz puede hacerse con solo dos imágenes, unos 73 KB.

### Cited Findings
Todo [medido] aquí con ffmpeg y Pillow: 1080x1350 sobre 12 cuadros de cámara y 1280x800 sobre 60 cuadros de luz, renderizados con [bpy](https://pypi.org/project/bpy/):

| Formato | Cámara 1080x1350, KB/cuadro | 90 cuadros (cálculo) | Cámara 780x976 | Luz 1280x800 |
|---|---|---|---|---|
| AVIF q50 | 14 | 1.3 MB | 10 | 12 |
| WebP q75 | 19 | 1.7 MB | 12 | 15 |
| AVIF q65 | 20 | 1.8 MB | 14 | 17 |
| MP4 H.264, todo cuadro clave | 21 | 1.9 MB | 14 | 16 |
| MP4 HEVC, todo cuadro clave | 19 | 1.7 MB | 13 | 14 |
| MP4 H.264, clave cada 6 | 6 | 0.6 MB | 4 | 5 |
| MP4 HEVC, clave cada 6 | 4 | 0.4 MB | 2 | 3 |

- [medido] Imagen fija con grano: 1920x1200 pesa 39-46 KB (AVIF q60 o WebP q80); 1080x1350, 26-32 KB. En AVIF q60 el texto muy tenue de la pantalla se borra un poco; WebP q80 lo conserva mejor ([bpy](https://pypi.org/project/bpy/)).
- [leído] Secuencia de imágenes en canvas: guía práctica de 60-150 cuadros — [DEV](https://dev.to/sagarparmarr/genx-from-childhood-flipbooks-to-premium-scroll-animation-1j4). OPTIKKA pasó de video a cuadros: 1182 en escritorio y 880 en móvil, precargando 5 adelante o atrás — [Codrops](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/)
- [leído] En la comunidad se reportan 90-200 KB por cuadro en secuencias tipo AirPods con unos 100 cuadros — [foro GSAP](https://gsap.com/community/forums/topic/25188-airpods-image-sequence-animation-using-scrolltrigger/)
- [leído] Video ligado al scroll: se traba por la separación entre cuadros clave; se arregla con `-g 1` o `-g 2`, a cambio de más peso — [hontran.dev](https://www.hontran.dev/blog/scroll-scrubbed-video-stutters-fix)
- [leído] Memoria: un canvas cuesta ancho x alto x 4 bytes; se reportó un tope de 384 MB en iOS 15 — [PQINA](https://www.pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/)

### Inferences
- **En iPhone el límite es la memoria, no la descarga.** Un cuadro de 1080x1350 abierto ocupa 5.8 MB; 90 abiertos a la vez serían unos 525 MB. A 780x976 son 3.0 MB y 274 MB. Mantener abiertos unos 10-15 cuadros cercanos y un solo canvas.
- Estas cifras son bajas porque las tomas son oscuras, desenfocadas y sin ruido. Video real con textura y grano pesará varias veces más. No hornear grano en la secuencia: ponerlo encima una vez con CSS.
- Receta sugerida:
  1. Imagen inicial AVIF/WebP de 30-45 KB, visible de inmediato.
  2. Cambio de luz al bajar: dos imágenes fijas (`luz_1` y `luz_3`, unos 73 KB en AVIF) y mezclar opacidad. Es lo más barato y fluido en iPhone; la mezcla por CSS no la probé en navegador.
  3. Movimiento de cámara: 60-90 cuadros WebP q75 a 780 px de ancho en móvil y 1080-1280 px en escritorio, 0.7-1.7 MB, cargados al acercarse.
  4. Video propio: MP4 H.264 con clave cada 1-6 cuadros, sin audio; probar en un iPhone real.
  5. Con "reducir movimiento", dejar una sola imagen.
- Orden de trabajo: dibujar la toma, borrador de 30 s, 4-5 rondas mirando, final de 3-6 min, dos versiones (horizontal y vertical, con encuadre propio, no recorte).
- El siguiente salto de calidad no es resolución, sino detalle: títulos y desgaste en libros, polvo, huellas, un objeto con historia propia de la marca.

### Gaps
- No probé en un iPhone real ni fluidez ni memoria; no hallé una medición confiable de búsqueda en video en Safari.
- Peso de video real de iPhone convertido: no medido, no había grabación.
- Peso exacto de la secuencia de Apple y de OPTIKKA: no encontrado.
