# Escoger la técnica de la pieza central

El salto no viene de sumar efectos: viene de que la imagen **cambie de estado** por una razón del tema. Escoge una. Si dos te gustan, gana la que Andrés podría contarle a un amigo en una frase.

| Técnica | Cuándo sí | Cómo | Peso aproximado |
|---|---|---|---|
| **Luz separada** | Un lugar que vive horas distintas, algo que se prende, una perilla real | Un render por fuente de luz con la misma cámara; el lienzo los suma. Código en `ejemplos/lampara/` | 100 a 300 KB por encuadre |
| **Desarmar el objeto** | Producto, máquina, receta, proceso | Una imagen por pieza con cámara ortográfica y el dibujo de línea del mismo modelo. `ejemplos/lampara/` | menos de 300 KB |
| **Foto que cambia de luz** | Piedra, arquitectura, comida, producto o tela, con luz pareja en la foto original | Foto más mapa de profundidad; relieve y sombra calculados. Mapa en PNG, nunca comprimido con pérdida. No cambia el cielo | 200 KB |
| **Costura de material** | El tema tiene un material que rompe, mancha, repara o crece | La foto termina en tinta, niebla, oro, raíces o curvas de nivel en vez de una orilla recta | 5 KB más la foto |
| **Foto con volumen** | Retrato o lugar, movimiento muy leve | Mapa de profundidad y 1 a 2 % de desplazamiento. Con más, el fondo se estira | 4 KB más la foto |
| **Cuadros de Blender** | Una cámara que rodea, algo que se abre o se llena | 40 a 80 cuadros dibujados en lienzo | cerca de 3 MB |
| **3D en vivo** | El objeto se gira o se configura | `3d.md` | desde 240 KB |
| **Agua, mar o alberca** | El tema es agua | WebGL con luz en el fondo; cambia por completo el aspecto de la demo | desde 26 KB |
| **Lluvia en el vidrio** | Interior, noche, nostalgia | Gotas que refractan la escena | desde 65 KB |
| **Captura 3D de un lugar real** | Hay una captura propia del lugar | Splats; el motor solo pesa 1 MB y casi nunca cabe en un archivo | más de 1 MB |

## Ya son cliché

Partículas sueltas sin significado, burbujas líquidas, degradado morado, tarjetas de vidrio, cursor que deja fluido, brillo exagerado y orillas de colores separados. Grano, desenfoque y brillo leve son acabado, nunca la idea.

## iPhone

WebGL2 desde Safari 15, transiciones de vista desde 18, WebGPU y animación por desplazamiento de CSS desde 26 (datos de MDN, dic-2026). Base en WebGL2, un solo lienzo activo, pausa fuera de pantalla y una imagen real debajo. Fluidez, calor y batería solo se saben en el teléfono de Andrés.

## Fuentes y licencias

Lee el archivo de licencia antes de copiar código. MIT cubre el código, no las fotos ni los modelos de la demo.

| Fuente | Sirve para | Condición |
|---|---|---|
| `codrops/SeamTransitions` | Costuras de material | MIT; GSAP va aparte |
| `mert5961/SceneShift` | Foto con volumen | MIT |
| `DGFX/codrops-relightning-images` | Foto que cambia de luz | El README dice MIT, pero falta el archivo: escribe tu versión |
| `evanw/webgl-water` | Agua | MIT, declarada en el código |
| `gl-transitions/gl-transitions` | Pasos entre fotos | MIT; la mayoría parecen de editor de video |
| ejemplos de `three.js` | Mar, luz con volumen, vidrio | MIT |
| `sparkjsdev/spark` | Splats | MIT |
| `paper-design/shaders` | Papel, grano, vidrio acanalado | Apache-2.0 |
| `lusionltd/WebGL-Scroll-Sync` | Sincronizar lienzo y dedo | MIT |
| Struq, stagecraft | Dirección y ritmo | MIT |
| `Immersive Section` | Método de 3D | Gratis con licencia y liga; no se vende |
| `codrops/RainEffect`, `akella/fake3d` y demos viejas de Codrops | Estudiar o integrar | No se redistribuyen tal cual: no los pegues en esta skill |

**No usar:** Halation (AGPL), Apple SHARP y Depth Anything V2 Base o Large (no comerciales), motion-web (no comercial), Kage (sin licencia).
