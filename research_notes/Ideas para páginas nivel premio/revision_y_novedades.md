# Super HTML: revisión independiente y novedades a diciembre de 2026

Fecha: 24 de diciembre de 2026. **VISTO** = miré la imagen o la captura. **ABIERTO** = lo corrí yo en Chromium. **LEÍDO** = solo texto o README. Las estrellas y fechas son las que dio GitHub ese día; "creado / último cambio". Nada se probó en un iPhone real.

## ¿Qué está mal en Super HTML y qué cambiar primero?

### Takeaway
La skill dirige bien y fabrica mal: dice "el material va primero" pero no trae material, ni piezas de 3D, ni una página terminada que imitar. Con eso el resultado seguirá siendo foto de banco, título en cursiva y fundido.

### Cited Findings
Archivos revisados (solo lectura): `skills/super-html/` y `escenas/nublo/index.html` de este repositorio.

- VISTO. Las cuatro escenas de foto de Nublo repiten el mismo acomodo: foto completa, velo oscuro, título en cursiva a la izquierda y párrafo. (archivo: `escenas/nublo/index.html`)
- Medido por mí en las capturas: hay tramos vacíos. En "cielo" a la mitad, 97 % de la pantalla es casi negra y el tono más claro (percentil 95) es 24 de 255. En "venir" son 96 % y 16. Dos escenas de auday dieron percentil 95 de 88 y 248. Es una cuenta simple de brillo, no de belleza.
- Lo oscuro no es el defecto: Oryzo y Atlas Card también son oscuras (mediana 25 a 44), pero con detalle. El defecto es oscuro y vacío.
- `assets/motor.html` solo sabe aparecer y subir; `assets/efectos.html` son los 14 efectos que el dueño ya rechazó. No hay foto con profundidad, 3D, cuadros ni objeto que cruce escenas.
- `SKILL.md` sigue siendo la versión vieja (se llama `pagina-escena`) y manda a `estilos.md` y `estilos.html`, que no existen. Los archivos nuevos mandan a `tecnicas.md` y `material.md`, que tampoco existían al revisar.
- Nublo no es un solo archivo: carga 7 fotos aparte y las letras desde Google.
- Una colección que probó 1,045 skills con y sin ellas dice que Anime.js, con o sin él, da "casi el mismo gusto visual", y que Lenis "no cambia cómo se ve la página". Respalda que el problema no son las librerías de movimiento. [Awesome Tested Design Skills](https://github.com/komako-workshop/awesome-tested-design-skills)

**Los 10 cambios, del más grave al menos grave**

1. **No hay fábrica de material.** Falla: "material primero" es un consejo sin herramienta. Hacer: paso obligatorio antes de programar, con compuerta: mínimo 3 piezas propias, una recortada con transparencia y una con profundidad o 3D. Vías gratis: modelo propio en Blender entregado como cuadros, recorte, mapa de profundidad, fotos con licencia igualadas entre sí. Si no se cumple, no se programa.
2. **No hay una página terminada que imitar.** Falla: Claude copia lo que ve en `assets`, y ahí está lo rechazado. Hacer: una página de referencia aprobada por el dueño y 5 módulos terminados: foto con profundidad, objeto en cuadros, objeto de estudio en 3D, objeto que cruza escenas y transición. `efectos.html` sale de la lectura inicial.
3. **El motor trabaja por secciones sueltas.** Falla: no hay objeto conductor en código y quedan pantallas vacías. Hacer: un escenario fijo de fondo a fin con una sola línea de tiempo; cada escena entrega el objeto a la siguiente. Nunca hay un momento sin sujeto visible.
4. **El 3D es una lista de consejos.** Falla: saldrá plástico gris. Hacer: estudio ya armado: luz de caja suave, sombra de contacto, metal, vidrio, papel y barro con rugosidad, cantos redondeados, tono de cine y grano. Se parte de él, no de cero.
5. **El celular se trata como la versión angosta.** Falla: lo comprobé en una skill muy buena (machine): en computadora es espectacular y a 390 px el texto cae encima del motor y no se lee. Hacer: composición propia para celular, con encuadre, posición de texto y cámara distintos, revisada primero.
6. **La dirección de arte se redujo a "auday oscuro con serif fina".** Falla: todas saldrán iguales; Cormorant más Inter ya es receta conocida. Además se contradice: pide título enorme y letra que compone la pantalla, pero Nublo topa el título en 78 px. Hacer: por proyecto, 3 portadas fijas realmente distintas (fondo, letra, material) y se elige viendo. La letra principal ocupa de verdad la pantalla.
7. **El dueño aprueba texto, pero juzga imágenes.** Hacer: antes de animar, enseñarle portada, momento central y cierre como imágenes, en celular y computadora, junto a auday. Si fija no gusta, no se anima.
8. **Las reglas chocan.** "Menos de 24 palabras" contra párrafos de 60; "las frases se enciman 3 a 5 %" contra "la anterior sale completa antes"; "termina antes del final" contra "nunca pantalla vacía"; "el fundido se ve barato" contra recetas que son fundidos. Hacer: una sola tabla de números y borrar el resto. Propuesta: portada hasta 12 palabras, escena hasta 35; las frases no se enciman, pero la imagen u objeto siempre sigue ahí.
9. **"Un solo archivo" no se cumple ni se empaqueta.** Hacer: un empacador que meta letras recortadas, imágenes, cuadros y three.js en el HTML y avise el peso. Meta inicial propuesta: 8 MB, tope 15; son números míos, falta medir en iPhone. Dejar imagen fija si no hay WebGL.
10. **La revisión no mide si es buena.** `critica.md` deja que quien la hizo se califique en una sola vuelta y `revisa.js` solo busca errores en Chromium. Hacer: crítico nuevo que compare a ciegas contra referencia, hasta 3 vueltas; y alertas automáticas de pantalla vacía, mismo acomodo repetido, título chico, texto sobre objeto, peso y tirones. Cierre: prueba del dueño en su iPhone.

### Inferences
- Los cambios 1 a 3 pesan más que toda la lista de novedades. Agregar técnicas sin ellos daría otra página básica con más código.
- Regla de vacío sugerida: si el percentil 95 de brillo de una captura baja de 30, revisar. En página clara hay que medir detalle, no brillo.
- Falta una recompensa al tocar. Una por página basta: girar, arrastrar, cortar o mantener presionado.
- Las partículas limitadas a unos miles de cuadritos en 2D son parte de por qué parecen dibujo de clip; conviene dibujarlas en WebGL y mucho más densas.

### Gaps
- El peso y la fluidez en iPhone no están medidos. Los topes son punto de partida.
- No hay comparación a ciegas propia entre páginas con y sin Super HTML.

## ¿Qué skills y proyectos nuevos dan el resultado más vistoso?

### Takeaway
Lo más vistoso de los últimos meses no son más efectos: son objetos 3D con luz de estudio, acabado de cine y un ciclo que compara contra una referencia. Las mejores imágenes nuevas son machine-skill, threejs-cinematic, vitrine, dioramas y blender-to-web.

### Cited Findings

| Proyecto | Qué da a la vista | Fechas 2026 y licencia | ¿Un HTML en iPhone? | Evidencia |
|---|---|---|---|---|
| [machine-skill](https://github.com/AirsupHQ/machine-skill) | Máquina casi real en estudio crema; se corta, se desarma, se acelera | 12 oct / 13 oct, MIT, gratis | Un HTML, pero baja three.js y letras de internet; hay que meterlos. Celular: texto encimado | ABIERTO y VISTO |
| [threejs-cinematic](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) | De una imagen a escena de cine: niebla, lente, grano, halo | 4 dic / 10 dic, MIT, gratis | Dice que sirve en celular pero rinde mejor en computadora | VISTO |
| [vitrine](https://github.com/felixpy/vitrine) | Jade, vidrio, río nevado; de lo más bello | 7 dic / 23 dic, MIT, gratis | WebGPU y pesado; no verificado. Mejor como película o cuadros | VISTO |
| [dioramas](https://github.com/blendi-remade/dioramas) | 20 mundos 3D; varios excelentes, otros chillones | 30 sep, código MIT, modelos CC BY 4.0 | No es un archivo; modelos de unos 330 MB; crear nuevos usa servicios de pago | VISTO |
| [blender-to-web](https://github.com/cth9191/blender-to-web) | Turbina hecha en Blender; el celular recibe película y fotos fijas | 12 sep / 3 dic, MIT, gratis | El patrón sí sirve | VISTO |
| [golden-line](https://github.com/StarKnightt/golden-line) | Tren de vapor al atardecer | 29 nov / 22 dic, MIT | WebGPU, pensado para computadora | VISTO |
| [kage](https://github.com/MengTo/kage) | Letras gigantes entre capas de pasto y 3D | 8 ago / 9 ago, sin licencia visible | Solo la idea; no copiar código | VISTO |
| [img-auto-parallax](https://github.com/made-in-common/img-auto-parallax) | Foto plana con profundidad | 30 nov / 17 dic, MIT | Sí, con el mapa hecho de antemano; inclinar pide permiso | VISTO, modesto |
| [anatomy](https://github.com/wheresryan22/anatomy) | Dibujo técnico fino que se desarma | 8 oct / 18 oct, MIT | Un HTML; iPhone no verificado | VISTO |
| [inkworks](https://github.com/Moh4696/inkworks-skill) | Plano de ingeniería que se mueve por fases | 25 nov, MIT | No verificado | LEÍDO |
| [claymation](https://github.com/fournarin/claymation) | Escenas de plastilina con carácter | 11 dic / 23 dic, MIT | No verificado | VISTO |
| [anidoodle](https://github.com/alexgreensh/anidoodle) | Ilustración animada en más de 24 estilos | 22 sep / 7 dic, Apache-2.0 | No verificado | VISTO |
| [img2threejs](https://github.com/img2threejs/img2threejs) | De foto a objeto 3D en código | 15 jul / 24 dic, Apache-2.0; tiene opción de pago | No verificado | LEÍDO |
| [cook](https://github.com/Leonxlnx/cook) | Ciclo: construir, capturar, criticar con ojos nuevos, corregir contra referencia | 31 oct / 19 dic, MIT | Es método, sirve | LEÍDO |
| [oil-ui](https://github.com/oil-oil/oil-ui) | Comparar direcciones distintas lado a lado | 30 sep / 22 dic, MIT | Es método, sirve | LEÍDO |
| [world-taste](https://github.com/StarKnightt/world-taste) | Paisajes 3D a contraluz | MIT; fecha no revisada | No verificado | LEÍDO |

- ABIERTO. Corrí la turbina de machine-skill con three.js 0.170: en 1280 px se ve de primer nivel; en 390 px título, cifra y control quedan encima del motor. No pude medir fluidez porque usé dibujo por procesador. [Demo](https://github.com/AirsupHQ/machine-skill)
- El buscador más útil que apareció es [Awesome Tested Design Skills](https://github.com/komako-workshop/awesome-tested-design-skills): 1,045 skills probadas con y sin, 239 recomendadas, al 24 de diciembre. Sus veredictos son de los autores; leí la lista, no vi sus videos.
- Esa misma lista señala tres que convienen: [Scroll World](https://github.com/oso95/scroll-world) como vuelo continuo, [Paper Shaders](https://github.com/paper-design/shaders) por metal y grano, e [Immersive Section](https://github.com/DanteboIz420/immersive-section-skill). Scroll World requiere saldo en servicios de video, así que queda fuera por costo.
- [awwwards-mcp](https://github.com/INSANE0777/Awwwards-mcp) (MIT, 18 sep) busca referencias y mide páginas; dice no pedir cuenta ni llave. LEÍDO, no instalado.
- Codrops publicó transiciones nuevas: [vidrio que se rompe entre imágenes](https://github.com/codrops/BreakingGlassTransitions) (18 dic) y [efectos con profundidad al bajar](https://github.com/codrops/DepthScrollEffects) (7 dic), ambos MIT. LEÍDO.

### Inferences
- **Vistoso de verdad:** un objeto con luz de estudio que se abre; capas con letra enmedio; foto que gana profundidad o cambia de luz; cambio de 3D a dibujo y de regreso.
- **Moda con poco fondo:** vidrio líquido, manchas de degradado, paquetes de cientos de recetas, plantillas con video de fondo.
- La mejor ruta para iPhone es hacer en Blender lo que vitrine o golden-line hacen en vivo, y entregarlo como cuadros. Se conserva la belleza sin exigirle al teléfono.

### Gaps
- No abrí las páginas en vivo de vitrine, dioramas ni golden-line; juzgué imágenes elegidas por sus autores.
- No leí notas de versión en GitHub: el acceso a repositorios ajenos por su interfaz estaba cerrado en esta sesión.

## ¿Qué permite hoy el navegador y qué funciona en iPhone?

### Takeaway
Safari de iPhone ya anima con el scroll sin librerías desde la versión 26. WebGL2 sigue siendo la base segura; WebGPU existe, pero solo como extra. HTML dentro de canvas no funciona en iPhone.

### Cited Findings
Tabla según los datos de compatibilidad de MDN, versión del 17 de diciembre de 2026; Safari vigente: 27.3. [MDN browser-compat-data](https://github.com/mdn/browser-compat-data)

| Función | Desde qué iOS | Uso |
|---|---|---|
| Animación ligada al scroll | 26 | Sí, con respaldo fijo |
| Transiciones entre vistas / entre páginas | 18 / 18.2 | Sí |
| Formas de recorte `shape()` | 18.4 | Sí |
| Escalonar por posición `sibling-index()` | 26.2 | Sí, como mejora |
| Esquinas con forma `corner-shape` | 27.3 | Solo adorno |
| Color de alto rango (control) | 26 | Solo adorno |
| WebGL2 | 15 | Base |
| WebGPU | 26 | Extra |
| 3D nativo `<model>` | 27, solo Safari | No como base |
| HTML dentro de canvas | No existe; Chrome 157 sí | No |
| Desenfoque dentro de canvas 2D | Apagado de fábrica | Hornearlo o usar WebGL |

- Un reporte de three.js describe que en un iPhone 15 Plus con iOS 27.0 una textura fallaba en cerca de la mitad de las cargas con WebGPU; se cerró sin arreglo planeado. LEÍDO en resultado de búsqueda. [three.js 35069](https://github.com/mrdoob/three.js/issues/35069)
- HTML dentro de canvas sigue siendo propuesta. [WICG](https://github.com/WICG/html-in-canvas)
- Librerías al día: [three 0.188.0](https://www.npmjs.com/package/three) (21 dic), [animejs 5.1.0](https://www.npmjs.com/package/animejs) (16 dic), [motion 15.0.3](https://www.npmjs.com/package/motion) (15 dic), [gsap 3.15.1](https://www.npmjs.com/package/gsap) (4 nov), [paper-design/shaders 0.0.84](https://www.npmjs.com/package/@paper-design/shaders) (2 dic). Todas gratis.
- three.js 0.170 reducido pesa 692 KB, 171 KB comprimido: medido por mí en el paquete. Cabe en un HTML. [three](https://www.npmjs.com/package/three)
- Escenas capturadas de la realidad (gaussian splats): [Gaussian-Splat-Lite](https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite) (3 ago / 23 dic, Apache-2.0) y [Spark](https://github.com/sparkjsdev/spark) (MIT, 2.4.0 del 20 oct). Funcionan con WebGL2; necesitan una captura real.

### Inferences
- GSAP y Lenis no hacen falta en el motor: scroll nativo, una línea de tiempo propia y WebGL2 cubren lo pedido.
- Los splats son lo único que daría un lugar real recorrible, pero solo valen la pena con un video del lugar.

### Gaps
- webkit.org e infoq.com no se pudieron abrir desde aquí; no leí las notas oficiales de Safari.
- La postura de Safari sobre HTML en canvas no quedó verificada.

## ¿Hacia dónde van las páginas premiadas?

### Takeaway
Se premia un solo mundo 3D continuo, con material propio y algo que tocar. No se premia la cantidad de efectos.

### Cited Findings
- Un recuento de ganadores de Awwwards 2026 describe a Oryzo (abril) con paso de 3D a 2D y de vuelta, GQ y AP (marzo) con reloj hecho en Blender y una sola línea de tiempo, y Renaissance Edition (febrero) con capas y una oculta. LEÍDO. [Recuento coroboros](https://github.com/coroboros/research/blob/main/articles/award-winning-websites-2025-2030/winners/awwwards-2026-winners.md)
- Un análisis atribuido a Tilda dice que 60 de 90 ganadoras llevan etiqueta de 3D o WebGL y 8 son juegos. LEÍDO en resumen de búsqueda. [Tilda](https://tilda.education/en/web-design-trends-2027)

### Inferences
- El mecanismo más copiable es "mismo objeto, tres formas": objeto real, dibujo, objeto real. Coincide con la foto y el plano "Fig. 1" de Joby que halló el estudio de páginas reales.

### Gaps
- No hallé confirmado el sitio del año 2026.

## ¿Qué agregar a Super HTML, en orden?

### Takeaway
Primero material, estudio 3D y foto con profundidad. Todo lo demás depende de eso.

### Cited Findings

| # | Agregar | Por qué se nota | Cómo entra | Riesgo |
|---|---|---|---|---|
| 1 | Objeto propio en cuadros, hecho en Blender | Calidad de anuncio sin exigir al teléfono; patrón de [blender-to-web](https://github.com/cth9191/blender-to-web) | `material.md`, script de render y módulo de cuadros | Peso; empezar con 60 a 90 cuadros |
| 2 | Estudio 3D armado | Material y sombra creíbles; base [machine-skill](https://github.com/AirsupHQ/machine-skill), MIT | Módulo WebGL2 con three.js dentro del archivo | Celular: rehacer encuadre |
| 3 | Foto con profundidad, enfoque y cambio de luz | Una foto deja de ser plana; idea de [img-auto-parallax](https://github.com/made-in-common/img-auto-parallax) | Mapa hecho antes, sombreador propio corto | Bordes estirados; movimiento corto |
| 4 | Objeto conductor: 3D, dibujo, 3D | La página se siente película, no secciones | Escenario fijo del motor | Que coincidan los encuadres |
| 5 | Capas recortadas con letra gigante enmedio | Profundidad inmediata; idea de [kage](https://github.com/MengTo/kage), sin su código | Tres planos: frente, sujeto, fondo | Recortes malos se notan |
| 6 | Acabado de cine y comparación con referencia | Une piezas distintas; [threejs-cinematic](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) y [cook](https://github.com/Leonxlnx/cook), MIT | Paso final común y ciclo de crítica | Pasarse de grano o halo |
| 7 | Una interacción fuerte: cortar, desarmar, acelerar | Es lo que se enseña a otros; [machine-skill](https://github.com/AirsupHQ/machine-skill) | Un control grande por página | Que compita con el scroll |
| 8 | Transición de material: grieta, vidrio, costura | El cambio de escena se vuelve momento; [Codrops](https://github.com/codrops/BreakingGlassTransitions), MIT | Rehacer en WebGL2, una por página | La original usa WebGPU |
| 9 | Partículas densas nacidas de foto u objeto | Dejan de parecer clip-art | Puntos WebGL, empezar en 50 mil | Medir en iPhone |
| 10 | Tres portadas distintas y crítico a ciegas | Evita que todas salgan iguales; [oil-ui](https://github.com/oil-oil/oil-ui) | Paso 2 del flujo y `critica.md` | Más tiempo al inicio |
| 11 | Registros no oscuros: plano técnico, plastilina, ilustración | Da variedad real; [anatomy](https://github.com/wheresryan22/anatomy), [claymation](https://github.com/fournarin/claymation), [anidoodle](https://github.com/alexgreensh/anidoodle) | `estilos.md`, un ejemplo de cada uno | Mezclarlos en una página |
| 12 | Capa moderna de CSS y sonido opcional | Movimiento fluido y ambiente | Con respaldo; sonido solo al tocar | En iOS viejo queda fijo |

**No agregar**
- HTML dentro de canvas ni escenas solo WebGPU: fallan o son inseguras en iPhone.
- Vidrio líquido, manchas de degradado y [Halation](https://github.com/AR13X3/halation) (AGPL-3.0; varias muestras VISTAS chillonas).
- Generadores de pago: Meshy, fal, Higgsfield, Monid.
- Código de [motion-web](https://github.com/feitangyuan/motion-web) (CC BY-NC, no comercial) ni de [kage](https://github.com/MengTo/kage) (sin licencia visible).
- Paquetes de recetas como [GOATED-UI](https://github.com/flash-hero/GOATED-UI-SKILL) y plantillas de [Motionsites](https://github.com/Motionsites-AI/claude-skill): VISTOS, look genérico.
- Piezas solo para React y skills de video.
- `<model>` como base; splats sin captura real.
- Lenis o cualquier secuestro del scroll en iPhone.
- Más efectos sueltos del tipo e1 a e14, o instalar las otras skills enteras dentro de esta.

### Inferences
- Orden de construcción: 1, 3 y 4 en una sola página de referencia; si esa gana contra Nublo a ojos del dueño, seguir con 2, 5 y 6. El resto espera.
- Las cantidades de cuadros, puntos y megas son propuestas mías, no datos de una fuente.

### Gaps
- Falta comprobar en iPhone real: fluidez del estudio 3D, memoria de los cuadros y apertura del HTML pesado.
- Las licencias salen de lo que declara GitHub; antes de copiar código hay que abrir el archivo de licencia y conservar el crédito.
