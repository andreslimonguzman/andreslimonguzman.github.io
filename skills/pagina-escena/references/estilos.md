# Estilos: color y letra

## El método

1. **Junta cinco cosas físicas del tema.** Para una taquería: comal, papel estraza, salsa, lona, foco. De ahí salen color, letra e ilustración.
2. **Escoge un color dueño.** Ocupa pantallas completas, no solo botones. Que sea un color con nombre (cobalto, jitomate, verde selva), no un gris con tinte.
3. **Agrega tinta y uno o dos contrapuntos.** El contrapunto aparece poco y en un lugar que importa.
4. **Busca letra con la voz del tema.** Una de título con personalidad y una de texto tranquila. Una sola familia con dos anchos o pesos también funciona.
5. **Ponla grande.** En portada, de 10 a 20 % del ancho. Interlineado de .86 a 1 y letras un poco juntas. Letra fina o chica en una escena enorme se ve débil.
6. **Dibuja algo.** Una figura grande que se salga de la pantalla vale más que diez íconos.

## Lo que Andrés rechazó

La primera versión usó negro violáceo, crema, lila y coral, con Cormorant Garamond en cursiva y DM Sans. Su respuesta: «muy chafas». Tampoco le gusta lo que se siente «muy básico».

Se ven a plantilla, así que evítalos salvo que el tema los pida de verdad:
- Fondo crema con letra clásica y acento terracota.
- Negro con un solo acento neón.
- Degradado morado con azul, brillos difusos o vidrio esmerilado.
- Tarjetas blancas iguales, con esquinas redondas y un ícono arriba.
- Letrerito en mayúsculas encima de cada título.
- Una palabra en cursiva dentro de un título recto.

## Ocho puntos de partida

El código de cada uno está en `assets/estilos.html`, en `#cobalto`, `#mercado`, etc. La primera pareja es fondo / tinta y el número es su contraste.

| Estilo | Para | Fondo / tinta | Otros colores | Letras | Dibujo |
|---|---|---|---|---|---|
| **Cobalto** | Apps, tecnología, servicios | `#1433ff` / `#ffffff` (7.1) | #8fa6ff, #4965ff, #ff4a1c | Instrument Sans 700 al 75 % de ancho + Instrument Sans | Rayos que giran, uno distinto |
| **Mercado** | Comida y marcas con sabor | `#d92316` / `#fff0e4` (4.5) | #8e0b0b, #ff7a55, #ffd98a | Caprasimo + Figtree | Fruta partida, enorme |
| **México 68** | Eventos, conciertos, invitaciones | `#ff5a00` / `#2b0018` (6.0) | #e4007c, #ffc400, #ffffff | Monoton + Outfit | Líneas que crecen desde el centro |
| **Cancha** | Deporte, retos, lanzamientos | `#ffe000` / `#111111` (14.3) | #ff3a22, #ffffff | Big Shoulders 900 + Outfit | Curva de pista |
| **Museo** | Arte, arquitectura, moda | `#ffffff` / `#0a0a0a` (19.8) | #c9c9c9, #1a2bff | Bodoni Moda 500 + Instrument Sans | Volúmenes con luz y un color puro |
| **Selva** | Viajes, naturaleza, bienestar | `#04382a` / `#ffd3e4` (9.8) | #17935a, #23a862, #ff5fa2, #ffd23c | Young Serif + Figtree | Hojas en capas y una flor |
| **Dato** | Reportes, finanzas, resultados | `#efeaff` / `#170a3d` (15.6) | #5a2bff, #00b87a | Schibsted Grotesk 900 y 400 | La gráfica a pantalla llena |
| **Órbita** | Historias, audio, tecnología íntima | `#040507` / `#f4f7fb` (19.0) | #3f9bff, #dff1ff, #ffb27a | Instrument Serif + Instrument Sans | Horizonte de planeta; el más cercano a Auday |

Adáptalos: cambia el color dueño por el del tema, o cruza la letra de uno con el color de otro. Dos páginas distintas no deberían salir con la misma portada.

**Monoton** solo sirve en palabras cortas y muy grandes. **Bodoni Moda** pierde sus líneas finas por debajo de 40px. **Big Shoulders** en mayúsculas con acento necesita interlineado de .92 o más.

## Ilustrar sin fotos

- **Repetir y girar:** rayos, pétalos, gajos y ondas salen de una figura girada con un ciclo.
- **Capas:** tres tonos del mismo color dan profundidad (hojas, cerros, edificios).
- **Corte o vista desde arriba:** fruta, plato, disco, vaso o cancha se reconocen con pocas figuras.
- **Volumen:** un degradado radial con la luz descentrada hace una esfera creíble.
- **El dato es el dibujo:** barras o líneas a toda pantalla.

Si Andrés da fotos, van a pantalla llena o en recortes grandes. Usa solo fotos suyas o con licencia clara. Un dibujo vago se ve peor que ninguno: si no se reconoce en dos segundos, cambia de objeto.

## Cambiar de color entre escenas

Mantén la familia de letras y cambia el fondo dentro de la misma paleta: color dueño, luego tinta, luego un claro. El cambio marca un giro en la historia; si cambia en cada pantalla, deja de significar algo.
