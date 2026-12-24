# La tabla de medidas

Un solo lugar para los números. Son puntos de partida: si la escena pide otra cosa, cámbialos y dilo.

| Qué | Medida |
|---|---|
| Escenas | 4 a 6 |
| Largo de una escena fija | 2.5 a 5 pantallas; la central es la más larga |
| Largo total en celular | 12 a 18 pantallas |
| Entrada y salida de un texto | 7 a 9 % de su escena, con 20 a 35 px de recorrido |
| Hueco entre dos textos en el mismo lugar | que el primero ya no se lea antes de que entre el otro |
| Texto por pantalla | título de hasta 8 palabras y una frase de hasta 20 |
| Título de escena | 46 a 124 px; interlínea 0.98 a 1.05 |
| Texto | 16 a 18 px; interlínea 1.5 |
| Tamaños de letra distintos por página | 4 o 5 |
| Acercamiento de cámara en una escena | 8 a 16 % |
| Profundidad por mouse | 0.4 a 0.8 % del ancho; nada en celular |
| Suavizado del avance | exponencial, constante 9 a 12 por segundo |
| Resolución del lienzo | hasta 2 en celular y 1.5 en computadora |
| Fotos de escena | 1440 × 900 y 810 × 1440, WebP 80 a 86 |
| Grano | 1 a 3 % |
| Peso total | menos de 4 MB; tope 8 |

**Reglas técnicas**

- `overflow-x: clip` en `html` y `body`. Con `hidden` se rompe lo pegado.
- El lienzo fijo mide `100lvh`; las escenas pegadas, `100svh`. Así la barra del navegador no deja franja.
- Se anima `transform`, `opacity` y lo que pasa dentro del lienzo. Lo demás traba el teléfono.
- Se dibuja solo cuando algo cambia. Una animación de ambiente va a 30 cuadros por segundo o menos.
- No uses `video.currentTime` atado al dedo: en iPhone brinca. Dibuja cuadros en un lienzo.
- WebGL2 es la base segura. WebGPU, solo como extra con respaldo.
- El título grande dibujado en el lienzo también existe como `h1` para lectores de pantalla.
- Lo que aparece con el mouse vive en `(hover:hover)` y nunca es la única forma de verlo.
