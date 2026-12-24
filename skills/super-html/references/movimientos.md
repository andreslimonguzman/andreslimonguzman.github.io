# Movimientos: qué puede pasar en pantalla

38 movimientos sacados de casos de 2025 y 2026, ya sin su tema. Salen de extractos de los artículos de cada estudio, no de ver el código, y **nada se probó en un iPhone**: la última columna es criterio, no medición.

Escoge por **función**, nunca porque se vea padre. Una página toma una opción por función y puede dejar funciones vacías.

| Función | Números |
|---|---|
| Entrar | 1, 2, 3, 4, 7 |
| Construir la idea | 8, 9, 10, 15, 18, 19 |
| Explorar | 12, 16, 22, 28, 34, 36, 37 |
| Sorprender, una sola vez | 23, 25, 29, 32, 33, 38 |
| Unir y salir | 13, 14, 21, 24 |
| Dar vida de fondo | 27, 30, 35 |

Los más seguros para un solo archivo en teléfono: 3, 6, 8 (con máscara), 11, 13, 15, 17, 21, 22, 24, 27, 28, 30, 35, 37.


## Entradas: algo aparece o arranca

| # | Qué pasa | Cómo | En un solo HTML | Visto en |
|---|---|---|---|---|
| 1 | Antes de entrar, la página pide un gesto físico ("mete el disco") y ese toque arranca imagen y sonido | Pantalla inicial con audio; disco girando con CSS `rotateY` | Sí. El toque además da permiso para el sonido | Goodgrowth |
| 2 | Las miniaturas se abren en abanico, regresan en espiral y desaparecen antes de la revelación | Guarda ángulo y radio de cada pieza y los pasa a x/y en cada cuadro; el ángulo crece y el radio baja; las últimas se atrasan un poco | Sí | Goodgrowth |
| 3 | Un contador de 0 a 100 avanza a brincos, como máquina, y luego una cortina se recorta y deja ver la página | GSAP con `steps(14)`; `clip-path: inset` con salida rápida y frenada larga | Sí | Joffrey Spitzer |
| 4 | Unas piezas suben desde abajo, esperan un momento y bajan justo cuando entra la portada | GSAP coordina la secuencia; piezas hechas en Blender | Sí, con SVG o CSS; Sí, 3D si hay volumen | Two Portfolios |
| 5 | El texto se arma de tres formas al mismo tiempo: se parte en letras, se revuelven los caracteres y una máscara lo descubre de izquierda a derecha | SplitText + efecto scramble + `clip-path`, en paralelo | Sí. Solo para títulos cortos | GSAP Drives My Portfolio |
| 6 | El párrafo sube renglón por renglón desde atrás de un borde; el título, letra por letra; las fotos solo suben suave | SplitText con máscara, atraso pequeño y la misma curva para todo | Sí | Joffrey Spitzer |
| 7 | Un dibujo aparece disparejo, como si alguien lo estuviera trazando | Shader en WebGL; en escritorio las fotos de trabajos son planos WebGL | Ligera: trazo SVG o máscara irregular en CSS/canvas | Kononenko |

## Con el dedo o la rueda: algo se construye, se abre o avanza

| # | Qué pasa | Cómo | En un solo HTML | Visto en |
|---|---|---|---|---|
| 8 | Un plano de líneas se vuelve imagen terminada como tinta que se extiende, según avanzas | Transición tipo tinta ligada al scroll. Probaron un fundido simple y dicen que perdía todo el oficio | Sí: dos imágenes y una máscara en canvas; shader si ya hay WebGL | Heron |
| 9 | Una secuencia de cuadros avanza y retrocede con el dedo, como video en tus manos | Video separado con FFmpeg en cuadros WebP y pintado en canvas. Reportan 1182 cuadros en escritorio y 880 en celular. Cargan 10 primero y el resto después | Ligera: muchos menos cuadros; cientos de imágenes pegadas inflan el archivo | OPTIKKA |
| 10 | Una lámina 3D empieza inclinada y se acomoda de frente conforme entra | ScrollTrigger con `scrub` sobre un escenario 3D | Sí | Two Portfolios |
| 11 | Las tarjetas se voltean mientras avanzas y flotan apenas, como si colgaran | Contenedor `sticky`, línea de tiempo pausada que el scroll mueve, y un vaivén repetido. En celular y con menos movimiento dan una versión sencilla | Sí | Eduard Bodak |
| 12 | Las piezas están en una rueda grande que gira poquito al avanzar | Acomodo circular con GSAP ligado al scroll | Sí | Eduard Bodak |
| 13 | Sales hacia lo que sigue jalando: un círculo se llena, sube un porcentaje y la imagen siguiente crece hasta ocupar todo | Un solo avance mueve número, `clip-path` y trazo de círculo SVG | Sí. De los mejores para celular | GSAP Drives My Portfolio |
| 14 | Al final se abre una ventana al lugar siguiente, que ya está vivo atrás; sigues y llena la pantalla | Three.js; solo se dibujan los renglones visibles de la escena siguiente | Ligera: siguiente sección ya montada y revelada con `clip-path` | Emotion Agency |
| 15 | Una ruta se dibuja y un punto la recorre al mismo tiempo | SVG: DrawSVG y MotionPath juntos, ligados al scroll | Sí | Mapa SVG, tutorial |
| 16 | Las piezas viven en una hélice que gira frente a ti | Three.js. Un equipo dice que probó cerca de 40 acomodos antes de elegirla; otro usa hélice con detección de toque en 3D | Sí, 3D; también con CSS 3D y pocas tarjetas | 6G Studio, Trionn |
| 17 | Si avanzas rápido ves manchas borrosas; al frenar, la imagen se aclara | Miniaturas borrosas durante el movimiento y textura nítida al bajar la velocidad; recicla siete planos | Sí: `<img>` borrosa y nítida encimadas, según velocidad | 197 Historias |

## Algo se transforma en otra cosa

| # | Qué pasa | Cómo | En un solo HTML | Visto en |
|---|---|---|---|---|
| 18 | Una sola forma base se deforma y se vuelve cada tema; nunca se corta la escena | Una malla de esfera; todas las formas comparten puntos y orden, así que se mezclan punto por punto. Cada cambio dura alrededor de un segundo | Sí, 3D | Houmahani Kane |
| 19 | Un enjambre forma un signo, se deshace y se rearma distinto en cada pantalla | Simulación en GPU; 78,400 partículas en calidad alta, física a 60 Hz fijos | Ligera: canvas 2D con mucho menos puntos | Emotion Agency |
| 20 | Una cara o figura está hecha de puntos que respiran; lo claro son puntos más grandes | Imagen de color + mapa de profundidad; ruido para el movimiento; malla de 280×280 | Ligera: menos puntos; el truco del brillo sirve igual | Phantom.land |
| 21 | Lo que tocas viaja y se convierte en el título de lo que sigue | GSAP Flip: toma posición y letra, y anima al lugar nuevo | Sí | Joffrey Spitzer |
| 22 | La misma colección pasa de tira a cuadrícula y cada pieza camina a su lugar | Flip: guarda estado, cambia una clase, anima | Sí | Joffrey Spitzer |
| 23 | Una sección "se rompe" y pasa a otra con ondas, como lente golpeado | Shader: máscara de ruido, rebote, deformación y color separado al centro. Referencia: el choque del helicóptero en *Matrix* | Sí, 3D si ya hay WebGL. Una sola vez por página | They Call Me Giulio |
| 24 | La portada chica crece a pantalla completa sin corte; ese paso es el momento clave | En escritorio 0.6 s; en celular se sentía lenta y la bajaron a 0.3 s, con 0.05 s entre piezas | Sí | Jason Bergh |
| 25 | Todo el lugar cambia de estado con un interruptor: colores invertidos y las piezas pierden peso | Capa con mezcla `difference` y tarjetas flotando | Sí; probar la mezcla en pantallas largas | 6G Studio |
| 26 | El entorno se deshace y queda solo el protagonista bajo una luz | Three.js: al tocar, la cámara se desliza y el mundo se disuelve | Ligera: capas en CSS que se apagan y una luz radial | They Call Me Giulio |

## Sigue o reacciona al visitante

| # | Qué pasa | Cómo | En un solo HTML | Visto en |
|---|---|---|---|---|
| 27 | La página vive a la hora del visitante: blanca de día, dorada al atardecer, oscura de noche; las fotos también bajan de luz | Variables CSS según la hora; fondo gradual, texto con tres colores fijos | Sí. De lo más barato y memorable | Brandon Yasin |
| 28 | Un reloj chico se arrastra y mueve el día completo | En celular crece al tocarlo para girarlo con el pulgar | Sí | Brandon Yasin |
| 29 | Una hoja se enrosca al pasar, se voltea al tocar y se la lleva una ráfaga | Curva de cilindro y ondas en un shader | Sí, 3D; o voltear con CSS y salida con giro | Loopsii |
| 30 | Las piezas de una cuadrícula se deslizan al hueco vacío, como rompecabezas, y regresan | Un código elige los pasos; GSAP repite cuatro rondas moviendo variables CSS | Sí | Loopsii |
| 31 | Muchas figuras caen y unas manecillas las empujan | Física de 84 cuerpos en WebGPU, con respaldo en WebGL2 | Ligera: canvas 2D con pocas figuras | Loopsii |
| 32 | Mantener presionado carga energía y al soltar explota; de cerca, la pieza te jala | Three.js: imán, "hold-to-blast" y chispas | Sí con eventos táctiles; avisar "mantén presionado" | Trionn |
| 33 | Un objeto de vidrio se agrieta un poco más con cada toque | Avatar 3D de vidrio | Ligera: grietas SVG que se suman | 6G Studio |
| 34 | Una superficie de celdas se enciende donde pasas y se apaga lento | Esfera con hexágonos; un rayo detecta la celda y la desvanece | Sí en canvas 2D; Sí, 3D como esfera | Cerebrium |
| 35 | Corren pulsos de luz por rutas quietas, cada uno a su ritmo | La línea no se mueve: una máscara de opacidad resbala sobre ella, con velocidad distinta por ruta | Sí con `stroke-dashoffset` en SVG | Cerebrium |
| 36 | Al arrastrar una pared de piezas, la vista se aleja y se curva; se corre un poco al lado contrario del cursor | Shader de lente con viñeta; GSAP mueve su fuerza | Ligera: arrastre y escala en CSS, sin la curva | Phantom.land |
| 37 | Al elegir una pieza, las vecinas se reducen a su puro contorno | Estado activo compartido entre tres formas de ver: cuadrícula, lista y galería | Sí, con toque en vez de cursor | Kononenko |
| 38 | Romper un objeto del inicio te deja caer en otro modo; al volver aparece una tercera puerta que antes no estaba | Three.js; el tercer modo sale solo después de visitar el segundo | Sí como idea: guardar un dato y mostrar el secreto | Daiki Fujita |

## Cómo se arma por dentro

- **Un solo avance de 0 a 1 por escena** mueve imagen, texto, luz y máscara a la vez. Así el regreso es la misma animación al revés y todo se siente de la misma familia.
- **Un solo reloj** para toda la página. Mueve por tiempo, no por número de cuadros: en ahorro de batería el iPhone baja a 30 por segundo.
- **Copia el gesto, no el peso.** Casi todo efecto caro trae una idea barata adentro: en el 35 la línea está quieta y solo camina la luz.
- **Lo que depende del cursor necesita otro gesto en el teléfono:** tocar, arrastrar, mantener presionado o avanzar. Si hay que mantener presionado, dilo en pantalla.

## Qué falla en el teléfono

| Problema | Qué hacer |
|---|---|
| WebGPU falla o tarda en arrancar; dos estudios lo dejaron por WebGL | WebGL2 de base; WebGPU solo como extra |
| Safari pierde el contexto de WebGL | Escuchar `webglcontextlost` y dejar una imagen real debajo |
| La memoria se llena y la pestaña se recarga | Liberar texturas al salir y montar solo las escenas vecinas |
| Tirón en el primer desplazamiento | Preparar shaders y texturas antes de mostrarlos |
| Vidrio con transmisión real | Quitarlo en teléfono; color más oscuro y más reflejo |
| Video movido con el dedo | Cuadros WebP en lienzo, con serie más corta para celular |
| La barra del navegador sube y baja | Medir con `svh`; en GSAP, `ignoreMobileResize` |
| Inclinar el teléfono pide permiso | Que el arrastre sea la opción principal |
| Animación por desplazamiento solo con CSS (Safari 26) | `@supports`; sin soporte se ve el estado final |

Escalera: HTML con el estado final legible, luego CSS, SVG y GSAP, luego lienzo 2D, luego WebGL ligero. Si un nivel falla queda el anterior, nunca un hueco negro.
