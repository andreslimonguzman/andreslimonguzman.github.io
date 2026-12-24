# Movimiento de páginas premiadas y cómo mezclar ideas ajenas

**Aviso de calidad.** La red de esta sesión no deja abrir tympanus.net (Codrops) ni webkit.org. Las páginas completas NO se leyeron: todo sale de los extractos que da el buscador al 24 de diciembre de 2026. Casi todos los casos los escribió el propio estudio o autor, no un tercero. Las frases van parafraseadas, no como cita textual. Antes de copiar un dato fino, abrir la liga.

**Qué dice la fuente y qué es mío.** "Qué pasa" y "Cómo" vienen de la fuente, salvo lo marcado como [mío]. La columna "iPhone, un solo HTML" es siempre criterio mío, no probado en un teléfono.

- **Sí** = cabe en un archivo con CSS, SVG, canvas 2D o GSAP pegado adentro.
- **Sí, 3D** = cabe con Three.js pegado adentro y una escena ligera hecha por código; pide respaldo.
- **Ligera** = la versión original pesa demasiado; usar la versión sencilla que se indica.

## 1. ¿Qué pasa exactamente en pantalla y cómo lo hicieron?

### Takeaway
Los casos de 2025–2026 repiten un patrón: un solo valor de avance de 0 a 1 mueve muchas cosas a la vez (imagen, texto, luz, máscara). La mayoría de los movimientos cabe en un HTML único si se copia el gesto y no el peso del original.

### Cited Findings

#### A. Entradas: algo aparece o arranca

| # | Movimiento, sin tema | Cómo lo hicieron | iPhone, un solo HTML | Fuente |
|---|---|---|---|---|
| 1 | Antes de entrar, la página pide un gesto físico ("mete el disco") y ese toque arranca imagen y sonido | Pantalla inicial con audio; disco girando con CSS `rotateY` | Sí. El toque además da permiso para el sonido [mío] | [Goodgrowth](https://tympanus.net/codrops/2026/08/27/goodgrowth-boot-sequences-spinning-discs-and-the-art-of-the-portfolio/) |
| 2 | Las miniaturas se abren en abanico, regresan en espiral y desaparecen antes de la revelación | Guarda ángulo y radio de cada pieza y los pasa a x/y en cada cuadro; el ángulo crece y el radio baja; las últimas se atrasan un poco | Sí | [Goodgrowth](https://tympanus.net/codrops/2026/08/27/goodgrowth-boot-sequences-spinning-discs-and-the-art-of-the-portfolio/) |
| 3 | Un contador de 0 a 100 avanza a brincos, como máquina, y luego una cortina se recorta y deja ver la página | GSAP con `steps(14)`; `clip-path: inset` con salida rápida y frenada larga | Sí | [Joffrey Spitzer](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) |
| 4 | Unas piezas suben desde abajo, esperan un momento y bajan justo cuando entra la portada | GSAP coordina la secuencia; piezas hechas en Blender | Sí, con SVG o CSS; Sí, 3D si hay volumen | [Two Portfolios](https://tympanus.net/codrops/2025/12/02/two-portfolios-one-process-where-design-motion-and-code-come-together/) |
| 5 | El texto se arma de tres formas al mismo tiempo: se parte en letras, se revuelven los caracteres y una máscara lo descubre de izquierda a derecha | SplitText + efecto scramble + `clip-path`, en paralelo | Sí. Solo para títulos cortos [mío] | [GSAP Drives My Portfolio](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/) |
| 6 | El párrafo sube renglón por renglón desde atrás de un borde; el título, letra por letra; las fotos solo suben suave | SplitText con máscara, atraso pequeño y la misma curva para todo | Sí | [Joffrey Spitzer](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) |
| 7 | Un dibujo aparece disparejo, como si alguien lo estuviera trazando | Shader en WebGL; en escritorio las fotos de trabajos son planos WebGL | Ligera: trazo SVG o máscara irregular en CSS/canvas | [Kononenko](https://tympanus.net/codrops/2026/09/18/kononenko-architectural-bureau/) |

#### B. Con el dedo o la rueda: algo se construye, se abre o avanza

| # | Movimiento, sin tema | Cómo lo hicieron | iPhone, un solo HTML | Fuente |
|---|---|---|---|---|
| 8 | Un plano de líneas se vuelve imagen terminada como tinta que se extiende, según avanzas | Transición tipo tinta ligada al scroll. Probaron un fundido simple y dicen que perdía todo el oficio | Sí: dos imágenes y una máscara en canvas; shader si ya hay WebGL | [Heron](https://tympanus.net/codrops/2026/10/12/heron-ai/) |
| 9 | Una secuencia de cuadros avanza y retrocede con el dedo, como video en tus manos | Video separado con FFmpeg en cuadros WebP y pintado en canvas. Reportan 1182 cuadros en escritorio y 880 en celular. Cargan 10 primero y el resto después | Ligera: muchos menos cuadros [mío]; cientos de imágenes pegadas inflan el archivo | [OPTIKKA](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/) |
| 10 | Una lámina 3D empieza inclinada y se acomoda de frente conforme entra | ScrollTrigger con `scrub` sobre un escenario 3D | Sí | [Two Portfolios](https://tympanus.net/codrops/2025/12/02/two-portfolios-one-process-where-design-motion-and-code-come-together/) |
| 11 | Las tarjetas se voltean mientras avanzas y flotan apenas, como si colgaran | Contenedor `sticky`, línea de tiempo pausada que el scroll mueve, y un vaivén repetido. En celular y con menos movimiento dan una versión sencilla | Sí | [Eduard Bodak](https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/) |
| 12 | Las piezas están en una rueda grande que gira poquito al avanzar | Acomodo circular con GSAP ligado al scroll | Sí | [Eduard Bodak](https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/) |
| 13 | Sales hacia lo que sigue jalando: un círculo se llena, sube un porcentaje y la imagen siguiente crece hasta ocupar todo | Un solo avance mueve número, `clip-path` y trazo de círculo SVG | Sí. De los mejores para celular [mío] | [GSAP Drives My Portfolio](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/) |
| 14 | Al final se abre una ventana al lugar siguiente, que ya está vivo atrás; sigues y llena la pantalla | Three.js; solo se dibujan los renglones visibles de la escena siguiente | Ligera: siguiente sección ya montada y revelada con `clip-path` | [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/) |
| 15 | Una ruta se dibuja y un punto la recorre al mismo tiempo | SVG: DrawSVG y MotionPath juntos, ligados al scroll | Sí | [Mapa SVG, tutorial](https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap/) |
| 16 | Las piezas viven en una hélice que gira frente a ti | Three.js. Un equipo dice que probó cerca de 40 acomodos antes de elegirla; otro usa hélice con detección de toque en 3D | Sí, 3D; también con CSS 3D y pocas tarjetas | [6G Studio](https://tympanus.net/codrops/2026/12/04/6g-studio-portfolio/), [Trionn](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/) |
| 17 | Si avanzas rápido ves manchas borrosas; al frenar, la imagen se aclara | Miniaturas borrosas durante el movimiento y textura nítida al bajar la velocidad; recicla siete planos | Sí: `<img>` borrosa y nítida encimadas, según velocidad | [197 Historias](https://tympanus.net/codrops/2026/12/21/197-historias-ilustradas/) |

#### C. Algo se transforma en otra cosa

| # | Movimiento, sin tema | Cómo lo hicieron | iPhone, un solo HTML | Fuente |
|---|---|---|---|---|
| 18 | Una sola forma base se deforma y se vuelve cada tema; nunca se corta la escena | Una malla de esfera; todas las formas comparten puntos y orden, así que se mezclan punto por punto. Cada cambio dura alrededor de un segundo | Sí, 3D | [Houmahani Kane](https://tympanus.net/codrops/2026/11/26/houmahani-kane-portfolio/) |
| 19 | Un enjambre forma un signo, se deshace y se rearma distinto en cada pantalla | Simulación en GPU; 78,400 partículas en calidad alta, física a 60 Hz fijos | Ligera: canvas 2D con mucho menos puntos [mío] | [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/) |
| 20 | Una cara o figura está hecha de puntos que respiran; lo claro son puntos más grandes | Imagen de color + mapa de profundidad; ruido para el movimiento; malla de 280×280 | Ligera: menos puntos; el truco del brillo sirve igual | [Phantom.land](https://tympanus.net/codrops/2025/06/30/invisible-forces-the-making-of-phantom-lands-interactive-grid-and-3d-face-particle-system/) |
| 21 | Lo que tocas viaja y se convierte en el título de lo que sigue | GSAP Flip: toma posición y letra, y anima al lugar nuevo | Sí | [Joffrey Spitzer](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) |
| 22 | La misma colección pasa de tira a cuadrícula y cada pieza camina a su lugar | Flip: guarda estado, cambia una clase, anima | Sí | [Joffrey Spitzer](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) |
| 23 | Una sección "se rompe" y pasa a otra con ondas, como lente golpeado | Shader: máscara de ruido, rebote, deformación y color separado al centro. Referencia: el choque del helicóptero en *Matrix* | Sí, 3D si ya hay WebGL. Una sola vez por página [mío] | [They Call Me Giulio](https://tympanus.net/codrops/2026/04/14/they-call-me-giulio-the-making-of-a-cinematic-cyberpunk-portfolio/) |
| 24 | La portada chica crece a pantalla completa sin corte; ese paso es el momento clave | En escritorio 0.6 s; en celular se sentía lenta y la bajaron a 0.3 s, con 0.05 s entre piezas | Sí | [Jason Bergh](https://tympanus.net/codrops/2026/02/20/cinematic-presence-the-directors-cut-of-the-jason-bergh-experience/) |
| 25 | Todo el lugar cambia de estado con un interruptor: colores invertidos y las piezas pierden peso | Capa con mezcla `difference` y tarjetas flotando | Sí; probar la mezcla en pantallas largas [mío] | [6G Studio](https://tympanus.net/codrops/2026/12/04/6g-studio-portfolio/) |
| 26 | El entorno se deshace y queda solo el protagonista bajo una luz | Three.js: al tocar, la cámara se desliza y el mundo se disuelve | Ligera: capas en CSS que se apagan y una luz radial | [They Call Me Giulio](https://tympanus.net/codrops/2026/04/14/they-call-me-giulio-the-making-of-a-cinematic-cyberpunk-portfolio/) |

#### D. Sigue o reacciona al visitante

| # | Movimiento, sin tema | Cómo lo hicieron | iPhone, un solo HTML | Fuente |
|---|---|---|---|---|
| 27 | La página vive a la hora del visitante: blanca de día, dorada al atardecer, oscura de noche; las fotos también bajan de luz | Variables CSS según la hora; fondo gradual, texto con tres colores fijos | Sí. De lo más barato y memorable [mío] | [Brandon Yasin](https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/) |
| 28 | Un reloj chico se arrastra y mueve el día completo | En celular crece al tocarlo para girarlo con el pulgar | Sí | [Brandon Yasin](https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/) |
| 29 | Una hoja se enrosca al pasar, se voltea al tocar y se la lleva una ráfaga | Curva de cilindro y ondas en un shader | Sí, 3D; o voltear con CSS y salida con giro | [Loopsii](https://tympanus.net/codrops/2026/11/28/loopsii/) |
| 30 | Las piezas de una cuadrícula se deslizan al hueco vacío, como rompecabezas, y regresan | Un código elige los pasos; GSAP repite cuatro rondas moviendo variables CSS | Sí | [Loopsii](https://tympanus.net/codrops/2026/11/28/loopsii/) |
| 31 | Muchas figuras caen y unas manecillas las empujan | Física de 84 cuerpos en WebGPU, con respaldo en WebGL2 | Ligera: canvas 2D con pocas figuras [mío] | [Loopsii](https://tympanus.net/codrops/2026/11/28/loopsii/) |
| 32 | Mantener presionado carga energía y al soltar explota; de cerca, la pieza te jala | Three.js: imán, "hold-to-blast" y chispas | Sí con eventos táctiles; avisar "mantén presionado" [mío] | [Trionn](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/) |
| 33 | Un objeto de vidrio se agrieta un poco más con cada toque | Avatar 3D de vidrio | Ligera: grietas SVG que se suman | [6G Studio](https://tympanus.net/codrops/2026/12/04/6g-studio-portfolio/) |
| 34 | Una superficie de celdas se enciende donde pasas y se apaga lento | Esfera con hexágonos; un rayo detecta la celda y la desvanece | Sí en canvas 2D; Sí, 3D como esfera | [Cerebrium](https://tympanus.net/codrops/2026/07/23/building-cerebrium-making-serverless-infrastructure-tangible/) |
| 35 | Corren pulsos de luz por rutas quietas, cada uno a su ritmo | La línea no se mueve: una máscara de opacidad resbala sobre ella, con velocidad distinta por ruta | Sí con `stroke-dashoffset` en SVG | [Cerebrium](https://tympanus.net/codrops/2026/07/23/building-cerebrium-making-serverless-infrastructure-tangible/) |
| 36 | Al arrastrar una pared de piezas, la vista se aleja y se curva; se corre un poco al lado contrario del cursor | Shader de lente con viñeta; GSAP mueve su fuerza | Ligera: arrastre y escala en CSS, sin la curva | [Phantom.land](https://tympanus.net/codrops/2025/06/30/invisible-forces-the-making-of-phantom-lands-interactive-grid-and-3d-face-particle-system/) |
| 37 | Al elegir una pieza, las vecinas se reducen a su puro contorno | Estado activo compartido entre tres formas de ver: cuadrícula, lista y galería | Sí, con toque en vez de cursor | [Kononenko](https://tympanus.net/codrops/2026/09/18/kononenko-architectural-bureau/) |
| 38 | Romper un objeto del inicio te deja caer en otro modo; al volver aparece una tercera puerta que antes no estaba | Three.js; el tercer modo sale solo después de visitar el segundo | Sí como idea: guardar un dato y mostrar el secreto | [Daiki Fujita](https://tympanus.net/codrops/2026/12/09/daiki-fujita-portfolio-2026/) |

#### Cómo está armado por dentro
- Trionn mueve imágenes, tarjetas y cierre de una sección con un solo avance de 0 a 1, y arma la línea de tiempo una sola vez. — [Trionn](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/)
- Emotion Agency usa `gsap.ticker` como único reloj. Casi todas sus transiciones dependen de un avance, así que el regreso es la misma animación al revés. — [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/)
- 6G Studio solo lleva Three.js y GSAP como librerías en la página. Su autor, casi sin experiencia en código, dirigió el sitio hecho con Claude Code. — [6G Studio](https://tympanus.net/codrops/2026/12/04/6g-studio-portfolio/)
- El cómic Ponpon Mania separa cada ilustración en capas, las junta en una lámina de texturas y las monta como planos en un espacio 3D. — [Ponpon Mania](https://tympanus.net/codrops/2025/10/07/ponpon-mania-how-webgl-and-gsap-bring-a-comic-sheeps-dream-to-life/)

### Inferences
- Los mejores candidatos para un HTML único en iPhone son 3, 6, 8 (con máscara), 11, 13, 15, 17, 21, 22, 24, 27, 28, 30, 35 y 37.
- Casi todo efecto "caro" tiene una idea barata adentro. Por ejemplo, en 35 la línea está quieta y solo camina la luz. La skill debería guardar la idea y dos formas de hacerla: ligera y completa.
- Lo que depende de pasar el cursor necesita otro gesto en el teléfono: tocar, arrastrar, mantener presionado o avanzar.

### Gaps
- No se pudo ver el código ni los videos de los casos.
- No se halló cómo se dibuja el recorrido en [Podium](https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/). El 15 viene de un tutorial, no de una página premiada.
- No todos estos casos tienen premio confirmado. Los extractos solo lo mencionan en Trionn (FWA, CSS Design Awards y otros) y en 197 Historias (Awwwards, sitio del día).

## 2. ¿Qué dicen los diseñadores sobre tomar ideas de otros campos sin perder una sola voz?

### Takeaway
La regla con mejor respaldo es: se toma prestada la idea o la lógica, no el aspecto. Luego esa idea sirve de filtro, y se quita lo que no le queda aunque sea bonito.

### Cited Findings

**Tomar el concepto, no el estilo**
- Jackie Zhang pasó meses intentando que su sitio pareciera una portada japonesa antigua. Su diagnóstico: estaba traduciendo un estilo y no un concepto. Escribió cualidades (espontáneo, imperfecto, personal) en vez de imágenes, y quitó piezas que le encantaban porque no cabían. Cambió la pregunta "¿se ve padre?" por "¿le queda?". — [Jackie Zhang](https://tympanus.net/codrops/2026/03/20/jackie-zhangs-portfolio-from-chasing-references-to-finding-direction/)
- También aconseja buscar fuera de las interfaces: ver portafolios produce otro portafolio. Y escoge color decidiendo qué descartar. — [Jackie Zhang](https://tympanus.net/codrops/2026/03/20/jackie-zhangs-portfolio-from-chasing-references-to-finding-direction/)
- MERSI, sitio de arquitectura, se ubica entre libro y objeto interactivo. Dicen que no imita el papel: usan movimiento y transiciones para llevar la lógica editorial a lo digital. — [MERSI](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/)

**Un solo mundo manda en todo**
- Heron saca retícula, letra, ilustración, interacción y movimiento del dibujo técnico. Descartaron una versión que les parecía hermosa porque parecía revista y no un programa trabajando. El movimiento sale solo cuando el sistema nota o hace algo, y el rojo queda casi solo para alertas. Terminaron quitando detalles hasta que cada uno tuviera un papel. — [Heron](https://tympanus.net/codrops/2026/10/12/heron-ai/)
- PX PUSH junta burocracia, oficina y empaques de software, pero todo de una época: los ochenta. Un monitor viejo cubre cada página; hasta el azul y el gris salen de computadoras de entonces. — [PX PUSH](https://tympanus.net/codrops/2026/08/07/the-department-is-open-building-the-px-push-website/)
- Emotion Agency trata cada página como un lugar dentro de un mismo mundo, y cada cambio como un viaje entre lugares. — [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/)

**Mezclar fuentes con un hilo**
- They Call Me Giulio usa escenas inspiradas en varias películas. Metió el texto dentro de la escena 3D para no partir la experiencia en dos mundos, y volvió oscura la escena blanca de *Matrix* para que cupiera con lo demás. — [They Call Me Giulio](https://tympanus.net/codrops/2026/04/14/they-call-me-giulio-the-making-of-a-cinematic-cyberpunk-portfolio/)
- Jason Bergh repite en todas las páginas dos líneas con números, tomadas del borde de la película de 35 mm. El préstamo es un detalle constante, no un disfraz completo. — [Jason Bergh](https://tympanus.net/codrops/2026/02/20/cinematic-presence-the-directors-cut-of-the-jason-bergh-experience/)
- La casa Templier convierte la geometría y los reflejos de sus joyas en transiciones de refracción y espejo: el movimiento sale del objeto. — [Templier](https://tympanus.net/codrops/2025/11/28/the-geometry-of-movement-a-shopify-powered-digital-tribute-to-raymond-templiers-modernist-vision/)
- Naked City Films busca transiciones audaces sin ser teatrales, con poco texto. — [Naked City Films](https://tympanus.net/codrops/2026/01/19/naked-city-films-designing-and-building-a-website-that-refuses-to-stand-still/)

**Desde los títulos de cine**
- Karin Fong llegó a *Counterpart* con la idea del juego de Go. Con esa regla en la cabeza, fue juntando los círculos, retículas y puntos que veía en el set. — [Counterpart](https://www.artofthetitle.com/title/counterpart/)
- *Black Sails* tomó como influencia las esculturas ensambladas de Kris Kuksi. — [Black Sails](https://www.artofthetitle.com/title/black-sails/)

### Inferences: reglas para mezclar (mías, apoyadas en lo anterior)

1. **Escribe la idea en una frase, sin nombrar estilo.** "Un plano que se vuelve edificio" sirve; "brutalista con neón" no. *Base: Zhang.*
2. **Toma la función, no la fachada.** De cada referencia anota qué hace (revela, ordena, crea espera), nunca su color ni su letra. *Base: MERSI, Zhang.*
3. **Un anfitrión y pocos invitados.** Una referencia manda en espacio, luz y materiales. Sugiero máximo tres invitados, y todos se visten como el anfitrión. *Base: PX PUSH, Giulio. El número tres es mío.*
4. **Traduce antes de meter.** Cada préstamo cambia por lo menos color, material y ritmo a los de la casa, como la escena de *Matrix* que pasó de blanca a oscura.
5. **Un hilo que nunca se va.** Una línea, un marco, un objeto o una luz presente en todas las secciones. *Base: Jason Bergh, PX PUSH, Emotion Agency.*
6. **Una sola física.** Mismo peso, mismas dos o tres curvas y pocas duraciones. Si algo cae pesado, nada más rebota como globo. *Base parcial: Joffrey Spitzer usa la misma curva en sus textos; lo demás es mío.*
7. **Un solo reloj y un solo avance por escena.** Lo que se mueve junto se siente de la misma familia. *Base técnica: Trionn y Emotion Agency; que esto dé coherencia es deducción mía.*
8. **Que el movimiento signifique algo.** Debe responder qué pasó: abrió, encontró, eligió, terminó. *Base: Heron.*
9. **Un solo momento fuerte.** Lo demás lo prepara o lo descansa. *Base parcial: Naked City Films y Jason Bergh.*
10. **La unión cuenta más que las piezas.** Diseña cómo lo último de una escena se vuelve lo primero de la siguiente. *Base: Emotion Agency, Houmahani Kane.*
11. **Prueba de quitar.** Si quitas una pieza y nadie pierde la idea, se va, aunque sea la más bonita. *Base: Zhang, Heron.*
12. **Prueba de tapar el logo.** Con tres capturas sueltas se debe notar que son de la misma página. *Regla mía, sin fuente.*

**Señales de collage** [mío]: cada sección trae su propia luz, su propia curva o su propio tipo de cristal; hay dos efectos famosos juntos; el texto parece pegado encima; el celular recibe otra página.

**Receta para la skill** [mío]: escribir la frase, luego escoger por **función**, no por tema:

| Función | Opciones del banco |
|---|---|
| Entrar | 1, 2, 3, 4, 7 |
| Construir la idea | 8, 9, 10, 15, 18, 19 |
| Explorar | 12, 16, 22, 28, 34, 36, 37 |
| Sorprender una vez | 23, 25, 29, 32, 33, 38 |
| Unir y salir | 13, 14, 21, 24 |
| Dar vida de fondo | 27, 30, 35 |

Una página toma normalmente una opción por función y puede dejar funciones vacías.

*Ejemplo inventado, para probar el método:* una página de contabilidad. Frase: "el desorden se vuelve orden". Manda el papel. Las hojas giran en abanico (2), se deslizan a su lugar (30), una línea de luz recorre lo ya cuadrado (35) y un círculo se llena para pasar a contacto (13). Vienen de cuatro fuentes sin relación. Quedan juntas porque todo es papel, usa la misma curva y cuenta la misma frase.

### Gaps
- No se halló un caso escrito que hable de museos, empaques o teatro como método de mezcla. [Aurel's Grand Theater](https://tympanus.net/codrops/2025/05/20/behind-the-curtain-building-aurels-grand-theater-from-design-to-code/) usa el teatro como mundo, pero el extracto no explica cómo cuidan la coherencia.
- No hay estudio que mida cuántas referencias caben antes de que se sienta collage. Las reglas se apoyan en testimonios de autores.

## 3. ¿Qué falla en iPhone o necesita WebGPU, y qué respaldo usan?

### Takeaway
Lo más seguro en iPhone es HTML, CSS, SVG y canvas, con WebGL ligero como extra. WebGPU ya existe en iOS 26, pero varios equipos se regresaron a WebGL o llevan respaldo. Lo que más falla: memoria, primer cuadro, barra del navegador y video movido con el dedo.

### Cited Findings

| Problema | Qué reporta la fuente | Respaldo o arreglo |
|---|---|---|
| WebGPU | Está disponible en iOS 26 ([web.dev](https://web.dev/blog/webgpu-supported-major-browsers)). Hubo un cierre en iOS que crecía con el uso y la cantidad de objetos; el reporte quedó como resuelto ([WebKit 302711](https://bugs.webkit.org/show_bug.cgi?id=302711)) | No basta con preguntar si existe: puede fallar ya andando [mío] |
| WebGPU lento al arrancar | Cerebrium lo dejó por unos veinte segundos antes del primer cuadro ([Cerebrium](https://tympanus.net/codrops/2026/07/23/building-cerebrium-making-serverless-infrastructure-tangible/)) | Regresó a WebGL con shaders propios |
| WebGPU sin salida | Los carteles de tela no tienen respaldo ([Cloth Posters](https://tympanus.net/codrops/2026/11/17/cloth-posters-webgpu/)); Loopsii sí, en WebGL2 ([Loopsii](https://tympanus.net/codrops/2026/11/28/loopsii/)) | No basar una página pública en algo sin respaldo [mío] |
| Alcance | Emotion Agency pasó a WebGL y rehizo sus partículas sin cálculo en GPU tipo compute; dice que así corre en muchos más aparatos ([Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/)) | Elegir lo que el visitante sí puede correr |
| Memoria | En teléfonos la pestaña se recargaba tras unos diez viajes; cada uno dejaba cerca de 20 MB de texturas ([Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/)). No dice que fuera iPhone | Liberar texturas al salir |
| Se pierde el contexto WebGL | Shopify aconseja recuperarse de `webglcontextlost`, sobre todo en Safari móvil ([Shopify Spring '26](https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition-everywhere/)) | Cuatro niveles, desde imagen fija hasta calidad total; solo escenas vecinas montadas |
| Tirón en el primer cuadro | De 15 a 20 ms en el primer scroll, sobre todo en Safari ([Clipo](https://tympanus.net/codrops/2026/12/23/clipo/)) | Preparar shaders y texturas antes de mostrarlos |
| Vidrio real | La transmisión dibuja la escena otra vez por cuadro ([Chasing the Moment](https://tympanus.net/codrops/2026/10/12/chasing-the-moment/)) | En teléfono la quitan y compensan con color más oscuro y más reflejo |
| Luces | Esconder una luz obliga a recompilar los materiales ([Chasing the Moment](https://tympanus.net/codrops/2026/10/12/chasing-the-moment/)) | Dejarla y bajar intensidad a cero |
| Video movido con scroll | Se trababa en móvil, había límites de reproducción automática y perdía calidad ([OPTIKKA](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/)) | Cuadros WebP en canvas, con serie aparte para celular |
| Video transparente | Safari necesita otra ruta, no VP9 con alfa ([Shopify Spring '26](https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition-everywhere/)) | Archivo distinto, o cuadros en canvas [mío] |
| Barra que sube y baja | Cambia el alto visible y las secciones 3D brincan ([Two Portfolios](https://tympanus.net/codrops/2025/12/02/two-portfolios-one-process-where-design-motion-and-code-come-together/)) | Ellos usan un contenedor de scroll propio en móvil. GSAP ofrece `ignoreMobileResize` ([docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.config()/)) y `normalizeScroll`, que no evita la barra en iPhone vertical ([GSAP 3.10](https://gsap.com/blog/3-10/)) |
| Scroll suave | PX PUSH apaga Lenis en móvil, según el extracto ([PX PUSH](https://tympanus.net/codrops/2026/08/07/the-department-is-open-building-the-px-push-website/)) | Dejar el scroll natural del iPhone |
| Ahorro de batería | WebKit baja las animaciones por cuadro a 30 por segundo a propósito ([WebKit 215745](https://bugs.webkit.org/show_bug.cgi?id=215745); reporte de 2020) | Mover por tiempo, no por número de cuadros [mío] |
| Inclinar el teléfono | iOS pide permiso y debe salir de un toque ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Device_orientation_events/Detecting_device_orientation), [Safari 13](https://webkit.org/blog/9674/new-webkit-features-in-safari-13/)) | Usar arrastre como opción principal [mío] |
| Scroll solo con CSS | Llegó en Safari 26.0 ([Interop 2026](https://webkit.org/blog/17818/announcing-interop-2026/)); 26.4 lo pasó a un hilo aparte ([Safari 26.4](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/)) y 26.5 corrigió fallas al volver atrás ([Safari 26.5](https://webkit.org/blog/17938/webkit-features-for-safari-26-5/)) | `@supports`; sin soporte, se ve el estado final [mío] |

**Otros respaldos que sí usaron**
- Quitar WebGL en móvil, conservar la misma interfaz y usar video normal. — [Stefan Vitasović 2025](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- Hacer lógica aparte para escritorio y celular con `gsap.matchMedia`, y atender "menos movimiento" en un componente compartido. — [Trionn](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/)

### Inferences
- **Escalera sugerida para la skill:** (1) HTML con estado final legible; (2) CSS, SVG y GSAP; (3) canvas 2D; (4) WebGL ligero; (5) WebGPU solo como extra. Si falla un nivel, queda el anterior sin hueco negro.
- En un HTML único todo llega de golpe. Por eso conviene dibujar por código y usar pocas imágenes, no cientos de cuadros pegados.
- Pausar lo que no se ve, liberar texturas, limitar la densidad de pixeles y ofrecer `prefers-reduced-motion`.
- La versión celular debe conservar la idea y el momento fuerte, con menos piezas y tiempos más cortos.

### Gaps
- No se midió nada en un iPhone real ni hay una cifra confiable de cuántas partículas, planos o megas aguanta Safari.
- No se confirmó el límite actual de memoria de canvas ni la regla vigente de video automático en iOS.
- El reporte WebKit 302711 está marcado como resuelto, pero no se confirmó en qué versión de iOS llegó el arreglo.
