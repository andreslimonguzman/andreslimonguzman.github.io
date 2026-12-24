# Construir: material, técnica y medidas

## De dónde sale la imagen

1. **Lo de Andrés:** fotos, producto, video de iPhone. Un clip de 4 a 8 segundos, lento y sin cortes, vale más que una escena falsa.
2. **Dibujo hecho por código:** trazo, papel, letra, grabado. Ligero y fácil de hacer único.
3. **Escena de Blender** (`bpy` con pip, en ambiente aparte). Gratis; no sirve para personas. Borradores chicos primero: **míralos**.
4. **Foto con licencia libre**, revisada una por una y con crédito.

Se ve falso cuando todo está limpio, con cantos perfectos y colores de juguete. Ayuda: lente de 60 a 80 mm, cantos biselados, brillo irregular, sombra donde algo se apoya, una luz con origen y algo usado. Cajas y cilindros de color plano son boceto, no acabado.

## Escoge una técnica para el momento central

| Técnica | Cuándo | Cómo |
|---|---|---|
| Trazo que se dibuja | Rutas, firmas, historia en una línea | SVG con `stroke-dashoffset` |
| Papel que se dobla o rasga | Cartas, libros, expedientes | Planos CSS 3D con bisagra; orilla en máscara |
| Dos capas, un corte | Antes y después, boceto y real | Mismo encuadre y `clip-path` que sigue el dedo |
| Luz separada | Horas, algo que se prende | Una imagen por luz, sumadas en lienzo |
| Foto con volumen | Retrato o lugar, muy leve | Mapa de profundidad y 1 a 2 % de desplazamiento |
| Cuadros ya hechos | Algo que se abre, se llena o se rodea | 40 a 80 WebP dibujados en lienzo |
| Puntos que forman algo | Solo si cada punto **es** algo del tema | Lienzo 2D, 2,400 en celular, azar con semilla fija |
| 3D en vivo | Se gira, se arma o se empuja con la mano | three.js, una escena; primero en gris: si así no emociona, el brillo no la salva |

Un lugar real se recorre en **una sola toma** con 3 a 6 paradas; la última lleva la acción. Sin video no la finjas con fotos sueltas.

## Medidas de arranque

| Qué | Medida |
|---|---|
| Largo total en celular | 8 a 14 pantallas; la escena central es la más larga (2.5 a 4) |
| Título | 46 a 124 px, interlínea 0.98 a 1.05, hasta 8 palabras |
| Texto | 16 a 18 px, interlínea 1.5, hasta 20 palabras por pantalla |
| Entrada y salida de texto | 7 a 9 % de su escena, 20 a 35 px |
| Título en pantalla | 0.75 pantallas; una frase, de 1 a 1.4 |
| Suavizado del avance | exponencial, 9 a 12 por segundo |
| Resolución del lienzo | hasta 2; 1.5 si va lento |
| Imágenes de escena | 1440 × 900 y 810 × 1440, WebP 80 a 86 |
| Peso | menos de 4 MB; tope 8 |

Un texto sale por completo antes de que entre otro en su lugar, y **mientras no hay texto la imagen ocupa la pantalla**: nunca media pantalla de color liso esperando.

## Reglas técnicas

- Un avance de 0 a 1 por escena mueve imagen, letra, luz y máscara. Un solo reloj, por tiempo y no por cuadros.
- Anima `transform`, `opacity` y lo de adentro del lienzo. Dibuja solo cuando algo cambia y se ve; lo de ambiente, a 30 por segundo.
- `overflow-x: clip` en `html` y `body`. Lienzo fijo de `100lvh`; escenas pegadas de `100svh`.
- `video.currentTime` atado al dedo brinca en iPhone: usa cuadros.
- WebGL2 de base; WebGPU, solo extra. Escucha `webglcontextlost` y deja una imagen real debajo. Prepara texturas antes de enseñarlas y libera las de escenas lejanas.
- Lo que pasa con el mouse necesita su gesto táctil: tocar, arrastrar o mantener presionado, y dilo en pantalla.
- El título dibujado en lienzo existe también como `h1`. El sonido solo arranca si lo tocan.
- Nada de `.js` ni texturas sueltas: con doble clic no cargan. Letras recortadas a lo que se usa, con acentos y ñ. Mide con la letra ya cargada y deja aire para g, j, p, q, y.

## Licencias

MIT cubre el código, no las fotos ni los modelos de la demo. Guarda aparte origen y licencia de lo que no hiciste.

| Sirve | Condición |
|---|---|
| three.js y sus ejemplos | MIT |
| `codrops/SeamTransitions` (foto que termina en tinta, niebla, oro), `mert5961/SceneShift` (foto con volumen), `evanw/webgl-water`, `gl-transitions` | MIT |
| `paper-design/shaders` (papel, grano) | Apache-2.0 |
| GSAP | Gratis con licencia propia; léela antes de incluirla |
| Demos viejas de Codrops, `DGFX/codrops-relightning-images` | Estudia y escribe tu versión |

**No usar:** Halation (AGPL), Apple SHARP y Depth Anything V2 Base o Large (no comerciales), motion-web (no comercial), Kage (sin licencia).

Método con ideas de Struq, stagecraft, Walk-in y cool-particles (MIT) e Immersive Section (gratis para proyectos; no se vende).
