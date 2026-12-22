# Skills de diseño para páginas tipo escena

Acceso a todas las fuentes: 22 dic 2026. Estrellas = lo mostrado en la página de GitHub. "Última actualización" = commit más reciente de `main` según el feed `commits/main.atom` (UTC). Los SKILL.md se leyeron con WebFetch, que devuelve un resumen hecho por un modelo, no el texto literal: verificar redacción exacta antes de citar entre comillas. No se instaló ni ejecutó nada.

## 1. ¿Qué repos cubren narrativa por scroll, páginas cinematográficas, GSAP/Three.js/canvas o "gusto"?

### Takeaway
Existen y varios son buenos, pero ninguno de los revisados cubre completo el patrón de auday.ai (escenas fijas con fundido + partículas en canvas que se vuelven ondas + mockup de celular + navegación numerada). La mejor base es combinar scroll-craft (dirección y ritmo), MengTo/Skills (partículas y ficha por escena) y web-design-studio (respaldo y verificación), con la función de progreso de 3d-scroll-story.

### Cited Findings

**Tabla comparativa, por utilidad para "página-escena"**

| # | Repo | Estrellas | Licencia | Última actualización | HTML simple | Fuente de fecha |
|---|---|---|---|---|---|---|
| 1 | [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | 6.6k | MIT | 2026-09-30 | Sí: HTML/CSS/JS con motor propio | [feed](https://github.com/nateherkai/scroll-craft/commits/main.atom) |
| 2 | [MengTo/Skills](https://github.com/MengTo/Skills) | 12.8k | MIT | 2026-12-21 (repo) | Mixto: ejemplos GSAP/Lenis por npm; partículas sin librería | [feed](https://github.com/MengTo/Skills/commits/main.atom) |
| 3 | [MustBeSimo/web-design-studio](https://github.com/MustBeSimo/cinematic-scroll-skill) (antes cinematic-scroll-skill; la URL vieja muestra el nombre nuevo) | 65 | MIT | 2026-12-13 | Sí; plantilla Next.js opcional | [feed](https://github.com/MustBeSimo/web-design-studio/commits/main.atom) |
| 4 | [haplollc/3d-scroll-story](https://github.com/haplollc/3d-scroll-story) | 1 | MIT | 2026-11-07 | Sí; Three.js por CDN, sin compilar | [feed](https://github.com/haplollc/3d-scroll-story/commits/main.atom) |
| 5 | [agiwhitelist/auteur](https://github.com/agiwhitelist/auteur) | 943 | MIT | 2026-08-06 | Sí: sitios vanilla, WebGL/GSAP/Lenis | [feed](https://github.com/agiwhitelist/auteur/commits/main.atom) |
| 6 | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) (oficial) | 20.3k | MIT (la skill) | 2026-04-21 | Sí; React es una skill aparte | [feed](https://github.com/greensock/gsap-skills/commits/main.atom) |
| 7 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 132.2k | MIT | 2026-12-17 | Sí; revisa `index.html`; requiere Node 22+ | [feed](https://github.com/Leonxlnx/taste-skill/commits/main.atom) |
| 8 | [anthropics/skills, frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | 210.7k (todo el repo) | [Apache 2.0](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/LICENSE.txt) | 2026-09-03 (carpeta) | Sí, no fija stack | [feed](https://github.com/anthropics/skills/commits/main/skills/frontend-design.atom) |

El orden es criterio propio (ajuste al objetivo), no popularidad.

**Otros verificados, fuera del top 8**
- [oso95/scroll-world](https://github.com/oso95/scroll-world): 12.0k, MIT, [2026-07-29](https://github.com/oso95/scroll-world/commits/main.atom). Vanilla JS, pero la escena es video generado con servicios de pago (Monid, Higgsfield); el README estima unos US$27 por 6 escenas a 1080p. Estética de maqueta isométrica por defecto.
- [tsogjavklann/awwwards-3d](https://github.com/tsogjavklann/awwwards-3d): 48, MIT, [2026-05-08](https://github.com/tsogjavklann/awwwards-3d/commits/main.atom). HTML de un archivo por defecto; Three.js r170 + GSAP 3.12.5 + Lenis 1.1.0. Es para 3D real; sus 20 antipatrones sí sirven. (Un buscador decía 12 estrellas; se usa lo visto en GitHub.)
- [alirezarezvani/claude-skills, epic-design](https://raw.githubusercontent.com/alirezarezvani/claude-skills/main/engineering-team/skills/epic-design/SKILL.md): [31.5k (todo el repo), MIT](https://github.com/alirezarezvani/claude-skills); carpeta actualizada [2026-10-31](https://github.com/alirezarezvani/claude-skills/commits/main/engineering-team/skills/epic-design.atom). Un HTML autocontenido con GSAP por CDN; sistema de 6 profundidades. Riesgo: obliga a 3 capas por sección y animación en cada texto, contrario a "una idea por escena".
- [v1bh0r/cinematic-scroll-story-claude-skill](https://github.com/v1bh0r/cinematic-scroll-story-claude-skill): 0 estrellas, 2 commits, licencia no mostrada (por aclarar). WebGL2 sin librerías, HTML simple. Sin licencia clara no conviene copiar código.
- [mannarch/cinematic-scroll-site](https://github.com/mannarch/cinematic-scroll-site): 0 estrellas, MIT, 3 commits. Video convertido a cuadros en canvas + GSAP + Lenis.
- narrative-scroll: solo se vio el [PR #562](https://github.com/BehiSecc/awesome-claude-skills/pull/562), cerrado sin integrar el 1 nov 2026 porque el repo enlazado tenía 0 estrellas. Su URL propia queda por aclarar.
- Hermes Agent (NousResearch) incluye ports MIT de [scrollcraft](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/web-development/scrollcraft/SKILL.md) y [auteur](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/creative/auteur/SKILL.md). Mejor citar los originales.

### Inferences
- Las estrellas no predicen el ajuste: taste-skill (132k) y frontend-design (211k) dicen poco o nada de escenas fijas; el repo con el mecanismo más parecido (3d-scroll-story) tiene 1 estrella y 2 commits, así que sirve como idea, no como dependencia probada.

### Gaps
- No se revisó código fuente de los motores ni se probaron resultados. No hay evidencia independiente de calidad; las afirmaciones de cada repo son de sus autores.

## 2. ¿Qué instruye realmente cada SKILL.md?

### Takeaway
scroll-craft dirige emoción y ritmo; MengTo da recetas pequeñas con números; web-design-studio asegura que la página no se rompa; auteur funciona como producción de cine; GSAP es manual técnico; taste-skill y frontend-design son criterio visual general.

### Cited Findings

**1. scroll-craft**
- Proceso: entrevista de 8 preguntas, brief con curva de emociones, elegir 1 de 8 "gramáticas" de página, repartir recursos por escena, construir, verificar scrolleando en navegador sin ventana — [port del SKILL.md](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/web-development/scrollcraft/SKILL.md).
- 4 a 7 momentos; largo total de 8 a 14 pantallas; mínimo 4 familias de recurso; ninguna dos veces seguidas; máximo 2 escenas de video ligado al scroll; un solo clímax — [misma fuente](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/web-development/scrollcraft/SKILL.md).
- Gramáticas: película continua, editorial por capítulos, superficie viva, mundo continuo, póster tipográfico, galería, pantalla dividida, cortes rítmicos. "Editorial por capítulos" cambia de fondo con corte seco en cada capítulo, pero prohíbe fundidos en actos fijos — [uniqueness.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/uniqueness.md).
- Familias: scrub, pin, pan, reveal, kinetic, parallax, count, flow, pointer, y `drift` (el fondo interpola entre 3 a 5 colores). En `pin`, los textos entran y salen traslapados cerca de 15%. No cubre canvas ni partículas; sugiere derivar efectos propios de la variable CSS de progreso `--sc-p` — [devices.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/devices.md).

**2. MengTo/Skills** (colección grande; sirven piezas sueltas)
- `cinematic-scroll-storytelling`: GSAP + ScrollTrigger + Lenis, instalados por npm. Escena fija: `end "+=140%"`, `scrub 1.1`; media de escala 1.08 a 1; textos que suben 40px; revelado de palabras de 0.8 a 1.1s con 0.035 a 0.07s entre palabras; sin rebotes — [SKILL.md](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cinematic-scroll-storytelling/SKILL.md).
- `scroll-world-storytelling`: 5 a 7 momentos (gancho, antes, regla nueva, mecanismo, prueba, resultado, acción). Ficha por momento: escena, antetítulo de 2 a 4 palabras, titular de 3 a 8, cuerpo de una frase (menos de 24 palabras), evidencia, movimiento, peso de 0.7 a 1.8 pantallas, CTA solo al final. Tres modos: video, Three.js o HTML/datos/tipografía — [SKILL.md](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md).
- `ambient-section-particles`: canvas a partir de unas 40 partículas; base de 54, tamaño 4 a 12, DPR máximo 2; densidad por área; un solo requestAnimationFrame; pausa fuera de pantalla y en pestaña oculta; zona tranquila detrás del texto; versión estática con movimiento reducido — [SKILL.md](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ambient-section-particles/SKILL.md).
- `editorial-portfolio-chapters`: base casi negra, blanco cálido y un campo de color apagado por proyecto — [SKILL.md](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-portfolio-chapters/SKILL.md).
- También lista `scroll-scrubbed-word-reveal`, `masked-reveal`, `scroll-progress-timeline`, `globe-particles` y `scroll-scrubbed-object-handoff` (no leídas) — [carpeta](https://github.com/MengTo/Skills/tree/main/agent-skills/web-design).

**3. web-design-studio (skill `cinematic-scroll`)**
- Un momento distintivo con secuencia: apertura, transformación, pausa legible, salida; construir y revisar esa parte antes de ampliar. Un solo reloj de scroll y un dueño por propiedad. Siempre un cuadro completo visible a cualquier altura. El texto se queda quieto mientras se lee — [SKILL.md](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/SKILL.md).
- Receta editorial: pista alta con escenario sticky de `100svh`; un valor de progreso; probar 0, 33, 66 y 100% y también en reversa; en móvil apilar y quitar pines por defecto; sin librería instalada, un actualizador de scroll que mueve variables CSS — [editorial-story.md](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/references/editorial-story.md).
- No tiene receta de partículas en vivo ni de mockup de celular; el fundido solo se menciona como opción — [recipe-catalog.md](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/references/recipe-catalog.md).
- Trae además `scroll-audit` (califica una página) y `launch-page-strategy` (qué debe decir y probar) — [repo](https://github.com/MustBeSimo/cinematic-scroll-skill).

**4. 3d-scroll-story**
- Una sección alta con escenario sticky; pasos de `118svh`; `storyProgress()` da 0 en el inicio y k cuando el paso k llega al 60% de la pantalla. Todo se deriva de ese número, así se puede cambiar el largo del texto sin recalibrar. Repetir una pose = pausa de lectura. Suavizado independiente de los cuadros por segundo — [SKILL.md](https://raw.githubusercontent.com/haplollc/3d-scroll-story/main/SKILL.md).
- Incluye celular 3D con la pantalla como textura, de preferencia captura real de la app; imagen fija si falla WebGL; exige etiquetar contenido simulado — [SKILL.md](https://raw.githubusercontent.com/haplollc/3d-scroll-story/main/SKILL.md).

**5. auteur**
- Antes del código, hoja de compromisos de 7 campos: clímax, color, tipografía, ruptura de cuadrícula, presupuesto de movimiento (máximo 3 familias), revisión de reflejos y clichés evitados — [port del SKILL.md](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/creative/auteur/SKILL.md).
- Tiene revisor automático de clichés (`slopscan`), capturas a 390/768/1440, prueba de fluidez; metas LCP < 2.5s, CLS < 0.1; suavizado de scrub 0.3 a 0.8 — [misma fuente](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/creative/auteur/SKILL.md).

**6. gsap-skills**
- 8 skills: core, timeline, scrolltrigger, plugins, utils, react, performance, frameworks — [repo](https://github.com/greensock/gsap-skills).
- ScrollTrigger: animar hijos, nunca el elemento fijado; crear los triggers de arriba a abajo; `refresh()` tras cargar fuentes o imágenes; no mezclar `scrub` con `toggleActions`. Esa skill no trata movimiento reducido ni CDN — [SKILL.md](https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-scrolltrigger/SKILL.md).

**7. taste-skill (2.6)**
- Oferta clara en unos 3 segundos; una idea domina; estudiar 3 sitios pares; mínimo 8 secciones en sitios completos y landings; scripts para elegir dirección y revisar en navegador. No detalla escenas fijas — [SKILL.md](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md).
- Las variantes "high-end-visual-design", "minimalist-ui" y "gpt-taste" ya se movieron a otro repo, `taste-skill-classics` (no revisado) — [README](https://github.com/Leonxlnx/taste-skill).

**8. frontend-design**
- Plan, revisión, construcción y crítica: 4 a 6 colores, tipografías con función, concepto en una frase, un momento de movimiento orquestado. No menciona scroll — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md).

### Inferences
- Para un archivo único, el patrón más ligero es sticky + una función de progreso + variables CSS + canvas 2D, sin GSAP, Lenis ni Three.js. GSAP se justifica si hay líneas de tiempo complejas.

### Gaps
- Del original de auteur se leyó el README, y el contenido del SKILL.md vía el port de Hermes (que fija el commit `9bca227d`): puede haber diferencias con la versión actual. Las reglas numéricas de scroll-craft vienen del port v1.0.0, contrastadas con SKILL.md, devices.md, uniqueness.md y feel.md originales.

## 3. ¿Qué reglas y estructuras vale la pena adaptar?

### Takeaway
Tomar unas 12 reglas y tres plantillas (ficha por escena, curva de emociones, prueba de recorrido). Hay que anular a propósito las reglas "anti-cliché" que prohíben justo lo que gusta de auday.ai.

### Cited Findings
- **Ficha por escena** con límites de palabras y peso en pantallas — [scroll-world-storytelling](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md).
- **Curva de emociones antes de elegir efectos**: una emoción por escena, sin repetir contiguas; un solo clímax, precedido por silencio y con el mayor espacio; final que se queda quieto. Frase de prueba: "es el sitio donde ___" — [feel.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/feel.md).
- **Prueba en frío**: recorrer la página, escribir una palabra por escena y comparar con el plan; si no coincide, se corrige la página — [feel.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/feel.md).
- **Progreso por escena, no por pixel** (umbral 60%) y pausas repetidas — [3d-scroll-story](https://raw.githubusercontent.com/haplollc/3d-scroll-story/main/SKILL.md).
- **Trampas de sticky**: ningún ancestro con `overflow: hidden` ni transform; `svh` con respaldo `vh` — [3d-scroll-story](https://raw.githubusercontent.com/haplollc/3d-scroll-story/main/SKILL.md).
- **Nunca pantalla vacía** entre escenas: composición base siempre visible; se animan capas hijas, no el escenario entero — [editorial-story.md](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/references/editorial-story.md).
- **Contenido completo sin JS, con movimiento reducido y si falla el canvas** — [cinematic-scroll](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/SKILL.md).
- **Reglas de canvas**: DPR máximo 2, un bucle, pausa fuera de vista, límite al salto de tiempo — [ambient-section-particles](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ambient-section-particles/SKILL.md); animar por tiempo y no por cuadro — [ANTI_PATTERNS.md](https://raw.githubusercontent.com/tsogjavklann/awwwards-3d/main/references/ANTI_PATTERNS.md).
- **Animar solo transform, opacity y clip-path; velo oscuro solo detrás del texto, no en toda la foto** — [scrollcraft](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/web-development/scrollcraft/SKILL.md).
- **Scroll nativo reversible, sin secuestrar la rueda; probar rápido, lento y hacia atrás; anchos 390/768/1024/1440** — [scroll-world-storytelling](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md).

**Choques con el estilo de auday.ai (según la descripción dada en el encargo)**
- frontend-design señala como cliché de IA el fondo crema con serif de alto contraste y acento terracota, el fondo casi negro con un acento brillante, resaltar una palabra del titular, y numerar lo que no es secuencia real. Pero dice que el brief manda si pide ese estilo — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md).
- taste-skill evita cursivas de acento, numeración "01/02" y serif salvo que la identidad o el pedido lo requieran — [SKILL.md](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md).
- scroll-craft prohíbe contadores "01 / 06" — [scrollcraft](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/web-development/scrollcraft/SKILL.md).
- auteur prohíbe crema por reflejo, Instrument Serif y Playfair Display como serif automática, y `window.addEventListener('scroll')`; acepta excepciones con justificación escrita — [auteur](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/creative/auteur/SKILL.md).

### Inferences
- "página-escena" debe declarar licencias explícitas: serif/cursiva grande, negro/lila/crema por escena y navegación numerada (justificada porque las escenas sí son una secuencia y los números son enlaces útiles). Si se usa junto con otra skill, debe quedar claro cuál manda, o se cancelan.
- Las ondas que nacen de partículas hay que escribirlas aparte: cada partícula con dos posiciones (dispersa y sobre una curva senoidal) mezcladas por el progreso de la escena. Es propuesta propia, no viene de estos repos.
- Estructura sugerida: SKILL.md corto (cuándo usarla, proceso, licencias, reglas duras) + `references/escenas.md` (catálogo) + `references/ritmo.md` + `references/canvas.md` + `references/verificacion.md` + `assets/plantilla.html` funcional.
- Propuesta de proceso: brief, 5 a 7 fichas, curva y clímax, versión estática completa, escena clave, resto, prueba en frío en computadora y celular.

### Gaps
- auday.ai no se analizó aquí. No se encontró una skill con partículas que se vuelven ondas; la búsqueda no fue exhaustiva.

## 4. Debilidades, traslape con Hallmark/Impeccable y seguridad

### Takeaway
Conviene tomar ideas y escribir una skill propia, sin instalar los paquetes. El mayor cuidado es taste-skill (gancho automático al terminar) y los repos que llaman servicios de pago o navegan sitios. Hallmark ya tiene scroll, pero limitado a propósito.

### Cited Findings

**Seguridad**
- taste-skill: gancho Stop que ejecuta `gate.mjs` con límite de 600s; la página del repo dice que viene solo en el kit completo; también hay `install.sh` y más de 20 scripts — [SKILL.md](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md), [repo](https://github.com/Leonxlnx/taste-skill).
- scroll-craft: pide permiso de Bash; clave opcional `KIE_AI_API_KEY` (kie.ai, de pago) solo para generar imágenes o video; `serve.mjs --lan` abre el servidor a la red local; no se vieron ganchos — [SKILL.md](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md). Su último commit fue de correcciones de seguridad y Windows — [feed](https://github.com/nateherkai/scroll-craft/commits/main.atom).
- auteur: sus scripts leen awwwards, Bing, Pinterest, are.na y bancos de recursos; sin claves; se puede omitir — [repo](https://github.com/agiwhitelist/auteur).
- scroll-world: varias CLIs con cuenta y saldo; sube imágenes a almacenamiento de Monid con URL firmada — [SKILL.md](https://raw.githubusercontent.com/oso95/scroll-world/main/skills/scroll-world/SKILL.md).
- web-design-studio: muchos scripts Node; fal.ai opcional; vende una edición Pro; no se mencionan ganchos — [repo](https://github.com/MustBeSimo/cinematic-scroll-skill).
- gsap-skills: no se listan scripts ni ganchos — [repo](https://github.com/greensock/gsap-skills). frontend-design: solo SKILL.md y LICENSE.txt visibles — [carpeta](https://github.com/anthropics/skills/tree/main/skills/frontend-design).

**Debilidades**
- scroll-craft: exige entrevista, registro de huellas, Node, ffmpeg y Playwright; mucho proceso para una página sencilla — [repo](https://github.com/nateherkai/scroll-craft).
- MengTo: más de 100 skills de diseño web, varias por estilo concreto; instalar todo mete ruido — [carpeta](https://github.com/MengTo/Skills/tree/main/agent-skills/web-design). Un tercero señaló que `gsap-scrolltrigger-storytelling` no trae código ejecutable (visto solo en resultado de búsqueda) — [Tessl](https://tessl.io/registry/skills/github/MengTo/Skills/gsap-scrolltrigger-storytelling/review).
- taste-skill: el mínimo de 8 secciones choca con una página de pocas escenas — [SKILL.md](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md).

**Traslape con lo ya instalado (leído localmente; copias sincronizadas en esta sesión)**
- Hallmark, `references/scroll-choreography.md`: ya incluye capítulo fijo, titular ligado al scroll, línea de progreso y díptico sticky, pero impone "One pattern per page", nunca sobre texto corrido, solo mejora CSS, y prohíbe un listener de scroll como respaldo. Inferencia: probablemente por eso se siente básico para este fin. (Archivo local `hallmark/references/scroll-choreography.md`)
- Impeccable, `reference/overdrive.md`: menú general de técnicas ambiciosas (View Transitions, scroll CSS, WebGL, canvas) y pide proponer 2 a 3 direcciones antes de construir; no da gramática de escenas ni ritmo. (Archivo local `.../impeccable/skills/impeccable/reference/overdrive.md`, misma raíz)
- frontend-design y taste-skill se traslapan sobre todo con criterio anti-cliché que Hallmark e Impeccable ya cubren.

### Inferences
- Reparto razonable: página-escena dirige y construye; Impeccable critica y pule al final; awesome-design-md aporta referencia de color y tipografía. No activar Hallmark en la misma página: su límite de un patrón marcaría como error lo buscado.
- Al adaptar texto o código MIT/Apache, conservar el aviso de licencia y atribución. Para ideas reescritas, basta anotar créditos en la skill.

### Gaps
- `gsap.com` bloqueado: los términos de la licencia de la librería GSAP (distinta de la MIT de sus skills) quedan por aclarar.
- `hermes-agent.nousresearch.com` bloqueado; se usó el archivo en raw.githubusercontent.com.
- "Sin ganchos" significa "no se vio en la página"; no se abrieron los manifiestos `.claude-plugin`. Revisarlos antes de instalar cualquiera.
