# Recetas de movimiento

Se abre solo cuando ya sabes **qué** debe pasar y falta el cómo. Salen de artículos de los estudios que los hicieron, de 2025 y 2026; ninguno se probó en un iPhone. Una curva para toda la página: si algo cae pesado, lo demás no rebota como globo.

| Qué pasa | Cómo |
|---|---|
| **Línea a imagen terminada**, como tinta que se extiende | Dos imágenes del mismo encuadre y una máscara con orilla irregular en lienzo. El fundido simple pierde toda la gracia |
| **Ruta que se dibuja** con algo que la recorre | `stroke-dashoffset` y `getPointAtLength` con el mismo avance |
| **Lo que tocas viaja** y se vuelve el título siguiente | Mide antes y después, y anima la diferencia (FLIP) |
| **La colección se reacomoda** de tira a cuadrícula o de hoja a collage | FLIP pieza por pieza, 0.03 a 0.05 s entre una y otra |
| **La tarjeta crece a pantalla llena** sin corte | FLIP; 0.6 s en computadora, 0.3 s en celular |
| **Salir jalando:** se llena un círculo y lo siguiente crece | Un avance mueve trazo, número y `clip-path` |
| **Ventana a la escena siguiente**, que ya está viva atrás | Siguiente sección montada debajo y recortada con `clip-path` |
| **Piezas en rueda o abanico** que giran al avanzar | Guarda ángulo y radio, y pásalos a x, y; cierra bajando el radio |
| **Tarjetas que se voltean** y cuelgan | `sticky`, `rotateY` con el avance y un vaivén leve propio |
| **Hoja que se dobla o se la lleva el aire** | Plano con bisagra en CSS; con curva de verdad, malla en three.js |
| **Caen y chocan** letras, dados u objetos | Física chica en lienzo 2D, menos de 40 cuerpos; duerme al asentarse |
| **Cuelga y se mece** | Cadena de 8 a 12 puntos (Verlet); el dedo jala uno |
| **Una figura se vuelve otra** | Mismos puntos en el mismo orden; mezcla uno a uno con retraso propio. En 3D, una sola malla |
| **Mantener presionado** carga y suelta | `pointerdown`, avance de 0 a 1 y regreso con inercia; avísalo en pantalla |
| **Se agrieta o ensucia** con cada toque | Trazos o manchas que se suman en su capa |
| **Rápido borroso, lento nítido** | Imagen chica y nítida encimadas; la opacidad sigue la velocidad |
| **Lupa o radiografía** | Dos capas y `clip-path: circle()` que sigue el dedo |
| **La hora del visitante** cambia la luz | Variables CSS por hora, tres colores de texto fijos y un control para recorrerla |
| **Interruptor que cambia todo** | Una clase en `html`; las dos versiones comparten encuadre y las piezas caminan |
| **Pulso que corre por una línea** | La línea está quieta: solo se mueve `stroke-dashoffset` de un tramo claro |
