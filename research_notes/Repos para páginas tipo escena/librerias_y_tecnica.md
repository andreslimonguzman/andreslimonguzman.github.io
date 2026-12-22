# Librerías y técnica para páginas tipo escena en un solo HTML

Corte: 22 de diciembre de 2026. No se instaló ni ejecutó nada, y ningún patrón se probó en un iPhone.

Cómo leer la evidencia:
- **[directa]**: se leyó la página o el archivo original (GitHub, archivos fuente de MDN/W3C/WebKit, registro npm).
- **[extracto]**: el dato viene del resumen de un buscador que cita esa página; la página no se abrió.
- **[criterio]**: juicio de ingeniería, sin fuente que fije ese número.
- Hosts bloqueados: caniuse.com, developer.mozilla.org, gsap.com, webkit.org, web.dev, www.w3.org, data.jsdelivr.com, unpkg.com, ppc.land. MDN y WCAG se leyeron en sus repositorios oficiales de GitHub.

## 1. ¿Qué librerías hay y cuál es el stack mínimo recomendado?

### Takeaway
Stack base recomendado: **cero librerías**: HTML estático + `position: sticky` + animaciones CSS por scroll + un script propio pequeño solo para canvas y video. Si una página exige una coreografía que eso no resuelve, la primera alternativa es GSAP + ScrollTrigger; Lenis, Motion, anime.js y Three.js quedan como opciones puntuales.

### Cited Findings

| Opción | Repo | Licencia | Versión / publicación | Tamaño visto | Uso sin build |
|---|---|---|---|---|---|
| CSS nativo | no aplica | no aplica | Ver sección 2 | 0 KB de librería | Sí |
| GSAP + ScrollTrigger | [greensock/GSAP](https://github.com/greensock/GSAP) | Propia, "no charge" (no es MIT) | [3.15.1](https://registry.npmjs.org/gsap/latest), [4 nov 2026](https://registry.npmjs.org/-/v1/search?text=gsap&size=1) | [71.6 KB](https://github.com/greensock/GSAP/blob/master/dist/gsap.min.js) + [43.6 KB](https://github.com/greensock/GSAP/blob/master/dist/ScrollTrigger.min.js), minificados sin comprimir | Sí, script de jsDelivr documentado |
| Lenis | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | MIT | [1.3.32, 18 dic 2026](https://registry.npmjs.org/-/v1/search?text=lenis&size=3) | "a few KB" según su README; exacto: por aclarar | Sí, script y CSS de unpkg documentados |
| Motion | [motiondivision/motion](https://github.com/motiondivision/motion) | MIT | [15.0.3](https://registry.npmjs.org/motion/latest), [15 dic 2026](https://registry.npmjs.org/-/v1/search?text=motion+keywords:animation&size=5) | `animate` mini: 3.2 KB según [Motion](https://motion.dev/docs/migrate-from-gsap-to-motion) [extracto]; paquete completo: por aclarar | URL exacta: por aclarar; el README no la documenta |
| anime.js | [juliangarnier/anime](https://github.com/juliangarnier/anime) | MIT | [5.1.0](https://registry.npmjs.org/animejs/latest), [16 dic 2026](https://registry.npmjs.org/-/v1/search?text=animejs&size=1) | por aclarar | El paquete declara `dist/bundles/anime.umd.min.js` como archivo para jsDelivr/unpkg ([npm](https://registry.npmjs.org/animejs/latest)) |
| Scrollama | [russellsamora/scrollama](https://github.com/russellsamora/scrollama) | MIT | [3.2.0, 17 jun 2022](https://registry.npmjs.org/-/v1/search?text=scrollama&size=1) | por aclarar | Sí, `https://unpkg.com/scrollama` |
| Three.js | [mrdoob/three.js](https://github.com/mrdoob/three.js) | MIT | [0.188.0](https://registry.npmjs.org/three/latest), [21 dic 2026](https://registry.npmjs.org/-/v1/search?text=three&size=1) | por aclarar | Receta exacta: por aclarar; el build publicado en el repo es de módulos |
| Canvas 2D propio | no aplica | no aplica | no aplica | Solo el código propio | Sí |

- Los tamaños de paquete npm **no** son peso de descarga: incluyen fuentes y variantes. Por ejemplo, GSAP desempaquetado mide 6,274,260 bytes frente a 71.6 KB de su núcleo minificado. — [npm](https://registry.npmjs.org/gsap/latest), [archivo](https://github.com/greensock/GSAP/blob/master/dist/gsap.min.js) [directa]
- **GSAP, gratis:** su README dice que todo el conjunto es gratuito, incluso para uso comercial, con SplitText y MorphSVG incluidos. — [README](https://raw.githubusercontent.com/greensock/GSAP/master/README.md) [directa]
- **GSAP, restricción:** la licencia prohíbe usarlo en herramientas que permiten crear animaciones visuales sin código y que compiten con Webflow; Webflow puede terminar la licencia si se incumple. El texto está fechado el 30 abr 2025. — [Licencia GSAP](https://gsap.com/community/standard-license/) [extracto]
- La misma página indica que el código generado con IA no es, por sí mismo, un uso prohibido. — [Licencia GSAP](https://gsap.com/community/standard-license/) [extracto]
- **ScrollTrigger** ofrece fijado (pin), avance ligado al scroll (scrub) y snap. — [archivo fuente](https://github.com/greensock/GSAP/blob/master/dist/ScrollTrigger.min.js) [directa]
- **Lenis, límites declarados:** no soporta CSS scroll-snap; se limita a 60 fps en Safari y 30 fps en modo de bajo consumo; no suaviza sobre iframes; `syncTouch` puede ser inestable en iOS anterior a 16. — [README](https://github.com/darkroomengineering/lenis) [directa]
- **Lenis, accesibilidad:** `respectReducedMotion` viene activado y elimina el suavizado cuando el usuario pide menos movimiento. `syncTouch` viene desactivado. — [README](https://github.com/darkroomengineering/lenis) [directa]
- **Motion:** su comparativa sitúa las animaciones ligadas al scroll en +2.5 KB sobre el mini, según una copia antigua de su documentación. Es fuente interesada y no confirma la versión 15. — [copia de docs](https://app.unpkg.com/skaya@1.5.4/files/dist/src/ai/llm/motion/docs/feature-comparison.md) [extracto]
- **anime.js:** hay cambios incompatibles de v4 a v5, y otra migración de v3 a v4; los ejemplos antiguos no se pueden copiar sin revisar. — [README](https://raw.githubusercontent.com/juliangarnier/anime/master/README.md) [directa]

### Inferences
- **Mantenimiento:** GSAP, Lenis, Motion, anime.js y Three.js publicaron en noviembre o diciembre de 2026. Scrollama lleva unos 4.5 años sin versión nueva; no aparece archivado, pero no conviene como base nueva.
- **Para una página estática normal, la restricción de GSAP no parece aplicar.** Si la skill llegara a ser un editor visual sin código para terceros, habría que revisar la licencia. No es asesoría legal.
- **Decisión recomendada [criterio]:**

| Necesidad | Elegir |
|---|---|
| Fundidos, textos escalonados, tarjetas que se desplazan, barra de progreso | CSS nativo |
| Partículas u ondas, secuencia de imágenes | Canvas 2D propio |
| Saber qué escena está activa | `IntersectionObserver` |
| Línea de tiempo larga y encadenada, o misma animación también en navegadores antiguos | GSAP + ScrollTrigger |
| Texto partido o morph de SVG difícil de hacer a mano | GSAP con el plugin concreto |
| 3D real con cámara, luz y modelos | Three.js, un solo canvas |
| Scroll suavizado | No por defecto. Lenis solo en escritorio y con razón explícita |
| Scrollama | No: `IntersectionObserver` cubre el caso |

- No sumar dos motores de animación en una página. [criterio]
- Con CDN: fijar versión exacta (nunca `latest`), mantener contenido visible si el CDN falla y, preferiblemente, guardar la copia en el repositorio de la página. [criterio]

### Gaps
- Tamaño exacto comprimido de todas las librerías: por aclarar; los servicios de medición y los CDN estaban bloqueados. Las cifras de terceros para GSAP se contradicen (aprox. 11 a 23 KB), por eso no se recomiendan.
- No se registraron fechas de último commit; la señal de mantenimiento usada es la fecha de publicación en npm.
- Texto íntegro de la licencia de GSAP no leído directamente.

## 2. ¿Qué soporte tienen las animaciones CSS por scroll en diciembre de 2026 y cuál es el fallback?

### Takeaway
Ya funcionan por defecto en los tres motores: Chrome 115+, Safari/iOS 26+ y Firefox 159+. Firefox llegó apenas el 27 de octubre de 2026, así que siguen siendo una **mejora progresiva**: la página base debe leerse completa sin ellas.

### Cited Findings

| Función | Chrome | Safari e iOS | Firefox y Firefox Android | Fuente |
|---|---|---|---|---|
| `animation-timeline`, `scroll()`, `view()` | 115 | 26 | 159 | [MDN BCD](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/animation-timeline.json) |
| `animation-range` | 115 | 26 | 159 | [MDN BCD](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/animation-range.json) |
| `timeline-scope` | 116 | 26 | 159 | [MDN BCD](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/timeline-scope.json) |

- Firefox 159 se publicó el 27 de octubre de 2026 y las activa por defecto. — [notas de MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/mozilla/firefox/releases/159/index.md) [directa]. Los artículos que dicen "Firefox necesita un flag" quedaron desactualizados.
- iOS Safari 26 salió el 15 de septiembre de 2025; la versión estable actual es 27.3, del 14 de diciembre de 2026. — [MDN BCD](https://raw.githubusercontent.com/mdn/browser-compat-data/main/browsers/safari_ios.json) [directa]
- Desde Safari 26.4, las animaciones por scroll corren en el hilo del compositor, separado del principal. — [WebKit](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/) [extracto]
- Safari 27.3 amplió la aceleración, incluido el caso de un elemento con animaciones por scroll y por tiempo a la vez. — [WebKit](https://webkit.org/blog/18684/threaded-animations-in-safari-27-3/) [extracto]
- `animation-timeline` debe declararse **después** del atajo `animation`, que lo reinicia a `auto`. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/reference/properties/animation-timeline/index.md) [directa]
- Firefox exige una `animation-duration` distinta de cero; MDN recomienda `1ms`. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/guides/scroll-driven_animations/timelines/index.md) [directa]
- Para menos movimiento, MDN muestra `animation-timeline: none` dentro de `prefers-reduced-motion: reduce`. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/guides/scroll-driven_animations/timelines/index.md) [directa]
- Existe un polyfill (Apache-2.0) cargable por script. No declara estado de mantenimiento y puede fallar con hojas de estilo de otro origen. — [flackr/scroll-timeline](https://github.com/flackr/scroll-timeline) [directa]

### Inferences
- **Fallback recomendado [criterio]:** página estática apilada, con el mismo contenido y sin fijado. No usar el polyfill por defecto: agrega dependencia y otro comportamiento que probar para un beneficio decorativo.
- Si el efecto es indispensable en iOS anterior a 26, usar GSAP para **toda** la escena, en vez de mantener CSS y JS en paralelo.
- Orden seguro: estilos base visibles → `@supports` → `prefers-reduced-motion: no-preference`. El estado oculto (`opacity: 0`) solo debe existir dentro de ese bloque.

```css
/* Esqueleto ilustrativo: no probado en dispositivo */
.escena { position: relative; }
.cuadro { min-height: 100svh; }

@supports ((animation-timeline: view()) and (animation-range: contain)) {
  @media (prefers-reduced-motion: no-preference) {
    .escena { height: 180svh; view-timeline: --escena block; }
    .cuadro { position: sticky; top: 0; height: 100svh; }
    .texto  {
      animation: entrar 1ms linear both;
      animation-timeline: --escena;        /* siempre después de animation */
      animation-range: contain 0% contain 35%;
    }
  }
}
@keyframes entrar { from { opacity: 0; transform: translateY(24px); } }
```

### Gaps
- Porcentaje de uso mundial y proporción de visitantes en iOS anterior a 26: por aclarar (caniuse bloqueado).
- Soporte en Firefox ESR: por aclarar. No asumirlo.
- La fecha en que la función alcanza la etiqueta "Baseline widely available" no se verificó.

## 3. ¿Qué patrones son robustos y qué falla en iOS Safari?

### Takeaway
Lo más estable es dejar el scroll nativo, fijar con `sticky`, medir escenas con `svh` y usar un solo canvas activo. Los riesgos principales en iPhone son la barra de direcciones, la memoria total de canvas y el video que no arranca.

### Cited Findings

**Sticky y altura**
- Un elemento sticky se pega al ancestro más cercano con mecanismo de scroll, y `overflow: hidden` ya crea ese mecanismo aunque el ancestro no se desplace. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/reference/properties/position/index.md) [directa]
- `svh` usa el viewport con la interfaz del navegador expandida: el contenido cabe y el valor es estable. `vh` equivale hoy a `lvh`, así que parte puede quedar tapada. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/reference/values/length/index.md) [directa]
- `dvh` cambia mientras el usuario se desplaza; MDN advierte que puede degradar la interfaz y el rendimiento. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/reference/values/length/index.md) [directa]
- Scrollama también desaconseja `vh` en móvil porque el cambio de barra dispara `resize`. — [Scrollama](https://github.com/russellsamora/scrollama) [directa]. En navegadores que siguen a MDN, `vh` es estable; lo que cambia es el área visible. El consejo es anterior a `svh`.
- Hay reportes en iOS 26 de elementos `fixed` desplazados tras cerrar el teclado, con señales contradictorias sobre su corrección y un reporte de reaparición en la beta de iOS 27. — [foro de Apple](https://developer.apple.com/forums/thread/800125), [WebKit 297779](https://bugs.webkit.org/show_bug.cgi?id=297779) [extracto; reportes de usuarios]
- También se reporta un sticky con `bottom: 0` que no sigue al viewport cuando se oculta la barra. — [foro de Apple](https://developer.apple.com/forums/thread/801028) [extracto; reporte de usuario]
- ScrollTrigger recalcula posiciones al cambiar el viewport. `ignoreMobileResize` evita ese recálculo por la barra, pero no evita que cambie el viewport; `normalizeScroll` tiene reportes inconsistentes en iOS. — [docs GSAP](https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.normalizeScroll()), [foro GSAP](https://gsap.com/community/forums/topic/36502-scrolltriggernormalizescroll-doesnt-work-on-some-ios-devices/) [extracto]

**Canvas**
- El código actual de WebKit limita el área de **cada** canvas en iOS a 8192 × 8192 (67,108,864 px). — [WebKit](https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/html/CanvasBase.cpp) [directa]. Fuentes anteriores citan 16,777,216 px ([PQINA](https://pqina.nl/blog/canvas-area-exceeds-the-maximum-limit/), extracto). El código de `main` no demuestra qué versión de iOS trae el límite nuevo; usar el menor como techo prudente.
- Aparte, desarrolladores reportan un límite de memoria **total** de canvas que varió entre 224 y 576 MB según versión y dispositivo. Al excederlo, `getContext('2d')` puede devolver `null`. — [PQINA](https://www.pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/), [foro de Apple](https://developer.apple.com/forums/thread/687866) [extracto]. El límite actual en iOS 27: por aclarar.
- WebKit registró que los canvas sin referencias no siempre se liberan de inmediato (reporte sobre iOS 12). — [WebKit 195325](https://bugs.webkit.org/show_bug.cgi?id=195325) [extracto]
- `requestAnimationFrame` suele seguir la frecuencia de la pantalla; el avance debe calcularse con el timestamp o irá más rápido a 120 Hz. Se pausa en la mayoría de navegadores en pestañas de fondo. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/window/requestanimationframe/index.md) [directa]

**Secuencia de imágenes**
- La técnica conocida de las páginas de Apple: canvas fijo, cuadros precargados, progreso de scroll convertido a índice y `drawImage`. — [CSS-Tricks](https://css-tricks.com/?p=308477) [extracto]

**Video**
- iOS permite autoplay sin gesto si el video está silenciado, y `playsinline` evita la pantalla completa en iPhone. Si gana audio sin gesto, se pausa. — [WebKit](https://webkit.org/blog/6784/new-video-policies-for-ios/) [extracto; política de 2016]
- Un reporte de WebKit de 2020 indica que el autoplay falla en modo de bajo consumo. — [WebKit 216887](https://bugs.webkit.org/show_bug.cgi?id=216887) [extracto; vigencia no confirmada]
- `preload="none"` es la forma principal de evitar descargar video que no arranca solo. Si el video es el elemento LCP, no se carga en diferido y su póster se precarga con prioridad alta. — [web.dev](https://web.dev/articles/lazy-loading-video) [extracto]
- El póster se descarga de inmediato aun con `preload="none"`, salvo que se use `loading="lazy"`. — [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/lazy-load-video-and-audio) [extracto]

### Inferences

**Cálculo de memoria de canvas** (ancho × alto × 4 bytes; aproximado, un solo búfer):

| Caso en pantalla de 390 × 844 | Por canvas | 27 canvas |
|---|---|---|
| Densidad 3 | 11.8 MB | 320 MB |
| Densidad 2 | 5.3 MB | 142 MB |

El ejemplo muestra que 27 canvas de pantalla completa **podrían** superar los límites reportados. No significa que auday.ai los supere: no se midieron allí tamaño, densidad ni canvas simultáneos.

**Secuencias:** 120 cuadros de 1080 × 1920, si todos permanecen decodificados, equivalen a unos 995 MB. El peso del archivo comprimido no refleja ese costo. Para un clip normal, preferir video o una imagen fija.

**Patrones recomendados [criterio]:**
1. **Escena sticky:** contenedor alto, hijo `sticky; top: 0; height: 100svh`. Usar `overflow: clip`, no `hidden`, en ancestros.
2. **Fondo hasta el borde:** ponerlo en el contenedor para que no aparezca una franja al esconderse la barra; reservar `100svh` para el contenido.
3. **Texto que no cabe:** no fijar esa escena. En horizontal o con letra grande, volver al flujo normal.
4. **Progreso en JS, solo para canvas:** `p = clamp(-rect.top / (rect.height - innerHeight), 0, 1)`. Proteger el divisor cero. Leer una vez por cuadro y luego dibujar; no leer y escribir layout alternadamente.
5. **Partículas a onda:** calcular una sola vez posición A y posición B; en cada cuadro interpolar por `p`. Semilla fija para que el dibujo sea reproducible. Un canvas compartido entre escenas.
6. **Encendido y apagado:** `IntersectionObserver` inicia el bucle cerca de la escena y lo cancela fuera; también al ocultarse la pestaña. Si solo depende del scroll, dibujar únicamente cuando `p` cambie.
7. **Resize:** rehacer el canvas al cambiar el ancho u orientación, no por cada cambio de altura de la barra. Al desmontar, poner ancho y alto en 0.
8. **Fallo de canvas:** si `getContext` devuelve `null`, dejar la imagen o el fondo CSS.
9. **Video:** `muted playsinline` + póster; llamar a `play()` y manejar su rechazo dejando póster y botón. Pausar al salir. No ligar `currentTime` al scroll como patrón base en iPhone.
10. **Animar** `transform` y `opacity`; evitar animar tamaños, filtros grandes o desenfoques.
11. **No secuestrar el scroll** ni usar `normalizeScroll` por defecto.

### Gaps
- No hay prueba en iPhone real. Verificar al menos iOS actual, iOS anterior a 26 (fallback), bajo consumo, horizontal y letra grande.
- No se encontró un límite oficial de Apple para memoria total de canvas en iOS 27.
- El estado de los errores de `fixed`/`sticky` en iOS 27.3 no está claro.
- La fluidez de avanzar un video con `currentTime` no se investigó con fuente; la recomendación es criterio.

## 4. ¿Qué límites medibles tienen fuente y cuáles son criterio?

### Takeaway
Tienen fuente los umbrales de Core Web Vitals y las reglas WCAG de movimiento y destellos. No se encontró una norma sobre número de canvas, videos, escenas, partículas o largo de página: esos topes son criterio y deben presentarse así.

### Cited Findings

**Límites con fuente**

| Regla | Límite | Fuente |
|---|---|---|
| LCP | Bueno ≤ 2.5 s; malo > 4 s | [web-vitals](https://raw.githubusercontent.com/GoogleChrome/web-vitals/main/README.md) |
| INP | Bueno ≤ 200 ms; malo > 500 ms | [web-vitals](https://raw.githubusercontent.com/GoogleChrome/web-vitals/main/README.md) |
| CLS | Bueno ≤ 0.1; malo > 0.25 | [web-vitals](https://raw.githubusercontent.com/GoogleChrome/web-vitals/main/README.md) |
| Percentil de evaluación | 75 % de las visitas cumple | [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds) [extracto] |
| WCAG 2.2.2, nivel A | Movimiento que inicia solo, dura más de 5 s y acompaña a otro contenido: poder pausarlo, detenerlo u ocultarlo, salvo que sea esencial | [W3C](https://raw.githubusercontent.com/w3c/wcag/main/guidelines/sc/20/pause-stop-hide.html) |
| WCAG 2.3.1, nivel A | No más de 3 destellos por segundo, salvo bajo los umbrales definidos | [W3C](https://raw.githubusercontent.com/w3c/wcag/main/guidelines/sc/20/three-flashes-or-below-threshold.html) |
| WCAG 2.3.3, nivel AAA | El movimiento provocado por interacción se puede desactivar, salvo que sea esencial | [W3C](https://raw.githubusercontent.com/w3c/wcag/main/guidelines/sc/21/animation-from-interactions.html) |

- W3C considera esencial el movimiento propio del scroll, pero pone el parallax como ejemplo de animación a menudo no esencial, y recomienda aprovechar la preferencia de reducir movimiento. — [W3C](https://raw.githubusercontent.com/w3c/wcag/main/understanding/21/animation-from-interactions.html) [directa]
- Que una animación arranque al entrar en pantalla por scroll también cuenta como inicio automático para 2.2.2. — [W3C](https://raw.githubusercontent.com/w3c/wcag/main/understanding/20/pause-stop-hide.html) [directa]
- CSS puede detectar ausencia de JavaScript con `@media (scripting: none)`. — [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/reference/at-rules/@media/scripting/index.md) [directa]

### Inferences

- **Bucles de partículas y videos:** `prefers-reduced-motion` no equivale por sí solo a un botón de pausa. Si se mueven más de 5 s junto a texto, incluir un control visible de "Pausar movimiento" o hacer que terminen antes de 5 s.
- **Sin JavaScript:** todo texto, enlace e imagen clave va en el HTML; canvas es decorativo (`aria-hidden="true"`) o tiene equivalente textual. `scripting: none` no detecta un script que falló, así que el estado visible debe ser el predeterminado.
- **Reducir movimiento:** quitar fijado, parallax, deriva, autoplay y partículas; mostrar un cuadro final fijo. Escuchar el cambio de preferencia en JS, porque desactivar CSS no detiene un canvas.
- INP no mide directamente la fluidez del scroll; por eso conviene revisar también cuadros perdidos.

**Topes propuestos para "página-escena": TODOS son criterio de ingeniería, sin norma que los respalde**

| Aspecto | Tope inicial | Motivo |
|---|---|---|
| Escenas fijadas | 3 a 5; el resto en flujo normal | Que fijar sea énfasis, no obligación |
| Alto de cada escena fijada | 150 a 200 `svh` | Menos scroll vacío |
| Largo total | Hasta unas 10 pantallas en móvil | La referencia de 17,500 px equivale a unas 19 pantallas de 900 px |
| Canvas | 1 activo; máximo 2 en el documento | Memoria y batería |
| Densidad de canvas | `min(devicePixelRatio, 2)` | Baja la memoria a menos de la mitad frente a densidad 3 |
| Partículas | Empezar con 300 en móvil y 800 en escritorio; ajustar midiendo | Costo por cuadro |
| Videos | 1 reproduciéndose; máximo 2 en la página | Red, batería y atención |
| Peso inicial | Hasta 1 MB transferido, sin video diferido | Ayuda a cumplir LCP en red móvil |
| JavaScript inicial | Hasta 50 KB comprimidos en el stack base | Deja espacio para interacción |
| Trabajo JS por cuadro | Menos de 8 ms en un iPhone real | Margen frente a 16.7 ms por cuadro a 60 Hz |
| Secuencia de imágenes | No por defecto; si es indispensable, hasta 60 cuadros y ventana corta decodificada | Memoria |

**Lista de aceptación sugerida:**
1. Con JavaScript apagado se lee todo.
2. Con reducir movimiento no hay fijado, autoplay ni bucles.
3. Sin soporte de `animation-timeline` no queda texto oculto.
4. La barra de iPhone aparece y desaparece sin saltos ni texto tapado.
5. Cada enlace interno llega a su sección y el foco del teclado nunca queda en contenido invisible.
6. Los fundidos no dejan enlaces invisibles que reciban toques.
7. LCP, INP y CLS dentro de "bueno". Una prueba de laboratorio orienta; el cumplimiento formal requiere datos de visitas.

### Gaps
- No se encontró fuente que fije topes de canvas, partículas, videos o largo de página.
- No se midió auday.ai; los datos de 27 canvas, 7 videos y 17,500 px vienen del encargo.
- web.dev no pudo abrirse para confirmar si hubo cambios en 2026. Los umbrales sí coinciden con el repositorio actual de `web-vitals`.
