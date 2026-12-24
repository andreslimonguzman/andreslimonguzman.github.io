# Mezclar ideas de otros mundos

Léelo siempre, durante la dirección. Una página de restaurante que solo mira restaurantes sale igual a todas. Aquí hay ideas de 1,057 páginas de 27 temas, y el trabajo es traer lo mejor de los temas que **no** son el de Andrés.

## El banco

`datos/banco.tsv` guarda cada idea ya separada de su tema. No lo leas completo: pregúntale.

```
python3 scripts/banco.py mezcla --tema "comida y bebida"
python3 scripts/banco.py busca "abrir esperar pesado" --tema "comida y bebida"
python3 scripts/banco.py temas
```

- `mezcla` reparte opciones por papel y deja fuera el tema de la página. Cada corrida sale distinta e imprime su semilla, por si hay que repetirla con `--semilla`. Si Andrés ya tiene otra página, deja fuera sus ideas con `--sin P0012,P0400` para que no se parezcan.
- `busca` va por **cualidad o acción** (abrir, llenar, esperar, pesado, frágil), no por giro del negocio. Reconoce el verbo conjugado; con `--tema` deja fuera el tuyo.
- Las estrellas son mi calificación de 1 a 3. Cada página se vio como ficha y **una captura, no en movimiento**. Lo marcado «supuesto» es movimiento deducido: úsalo como idea, no como prueba de que alguien ya lo hizo.

## Los papeles

| Papel | Pregunta que contesta |
|---|---|
| Conductor | ¿Qué se queda en pantalla de principio a fin? |
| Entrada | ¿Cómo se construye la primera pantalla? |
| Transformación | ¿En qué se convierte al avanzar? |
| Control | ¿Qué mueve el visitante y qué cambia de verdad? |
| Piel | ¿De qué material está hecho todo, letra incluida? |
| Remate | ¿Qué se cuenta después? |

Conductor y transformación casi nunca faltan. Los demás pueden quedarse vacíos.

## Cómo se mezcla

1. **Escribe la frase antes de abrir el banco**, sin nombrar un estilo. «El desorden se vuelve orden» sirve; «elegante y moderno» no. La frase es el filtro.
2. **Pide dos repartos** con semillas distintas y busca además dos cualidades de la frase.
3. **Escoge un anfitrión.** Lo pone el tema: un lugar, un objeto o un material de ese oficio (el cubo del elevador, la tira de papel). Manda en espacio, luz y material. Del banco entran de una a tres invitadas en total, no una por papel.
4. **Toma lo que hace, no cómo se ve.** Anota «revela», «ordena», «hace esperar». Color, letra y dibujo de la original se quedan allá.
5. **Traduce.** Cada invitada cambia color, material y ritmo a los de la casa. Si la casa es de papel, el menú no es de vidrio: es una pestaña de papel.
6. **Nombra su movimiento** desde `movimientos.md`, por función. Un solo peso, dos o tres curvas para todo: si algo cae pesado, lo demás no rebota como globo.
7. **Diseña las uniones.** Lo último de una escena se vuelve lo primero de la siguiente. Se nota más que las piezas.
8. **Quita.** Si sin una pieza la frase se entiende igual, sale, aunque sea la más bonita.

El banco es flaco en cierres y parejo en acomodos. Si un papel no trae nada bueno, déjalo vacío o resuélvelo con el objeto del tema; no metas una idea tibia por llenar. «Por estilo», «diseño web», «agencias» y «otros» son cajones de galería: mira el nombre de la página para saber de qué mundo viene.

## Qué se lleva y qué choca

| Se lleva | Porque |
|---|---|
| Un dato del visitante + una transformación | El cambio se vuelve suyo |
| Un objeto protagonista + fondo callado | Todo el peso va a una cosa |
| Formato serio (expediente, recibo, plano) + una marca a mano | El orden necesita algo humano |
| Un control + un cambio de luz o de hora | Un gesto chico mueve todo |
| Letra gigante que hace de lugar + pocas imágenes | La letra ya es la escena |

| Choca | Porque |
|---|---|
| Dos transformaciones famosas | Compiten y ninguna se recuerda |
| Tablero lleno + recorrido de cámara | Uno pide escoger, el otro dejarse llevar |
| Juego en la entrada + visitante con prisa | Deja siempre el dato útil a la vista |
| Dos materiales con luz propia | Se ve como collage |
| Sonido obligatorio | Muchos entran en silencio; que sume, no que explique |

**Señales de collage:** cada sección trae otra luz, otra curva u otro tipo de botón; el texto parece pegado encima; el celular recibe otra página. Prueba: tapa el logo en tres capturas sueltas. ¿Se nota que son de la misma?

## Lo gastado

Se repite tanto entre las 1,057 que ya no distingue a nadie. Evítalo de entrada, o dale una razón del tema:

- Fondo casi negro porque sí.
- El nombre de la marca gigante como única idea de portada.
- Título centrado, frase y botón.
- Degradado azul, violeta y rosa.
- Objeto 3D flotando al centro sin que le pase nada.
- Foto a pantalla llena con una frase encima.

## Ejemplo completo

Encargo inventado: chequeos médicos.

- **Frase:** «Tu cuerpo lleva la cuenta».
- **Anfitrión:** una tira de papel de electrocardiograma que nunca sale de pantalla. Lo pone el tema; el banco solo trae invitadas.
- **Transformación, de educación (P0539):** das tu fecha de nacimiento y la tira se recalcula con tus años. Todo cálculo se marca como aproximado.
- **Entrada, de aplicaciones (P0431):** el título cambia de color justo donde lo cruza la línea.
- **Remate, de arte (P0607):** la línea se queda plana mientras solo miras; se mueve cuando haces algo. Ahí va el botón de la cita.
- **Fuera:** las gotas con fotos (P0072) y la feria de juegos (P0091). Son buenas, pero ninguna cabe en un papel que registra.
- **Movimiento:** 15 para la línea que se dibuja, 13 para pasar a la cita.

Vienen de tres mundos y se sienten de uno porque todo es papel y pulso.

## Lo que entregas

En el guion, una línea por pieza: papel, idea, **de qué mundo viene** y a qué se tradujo. Andrés debe poder ver el cruce sin abrir el banco. Nunca copies textos, marcas, imágenes ni el dibujo de la página original.
