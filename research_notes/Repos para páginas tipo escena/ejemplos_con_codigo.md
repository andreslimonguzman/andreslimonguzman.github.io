# Ejemplos con código de páginas tipo escena

Consulta: 22 de diciembre de 2026, solo lectura (WebSearch y WebFetch). No se instaló ni ejecutó nada, y no se vio ninguna demo en movimiento. "Último commit" es la fecha vista en la página de commits; "por aclarar" es que no se vio. Las descripciones del código vienen de lectura resumida por WebFetch, no de una auditoría línea por línea.

## ¿Qué repos tienen código legible para cada técnica?

### Takeaway
El mejor ejemplo para estudiar es midudev/margarethamilton.dev (MIT): diez escenas sticky a pantalla completa, un solo motor que escribe `--p` de 0 a 1, y casi todo lo demás en CSS. Le sigue scroll-craft (MIT, motor vanilla), que trae fundido entre textos, scrub, riel horizontal y reglas narrativas. No apareció un repo MIT con partículas canvas que se vuelvan ondas de señal: esa pieza hay que escribirla.

### Cited Findings

**Lista curada (11), en orden de utilidad para HTML plano**

| # | Repo | Demo en vivo (enlace dado por el repo) | Stack | Licencia | Último commit | Técnica que enseña | Uso |
|---|---|---|---|---|---|---|---|
| 1 | https://github.com/midudev/margarethamilton.dev | https://margarethamilton.dev/en/ | Astro sin framework de UI, CSS y TypeScript | MIT (fotos y medios aparte) | 23 oct 2026 | Escenas sticky, textos por tramo, tema por escena, estrellas que forman letras | Código reutilizable; fotos no |
| 2 | https://github.com/nateherkai/scroll-craft | por aclarar (EXAMPLES.md solo da puertos locales) | Motor JS y CSS vanilla; Node y ffmpeg para herramientas | MIT | 30 sep 2026 | Pin con fundido de textos, video scrub, riel horizontal, titulares por línea | Reutilizable |
| 3 | https://github.com/codrops/StickySections | http://tympanus.net/Development/StickySections/ | HTML, CSS y JS sin build; GSAP ScrollTrigger y Lenis | MIT | 4 feb 2024 | 15 formas de que una escena sticky salga mientras entra la siguiente | Reutilizable |
| 4 | https://github.com/codrops/SeamTransitions | https://tympanus.net/Demos/SeamTransitions/ | HTML y ES modules sin build; GSAP 3.15, WebGL, canvas | MIT | 30 oct 2026 | 11 transiciones entre el hero y la página siguiente | Reutilizable |
| 5 | https://github.com/m5kr1pka/canvas-scroll-clip | https://m5kr1pka.github.io/canvas-scroll-clip/?path=/story/canvas-scroll-clip--default | JS/TS sin dependencias externas | MIT | 1 dic 2024 | Secuencia de imágenes en canvas con scroll | Reutilizable |
| 6 | https://github.com/codrops/OnScrollTypographyAnimations | http://tympanus.net/Development/OnScrollTypographyAnimations/ | JS con build npm; librerías por aclarar | MIT | 18 ene 2024 | Entradas de texto con scroll | Reutilizable |
| 7 | https://github.com/russellsamora/scrollama | https://russellsamora.github.io/scrollama/sticky-overlay | JS vanilla, IntersectionObserver | MIT | 13 nov 2025 (v3.2.0) | Gráfico fijo con textos encima, pasos y progreso | Reutilizable |
| 8 | https://github.com/Vahan0799/infinite-marquee | https://codepen.io/Vahan0799/pen/MYeKYXJ | CSS y JS vanilla, sin dependencias (React opcional) | MIT | 20 dic 2026 (v2.0.0) | Muro de tarjetas a la deriva, horizontal o vertical | Reutilizable |
| 9 | https://github.com/picturepan2/devices.css | https://devicescss.xyz | CSS puro | MIT | 18 sep 2022 | Marcos de iPhone 14 Pro, Apple Watch Ultra y otros | Reutilizable |
| 10 | https://github.com/theoplawinski/codrops-sticky-grid-scroll | https://tympanus.net/Tutorials/StickyGridScroll | GSAP, Lenis, Vite | MIT | 2 mar 2026 | Cuadrícula de imágenes que se arma dentro de una escena sticky | Reutilizable |
| 11 | https://github.com/jordan270/portfolio-site | https://portfolio-site-one-zeta-85.vercel.app/ | TypeScript sin framework, three.js, GLSL, GSAP, Lenis, Vite | No visible | 27 oct 2026 | Partículas que cambian de forma con el scroll | **Solo estudiar** |

Fuentes por fila:
- Fila 1: licencia, stack y archivos — [repo](https://github.com/midudev/margarethamilton.dev); fecha — [commits](https://github.com/midudev/margarethamilton.dev/commits/main); medios excluidos de MIT — [README](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/README.md). 89 estrellas vistas.
- Fila 2: [repo](https://github.com/nateherkai/scroll-craft); [commits](https://github.com/nateherkai/scroll-craft/commits/main). 6.6k estrellas vistas. El autor avisa que solo se ha corrido en Windows y que generar video cuesta dinero.
- Fila 3: [repo](https://github.com/codrops/StickySections), index.html a index15.html; [commits](https://github.com/codrops/StickySections/commits/main). 138 estrellas.
- Fila 4: [repo](https://github.com/codrops/SeamTransitions); [commits](https://github.com/codrops/SeamTransitions/commits/main). 20 estrellas. Necesita servidor local, no abre desde `file://`.
- Fila 5: [repo](https://github.com/m5kr1pka/canvas-scroll-clip); [commits](https://github.com/m5kr1pka/canvas-scroll-clip/commits). 117 estrellas.
- Fila 6: [repo](https://github.com/codrops/OnScrollTypographyAnimations); [commits](https://github.com/codrops/OnScrollTypographyAnimations/commits/main). 356 estrellas.
- Fila 7: [repo](https://github.com/russellsamora/scrollama); [commits](https://github.com/russellsamora/scrollama/commits). 6.0k estrellas.
- Fila 8: [repo](https://github.com/Vahan0799/infinite-marquee); [commits](https://github.com/Vahan0799/infinite-marquee/commits). 29 estrellas.
- Fila 9: [repo](https://github.com/picturepan2/devices.css); [commits](https://github.com/picturepan2/devices.css/commits). 2.4k estrellas.
- Fila 10: [repo](https://github.com/theoplawinski/codrops-sticky-grid-scroll); [commits](https://github.com/theoplawinski/codrops-sticky-grid-scroll/commits). 59 estrellas.
- Fila 11: [repo](https://github.com/jordan270/portfolio-site); [commits](https://github.com/jordan270/portfolio-site/commits). 0 estrellas.

**Detalle técnico: margarethamilton.dev**
- Cada `[data-scene]` es un contenedor alto con un escenario sticky. El progreso es `clamp(-top / (alto - alto de ventana))` y se escribe en `--p` solo si cambió — [scroll.ts](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/scripts/scroll.ts)
- `data-beat="desde hasta"` prende la clase `is-on` en ese tramo. El tema y el año visibles siguen a la escena más cercana al centro de la ventana — [scroll.ts](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/scripts/scroll.ts)
- Rendimiento: guarda las medidas, separa lecturas de escrituras, salta escenas lejanas y junta todo en un `requestAnimationFrame` — [scroll.ts](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/scripts/scroll.ts)
- Celular: mide con una sonda de `100lvh` para que la barra del navegador no mueva las escenas — [scroll.ts](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/scripts/scroll.ts)
- Texto de estrellas: cada estrella viaja a una letra, destella y se condensa en ella según el progreso. Con movimiento reducido se ocultan las estrellas; sin JavaScript el texto se ve normal — [StarText.astro](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/components/StarText.astro)
- El fondo de estrellas es Canvas 2D; el emparejamiento letra-estrella evita que los caminos se crucen — [stars.ts](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/scripts/stars.ts)

**Detalle técnico: scroll-craft**
- Los actos se marcan con `data-sc-act` = `scrub`, `pin`, `flow` o `pan`; `data-sc-span` fija la duración — [template.html](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/template.html)
- El fundido sale de textos apilados con ventanas `data-sc-cue="0.26 0.60"` traslapadas cerca de 15%, para que nunca haya hueco — [template.html](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/template.html)
- Titulares por línea con `data-sc-kinetic="lines"`; riel horizontal con `data-sc-pan` — [template.html](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/template.html)

**Detalle técnico: los demás**
- StickySections demo 1: con la escena arriba, durante una pantalla más de scroll, sube 15%, baja brillo y la imagen interior gira -20 grados. No es un fundido puro — [index.js](https://raw.githubusercontent.com/codrops/StickySections/main/js/demo1/index.js)
- canvas-scroll-clip pide `framePath`, `frameCount` y `scrollArea`; nombres con ceros (`frame_0001.jpg`); precarga y avisa el avance — [README](https://raw.githubusercontent.com/m5kr1pka/canvas-scroll-clip/main/README.md)
- infinite-marquee respeta `prefers-reduced-motion` y oculta las copias a lectores de pantalla — [repo](https://github.com/Vahan0799/infinite-marquee)
- scrollama recomienda evitar `vh` y usar píxeles en móvil; no menciona movimiento reducido — [repo](https://github.com/russellsamora/scrollama)
- jordan270: lee una imagen, convierte en partículas los píxeles con alfa mayor a 128 y mezcla formas en el shader según el scroll — [repo](https://github.com/jordan270/portfolio-site)

**Suplentes**
- https://github.com/codrops/HorizontalSmoothScrollLayout — scroll horizontal, MIT, 166 estrellas — [repo](https://github.com/codrops/HorizontalSmoothScrollLayout). Último commit 9 dic 2020 — [commits](https://github.com/codrops/HorizontalSmoothScrollLayout/commits). Usa GSAP 3.5, Locomotive Scroll 4 y Parcel 1 — [package.json](https://raw.githubusercontent.com/codrops/HorizontalSmoothScrollLayout/master/package.json)
- https://github.com/codrops/codrops-sketches — MIT, 207 estrellas; bocetos 024 a 029 de scroll infinito, el 025 horizontal — [repo](https://github.com/codrops/codrops-sketches)
- https://github.com/codrops/DepthScrollEffects — 12 demos de avance en profundidad por imágenes, MIT; GSAP, Lenis, three.js — [repo](https://github.com/codrops/DepthScrollEffects). Último commit 7 dic 2026 — [commits](https://github.com/codrops/DepthScrollEffects/commits)
- https://github.com/codrops/ScrollTextMotion — tipografía con scroll, una sola página, MIT — [repo](https://github.com/codrops/ScrollTextMotion). Último commit 19 dic 2025 — [commits](https://github.com/codrops/ScrollTextMotion/commits/main)
- https://github.com/gongnyang/awesome-html-scrolline-deck — presentaciones con scroll donde un objeto pasa de un momento al siguiente; código MIT, medios aparte — [repo](https://github.com/gongnyang/awesome-html-scrolline-deck). Último commit 8 oct 2026 — [commits](https://github.com/gongnyang/awesome-html-scrolline-deck/commits)
- https://github.com/kerimcharfi/frame-scroll-animation — `<scroll-animation>`, secuencias y MP4 sin dependencias, MIT, pero 4 commits, 0 estrellas y sin demo visible — [repo](https://github.com/kerimcharfi/frame-scroll-animation)
- https://github.com/the-pudding/blog_scrollytelling-sticky — sticky para narrativa, MIT, con build de gulp y webpack — [repo](https://github.com/the-pudding/blog_scrollytelling-sticky)

**Solo estudiar o descartar**
- SarriaXD/blog_site PR 2: WebGL puro sin dependencias, seis formaciones de partículas (una por sección), se apaga con movimiento reducido. Licencia no visible — [PR](https://github.com/SarriaXD/blog_site/pull/2)
- Gist de shricodev: 30,000 partículas entre cuatro formas con three.js, pero sin scroll y sin licencia — [gist](https://gist.github.com/shricodev/a75775c3b97af037478079d95703dffe)
- JosephASG/codrops-cinematic-scroll-animations: MIT según README, 89 estrellas — [repo](https://github.com/JosephASG/codrops-cinematic-scroll-animations). Usa React 19, React Three Fiber y Tailwind — [package.json](https://github.com/JosephASG/codrops-cinematic-scroll-animations/blob/main/package.json)
- awesome-immersive-storytelling: CC0, 9 estrellas, solo tres ejemplos — [repo](https://github.com/vaitko/awesome-immersive-storytelling)

**Licencia de GSAP**
- Aunque una demo sea MIT, GSAP usa su licencia propia "no charge". El README dice que todo, plugins incluidos, es gratis también para uso comercial — [README de GSAP](https://raw.githubusercontent.com/greensock/GSAP/master/README.md)

### Inferences
- **Mapa técnica → ejemplo.** Fundido de escenas: 1 y 2; salida de escena: 3; cambio de color o corte especial: 4; secuencia de imágenes: 5; texto por línea: 2 y 6; partículas: 1 (reutilizable) y 11 (estudio); horizontal: 2; mockup: 9; muro de tarjetas: 8 y 10.
- **Base sugerida para la skill:** el patrón del 1 (contenedor alto, escenario sticky, `--p`, tramos) porque pasa a HTML plano sin librerías. El fundido se arma con los tramos traslapados del 2.
- **Partículas a ondas como auday.ai:** se puede hacer en Canvas 2D interpolando cada punto entre una posición dispersa y una sobre una curva seno, con `--p` como mezcla. Es diseño propio, no copiado de un repo.
- MIT permite reutilizar conservando el aviso de licencia. Las fotos y fuentes de cada demo no deben asumirse incluidas.
- devices.css llega a iPhone 14 y Apple Watch Series 8 / Ultra; sirve de base, no como equipo actual.

### Gaps
- Fundido puro a pantalla completa, como repo mínimo aislado: no encontrado.
- Clon de página Apple en vanilla con licencia clara: no encontrado en estas búsquedas.
- Escena completa de foto con mockup de teléfono: no encontrada; el 9 solo da el marco.
- tympanus.net, margarethamilton.dev y scroll-driven-animations.style están bloqueados en esta sesión: sus demos y artículos no se abrieron. El repo supuesto bramus/scroll-driven-animations.style dio 404; código y licencia de esas demos, por aclarar.
- Librerías exactas del 6: por aclarar (package.json no leído).
- Los enlaces de demo de los otros repos tampoco se abrieron; son los que publica cada repo.

## ¿Qué sitios en vivo vale la pena ver solo por diseño?

### Takeaway
Solo auday.ai se pudo abrir en esta sesión. Los otros cuatro son sugerencias con respaldo indirecto y hay que abrirlos antes de darlos por buenos.

### Cited Findings
- **auday.ai** (abierto): titulares cortos, chips numerados "01 After a ride" a "06 Home", y capítulos "01 / DAYS" y "02 / CHAT". No acredita librerías — [auday.ai](https://auday.ai/)
- **margarethamilton.dev/en/** (sin abrir): diez capítulos a pantalla completa; el año y el tema cambian con la escena — [README](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/README.md)
- **apple.com/airpods-pro** (sin abrir): un tutorial de 2022 explica que la página usa imágenes que cambian una por una con el scroll mientras los elementos quedan fijos — [Setproduct](https://www.setproduct.com/blog/how-to-3d-animate-scroll). Contraejemplo útil: en 2019 la criticaron por secuestrar el scroll y cargar el procesador — [Daring Fireball](https://daringfireball.net/linked/2019/10/28/airpods-pro-scrolljacking-hell). La versión actual puede ser distinta.
- **SPYLT** (sin abrir): la paleta del producto funciona como navegación del recorrido; el estudio reporta premio Site of the Day de Awwwards — [Tubik Studio](https://tubikstudio.com/blog/spylt-case-study/)
- **Snow Fall, NYT** (sin abrir): se le acredita haber popularizado la narrativa con scroll — [Universidad de Missouri](https://mospace.umsystem.edu/bitstreams/23569fa7-5e5b-4074-8e72-ddbb263384ed/download). Enlace: [Snow Fall](https://www.nytimes.com/projects/2012/snow-fall/index.html)

### Inferences
- El más cercano a auday.ai con código abierto es margarethamilton.dev: sirve a la vez de referencia visual y técnica.

### Gaps
- apple.com, awwwards.com, sbs.com.au (The Boat) y ouraring.com están bloqueados en esta sesión.
- Setproduct, Daring Fireball, Tubik y la tesis se citan desde el resultado de búsqueda, no desde la página completa.

## ¿Qué estructuras narrativas comparten y pueden ser plantillas de escena?

### Takeaway
Los tres casos leídos comparten un arco: abrir con una sola idea, mostrar evidencia, llegar a un momento humano, demostrar y cerrar volviendo al inicio. scroll-craft lo formaliza como reconocimiento, tensión, giro, sustancia, alcance y compromiso.

### Cited Findings
- **auday.ai**: apertura con pregunta ("You may already own it"); promesa; precio; privacidad local; película; prueba con número (12.5 horas de batería); demo por momentos del día; momento humano ("When your heart raced"); chat; costos; cierre que repite "Back to every day you've lived." — [auday.ai](https://auday.ai/)
- **margarethamilton.dev**: apertura con cita, antecedentes, momento humano (su hija), archivo, clímax (alarma 1202), explicación del mecanismo, prueba (el código real), idea central, legado y cierre "Thank you, Margaret." — [README](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/README.md)
- **scroll-craft**: el recorrido va de Recognition, Tension, Turn, Substance, Range a Commitment; "a section that serves no beat is cut" — [SKILL.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md)
- Reglas de ritmo de scroll-craft: una emoción por acto, sin repetir en actos vecinos; un solo clímax, con el tramo más largo y un acto callado antes; 8 a 14 pantallas como referencia, no cuota — [SKILL.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md)
- Prohibiciones de scroll-craft: cifras inventadas en contadores, repetir el mismo recurso dos veces seguidas, centrar todo, texto con degradado y finales que se apagan — [SKILL.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md)
- **Contradicción:** scroll-craft prohíbe contadores tipo `01 / 06` — [SKILL.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md); auday.ai sí numera sus capítulos — [auday.ai](https://auday.ai/)

### Inferences
Plantillas propuestas (síntesis propia):

| Escena | Trabajo | Recurso sugerido | Ejemplo |
|---|---|---|---|
| 1. Apertura | Una frase que contradice lo esperado | Texto visible al cargar; estrellas o partículas | 1 |
| 2. Tensión | Nombrar el problema en 2 o 3 frases | Pin con fundido de textos | 2 |
| 3. Giro | Presentar la respuesta | Cambio de negro a crema o lila | 3, 4 |
| 4. Prueba con número | Un dato real con fuente | Número enorme, casi sin movimiento | Sin ejemplo directo |
| 5. Demo | Verlo funcionar paso a paso | Mockup fijo con pasos o secuencia de imágenes | 5, 7, 9 |
| 6. Alcance | Muchos casos de uso | Riel horizontal o muro a la deriva | 2, 8, 10 |
| 7. Momento humano | Una persona, una frase | Foto completa, silencio, tramo largo | 1 (Lauren) |
| 8. Cierre | Repetir la promesa y pedir una acción | Escena fija que no se apaga | 1, 2 |

- Como la referencia de Andrés numera escenas y eso le gustó, conviene conservar la numeración cuando sirva para navegar, no como adorno.
- El orden de 4 a 7 puede cambiar; lo constante es apertura, evidencia, momento humano y cierre.

### Gaps
- Son tres casos, no una muestra representativa. No se pudo revisar la estructura de Apple, The Boat ni Awwwards.
- No se buscó evidencia de que este arco convierta mejor.
