# Prueba 2 · Taller La Cadena con referentes y bici girable (30-nov-2026)

Pedido del dueño: la versión 1 (hoja manila) le pareció "muy plana". Rehacerla con 2 referentes
(una landing oscura de e-bikes y un hero de producto de bicicleta de ruta) y con la bici del hero generada
como video y girable con el mouse "como 3D".

## Cómo se hizo
1. `arma_equipo.py --referente … --piezas --publicar`: 6 de 8 agentes (entra mw-referentes; no mw-investigador ni mw-copy, porque se reusan los textos).
2. **mw-referentes** midió las 2 imágenes: hero con texto a la izquierda y producto a la derecha, puntos con anillo sobre las piezas, titular extendido con segunda línea fina, cards de detalle a sangre y fondos en 3 escalones. No toma logos, cifras, textos ni colores de marca.
3. Concepto: **"La bici en el banco"**. La bici gira en el estudio y cada pieza que arregla el taller es un punto sobre ella; tocarla la anota en la orden de WhatsApp.
4. **Piezas:**
   - Bici de perfil con Magnific (gratis).
   - Video de órbita de 360° en 8 s con Higgsfield Seedance 2.5, con la misma foto como primer y último cuadro (128 créditos).
   - `piezas.py giro` sacó 72 cuadros WebP de 1600×900 (795 KB).
   - 3 detalles con Magnific. La transmisión se regeneró porque la primera era mecánicamente imposible.
5. **Visor `giro360.js`** (plantilla nueva de la skill):
   - Arrastre con inercia, mouse y dedo, y flechas del teclado.
   - Una vuelta de intro al cargar que termina de perfil, y vuelta sola al perfil en reposo.
   - Los puntos siguen el encuadre y solo se ven de perfil.
6. **Crítico:** v1 4,0 → v2 4,0 → vuelta 3 de correcciones. Movimiento 4,5 en las dos vueltas. Las 10 observaciones se corrigieron.
7. **Preview en Vercel verificado:** una URL de preview de Vercel (Preview, protegido, título verificado con `vercel curl`).

## Lo que la herramienta aprendió (ya corregido)
- **Vercel publica en producción el primer despliegue de un proyecto nuevo, aunque se pida `--target=preview`.** `despliega.py` ahora se detiene si el proyecto no existe y exige `--primer-despliegue` con el OK del dueño. El mod frena ese flag.
- `capturas.py`: con una ventana muy alta, las secciones de 100vh llenaban la captura. Ahora saca además `pantalla-*`, la primera pantalla real.
- `giro360.js`: un toque sobre un punto es un clic, no un arrastre.
- `mw-piezas`: revisar la anatomía del oficio antes de aceptar una imagen.

## Pendiente del dueño
- La prueba dejó 2 despliegues de producción públicos de webs ficticias: el dominio de producción del proyecto de prueba y el dominio de producción del proyecto de prueba. Borrarlos necesita su OK.
- Los 17 `[POR CONFIRMAR]` (precios, tiempos, dirección, horario, mecánico) y el número real de WhatsApp.
