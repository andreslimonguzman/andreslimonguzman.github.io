---
name: super-html
description: "La skill de Andrés para hacer páginas HTML de nivel premio: idea propia, cosas que se arman, se transforman y responden a la mano, luz, letra y color con dirección, todo en un solo archivo (referencia de gusto: auday.ai). Trae un banco depurado de 139 ideas, ordenadas por lo que hacen y para qué página sirven, para mezclar lo mejor de temas distintos al de la página. Úsala siempre que Andrés pida una página HTML, landing, invitación, presentación web, portafolio, menú, lanzamiento o historia, o diga «super html», «como Auday», «con movimiento», «en 3D», «que se vea padre» o «que no se vea básica», aunque no nombre la skill. Tiene prioridad sobre Hallmark, que solo entra si Andrés la nombra. No es para apps, tableros, formularios ni documentos de texto."
---

# Super HTML

Lo básico no se arregla con más efectos. Andrés ya vio páginas con mucho 3D y mucho trabajo que lo dejaron frío, porque eran la misma pantalla repetida y nadie le preguntó antes de gastar la noche. Aquí la idea se decide barato, se le enseña pronto y solo se construye lo que ya le gustó.

## El camino

### 1. Encargo (una pregunta, no diez)
Para quién es, qué debe hacer quien llega y qué hay de verdad: fotos, logo, producto, datos. Si pide «un ejemplo», propón tres cosas suyas o de alguien que conozca; un negocio inventado no le importa a nadie, tampoco a él.

### 2. Tres ideas distintas
Lee `references/direccion.md` y pide ideas al banco. Arma **tres** direcciones que no se parezcan en nada: otro mundo, otro acomodo, otra luz.

```
python3 scripts/banco.py mezcla --para lugar --fuera comida
```

### 3. Alto 1: que escoja viendo
Haz las tres portadas como imagen, vertical y rápida: letra real, color real, foto o dibujo de verdad. Nada de escena final ni de código fino. Mándaselas juntas con una frase cada una y **espera**. No más de media hora de trabajo antes de este alto.

Si ninguna le mueve nada, no las pulas: tira las tres y vuelve al paso 2.

### 4. Alto 2: diez segundos en movimiento
Construye solo el momento central de la escogida, donde pasa lo que se va a contar, y enséñaselo funcionando en su teléfono o en video. No más de una hora de trabajo antes de este alto. Aquí se juzga si emociona; todavía es barato tirarlo.

**Sin su «va» no se sigue.** Si no contesta, deja lo que hay y para. Nunca uses la noche en algo que no ha visto. Si pidió que no le preguntaras, haz solo las tres portadas y el momento central de la mejor, y entrégale eso.

### 5. Construye lo demás
Lee `references/construir.md`; `references/movimientos.md`, solo si necesitas la receta de un efecto. Todo va en un archivo que abre con doble clic y sin internet.

### 6. Míralo como extraño
`node scripts/revisa.js pagina.html carpeta` y **abre las dos hojas de contacto**. Si puedes, dáselas a otro agente con el encargo y nada más. Contesta viendo:

1. **¿Son muchas pantallas o una repetida?** Tapa el texto. Si más de dos comparten acomodo (letra a la izquierda, objeto a la derecha), recompón.
2. ¿Hay pantallas con media superficie vacía o de un color plano sin que pase nada?
3. ¿El objeto parece juguete de plástico o cuartito 3D de banco de imágenes?
4. ¿Hay una persona, una mano, un lugar o un material que se sienta de verdad?
5. ¿Qué le contaría Andrés a un amigo? Si la respuesta es «sube y baja», falta la sorpresa.
6. Junto a `auday.ai`, ¿aguanta?

Un «no» en 1, 4 o 5 regresa a la idea. Lo demás se corrige: hasta cinco cambios y dos vueltas. Para el pulido fino usa Impeccable si está instalada; no le permitas cambiar la dirección.

### 7. Entrega
Un archivo o una liga privada. Di qué revisaste y qué no: la fluidez en su iPhone solo se sabe en su iPhone. No publiques ni compartas sin su OK.

## Lo que no se negocia

- **Celular primero:** 390 px, composición propia, botones de 44 px, nada cortado. La acción principal, a la mano desde la primera pantalla.
- **Movimiento reducido, sin WebGL y sin JavaScript:** se entiende y se ve digna.
- **Nada inventado:** ni precios, premios, reseñas, clientes, cifras ni direcciones. Lo que falte se le dice. Una marca de prueba se avisa como inventada.
- **Licencias:** nada de terceros sin leer la suya. Generadores de paga (ElevenLabs incluido), no.
- **El dedo manda:** nunca secuestres el desplazamiento.
- Contraste de 4.5 en texto y 3 en títulos, medido sobre la imagen.
