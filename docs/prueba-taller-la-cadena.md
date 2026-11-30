# Prueba de punta a punta · Taller La Cadena (negocio ficticio)

Fecha: 30-nov-2026. Ejecutada en Claude Code (Opus 5.5 como director; agentes en Sonnet y crítico en Opus).
Pedido: taller de bicicletas en Medellín, **sin referente**, sin textos, sin fotos y con publicación en Vercel.

## Equipo armado (7 de 8)
`arma_equipo.py --sin-textos --piezas --publicar` armó: mw-investigador, mw-copy, mw-piezas, mw-constructor,
mw-motion, mw-critico y mw-desplegador. **No armó** mw-referentes (no había referente).

| Ola | Agentes | Resultado |
|---|---|---|
| 1 | mw-investigador | Mercado: todos venden marca y financiación y esconden el taller. Espacio libre: mostrar el proceso y al mecánico |
| — | hilo principal | Concepto ganador (9/10): **la web es la orden de trabajo del taller**; momento firma: casillas con trazo de bolígrafo y sello LISTA |
| 3 | mw-copy ∥ mw-piezas | 12 datos `[POR CONFIRMAR]`, nada inventado · 3 imágenes Magnific (plan gratis, sin costo), og:image con texto compuesto en Pillow |
| 4 | mw-constructor | Estática, 425 KB, casillas reales que arman el mensaje de WhatsApp |
| 5 | mw-motion | Firma en `firma.css`, sin JS adicional |
| 6 | mw-critico ×2 | Vuelta 1: **3,8 no pasa** (sello tapando texto a 1024 px, AI-03 con 39 revelados iguales, giro del titular compitiendo con la firma, hueco doble en botón, botón partido a 375 px). Vuelta 2: **4,1 pasa**, las 5 corregidas |
| 7 | despliega.py | Auditoría 0 graves → preview en Vercel (equipo de Vercel del dueño): una URL de preview de Vercel, **Ready / Preview**, protegido por Vercel Authentication y verificado con `vercel curl` (título correcto) |

Auditoría final: **0 graves · 2 avisos** (og:image relativa hasta tener dominio; 22 `[POR CONFIRMAR]` intencionales).

## Lo que la prueba le enseñó a la herramienta (ya corregido)
1. Las capturas headless no hacen scroll: lo revelado quedaba invisible → `capturas.py` fuerza movimiento reducido.
2. Chrome headless no baja de ~500 px → la captura de 375 px va dentro de un iframe servido desde archivo y se recorta.
3. `revela.js` desfasaba por orden de hermano y dejaba huecos al hacer scroll → desfase por lote, tope 280 ms.
4. La máscara del titular con giro competía con el momento firma → plantilla sin giro y a velocidad de línea; `motion.md` exige revelado **por bloque**.
5. La auditoría contaba comentarios CSS → los ignora; ahora avisa si la og:image es relativa.
6. Los PNG originales viajaban a la web publicada (5,7 MB) → `piezas.py optimiza` los mueve a `.master-web/originales` (425 KB final).
7. `despliega.py` publicaba la carpeta con nombre "web" y con `piezas.json` → copia limpia con el nombre del negocio; `--equipo` cuando la cuenta tiene varios equipos.
8. Jerarquía de llamados plana (seis botones iguales) → regla nueva en mw-constructor: un sólido por pantalla.

9. Con varios equipos en la cuenta, la CLI exige elegir: `--equipo` y el agente nunca lo elige solo.
10. **Sin `--target` explícito, el primer `vercel deploy` de un proyecto nuevo cae en Production** (pasó en la prueba: el dominio de producción del proyecto de prueba). Ahora el script siempre manda `--target=preview` salvo `--prod`.
11. Los previews de equipo están protegidos (302 al login de Vercel) → la verificación usa `vercel curl / --deployment <url>` con la sesión del dueño.
12. Seguridad: el freno del mod ahora cubre `--target production`, `promote`, `alias`, `rollback` y `redeploy`; el deploy exige `graves == 0` y que la carpeta no haya cambiado desde la auditoría (huella sha256).

## Tercera vuelta del crítico
Tras aplicar las 5 correcciones de la vuelta 2: **4,1, pasa** (jerarquía de llamados, cabecera a 375 px, secuencia
del hero y sello corregidos). Nuevo preview verificado: una URL de preview de Vercel.
Lección llevada a la skill: si el concepto tiene una acción del visitante, el momento firma lo dispara esa acción
(no el scroll) y tiene estado vacío; el recorte del hero para celular se centra en el sujeto.

## Mod en vivo
Con el mod cargado en la sesión de escritorio, `vercel deploy --prod` quedó bloqueado con
"master-web: la última auditoría no está en 0 graves (2)…" y `vercel deploy --target=preview` pasó.

## Modo con referente (segunda prueba, fases 1-2)
Café Ladera (ficticio) con referente stripe.press: `arma_equipo.py` armó 5 de 8 (mw-referentes en lugar de
mw-investigador; sin mw-copy ni mw-desplegador). mw-referentes (152 s) capturó el referente y dejó
`referentes/ficha-1.json`: fondo #e8e7e0 / texto #191715 (~13:1), serif de display ~48 px + mono 13 px,
filetes de 1 px sin tarjetas, entradas ~380 ms (→ `--mw-arrive`), cambios de color 500 ms (→ `--mw-move`);
**no toma** textos, fotos, logo, fuentes comerciales (busca equivalentes en Google Fonts) ni el degradado de la cubierta.

## Mod y Next.js
- Mod: `claude plugin test mods/master-web` → 5/5 con el motor de Claude Code (bloqueo de `--prod`, `--target production`,
  `promote`, `alias`, `rollback`; paso con 0 graves; banda con negocio, fase y graves en terminal y escritorio).
- Next.js exportado: pruebas de que auditoría, huella y deploy usan `out/`, y de que sin `output: 'export'` es grave.

## Lo que no se verificó
- Un `create-next-app` real de punta a punta (instalar y compilar va al nodo remoto por regla del equipo).
