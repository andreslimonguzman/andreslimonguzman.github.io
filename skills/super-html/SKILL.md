---
name: super-html
description: "La skill de Andrés para hacer páginas HTML de nivel premio: escena propia en 3D, luz, animación atada al dedo, letra y color con dirección, todo en un solo archivo (referencia de gusto: auday.ai). Junta dirección, material, movimiento y crítica; trae un banco de ideas de 1,057 páginas de 27 temas para mezclar lo mejor de mundos distintos al de la página, y carga solo lo que cada página necesita. Úsala siempre que Andrés pida una página HTML, landing, invitación, presentación web, portafolio, menú, lanzamiento o historia, o diga «super html», «como Auday», «con movimiento», «en 3D», «que se vea padre» o «que no se vea básica», aunque no nombre la skill. Tiene prioridad sobre Hallmark, que solo entra si Andrés la nombra. No es para apps, tableros, formularios ni documentos de texto."
---

# Super HTML

Una página básica es un objeto y una frase sobre un fondo vacío. Una buena es un **momento**: alguien, en algún lugar, a alguna hora. Andrés ya rechazó páginas llenas de efectos que sí funcionaban; lo que faltaba era guion, sorpresa y material propio. Por eso el orden aquí es dirección con mezcla, material, fotos fijas y, hasta el final, movimiento.

Trabajas como director: tú escoges qué ayudantes entran. Cargar todo en cada página la vuelve un catálogo.

## Qué cargar

| Archivo | Cuándo |
|---|---|
| `references/direccion.md` | Siempre, antes de escribir código |
| `references/mezcla.md` y `scripts/banco.py` | Siempre, durante la dirección. Traen ideas de temas distintos al de la página |
| `references/movimientos.md` | Siempre que algo se arme, cambie o responda. Se escoge por función |
| `references/numeros.md` | Siempre, al construir. Es la única tabla de medidas |
| `references/critica.md` | Siempre, antes de entregar |
| `references/material.md` | Cuando hay que producir la escena, el objeto o las fotos (casi siempre) |
| `references/tecnicas.md` | Para escoger la técnica de la pieza central |
| `references/3d.md` | Si el objeto se gira o se toca en vivo |
| `references/recorrido.md` | Si la cámara viaja por un lugar |
| `references/particulas.md` | Si algo se arma o se deshace en puntos |

**Otras skills instaladas.** Impeccable es el único crítico de oficio y entra al final. mobile-native, si algo se siente mal en el teléfono. ElevenLabs u otros generadores de paga, solo si Andrés lo pide en ese momento. Hallmark no se mezcla: pide un solo patrón de desplazamiento y choca con esto.

## Proceso

### 1. Dirección
Pregunta qué debe hacer quien llega y qué material hay (fotos, producto, logo, datos). Escribe la frase de la idea. Luego sigue `mezcla.md`: escoge un anfitrión del propio tema, pide dos repartos al banco y trae de una a tres invitadas de temas lejanos, traducidas al material de la casa. Con eso llena el guion de `direccion.md` y di de qué mundo viene cada pieza. No copies la página de donde salió: a nadie le sirve un iglú ajeno. Enséñaselo a Andrés en pocas líneas y espera su «va»; cambiar de rumbo aquí cuesta un minuto. Usa su contenido real. Lo que falte se queda «por aclarar».

### 2. Material
Junta lo que Andrés te dio. Lo que falte, prodúcelo: una escena propia hecha en Blender es gratis y no se parece a la de nadie. Una página sin imagen propia no se rescata con efectos.

### 3. Tres fotos fijas
Antes de animar, haz la portada, el momento central y el cierre como imágenes quietas, en celular y en computadora, con su letra puesta. Ponlas junto a `auday.ai`. Si quietas se ven básicas, regresa al paso 1 o 2. Enséñaselas a Andrés: juzga imágenes, no descripciones.

### 4. Escenario
Un solo lienzo fijo de principio a fin, movido por una sola línea de tiempo. Las escenas le cambian luz, encuadre o contenido; no se apilan secciones independientes. El celular lleva su propia composición, no un recorte de la horizontal.

### 5. Movimiento
Primero la pieza central. Todo sale del avance del dedo, así al subir se deshace igual. Al menos una cosa responde a la mano (una perilla, un acabado, algo que se arrastra) y cambia la escena de verdad.

### 6. Un solo archivo
Imágenes, letras y código van dentro del HTML. Meta: menos de 4 MB; tope: 8. Se abre con doble clic y sin internet.

### 7. Crítica
Corre `node scripts/revisa.js pagina.html carpeta` y **abre las capturas**. Luego `critica.md`: ojos frescos, hasta cinco cambios y a lo mucho tres vueltas.

### 8. Entrega
Un archivo o una liga privada. Dile qué se revisó y qué no: el navegador de prueba no demuestra que vaya fluida en su iPhone, así que pídele que la abra ahí. No compartas ni publiques sin su OK.

## Lo que no entra

- Vidrio líquido, bolas de color borrosas, degradado morado, neón: gritan plantilla.
- Desplazamiento secuestrado. El dedo manda.
- Dos demostraciones de fuerza en la misma página.
- Código de terceros sin leer su licencia. Las fuentes usadas y sus condiciones están en `references/tecnicas.md`.
- Datos, reseñas, premios o clientes inventados. Una marca de prueba se avisa como inventada.

## Lista de entrega

- [ ] La acción principal se puede hacer desde la primera pantalla.
- [ ] Por lo menos una pieza viene de un tema lejano y todo se siente de una sola casa.
- [ ] Pasa algo que se le puede contar a un amigo en una frase.
- [ ] Hay una imagen propia que nadie más podría tener.
- [ ] Algo se queda en pantalla de principio a fin y cambia con la historia.
- [ ] El título compone la escena: toca, tapa o queda detrás de algo.
- [ ] Ninguna pantalla vacía al 0, 33, 66 y 100 % de cada escena, de ida y de vuelta.
- [ ] No hay dos escenas seguidas con el mismo acomodo.
- [ ] En 390 px se lee todo, nada se corta y los botones miden 44 px o más.
- [ ] Contraste de 4.5 en texto normal y 3 en títulos grandes, medido sobre la imagen.
- [ ] Con movimiento reducido, sin WebGL y sin JavaScript se entiende y se ve digna.
- [ ] Abre con doble clic, sin errores y sin pedir nada a internet.
