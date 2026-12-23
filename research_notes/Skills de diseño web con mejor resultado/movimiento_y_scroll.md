# Skills de movimiento, scroll cinematográfico, partículas y 3D (diciembre de 2026)

## ¿Cuáles muestran resultados reales y qué tan cerca están de auday.ai?

### Takeaway
Ninguna skill revisada demuestra la receta completa de auday.ai (partículas que forman figuras + escenas fijas con fotografía + reloj y teléfono que entran girando). Las más cercanas por piezas son Struq (dirección de arte), immersive-section (una escena protagonista), cool-particles (partículas) y auteur (páginas cinematográficas).

### Cited Findings
Etiquetas: **VISTO** = abrí imágenes o cuadros animados publicados por el autor; **RENDERIZADO** = abrí la página o el código en un navegador aislado; **NO VISTO** = sin evidencia visual revisada. La cercanía a auday.ai es juicio propio.

- **Referencia, [auday.ai](https://auday.ai), VISTO en capturas:** fondo negro con cinta de partículas blancas, partículas que pasan a líneas, serif fina con itálica, lila apagado, reloj y teléfono recortados, fotografía a pantalla completa, figuras de puntos en azul, verde, lila y dorado apagados, secciones crema.
- **1. Struq, [struqapp/struq-design](https://github.com/struqapp/struq-design), VISTO:** la más cercana en tipografía, fotografía y contención. [Brume](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/assets/readme/showcase/brume.webp): niebla pálida y serif condensada. [Lowlight](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/assets/readme/showcase/lowlight.webp): foto que crece a pantalla completa. [Halide](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/assets/readme/showcase/halide.webp): vidrio que gira con el scroll. [Vuur](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/assets/readme/showcase/vuur.webp): horno y crema.
- Advertencia sobre esas muestras: el [README](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/README.md) aclara que Brume, Lowlight, Halide y Ostrava Steel se hicieron "the Struq way", antes de que la skill contuviera el método; de esa galería, solo Vuur se hizo con la skill.
- Evidencia adicional de Struq, VISTO: tres ejemplos incluidos, descritos como esqueletos de sitios que "the skill built and an art director passed" ([README de ejemplos](https://github.com/struqapp/struq-design/blob/HEAD/skills/struq/examples/README.md)). [Halden](https://github.com/struqapp/struq-design/tree/HEAD/skills/struq/examples/halden) (lámpara de vidrio, serif, verde oscuro y ámbar) y [Oostwerk](https://github.com/struqapp/struq-design/tree/HEAD/skills/struq/examples/oostwerk) (canal nocturno ilustrado, serif) son muy buenos también en móvil. Defecto visible: en un cuadro de Halden el texto pequeño choca con el título. [Van Rijn](https://github.com/struqapp/struq-design/tree/HEAD/skills/struq/examples) es sobrio, tipo plano técnico.
- **2. immersive-section, [DanteboIz420/immersive-section-skill](https://github.com/DanteboIz420/immersive-section-skill), VISTO (9 animaciones):** acabado muy alto. La más afín es [velas](https://raw.githubusercontent.com/DanteboIz420/immersive-section-skill/HEAD/media/candles.webp) (cálida, serif contenida); también [libro que vuela sobre crema](https://raw.githubusercontent.com/DanteboIz420/immersive-section-skill/HEAD/media/volumes.webp). Otras, como el vórtice, son más coloridas. El autor dice que velas salió de un solo prompt sin imagen de referencia y publica el prompt ([README](https://raw.githubusercontent.com/DanteboIz420/immersive-section-skill/HEAD/README.md)).
- **3. cool-particles, [kelvinkn17/skills](https://github.com/kelvinkn17/skills/tree/HEAD/skills/cool-particles), VISTO y RENDERIZADO:** la imagen promocional usa la paleta iridiscente `holo`, demasiado llamativa. Con paletas blanca, lila-azul apagada y dorada, el corazón, el globo, la cinta ondulada y la gema se acercan mucho a las figuras de auday. Los dos cohetes quedaron a medio formar en mi captura.
- **4. auteur, [agiwhitelist/auteur](https://github.com/agiwhitelist/auteur), VISTO y RENDERIZADO desde [gh-pages](https://github.com/agiwhitelist/auteur/tree/gh-pages):** [portada propia](https://raw.githubusercontent.com/agiwhitelist/auteur/HEAD/assets/readme/hero.webp) con 131,072 partículas crema que forman una palabra (la portada de partículas más parecida a auday); [Horo](https://raw.githubusercontent.com/agiwhitelist/auteur/HEAD/assets/readme/horo.webp), reloj con serif fina y casi blanco; [Hale](https://raw.githubusercontent.com/agiwhitelist/auteur/HEAD/assets/readme/hale.webp), microscopio en despiece; [Atlas](https://raw.githubusercontent.com/agiwhitelist/auteur/HEAD/assets/readme/atlas.webp), paisajes ligados al scroll. Defectos: etiquetas del menú casi ilegibles en Atlas, título encima de la palabra de partículas. Flux, Swarm, Drift, Static y Proof son neón o estridentes.
- **5. walk-in, [Motionsites-AI/walk-in-skill](https://github.com/Motionsites-AI/walk-in-skill), VISTO (6) y RENDERIZADO (barbería y casa de té):** lo más fotorrealista; la cámara entra por la puerta y llega a la silla, con serif itálica y luz cálida. En móvil el letrero queda cortado detrás del nombre.
- **6. stagecraft, [r33hab/stagecraft](https://github.com/r33hab/stagecraft), VISTO (una animación):** página oscura de cámara, competente pero no de las más bellas. Entra por sus reglas y pruebas.
- **Inspiración: particle-studio, [TheIrumStudio/particle-studio](https://github.com/TheIrumStudio/particle-studio), VISTO:** ballena, infinito y loto de partículas espectaculares ([imágenes](https://github.com/TheIrumStudio/particle-studio/tree/HEAD/docs/media)), con color más saturado que auday.
- **Segunda línea, VISTO:** [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) (Heliotrope y Selene atractivos, Otis caricaturesco); [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill) (buena foto, aire de tienda); [MustBeSimo/web-design-studio](https://github.com/MustBeSimo/web-design-studio) (Aether muy bueno, otros cian neón); [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills) (buen motor en despiece, pabellón de videojuego); [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) (competente, comercial).
- **Descartadas por gusto, VISTO:** [smixs/visual-story](https://github.com/smixs/visual-story) (rosa y lima neón); [AThevon/genjutsu](https://github.com/AThevon/genjutsu) (sus evaluaciones con y sin skill son honestas, pero las versiones *sin* skill se acercan más a auday).
- **Plantillas menores, RENDERIZADO:** [ashely-zhang/smooth-scroll-storytelling-skill](https://github.com/ashely-zhang/smooth-scroll-storytelling-skill) (crema y serif, calmada pero genérica; sirve la receta de palabras que se enfocan); [lichuanjie31-prog/cinematic-scroll-story](https://github.com/lichuanjie31-prog/cinematic-scroll-story) (solo vi el primer cuadro).
- **NO VISTO:** [juliobsz/skills](https://github.com/juliobsz/skills) (/awwwards y /jury; su demo está en YouTube), [viettranx/3dviz-pro-max](https://github.com/viettranx/3dviz-pro-max), [oil-oil/oil-motion](https://github.com/oil-oil/oil-motion), [iart-ai/webgl-animation-skills](https://github.com/iart-ai/webgl-animation-skills), [bendrape1-byte/silk-design](https://github.com/bendrape1-byte/silk-design), [emilkowalski/skills](https://github.com/emilkowalski/skills), [greensock/gsap-skills](https://github.com/greensock/gsap-skills).

### Inferences
- Popularidad y belleza no coinciden: Struq tenía 14 estrellas y stagecraft 1, frente a 6,668 de scroll-craft y 20,353 de gsap-skills ([búsqueda de GitHub](https://api.github.com/search/repositories?q=struq-design), 23-dic-2026).
- Struq gana por gusto, no por garantía: su mejor galería es en gran parte anterior a la skill. Halden, Oostwerk y Vuur son la evidencia más justa.
- La mejor skill propia sería un orquestador con módulos: dirección de arte, partículas, escena 3D, foto fija, dispositivos y verificación.

### Gaps
- No se abrió ninguna demo en vivo: bloqueados *.github.io, struq.app, motionsites.ai, scrolltide.co, skills.klvn.dev, genjutsu.athevon.dev y YouTube.
- Las muestras fueron elegidas por sus autores; no se generó una página con cada skill y el mismo encargo.
- Ninguna muestra vista enseña teléfonos o relojes que entren girando como en auday; esa pieza queda por construir.
- Google Fonts estaba bloqueado, así que mis renders usan letras sustitutas.

## ¿Qué contiene cada una y funciona en un solo HTML sin compilación?

### Takeaway
immersive-section es la única finalista pensada desde el inicio para un `index.html`. cool-particles se puede incrustar tras convertirla a JavaScript; auteur entrega páginas estáticas; walk-in necesita carpeta de medios y servidor; Struq se apoya en React/Next.js.

### Cited Findings
- **immersive-section:** un [SKILL.md](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/skills/immersive-section/SKILL.md) de 16 KB, sin scripts. Trae three.js 0.180 desde CDN con salida HTML si no carga, texturas dentro del archivo, bucle de progreso con pausa fuera de pantalla y revisión en 10 a 12 puntos del scroll. Hace UNA sección, no una página.
- Choque con auday: esa skill dice que el fundido entre dos escenas es la razón más común de que se sientan baratas ([SKILL.md](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/skills/immersive-section/SKILL.md)). stagecraft coincide: "Two full backgrounds never crossfade" ([craft.md](https://github.com/r33hab/stagecraft/blob/HEAD/references/craft.md)).
- **cool-particles:** [kit](https://github.com/kelvinkn17/skills/tree/HEAD/skills/cool-particles/kit) WebGL2 sin dependencias, unos 142 KB de TypeScript sin minificar; cinco estilos de punto, nueve movimientos incluido `morph`, y fuentes desde texto, SVG, imagen o GLB. Lo convertí a JavaScript y funcionó sin empaquetador. `morph` corre por tiempo, no por scroll.
- **auteur:** [SKILL.md](https://github.com/agiwhitelist/auteur/blob/HEAD/SKILL.md) de 20 KB, [referencias](https://github.com/agiwhitelist/auteur/tree/HEAD/reference) de cine por scroll, hoja de compromisos, motor scroll-flight y revisores de texto genérico, movimiento y color. Páginas HTML estáticas, algunas con three, GSAP y Lenis desde CDN.
- **walk-in:** la [guía del motor](https://github.com/Motionsites-AI/walk-in-skill/blob/HEAD/plugins/walk-in/skills/walk-in/references/scrub.md) decodifica cada cuadro del video en un worker y lo dibuja según el scroll. Prohíbe mover `video.currentTime`. No funciona con doble clic: necesita servidor. La [guía de medios](https://github.com/Motionsites-AI/walk-in-skill/blob/HEAD/plugins/walk-in/skills/walk-in/references/media.md) acepta un recorrido grabado con teléfono de 4 a 8 segundos, video generado, o material prestado marcado como provisional.
- **Struq:** 44 bloques React/Next.js, cada uno con versión quieta; kits de zoom fijo, titulares y cámara; paletas, parejas tipográficas, fotos CC0 y `check.mjs` ([README](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/README.md), [skill](https://github.com/struqapp/struq-design/tree/HEAD/skills/struq)).
- **stagecraft:** [craft.md](https://github.com/r33hab/stagecraft/blob/HEAD/references/craft.md) da números concretos. Un objeto "portador" atraviesa todos los capítulos; un capítulo nuevo se solapa 0.3 a 0.5 pantallas; una frase de 4 a 17 palabras se sostiene 1 a 1.4 pantallas; un párrafo de hasta 60 palabras, 1.5; palabras desenfocadas entran en 1 s. Las pruebas requieren npm.
- **scrolltide ai-studio:** su [SKILL.md](https://github.com/scrolltide/ai-studio-skill/blob/HEAD/skills/scrolltide-ai-studio/SKILL.md) contempla un único `index.html` desde patrones cuando no se quiere compilación, aunque su biblioteca es Vite + React.
- **emilkowalski/skills:** 23 skills de pulido de interfaz, sin scripts. [choreograph](https://github.com/emilkowalski/skills/blob/HEAD/skills/choreograph/SKILL.md): una entrada por contenedor y menos piezas en movimiento. [apple-design](https://github.com/emilkowalski/skills/blob/HEAD/skills/apple-design/SKILL.md): resortes, inercia y respuesta al tocar. No es para escenas.
- **gsap-skills:** [ocho skills](https://github.com/greensock/gsap-skills/tree/HEAD/skills) de uso técnico correcto, sin dirección estética.

### Inferences
- **Tomar / evitar.** Struq: tomar foto que se expande, serif y un acento; evitar pantalla de carga, cursor propio y pie "Made with Struq". immersive-section: tomar estructura y salida segura; evitar aplicarla a toda la página. cool-particles: tomar motor y punto cuadrado; evitar `holo`. auteur: tomar hoja de compromisos y revisores; evitar neón y búsqueda automática. walk-in: tomar motor de cuadros; evitar videos largos. stagecraft: tomar números y pruebas.
- El fundido de fotos de auday puede conservarse, pero breve y con el texto saliendo antes de que entre el siguiente; en la referencia también hay textos encimados a mitad del cambio.
- Incrustar cool-particles exige convertir TypeScript una vez y conectar `morph` al progreso del scroll.

### Gaps
- No se probó un archivo único completo que combine las piezas.
- No se midió el peso final comprimido.

## ¿Cómo tratan el iPhone, el rendimiento y el movimiento reducido?

### Takeaway
stagecraft tiene el sistema de pruebas más completo e immersive-section y cool-particles las mejores protecciones ligeras. Nada se probó en un iPhone real.

### Cited Findings
- **stagecraft:** pruebas en escritorio, Android limitado, iPhone WebKit, Firefox y movimiento reducido, con pausas de lectura, pantallas vacías, textos encimados y accesibilidad ([README](https://github.com/r33hab/stagecraft)). Tres niveles de dispositivo; el bajo recibe imágenes fijas y el alto limita la densidad de píxeles a 1.5 ([performance.md](https://github.com/r33hab/stagecraft/blob/HEAD/references/performance.md)). El autor informa 34/34 revisiones con la skill y 25/34 sin ella; es medición propia.
- **immersive-section:** composición propia para teléfono, límites de densidad, botones de 44 px y revisión a 375×667 y 390×844; con movimiento reducido las escenas cambian por pasos ([SKILL.md](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/skills/immersive-section/SKILL.md)).
- **cool-particles:** pausa fuera de pantalla, tope de cuadros y píxeles, baja de calidad automática, recuperación de WebGL, imagen de respaldo y un cuadro quieto con movimiento reducido ([SKILL.md](https://github.com/kelvinkn17/skills/blob/HEAD/skills/cool-particles/SKILL.md)).
- **walk-in:** en pantallas cuyo lado corto baja de unos 820 px decodifica a 1280×720, mantiene unos 36 cuadros listos y deja la imagen fija si falta `VideoDecoder` ([scrub.md](https://github.com/Motionsites-AI/walk-in-skill/blob/HEAD/plugins/walk-in/skills/walk-in/references/scrub.md)). Los repositorios de [barbería](https://github.com/Motionsites-AI/barbershop-walk-in) y casa de té pesaron unos 30 y 56 MB al clonarlos, incluida documentación.
- **auteur:** pide imagen fija para movimiento reducido y advierte que montar WebGL por escena acumula memoria ([scroll-cinema.md](https://github.com/agiwhitelist/auteur/blob/HEAD/reference/scroll-cinema.md)). En mi render, Atlas con movimiento reducido mostró una imagen fija rica.
- **Struq:** cada bloque tiene versión quieta, pero el [README](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/README.md) admite que las páginas con escenas fijas pueden romperse y que una aparición puede quedar vacía en la primera versión.
- Mis renders locales de [auteur](https://github.com/agiwhitelist/auteur/tree/gh-pages), [walk-in](https://github.com/Motionsites-AI/walk-in-skill) y [ashely-zhang](https://github.com/ashely-zhang/smooth-scroll-storytelling-skill) no tuvieron desborde horizontal a 1440 px; tampoco los móviles probados (Atlas y barbería, 390 px).

### Inferences
- Para iPhone: un solo lienzo WebGL en toda la página, densidad máxima 1.5 a 2, y foto fija con HTML legible antes de cargar partículas.

### Gaps
- Sin prueba en iPhone ni Safari reales. Mis cuadros por segundo usaron gráficos por software y no predicen un teléfono.
- El movimiento reducido solo se comprobó visualmente en Atlas de auteur; lo demás es lo que declara cada repositorio.

## ¿Qué licencia, actividad, tamaño y riesgos tienen?

### Takeaway
Las finalistas permiten uso comercial, pero immersive-section tiene términos propios. Conviene copiar ideas y piezas revisadas, no instalar todo; auteur y Struq son las que más red y comandos usan.

### Cited Findings
Estrellas vía [API de búsqueda de GitHub](https://api.github.com/search/repositories?q=auteur), 23-dic-2026; fechas del último commit clonado.

| Skill | Licencia | Estrellas | Último cambio | Tamaño y código | Riesgo principal |
|---|---|---|---|---|---|
| [Struq](https://github.com/struqapp/struq-design) | MIT | 14 | 20-dic-2026 | ~39.5 MB; 205 archivos de código | Descarga imágenes de struq.app; MCP opcional con cuenta |
| [immersive-section](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/LICENSE) | Propia: gratis incluso con clientes; no revender; medios excluidos | 276 | 18-dic-2026 | 16 archivos; sin scripts | Línea promocional en el primer mensaje |
| [cool-particles](https://github.com/kelvinkn17/skills) | MIT | 139 | 2-dic-2026 | 14 archivos de código | Exportar pide Bun, ffmpeg y Playwright |
| [auteur](https://github.com/agiwhitelist/auteur) | MIT | 944 | 6-ago-2026 | ~48 MB; 9 scripts | Consulta sitios externos; permite llamar otras IA y ejecutar Node |
| [walk-in](https://github.com/Motionsites-AI/walk-in-skill) | MIT | 207 | 21-dic-2026 | 19 archivos; sin scripts | Generar video cuesta créditos; pide preguntar antes |
| [stagecraft](https://github.com/r33hab/stagecraft) | MIT | 1 | 16-nov-2026 | 330 archivos; 117 de código | Dependencias npm para pruebas |

- Una búsqueda por nombre de archivo no halló hooks (programas automáticos) en estas seis; no equivale a auditoría de seguridad. Base: [árbol de auteur](https://github.com/agiwhitelist/auteur), [árbol de Struq](https://github.com/struqapp/struq-design) y los demás repositorios de la tabla.
- [particle-studio](https://github.com/TheIrumStudio/particle-studio) usa "Particle Studio Noncommercial License 1.0": no apta para uso comercial.
- scrolltide separa licencias: skill MIT; su biblioteca puede usarse en sitios de clientes, pero no redistribuirse ([LICENSE](https://github.com/scrolltide/ai-studio-skill/blob/HEAD/LICENSE)). MotionSites hace algo similar con ejemplos y medios ([LICENSE](https://github.com/Motionsites-AI/claude-skill/blob/HEAD/LICENSE)).
- scroll-craft: un reporte abierto dice que su servidor local 0.3.1 entrega archivos ocultos, incluida una clave en `.env` ([issue 14](https://github.com/nateherkai/scroll-craft/issues/14)). Yo no lo reproduje.

### Inferences
- Ruta más segura: escribir una skill propia y conservar avisos de licencia de cada pieza copiada. No redistribuir immersive-section dentro de ella sin cumplir sus términos.

### Gaps
- No se hizo auditoría línea por línea ni se ejecutaron scripts de los repositorios.

## ¿Qué opinan usuarios independientes?

### Takeaway
No encontré opiniones independientes sobre belleza. Sí hay reportes técnicos externos útiles para immersive-section y scroll-craft.

### Cited Findings
- **immersive-section:** un usuario externo reportó cuatro fallas el 18-dic-2026: [respaldo que no corría](https://github.com/DanteboIz420/immersive-section-skill/issues/1), [bucle que seguía fuera de pantalla](https://github.com/DanteboIz420/immersive-section-skill/issues/2), [falta de licencia](https://github.com/DanteboIz420/immersive-section-skill/issues/3) y [revisión sin 375 px](https://github.com/DanteboIz420/immersive-section-skill/issues/4). Las cuatro figuran cerradas y la [versión revisada](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/skills/immersive-section/SKILL.md) ya incluye pausa, revisión a 375 px y licencia.
- **scroll-craft:** alguien que construyó varias historias reporta [cinco vacíos de guía](https://github.com/nateherkai/scroll-craft/issues/39), entre ellos que el ajuste obligatorio del scroll vuelve incontrolable el ritmo. Otro midió [~14.5 % del hilo principal en reposo](https://github.com/nateherkai/scroll-craft/issues/15), aunque con Lighthouse 100.
- Tessl, evaluador comercial, da 72 a la skill de scroll de MengTo y la llama monolítica ([evaluación](https://tessl.io/registry/skills/github/MengTo/Skills/cinematic-scroll-storytelling/review)). Mide la skill, no la belleza.

### Inferences
- Que immersive-section corrigiera fallas reales el mismo día es buena señal, pero también indica que es muy nueva.

### Gaps
- La búsqueda de reportes no devolvió ninguno para Struq, auteur, cool-particles, walk-in ni stagecraft; no prueba que funcionen sin problemas.
- Reddit, Hacker News y un artículo de Towards AI estaban bloqueados.
