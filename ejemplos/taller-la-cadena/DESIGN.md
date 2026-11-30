# DESIGN.md · Taller La Cadena

## Brief
- Negocio: Taller La Cadena (taller de bicicletas) en Medellín
- Acción que debe hacer el visitante: escribir por WhatsApp → https://wa.me/570000000000?text=Hola%2C%20vi%20la%20web%20de%20Taller%20La%20Cadena%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n
- A quién le vende: [POR CONFIRMAR: cliente típico]
- Datos reales que tenemos: nombre, oficio, ciudad, WhatsApp
- Datos que faltan (NO inventar): [POR CONFIRMAR: horarios] · [POR CONFIRMAR: precios] · [POR CONFIRMAR: fotos reales] · [POR CONFIRMAR: dirección]
- Modo: con referente
- Referentes: referentes/ref-recycle.webp, referentes/ref-cannondale.png

## Referentes / Mercado
Se mide el nivel de oficio y el ritmo, no la página. Fichas: `referentes/ficha-1.json` (ReCycle) y `referentes/ficha-2.json` (Cannondale). Medidas estimadas sobre la imagen. Motivo: la hoja manila anterior se veía "muy plana"; el cliente quiere una web dinámica con la bici como protagonista que se gira con el mouse.

**Paleta común (se toman proporciones, no hex):** fondo casi negro en 2-3 escalones (#1E1E1E / #2A2A2A / #2F2F2F en ReCycle, #050505 en Cannondale), blanco para titulares, gris #8A-#8C para cuerpo y 1 solo acento saturado (naranja #FF5A0A en uno, lima #B5C400 en el otro). El acento de La Cadena se elige aparte.

| Parámetro | ReCycle (ficha-1) | Cannondale (ficha-2) |
|---|---|---|
| Titular | sans neutra 600-700, ~3.9% del ancho, 2 líneas | grotesca extendida 800+, MAYÚSCULAS, ~27% del ancho de la palabra, 2ª línea en peso fino gris |
| Cuerpo | ~1.2% del ancho, #8C8C8C, línea ~38% del marco | ~0.85% del ancho, #8A8A8A, párrafo ~22% del marco |
| Hero | texto 45% izq, bici ~55% que sangra por derecha y abajo | texto ~22% izq, bici ~42% centrada a 63% del ancho, hotspots |
| Margen lateral | ~5% | ~5% |
| Ritmo vertical | ~395 px entre secciones (~13% del alto de pantalla) | una sola pantalla, elementos de borde |
| Cards | 1 ancha + fila de 2 (~1:2), foto de detalle a sangre, radio 0, gutter ~15 px | no aplica |

**Tomar**
- Bici protagonista que se gira con el mouse: arrastre horizontal que cambia el ángulo, con inercia, sobre fondo negro y piso con luz lateral baja.
- Hotspots sobre la bici: 4-5 puntos de ~14 px con anillo fino sobre las piezas que el taller trabaja (cadena, frenos, cambios, ruedas); el activo crece a ~38 px y abre una etiqueta de 2 líneas con filete; los puntos siguen a la pieza al girar.
- Hero con texto en columna izquierda (~22-45% del ancho) y la bici a la derecha, a sangre o con mucho aire; margen lateral ~5%.
- Titular en grotesca extendida, mayúsculas, peso 800+, con segunda línea en peso fino y gris (contraste de peso, no de color).
- Paginación numérica mínima (02 — 03) abajo-izquierda con filete corto, y línea vertical de scroll de ~60 px abajo-centro (gris fino).
- Cards de materiales/servicios con foto de detalle a sangre y texto superpuesto abajo-izquierda: 1 ancha + fila de 2, radio 0, sin sombras, gutter ~15 px.
- Separar secciones por tono de gris (3 escalones), no por líneas; un solo acento en 4-5 sitios.
- Texto vertical rotado -90° como etiqueta lateral con el nombre del servicio activo.
- Movimiento: giro de la bici con `--mw-move`, hotspot activo ~400 ms con `--mw-arrive`, entrada del hero ~700 ms con `--mw-arrive`.

**No tomar**
- Logos, nombres (ReCycle, Cannondale, SystemSix), cifras (25%, 30%, £11,500) y todos los textos.
- Fotos y gráficos de las bicis: se usan fotos reales del taller [POR CONFIRMAR: fotos reales], modelo propio o ilustración propia.
- Los colores exactos naranja y lima como identidad.
- Tells de IA: fila de 3 cards de feature, fila de stats en acento, marca de agua de logo como relleno, acento neón sobre negro como plantilla tech.
- Cuerpo de 6-10 px en gris sobre gris: en La Cadena cuerpo mínimo 16 px y etiquetas 14 px, contraste AA.
- Carrito, talla, color, compartir y búsqueda: el único llamado es WhatsApp.
- No inventar precios, estadísticas ni piezas: faltan datos [POR CONFIRMAR].

**Riesgo a vigilar:** los dos referentes son oscuros y casi idénticos entre sí; el concepto 3 debe alejarse de "negro + acento" para comparar. La bici negra mate sobre gris se funde con el fondo (ReCycle): dar borde de luz o piso claro para que se lea.

## 3 conceptos (territorios distintos)
| # | Territorio | Idea en una frase | Originalidad 1-5 | Encaje 1-5 |
|---|---|---|---|---|
| 1 | material del oficio | **La bici en el banco**: la bici gira en el estudio y cada pieza que el taller arregla es un punto sobre ella; tocar la pieza la agrega a la orden de WhatsApp. | 4 | 5 |
| 2 | proceso | La bici se "desarma" al hacer scroll en vista explotada y se vuelve a armar al llegar a WhatsApp. | 5 | 3 (exige 3D real; caro y lento en celular) |
| 3 | lugar (lejos de los referentes) | Medellín de noche: la bici sobre el asfalto mojado de Las Palmas, foto de ruta, sin estudio. | 3 | 3 |

**Ganador (1, suma 9):** "La web es la bici en el banco del taller y el momento firma es la vuelta completa al cargar que se detiene de perfil y enciende los puntos de las piezas; tocar un punto lo anota en la orden."
Lo que se toma de los referentes: hero oscuro con texto a la izquierda y bici a la derecha, puntos con anillo sobre las piezas, paginación mínima y línea de scroll (Cannondale); cards de detalle a sangre con texto abajo a la izquierda y fondos en 3 escalones (ReCycle). No se toman logos, cifras, textos, el lima ni el naranja como identidad copiada (el naranja sale de la horquilla de nuestra bici).

## Dirección de arte (tokens)
```css
:root {
  --color-fondo: #111214;      /* casi negro, nunca #000 */
  --color-superficie: #1A1B1E; /* escalón 2 */
  --color-elevado: #232428;    /* escalón 3: cards */
  --color-texto: #EDEBE6;      /* hueso, nunca #FFF */
  --color-apoyo: #9A9CA1;      /* texto secundario (≥ 4.5:1 sobre fondo) */
  --color-acento: #FF5A1F;     /* naranja de la horquilla: puntos, botón principal, una palabra */
  --font-titular: "Archivo", sans-serif;     /* ancho 125 (extendida), 800, MAYÚSCULAS, tracking -1% */
  --font-cuerpo: "Archivo", sans-serif;      /* ancho 100, 400/500, 16 px mínimo */
  --font-ficha: "IBM Plex Mono", monospace;  /* etiquetas: TALLER · MEDELLÍN, 01 — 04, nombres de pieza */
  --espacio: 8px;
  --ancho-max: 80rem;
}
```
- Titular de dos líneas al estilo Cannondale: primera línea extendida 800 en hueso, segunda línea 300 en gris apoyo.
- Botón principal: fondo naranja con texto #111214 (contraste ≥ 4.5:1), uno solo por pantalla; secundarios en línea.

## Movimiento
- Momento firma: visor 360 (`plantillas/base/giro360.js`) con `data-intro` (una vuelta ≈1,6 s al cargar, termina de perfil) y `data-reposo` (vuelve al perfil 2,5 s después de soltarla). Se gira arrastrando (mouse y dedo, con inercia), siguiendo el puntero en escritorio y con flechas.
- Los puntos aparecen solo de perfil (cuadros 0-4 y 67-71), escalonados 70 ms; el activo crece de 14 a 38 px y abre una etiqueta de 2 líneas.
- **La acción del visitante dispara la firma:** tocar un punto lo marca (anillo lleno naranja) y lo agrega a la orden; la orden se ve en la sección 3.
- Resto: `data-revela` por bloque, `.mw-press` en botones. Reduced motion: sin intro ni inercia, bici de perfil con puntos visibles.

## Secciones (una función por pantalla)
1. Hero (100 svh): visor 360 a sangre; texto a la izquierda: etiqueta mono "TALLER DE BICICLETAS · MEDELLÍN", h1 "SU BICI, / pieza por pieza.", bajada "Gírela, toque lo que le falla y nos llega la orden por WhatsApp.", botón "Abrir orden por WhatsApp"; abajo a la izquierda "01 — 04"; abajo al centro línea de scroll; pista "Arrastre para girar" en mono.
2. "Lo que arreglamos": 3 cards a sangre (una ancha: transmisión; dos verticales: frenos y ruedas) con foto de detalle y texto abajo a la izquierda; cada card tiene "Agregar a la orden".
3. "Su orden": lista viva de lo marcado (puntos + cards + casillas extra: pinchazo, ruido, mantenimiento general), vista previa del mensaje y botón principal de WhatsApp.
4. "Así avanza": 4 estados (Recibida → Diagnóstico → En banco → Lista) en fila horizontal sobre superficie, con tiempos [POR CONFIRMAR].
5. "Dónde y cuándo" + quién la arregla [POR CONFIRMAR] y cierre con WhatsApp.

## Piezas gráficas
- Bici de perfil (Magnific) → video de órbita 360 de 8 s (Higgsfield Seedance 2.5, primer y último cuadro = la misma foto, 128 créditos) → 72 cuadros WebP de 1600×900 (795 KB) con `piezas.py giro`.
- Detalles (Magnific): transmisión 16:9, freno de disco 3:4, rueda 4:3. og:image: cuadro 000 + nombre compuesto con Pillow.

## Puntos sobre la bici (coordenadas en el cuadro original, 0-1)
| Pieza | ix | iy | Servicio |
|---|---|---|---|
| Cambios | 0.345 | 0.650 | Los cambios saltan |
| Transmisión | 0.460 | 0.670 | Cadena, plato y piñones |
| Frenos | 0.640 | 0.655 | Los frenos no frenan |
| Rueda | 0.700 | 0.735 | Rin torcido o pinchazo |
| Dirección | 0.630 | 0.370 | Manubrio y dirección flojos |

## Prueba anti-genérico
Marca los 10 ítems de references/anti-generico.md.

## Pendientes por confirmar con el dueño
(se llena con los [POR CONFIRMAR] de la página)
