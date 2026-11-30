# Master Web

**Pide la web o la tienda de tu negocio en una línea, con o sin referente, y recibe un sitio con concepto propio, tus fotos reales mejoradas, catálogo con carrito y pagos, cada página optimizada para Google, para los asistentes de IA y para vender, movimiento con oficio, auditoría y crítica aprobadas, y una URL de Vercel verificada.**

Gratis y de código abierto. Un solo prompt lo instala todo: lo copias, lo pegas y respondes unas preguntas.

---

## Qué obtienes

- **Instalación automática:** `preparar.py` revisa tu computador e instala solo lo que falta (Pillow, ffmpeg, la CLI de Vercel).
- **Onboarding con contexto:** una ficha de negocio y una carpeta `insumos/` (logo, fotos, menú, PDF, capturas); Claude lee todo y pregunta solo lo que falta, en una ronda.
- **Catálogo de 43 estilos y efectos con demo viva:** 12 estilos y 31 efectos en 8 familias (producto, scroll, texto, cursor, fondos, layouts, navegación, datos), cada uno con su prompt listo y su ejemplo funcionando en [`demos/`](demos/index.html). Se llaman con `/` desde el mod.
- **Concepto propio:** 3 ideas de territorios distintos, puntuadas, y una elegida con su momento firma. Nada de "plantilla de IA".
- **Con o sin referente:** con referente, un agente lo mide (paleta, tipografía, retícula, ritmo, curvas) y toma parámetros, no piezas. Sin referente, otro investiga a tu competencia y encuentra el espacio libre.
- **Solo los agentes que hacen falta:** el script `arma_equipo.py` elige entre 11 agentes y crea únicamente los que tu web necesita, en olas que corren en paralelo.
- **Piezas gráficas con IA:** hero, imágenes de sección, og:image y favicon con **Magnific** o **Higgsfield** (conectores de Claude), revisadas y optimizadas a WebP.
- **Tienda virtual:** `tienda.py` convierte tu hoja de productos en catálogo con filtros, ficha por producto (con datos para Google), carrito, políticas (envíos, retracto, privacidad) y pedido por WhatsApp. Hasta ~150 productos.
- **Pagos:** links de pago o checkout real con Wompi, Mercado Pago o Stripe en funciones de Vercel; el precio se recalcula en el servidor y el webhook verifica la firma. `pagos.py` te da el paso a paso de tu pasarela y prueba la integración sin cobrar. Las cuentas y las llaves las pones tú.
- **SEO en todas las páginas:** `seo.py` revisa title, description, h1, schema, canonical, enlaces rotos y páginas huérfanas, y con tu dominio escribe `sitemap.xml` y `robots.txt`.
- **AEO:** preguntas reales de tus clientes con respuesta directa, `FAQPage`, `LocalBusiness`, `llms.txt` y un `robots.txt` que deja leer a ChatGPT, Gemini, Perplexity y Claude.
- **CRO:** la auditoría revisa que haya una acción principal arriba, botones que dicen qué pasa, WhatsApp con mensaje prellenado y formularios cortos.
- **Tus fotos reales, mejoradas:** `fotos.py` las endereza, les borra el GPS, corrige luz y color, recorta por formato, quita el fondo y exporta WebP; con Magnific o Higgsfield se remasterizan sin cambiar el producto.
- **Movimiento con oficio:** el sistema de Master Motion traducido a CSS: curvas con nombre, duraciones por tamaño, stagger, un solo momento firma y `prefers-reduced-motion` bien hecho.
- **Auditoría de 30+ comprobaciones:** SEO, Open Graph, JSON-LD, imágenes, archivos rotos en todas las páginas, frases de plantilla, tells de IA, conversión, políticas de la tienda y reglas de movimiento. No entrega con fallos graves.
- **Crítico independiente:** otro agente mira capturas a 375, 768 y 1280 px y puntúa una rúbrica con umbral fijo. Si no pasa, el constructor corrige (máximo 3 vueltas).
- **Publicación en Vercel:** preview automático y verificado; producción solo con tu "sí". Estática o Next.js exportado.
- **Loops, goal y mod:** `/goal` para no parar hasta que pase, `/loop` para el bucle de crítica y un mod con banda de progreso y freno de producción.

## Empieza aquí · 1 prompt

1. Abre **Claude Code** (app de escritorio o terminal) y empieza una conversación nueva.
2. Pega el prompt **1 · Instalar** de [`PROMPT.md`](PROMPT.md): deja la skill y el mod listos para todas tus sesiones.
3. Reinicia Claude Code y, en una carpeta vacía, pega el prompt **2 · Crear una web**. Te vuelve a preguntar solo para aprobar el concepto y antes de publicar en producción.

## Qué necesitas

| Necesitas | Para qué | Costo |
|---|---|---|
| **Claude Code** | Corre el proyecto | Tu plan de Claude |
| **Python 3.9+** y Pillow | Scripts, auditoría y optimización de imágenes | Gratis |
| Chrome o Edge | Capturas para el crítico | Gratis |
| Magnific o Higgsfield (opcional) | Piezas gráficas con IA | Créditos de tu plan en esa herramienta |
| Vercel (opcional) | Publicar | Plan Hobby gratis |

## Cómo funciona

| Fase | Qué pasa | Quién |
|---|---|---|
| 1. Brief | DESIGN.md y el equipo justo para esta web | Hilo principal + `arma_equipo.py` |
| 2. Referente o mercado | Ficha medida del referente, o competencia y espacio libre | `mw-referentes` o `mw-investigador` |
| 3. Concepto | 3 territorios, puntuados; gana uno con su momento firma | Hilo principal |
| 4. Dirección de arte | Tokens (color con contraste calculado, fuentes, espacios), secciones, plan de piezas | Hilo principal → **tu OK** |
| 5. Piezas y textos | Imágenes con Magnific/Higgsfield y textos sin frases de plantilla, en paralelo | `mw-piezas`, `mw-copy` |
| 6. Construcción | Estática (por defecto) o Next.js exportado, con el sistema de motion | `mw-constructor`, `mw-motion` |
| 7. SEO, AEO, CRO, auditoría y crítica | `seo.py` + comprobaciones de todas las páginas + rúbrica con umbral; bucle de máximo 3 vueltas | `mw-seo-cro`, `audita_web.py`, `mw-critico` |
| 8. Publicación | Preview en Vercel verificado; producción con **tu sí** | `despliega.py`, `mw-desplegador` |

## Ejemplo completo

[`ejemplos/taller-la-cadena/`](ejemplos/taller-la-cadena/): web hecha con 2 referentes y una bici generada como video de 360° que se gira con el mouse, con su `DESIGN.md`, textos y fichas de referentes. Demo en vivo: [elmasteria.com/demos/taller-la-cadena](https://www.elmasteria.com/demos/taller-la-cadena/index.html).

## Probado de verdad

- `tests/`: 26 pruebas de los scripts, el catálogo, la tienda, SEO y AEO, CRO y fotos (`python -m unittest discover tests`) y 18 del mod con el motor de Claude Code (`claude plugin test mods/master-web`).
- `ejemplo/malo`: 7 graves; `ejemplo/bueno`: 0 graves.
- Recorrido completo con un negocio ficticio (taller de bicicletas en Medellín), con preview real en Vercel verificado: ver [`docs/prueba-taller-la-cadena.md`](docs/prueba-taller-la-cadena.md).
- Comparación medida con claude-webkit: [`docs/comparativa.md`](docs/comparativa.md).

## Catálogo con /

Con el mod instalado, escribe `/mw-` y aparece todo el catálogo:

| Comando | Qué hace |
|---|---|
| `/mw-catalogo` | Abre el panel con las 9 familias; tocas una pieza y se la pasa a Claude |
| `/mw-estilo <estilo> [detalle]` | Aplica un estilo: `/mw-estilo editorial restaurante de mariscos` |
| `/mw-efecto <efecto> [dónde]` | Agrega un efecto: `/mw-efecto giro360 la cafetera del hero` |
| `/mw-<pieza> [detalle]` | Atajo directo a cada una de las 43 piezas: `/mw-giro360`, `/mw-bento`, `/mw-texto-descifra`… |
| `/mw-tienda [detalle]` | Arma la tienda desde tu hoja de productos (`tienda.py`) |
| `/mw-pagos [pasarela]` | Conecta Wompi, Mercado Pago, Stripe o links de pago, paso a paso |
| `/mw-seo [dominio]` | SEO en todas las páginas, sitemap y robots |
| `/mw-aeo [preguntas]` | Respuestas para asistentes de IA: preguntas, FAQPage, llms.txt |
| `/mw-cro [acción]` | Conversión: acción principal, botones, WhatsApp, formularios |
| `/mw-fotos [carpeta]` | Mejora tus fotos reales (`fotos.py`) y, si quieres, las remasteriza con IA |
| `/mw-goal [meta extra]` | Lanza `/goal` con la meta de calidad: 0 graves, crítico ≥ 4 y preview verificado |
| `/mw-loop [instrucción]` | Lanza `/loop` con el bucle crítico → constructor, máximo 3 vueltas |

El catálogo sale de un solo archivo, `.claude/skills/master-web/catalogo/catalogo.json`. Si lo cambias, corre `python .claude/skills/master-web/scripts/genera_comandos.py` y se regeneran los comandos, `references/estilos.md` y la galería.

## Loops, goal y mod

```
/goal la web de <negocio> pasa audita_web.py con 0 graves, el crítico da promedio ≥ 4 y hay URL de preview verificada
```
```
/loop corre mw-critico sobre mi-web; si no pasa, pásale sus 5 peores momentos a mw-constructor y repite. Para al pasar o a la 3.ª vuelta.
```
El mod (`mods/master-web`) agrega una banda con la fase, la auditoría y la URL, y bloquea el deploy a producción si la auditoría tiene graves. Instálalo una vez y queda en todas tus sesiones:

```
/plugin marketplace add El-Master-IA/master-web
/plugin install master-web@master-web
```

Para probarlo sin instalar: `claude --plugin-dir mods/master-web`. Detalles en [`references/loops-goal-mods.md`](.claude/skills/master-web/references/loops-goal-mods.md).

## Preguntas frecuentes

**¿Garantiza premios o posición en Google?**
No. Sube el piso de calidad y lo mide; no promete resultados.

**¿Copia la web de mi referente?**
No. Mide sus parámetros (proporciones, ritmo, curvas) y los aplica a un concepto propio. Textos, fotos, logos y código del referente no se usan.

**¿Las fotos generadas se hacen pasar por mi local?**
No. Las piezas con IA muestran el oficio (manos, herramientas, material), nunca a tus clientes, tu equipo o tu local. Para eso pon tus fotos reales en `insumos/fotos/`: Master Web las mejora (luz, fondo, recorte) sin cambiar lo que muestran.

**¿Me hace una tienda?**
Sí, hasta ~150 productos con inventario simple: catálogo, fichas, carrito, políticas y pago por WhatsApp, links de pago o checkout con Wompi, Mercado Pago o Stripe. Para inventario por talla, facturación electrónica o marketplace conviene Shopify o WooCommerce, y Master Web hace la web de marca que enlaza a esa tienda. Login de clientes sigue siendo otro proyecto.

**¿Me pone primero en ChatGPT o en Google?**
Nadie puede prometer eso. Master Web deja cada página legible para buscadores y asistentes de IA (SEO y AEO) y con tus respuestas reales; la posición depende también de tu reputación, tus reseñas y tu competencia.

## Si algo sale mal

| Ves esto | Pídele a Claude |
|---|---|
| La auditoría sale con fallos graves | `Corrige los fallos graves de la auditoría y vuelve a correrla hasta que no queden` |
| El crítico no la aprueba 3 veces | `Vuelve a la fase 3 con otro territorio de concepto` |
| No hay Magnific ni Higgsfield | `Sigue sin piezas generadas y márcalas como [POR CONFIRMAR]` |
| Vercel pide iniciar sesión | Corre tú `vercel login` y dile "listo" |

## Qué trae

```
PROMPT.md                          el prompt de instalación y los prompts cortos
.claude/skills/master-web/
  SKILL.md                         las 8 fases, las 3 pausas y las reglas
  agentes/                         11 agentes; arma_equipo.py copia solo los necesarios
  catalogo/catalogo.json           la fuente única del catálogo (43 piezas)
  references/                      onboarding, estilos (generado), conceptos, anti-genérico, motion, referentes, tienda, pagos, seo, aeo, cro, fotos, loops-goal-mods
  plantillas/base/                 motion.css, revela.js, giro360 (giro y secuencia al scroll), antes-despues
  plantillas/tienda/               tienda.css, carrito.js y pagos/ (checkout Wompi, Mercado Pago, Stripe y webhook)
  plantillas/ficha-negocio.md      la ficha de negocio del onboarding
  scripts/                         preparar, onboarding, nuevo_brief, arma_equipo, estado, piezas, fotos, tienda, pagos, seo, audita_web, capturas, despliega
  ejemplo/bueno y ejemplo/malo     para ver la auditoría en acción
mods/master-web/                   mod: comandos /mw- (catálogo y módulos de negocio), panel, banda de progreso, reglas y freno de producción
demos/                             43 demos vivas y la galería (demos/index.html)
tests/                             pruebas de los scripts
```

## Créditos

Inspirado en buenas prácticas de [claude-webkit](https://github.com/Hainrixz/claude-webkit) (MIT, Tododeia), sin copiar su código, y en el kit de motion de Master Motion. Licencia MIT.

Hecho con Claude Code por **El Máster IA · Alexander Cast**. Parte del [laboratorio de El Máster IA](https://www.elmasteria.com/lab). Licencia MIT: úsalo, modifícalo y compártelo.
