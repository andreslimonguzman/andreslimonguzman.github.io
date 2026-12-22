# Sí hay repos: conviene combinarlos

**Sí hay repos con páginas por escenas, pero ninguno de los revisados reúne todo lo que hace auday.ai.** Un repo es una carpeta pública de código. Una skill es un instructivo que Claude sigue. Mi recomendación es escribir "página-escena" como skill propia, sin instalar paquetes ajenos. El motor saldría de [margarethamilton.dev](https://github.com/midudev/margarethamilton.dev), el ritmo de [scroll-craft](https://github.com/nateherkai/scroll-craft) y las partículas de [MengTo/Skills](https://github.com/MengTo/Skills). Los tres declaran licencia MIT, que permite reutilizar el código si se conserva su aviso. Las partículas que se convierten en ondas habría que escribirlas aparte. **La skill es una propuesta: no se ha construido ni instalado nada.** Tampoco se ejecutó el código de los repos ni se vieron sus demos en movimiento.

| Opción | Cuándo conviene | Lo que cuesta |
|---|---|---|
| **Recomendada: skill propia** | Quieres este estilo en muchas páginas y en un solo HTML | Hay que construirla y probarla en iPhone |
| Alternativa 1: usar scroll-craft tal cual | Quieres probar pronto un método ya armado | Pide entrevista y [herramientas extra como Node y ffmpeg](https://github.com/nateherkai/scroll-craft); su autor avisa que solo lo ha corrido en Windows |
| Alternativa 2: GSAP con sus skills oficiales | Una página necesita movimientos largos y encadenados | Suma una librería (código externo) y [el manual es técnico, no de narrativa](https://github.com/greensock/gsap-skills) |

## auday.ai marca la meta, pero no el peso

En la revisión directa del 22 de diciembre de 2026, con un navegador automático, [auday.ai](https://auday.ai/) midió **17,547 px de alto en computadora (1440×900) y 18,168 px en celular (390×844)**. Son unas 19 y 22 pantallas. En computadora tenía 27 canvas (lienzos donde el código dibuja) y 7 videos. Su CSS, el archivo de estilos, pesa 394,170 bytes. Usa Cormorant Garamond Italic, DM Sans y Yellowtail.

En ese CSS aparecen 12 veces `position: sticky`, que deja una escena fija mientras avanzas, y 51 veces `prefers-reduced-motion`, que atiende a quien pide menos movimiento. Eso muestra que se consideró, no que funcione bien en todos los casos. **La fluidez en un iPhone real no se probó.**

Mi lectura es que conviene copiar la dirección: una idea por escena, letra grande, cambios de color y silencio. No conviene copiar 27 canvas. En iPhone hay [reportes de un límite de memoria total para canvas](https://www.pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/), aunque el límite actual sigue sin confirmarse y no se midió la memoria de auday.ai.

## De cada repo conviene tomar una sola pieza

El orden es criterio propio, según lo útil para HTML sencillo. No es por popularidad.

| Repo | Qué tomar | Qué dejar fuera |
|---|---|---|
| [margarethamilton.dev](https://github.com/midudev/margarethamilton.dev) (MIT) | **El motor.** Cada escena tiene [un avance de 0 a 1](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/scripts/scroll.ts) que prende textos y cambia el tema. También trae [estrellas que forman letras](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/src/components/StarText.astro) | [Fotos y medios, que no entran en la MIT](https://raw.githubusercontent.com/midudev/margarethamilton.dev/main/README.md) |
| [scroll-craft](https://github.com/nateherkai/scroll-craft) (MIT) | **El ritmo.** [Una emoción por escena y un solo clímax](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md), y [textos que se traslapan cerca de 15%](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/references/template.html) para no dejar huecos | El proceso completo, los videos de pago y su veto a numerar escenas |
| [MengTo/Skills](https://github.com/MengTo/Skills) (MIT) | [Una ficha por escena](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md) con titular, frase, evidencia y movimiento. [Partículas que se pausan fuera de pantalla](https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ambient-section-particles/SKILL.md) | La colección completa: son más de 100 skills |
| [web-design-studio](https://github.com/MustBeSimo/cinematic-scroll-skill) (MIT) | **La red de seguridad.** [Contenido completo aunque falle el código](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/SKILL.md) y [prueba a 0, 33, 66 y 100%, también de regreso](https://raw.githubusercontent.com/MustBeSimo/web-design-studio/main/skills/cinematic-scroll/references/editorial-story.md) | Sus scripts y la generación de medios |
| [3d-scroll-story](https://github.com/haplollc/3d-scroll-story) (MIT) | [Avance por escena y pausas para leer](https://raw.githubusercontent.com/haplollc/3d-scroll-story/main/SKILL.md) | Usarlo como base probada: tenía 1 estrella |
| [StickySections](https://github.com/codrops/StickySections) (MIT) | 15 formas de pasar de una escena a otra | Sus librerías GSAP y Lenis |
| [devices.css](https://github.com/picturepan2/devices.css) e [infinite-marquee](https://github.com/Vahan0799/infinite-marquee) (MIT) | Marco de celular y muro de tarjetas en movimiento | Presentar el marco como celular actual: llega al iPhone 14 Pro |

scroll-craft sirve de dos maneras: como instructivo y como ejemplo de código. Es un solo repo, no dos opciones. Sus números, como 4 a 7 momentos u 8 a 14 pantallas, son **reglas o referencias suyas, no un estándar**. Parte de ellos se leyó en una [copia publicada por otro proyecto](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/optional-skills/web-development/scrollcraft/SKILL.md).

Dos skills muy populares ayudan poco aquí. [taste-skill](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md) pide mínimo 8 secciones, y [frontend-design](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md) no menciona scroll.

Hallmark se siente básico para esto por una razón concreta. La copia instalada ya trae escenas fijas, pero ordena usar un solo patrón de scroll por página (archivo local `hallmark/references/scroll-choreography.md`). Por eso no conviene activarlo junto con "página-escena". Impeccable sí puede revisar y pulir al final.

## Licencias y seguridad: tomar ideas, no instalar todo

**GSAP y gsap-skills tienen licencias distintas.** El instructivo [gsap-skills](https://github.com/greensock/gsap-skills) es MIT. La librería GSAP usa una licencia propia que no es MIT, y [su README dice que es gratis, incluso para uso comercial](https://raw.githubusercontent.com/greensock/GSAP/master/README.md). Un extracto de [la licencia](https://gsap.com/community/standard-license/) señala una restricción para herramientas visuales sin código que compitan con Webflow. No parece afectar una página normal, pero **el texto completo no se pudo leer**.

**Sin licencia visible, solo se estudia.** Es el caso de [jordan270/portfolio-site](https://github.com/jordan270/portfolio-site), que tiene partículas que cambian de forma. Que el código sea MIT tampoco cubre automáticamente fotos, letras ni marcas de la demo.

**Algunos repos hacen más que dar instrucciones.** taste-skill incluye [un programa que corre solo al terminar](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md). scroll-craft [pide permiso para ejecutar comandos](https://raw.githubusercontent.com/nateherkai/scroll-craft/main/plugins/nateherk-design/skills/scroll-craft/SKILL.md) y acepta una clave opcional de un servicio de pago. [scroll-world](https://github.com/oso95/scroll-world) depende de video generado con servicios de pago. No se hizo una auditoría de seguridad: antes de instalar cualquiera, hay que revisar sus archivos.

**Scrollama no conviene como base nueva.** Su [última versión publicada para instalar es de junio de 2022](https://registry.npmjs.org/-/v1/search?text=scrollama&size=1), aunque [el repo tuvo cambios en noviembre de 2025](https://github.com/russellsamora/scrollama/commits). Las dos fechas son compatibles: hubo actividad, pero no una versión nueva. Además, los navegadores ya traen una función que cubre lo principal.

## Propuesta: una skill corta con cinco apoyos

La instrucción principal diría cuándo usarla, el proceso y las reglas que no se rompen. Los apoyos serían un catálogo de escenas, una guía de ritmo, una de partículas, una lista de pruebas y una plantilla HTML funcional.

| Paso | Qué haría "página-escena" |
|---|---|
| 1. Idea | Escribir la promesa, el público y la acción final |
| 2. Fichas | Preparar de 5 a 7 escenas: apertura, tensión, giro, prueba, demo, momento humano y cierre |
| 3. Ritmo | Asignar una emoción por escena y elegir un solo clímax |
| 4. Base | Hacer primero la página completa sin movimiento |
| 5. Escena clave | Construir y aprobar la escena más importante antes de seguir |
| 6. Resto | Agregar las demás escenas con el mismo motor |
| 7. Pruebas | Recorrerla rápido, lento y de regreso, en computadora e iPhone |

**Motor sugerido:** cero librerías y un script pequeño que calcule el avance de cada escena. El mismo avance movería textos, color y partículas. Los navegadores ya pueden animar con scroll [desde Safari 26, Chrome 115 y Firefox 159](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/animation-timeline.json), pero depender solo de eso dejaría sin efecto a iPhones anteriores. Es la segunda opción si el script no se siente fluido.

**Ondas:** cada punto tendría un lugar disperso y otro sobre una curva; el scroll lo llevaría de uno a otro. Es una idea propia, sin probar.

**Permisos de estilo:** la skill debe autorizar por escrito la cursiva grande, los fondos negro, lila o crema y la numeración que ayude a navegar. Varias skills revisadas tratan esos recursos como clichés y podrían quitarlos.

**Topes iniciales, por criterio y no por norma:** de 3 a 5 escenas fijas, unas 10 pantallas en celular, un canvas activo y un video a la vez. Se ajustan después de medir.

**Reglas con respaldo externo:** la imagen o texto principal debe [aparecer en 2.5 segundos o menos](https://raw.githubusercontent.com/GoogleChrome/web-vitals/main/README.md). Si algo se mueve solo más de 5 segundos junto a otro contenido, debe [poder pausarse, salvo que sea esencial](https://raw.githubusercontent.com/w3c/wcag/main/guidelines/sc/20/pause-stop-hide.html). La skill también exigiría que todo se lea sin animación y que ninguna cifra sea inventada.

## Por aclarar antes de darla por buena

- **iPhone real:** falta probar fluidez, batería, barra del navegador, letra grande y modo de bajo consumo.
- **Demos y código:** falta abrir las demos y revisar completo cualquier archivo que se vaya a copiar. Las lecturas fueron en buena parte resumidas.
- **GSAP:** falta leer la licencia completa si algún día se usa.
- **Partículas a ondas:** no apareció un ejemplo reutilizable con licencia clara. La búsqueda no fue exhaustiva.
- **Resultado:** no se buscó evidencia de que este estilo venda o convenza más.

## Conclusión

Lo que faltaba no era otra colección de efectos, sino una dirección clara: qué siente la persona en cada escena y cuándo la página se queda quieta. Eso se puede escribir en una skill y repetir.

El siguiente paso es hacer una prueba de tres escenas (apertura, partículas a ondas y cierre) y abrirla en tu iPhone. Si ahí se siente bien, se escribe la skill completa; si no, se cambia el motor antes de invertir más.
