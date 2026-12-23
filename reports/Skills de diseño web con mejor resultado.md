# Carga una directora, pocos apoyos, un crítico

**Struq es la skill cuyo resultado visto se parece más a auday.ai, y conviene como directora principal.** Una skill es un instructivo que Claude sigue. "Página-escena" debe quedarse al mando: elige una sola directora, suma apoyos según el trabajo y termina con Impeccable como único crítico. Cargar todo junto da órdenes que chocan. **No se hizo la prueba que daría un ganador firme: el mismo encargo, con las mismas fotos, en varias skills.** El orden es criterio propio, a partir de muestras que casi siempre escogieron sus autores. Tampoco se probó nada en un iPhone real. Lo básico no cuesta; se paga si pides imágenes o video hechos con IA.

## Según lo que vas a hacer, carga esto

**Primero, una directora.** Nunca dos en la misma página.

| Si la página es… | Directora |
|---|---|
| De ambiente, historia, lugar o marca | **[Struq](https://github.com/struqapp/struq-design)**, la opción normal |
| De un producto que se luce solo, al centro | [Taste Skill](https://github.com/Leonxlnx/taste-skill), solo en copia revisada y sin su programa automático |
| Común, con poca narrativa | [Hallmark](https://github.com/Nutlope/hallmark), ya instalada; solo si la pides por nombre |

**Después, solo los apoyos que tocan.**

| Si vas a trabajar en… | Carga | Para qué, y con qué cuidado |
|---|---|---|
| Movimiento y scroll | El motor de "página-escena" y los números de [stagecraft](https://github.com/r33hab/stagecraft/blob/HEAD/references/craft.md) | Una frase corta se sostiene de 1 a 1.4 pantallas. Solo se toman los números |
| Una escena estelar en 3D | [immersive-section](https://github.com/DanteboIz420/immersive-section-skill) | Hace una sección, no la página completa |
| Partículas | [cool-particles](https://github.com/kelvinkn17/skills/tree/HEAD/skills/cool-particles) | Con paleta blanca, lila apagada o dorada. Hay que convertir su código y conectarlo al scroll |
| Fotos | [Reglas y fotos libres de Taste](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/assets/photos/photos.json); [Pexels](https://www.pexels.com/api/documentation/) para personas | Escogidas a ojo, con la misma luz. Taste excluye caras y cuerpos completos |
| Maquetas de celular o reloj | De frente: [marcos de Apple](https://github.com/ParthJadhav/app-store-screenshots). Inclinadas: [app-preview-craft](https://github.com/imshaikot/app-preview-craft-skill) | Siempre con pantallas reales de la app. No apareció una skill con reloj inclinado realista |
| Letra y color | [brand-identity-skill](https://github.com/fatihaydost/brand-identity-skill); si falta rumbo, [awesome-design-md](https://github.com/VoltAgent/awesome-design-md), ya instalada | Una pareja de letras y una paleta apagada. No copiar la marca de otro |
| **Revisión final, siempre** | **[Impeccable](https://github.com/pbakaus/impeccable)**, ya instalada | Critica y pule; no cambia la dirección |

Ejemplo: la página de una app con historia llevaría Struq, movimiento, maquetas, letra y color, y al final Impeccable. Sin partículas, si no cuentan nada.

## Lo que se vio: Struq se acerca más, con reservas

De Struq se vieron [tres ejemplos](https://github.com/struqapp/struq-design/tree/HEAD/skills/struq/examples): una lámpara encendida sobre verde casi negro, un canal nocturno que pasa a crema y una página sobria tipo plano. Comparten con auday.ai la letra fina, la foto protagonista y la calma. **Su mejor galería engaña un poco:** el autor aclara que [cuatro de esas piezas se hicieron antes de que la skill tuviera el método](https://raw.githubusercontent.com/struqapp/struq-design/HEAD/README.md). Además, es muy nueva, tenía 14 estrellas en GitHub y no se encontraron reseñas ajenas.

Struq está pensada para [Next.js y Tailwind](https://github.com/struqapp/struq-design/blob/HEAD/skills/struq/SKILL.md), herramientas que tus páginas de un solo archivo no usan. Por eso conviene tomar su dirección (una idea, una pieza central, un guion y una pausa para tu aprobación) y dejar fuera sus bloques de código. **Esa adaptación no está probada.**

Taste sorprendió con [Aster](https://github.com/Leonxlnx/taste-skill/tree/HEAD/skills/taste-skill/assets/exemplars), un hervidor sobre negro con letra fina, pero otros ejemplos son de color fuerte. Hallmark es la más variada. [cinematic-ui](https://github.com/akseolabs-seo/cinematic-ui) y [auteur](https://github.com/agiwhitelist/auteur) tienen piezas de cine muy buenas junto a otras estridentes: sirven para tomar ideas. [scroll-craft](https://github.com/nateherkai/scroll-craft) aporta ritmo, aunque su calidad visual es media. [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) queda fuera: morado, degradados y aire de plantilla.

**Ninguna skill revisada da la receta completa de auday.ai.** Su aspecto depende sobre todo de [fotos oscuras de personas, celulares y relojes recortados con pantallas reales](https://auday.ai), además de buena letra. Sin ese material, cualquiera se acerca a una plantilla.

**Alcance:** se abrieron imágenes, algunos cuadros animados y unas cuantas páginas en un navegador aislado. No se vieron las demos en vivo ni la fluidez. Tampoco se vio el resultado de generar imágenes con IA para web.

## Donde las notas y las skills no coinciden

| Tema | Desacuerdo | Qué haría |
|---|---|---|
| Taste Skill | Una nota la pone como segunda directora; otra aconseja copiar solo fotos y reglas, por seguridad | Empezar solo con fotos y reglas. Como directora, hasta revisarla |
| Puntajes de Rams | Una nota dice que calificó dos encargos; otra, que calificó instrucciones escritas | No usarlos para decidir: [el artículo](https://www.rams.ai/guides/claude-design-skills) solo se leyó en resumen |
| Fundido entre fotos | auday.ai lo usa; [immersive-section](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/skills/immersive-section/SKILL.md) y stagecraft lo rechazan | Permitirlo breve, sacando antes el texto |
| Cursiva en el título | auday.ai la usa; Hallmark [prohíbe una palabra cursiva dentro de un título recto](https://github.com/Nutlope/hallmark/blob/HEAD/skills/hallmark/SKILL.md) | Manda "página-escena" |
| Celular inclinado | app-preview-craft lo ofrece; [Taste](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/references/mockups.md) y [Apple](https://developer.apple.com/app-store/marketing/guidelines/) no lo aceptan | En páginas comerciales, un celular neutro o el de Apple de frente |

## Costos, licencias y seguridad

**Costos.** Las skills recomendadas no cobran por usarse, aparte de tu consumo normal de Claude. Las imágenes con Gemini cuestan [cerca de 0.03 a 0.24 dólares cada una](https://ai.google.dev/gemini-api/docs/pricing), según un resumen del buscador. "Página-escena" debe pedirte permiso antes de cualquier gasto.

**Licencias.** Struq, Taste, Hallmark, stagecraft y cool-particles son MIT, e Impeccable es Apache 2.0. Ambas permiten uso comercial si se conservan los avisos. Hay tres excepciones que cuidar:

- immersive-section tiene [términos propios](https://github.com/DanteboIz420/immersive-section-skill/blob/HEAD/LICENSE): sirve para clientes, pero no se revende y sus medios quedan fuera.
- Los modelos 3D de app-preview-craft [piden crédito al autor](https://github.com/imshaikot/app-preview-craft-skill).
- Los marcos son de Apple y siguen sus reglas. Los permisos de las personas que salen en fotos no se investigaron.

**Seguridad.** No se hizo una auditoría completa. Conviene usar copias fijas y revisadas, no instalaciones que cambien solas.

- **Taste:** corre un programa al terminar. Un [reporte del 21 de diciembre](https://github.com/Leonxlnx/taste-skill/issues/293) dice que un proyecto ajeno podría colar ahí su propio código. Otra nota señala que [ese programa se cierra si no hay una construcción activa](https://github.com/Leonxlnx/taste-skill/blob/HEAD/SECURITY.md); eso no descarta el riesgo.
- **Struq:** descarga fotos de su sitio. Su conexión opcional recibe tu encargo, así que va apagada. También hay que quitar su firma "Made with Struq".
- **Impeccable:** [puede descargar su motor y conectarse a internet](https://github.com/pbakaus/impeccable). Esa conexión se puede apagar.
- **scroll-craft:** hay un [reporte abierto](https://github.com/nateherkai/scroll-craft/issues/14) de que su servidor local puede exponer claves. No se comprobó aquí.

## Conclusión

Lo que más puede subir el nivel es el material: primero buenas fotos, luego pantallas reales, y después letra y color. Por eso "página-escena" debería preguntar qué fotos tienes antes de escoger un efecto. El borrador que ya existe en `skills/pagina-escena` tiene su tabla de qué leer; falta sumarle estas opciones.

Antes de cerrarla, haría una prueba de tres escenas con Struq, Taste y Hallmark: mismo texto, mismas fotos y mismo modelo. Tú escoges sin saber cuál es cuál, viéndolas en tu iPhone. Si gana otra, se cambia la directora y lo demás se queda igual.
