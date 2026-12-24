# Dirección: qué película es esta página

Destilado de Struq (MIT, struqapp/struq-design), con cambios para el gusto de Andrés y para un solo HTML. Léelo siempre antes de escribir código.

## El guion

Es tu nota interna y el único momento barato para cambiar de rumbo. A Andrés le enseñas de 8 a 12 líneas: la idea, qué pasa en la pieza central, qué mueve el visitante, de qué mundos vienen las piezas, qué se ve en cada escena y qué falta.

```
Para qué: quién llega, con cuánta prisa y la única acción que debe hacer (llamar, reservar, comprar, entender)
Idea: un punto de vista, no una descripción
Motivo: un solo recurso visual que viaja por toda la página
Palabras del oficio: 3 a 5 (materiales, piezas, medidas del tema)
Conductor: lo que nunca sale de pantalla y cada escena transforma
Pieza central: qué le pasa al objeto, en una frase que le contarías a un amigo
Mezcla: | papel | idea | de qué mundo viene | a qué se tradujo |
Control: qué mueve el visitante y qué cambia de verdad
Movimientos: números de `movimientos.md`
Escenas: | fuerte o quieta | qué se ve | qué dice | cómo entrega a la siguiente |
Material: qué hay, qué falta, de dónde sale
```

- **Para qué.** La acción está a la mano desde la primera pantalla y regresa al final. Nadie debería ver toda la película para encontrar el teléfono.
- **Idea.** «Hotel chico detrás de las dunas» describe. «Aquí oyes el mar antes de verlo» dirige: dice qué esconder al abrir y qué entregar en la pieza central. Si la frase sirve para otro cliente, todavía no es la idea.
- **Motivo.** Uno: línea, marco, ventana, corte, palabra o campo de luz. Sale en portada, pieza central y cierre, y cambia un poco cada vez.
- **Conductor.** Es la diferencia más clara entre una película y un montón de secciones. Puede ser un producto, un marco, un retrato, una luz o un trazo. Se monta una sola vez, y las escenas le cambian lugar, tamaño, luz o contenido.
- **Pieza central.** Busca un objeto del mundo del tema y pregunta qué hace: se abre, se dobla, se llena, se desarma, se enciende. Obedece a su material y se deshace al subir.

## Ritmo

- Fuertes: portada, pieza central y a lo mucho una más, nunca juntas. Entre dos fuertes va por lo menos una quieta, que se desplaza normal, sin detener la pantalla.
- Una escena quieta también está compuesta: contraste de tamaño, una imagen real o un detalle dibujado. Una frase sola en fondo liso es un hueco.
- Dos escenas seguidas no repiten acomodo. «Foto con texto a la izquierda» se usa una vez.
- Al menos un cambio de temperatura en la página: de noche a día, de oscuro a papel, de lejos a muy cerca.

## Cómo se pasa de una escena a otra

El cambio debe **suceder**: la cámara entra por una puerta, una superficie tapa la lente, un marco crece hasta ser la escena, la luz se apaga. Opciones que casi siempre sirven:

| Paso | Números de arranque |
|---|---|
| Marco que crece hasta llenar | 0.8 a 1 pantalla; el color cambia en el último 15 % |
| Foto grande que se vuelve tarjeta | escala 0.6 a 0.75 y esquinas de 0 a 24 px |
| Forma que se abre | `clip-path` en 2 o 3 pantallas |
| Plancha que sube encima | la siguiente entra antes de que salga la anterior, 0.3 a 0.5 de encime |
| Corte por un objeto | se entra a algo que existe en las dos escenas |

El fundido de foto a foto se ve barato si se repite. Permítelo solo cuando cambia la hora o la luz del **mismo encuadre**, una vez por página, y con el texto viejo ya afuera.

## Letra

- Contraste de tamaño fuerte: título muy grande contra texto de 16 a 18 px. La letra compone la pantalla; no es un encabezado encima.
- Pesos ligeros en títulos con serifa. Una familia de título con carácter y una de texto callada.
- A Andrés le gusta Auday: serifa fina en cursiva con una sans limpia. Es referencia de nivel, no plantilla: escoge la pareja por el tema.
- Deja aire para acentos y para g, j, p, q, y. Mide con la letra ya cargada.
- Sin etiquetitas en mayúsculas espaciadas arriba de los títulos y sin 01/02/03 de adorno.

## Color y luz

- La paleta sale de la foto o del objeto principal, no de una rueda de color. Apagada, con un acento usado poco.
- Ni blanco ni negro puros. Todo color vive como variable en `:root`.
- La luz tiene origen: una ventana, una lámpara, una vela. Nada de bolas de color borrosas, neón ni degradado morado.
- El velo sobre una foto es el más ligero que dé contraste. Mejor escoger una foto con lado tranquilo.

## Cuánto dura un texto

| Texto | Se sostiene |
|---|---|
| Título de 1 a 3 palabras | 0.75 pantallas |
| Frase de 4 a 17 palabras | 1 a 1.4 pantallas |
| Párrafo de hasta 60 palabras | 1.5 pantallas, o sección normal |

El anterior sale por completo antes de que entre el siguiente en el mismo lugar. Mientras tanto la imagen se sigue moviendo, para que nunca haya pantalla vacía. (Números de stagecraft, MIT.)

## Honestidad

No inventes precios, premios, clientes, reseñas, direcciones ni cifras. Lo que falte se omite de la página y se le dice a Andrés. Una marca ficticia de prueba se avisa como ficticia.
