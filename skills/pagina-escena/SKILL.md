---
name: pagina-escena
description: "Construye páginas HTML por escenas: cuentan una historia al bajar, con ilustración, movimiento, color y letra con carácter (referencia de gusto: auday.ai). Úsala siempre que Andrés pida una página HTML, landing, invitación, presentación web, portafolio, menú, lanzamiento o historia, o diga «página de escenas», «como Auday», «con movimiento», «que se vea padre» o «que no se vea básica», aunque no nombre la skill. Tiene prioridad sobre Hallmark, que solo entra si Andrés la nombra. No es para apps, tableros, formularios ni documentos de texto."
---

> **Origen · dic-2026.** Escrita para Andrés. El código es propio, sin librerías. Las ideas salen de auday.ai y de los repos citados en `references/escenas.md`.
> **Red:** las letras cargan de Google Fonts. La revisión usa Playwright con Chromium si ya están instalados.

# Página-escena

Una página-escena se vive como un corto: cada pantalla dice una sola cosa y el dedo es quien avanza la historia. Lo que la hace memorable es la **dirección de arte**, no el efecto. Andrés probó 14 efectos que sí funcionaban y aun así rechazó la página porque el color y la letra estaban «muy chafas». Por eso aquí se decide cómo se ve antes de decidir cómo se mueve.

## Qué leer

| Archivo | Cuándo |
|---|---|
| `references/estilos.md` | Siempre, antes de escribir CSS |
| `references/escenas.md` | Al escoger los efectos |
| `assets/motor.html` | Punto de partida: cópialo y cambia todo lo visual |
| `assets/estilos.html` | Para ver u obtener el código de los ocho estilos |
| `assets/efectos.html` | Para copiar el código de un efecto (busca `id="e7"` y `e7:`) |
| `scripts/revisa.js` | Antes de entregar |

## Proceso

### 1. La idea
Escribe en una frase qué debe sentir o hacer quien la abra. Usa el contenido real que dio Andrés. Si falta un dato (fecha, precio, foto), deja un hueco visible que diga «por aclarar» y avísale; un dato inventado en una página bonita se cree más fácil.

### 2. El estilo
Sale del **tema**: qué colores, materiales, letreros y objetos existen en ese mundo. Lee `estilos.md`, escoge un punto de partida y adáptalo; si ninguno queda, inventa uno con el mismo método. Si Andrés ya tiene marca o ya dijo qué estilos le gustan, eso manda.

Define como variables en `:root`: fondo, tinta, dos o tres colores más, letra de título y letra de texto. Decide también **qué se dibuja o se fotografía**. Una página con puro texto y tarjetas se ve básica aunque se mueva.

### 3. Las tarjetas de escena
Antes del código, una línea por escena:

`frase (3 a 8 palabras) · qué se ve · qué cambia al bajar · efecto · largo en pantallas`

- De 4 a 7 escenas. Una sola es la cumbre: ahí va el efecto fuerte. Las demás la preparan o descansan.
- Alterna escena fija con sección normal, y pantalla llena con pantalla quieta. Dos efectos iguales seguidos cansan.
- Texto de apoyo: menos de 24 palabras por escena.
- Cierra con la acción concreta (reservar, escribir, confirmar), visible sin efecto.

Límites de criterio, no de norma: de 3 a 5 escenas fijas, unas 10 pantallas de alto en celular, un lienzo activo a la vez.

### 4. Primero quieta
Haz la página completa sin movimiento. Tiene que verse bien así: es lo que ven quienes piden menos movimiento o si falla el código. Mírala en celular y computadora. Si quieta se ve básica, regresa al paso 2; el movimiento no lo arregla.

### 5. La cumbre, luego el resto
Construye primero la escena más difícil. Cuando esté bien, suma las otras con el mismo motor.

### 6. Revisa
Corre `node scripts/revisa.js pagina.html carpeta-de-capturas` y **mira las capturas**. La lista de abajo es lo que buscas.

### 7. Entrega
Un solo HTML. Dile a Andrés qué revisaste y qué no: el navegador de prueba no demuestra que vaya fluida en un iPhone real. No publiques ni compartas sin su OK.

## Reglas del motor

- Cada escena es una sección alta con un escenario `sticky` de `100svh`. Un número `p` va de 0 a 1 y todo sale de él, para que al subir se deshaga igual.
- La clase `mov` se pone solo si se permite movimiento. Sin ella, todo queda apilado y legible.
- `overflow-x: clip` en `body`. Con `hidden` se rompe lo pegado.
- Anima `transform`, `opacity` y `clip-path`; lo demás traba el celular.
- Un solo `requestAnimationFrame` por desplazamiento. Lienzo a resolución máxima de 2 y vivo solo mientras se ve.
- Lo que se mueve solo por más de 5 segundos lleva botón de Pausar.
- El paso entre frases se encima un poco (3 a 5 %), para que nunca haya una pantalla vacía.
- Lo que aparece al pasar el mouse va dentro de `(hover:hover) and (pointer:fine)` y nunca es la única forma de verlo.
- Campos de texto de 16px o más, botones de 44px o más y respeto a `safe-area-inset`.

## Lista de entrega

- [ ] Si tapo el logo, el color y la letra siguen contando de qué trata.
- [ ] Hay ilustración, foto u objeto propio del tema en al menos la mitad de las escenas.
- [ ] El título de portada es enorme, cabe en 390px y no choca con el dibujo ni consigo mismo (cuidado con los acentos en mayúsculas).
- [ ] Texto normal con contraste de 4.5 o más; título grande, 3 o más.
- [ ] Al 0, 33, 66 y 100 % de cada escena hay algo que ver, de ida y de regreso.
- [ ] Sin barra horizontal, sin errores y legible con movimiento reducido.
- [ ] Ningún dato, testimonio o cifra inventados.

## Con las otras skills

Esta construye. Impeccable puede pulir al final, y mobile-native ayuda si algo se siente mal en el celular. No cargues Hallmark en la misma página: pide un solo patrón de desplazamiento y chocan. Si una de ellas pide quitar letra enorme, color a toda pantalla o números de escena, manda esta skill.
