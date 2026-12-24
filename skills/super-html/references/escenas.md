# Efectos básicos que ya tienen código

Son ladrillos, no ideas. Andrés vio estos efectos y una página armada solo con ellos se le hizo básica. Úsalos de apoyo; la pieza central sale de `tecnicas.md`, `3d.md` o `recorrido.md`.

El código funciona en `assets/efectos.html`. Busca el `id`, y en el script la misma clave dentro de `por` o el nombre del lienzo. Copia el efecto, no sus colores ni su letra.

| id | Escena | Sirve para | Largo | Idea de |
|---|---|---|---|---|
| e1 | Puntos que se vuelven señales | Del ruido a lo claro | 2.4 | auday.ai, MengTo/Skills |
| e2 | Estrellas que escriben una palabra | Nombre, marca o fecha | 2.2 | midudev/margarethamilton.dev |
| e3 | Escenas que se funden | Contar una idea a la vez | 3.6 | auday.ai, scroll-craft |
| e4 | Titular que sube por líneas | La frase más importante | 1.9 | scroll-craft, codrops/OnScrollTypographyAnimations |
| e5 | Texto que se enciende al leer | Un párrafo que sí importa | 2.2 | codrops/OnScrollTypographyAnimations |
| e6 | Número gigante que cuenta | Resultado, precio o avance reales | 2 | auday.ai |
| e7 | Celular paso a paso | Enseñar una app | 3.4 | auday.ai, picturepan2/devices.css |
| e8 | Un día completo con el dedo | Tiempo, giro, antes y después | 4 | m5kr1pka/canvas-scroll-clip |
| e9 | Recorrido de lado | Catálogo, menú, línea de tiempo | 3.6 | nateherkai/scroll-craft |
| e10 | Muro que se mueve solo | Mostrar que hay mucho | normal | auday.ai, Vahan0799/infinite-marquee |
| e11 | Tarjetas que se apilan | Pasos o razones | normal | codrops/StickySections |
| e12 | Cuadrícula que se arma | «Todo encaja» | 2.4 | theoplawinski/codrops-sticky-grid-scroll |
| e13 | Ventana que se abre | Cambiar de tema con sorpresa | 2.4 | codrops/SeamTransitions |
| e14 | Luz que sigue el dedo | Juego o secreto | normal | nateherkai/scroll-craft |

El largo se mide en pantallas (`--h`).

## Cuáles van de cumbre

Fuertes, máximo una o dos por página: e1, e2, e7, e8, e12, e13. De apoyo: e3, e4, e5, e6, e9, e11. De ambiente: e10, e14.

Con el objeto del tema casi siempre sale una cumbre mejor que la del catálogo: el jitomate que se rebana, la botella que se llena, el plano que se levanta. Pregúntate qué le pasa a ese objeto entre `p=0` y `p=1`.

## Ritmos que funcionan

- **Invitación:** portada · e4 con el motivo · e8 o objeto propio · datos quietos · confirmar.
- **Producto:** portada · e3 con el problema · e7 u objeto propio · e11 · precio y botón.
- **Restaurante:** portada · e9 con platillos · e5 con la historia · horario y mapa quietos.
- **Reporte:** portada con la conclusión · e6 · gráfica a pantalla llena · e11 con decisiones · tabla quieta.

## Partículas

De 2,400 puntos en celular a 5,600 en computadora. Usa cuadritos (`fillRect`), no círculos, y agrupa por color. Cada punto lleva su propio retraso para que no lleguen todos juntos. Si no significan nada en la historia, sobran.

## Tropiezos ya conocidos

- Un `overflow:hidden` en un contenedor padre rompe `sticky`.
- La barra fija de abajo tapa títulos: deja 12svh libres.
- Dos frases encimadas a medio desvanecer se leen mal: la vieja sale completa antes de que entre la nueva.
- La animación debe terminar antes de `p=1`, para que haya un respiro.
- En celular el texto y el objeto van uno sobre otro, no lado a lado.
