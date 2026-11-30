// master-web · módulos de negocio: tienda, pagos, SEO, AEO, CRO y fotos reales.
// Cada uno es un comando /mw- fijo que le pasa a Claude un prompt con el script y la guía de la skill.

export type Modulo = { comando: string; nombre: string; descripcion: string; argumentHint: string; prompt: string }

const CIERRE = 'Si no hay una web de Master Web en curso en esta carpeta, pregúntame primero a qué web se aplica. Nunca inventes precios, reseñas, cifras ni fotos: [POR CONFIRMAR].'

export const MODULOS: Modulo[] = [
  {
    comando: 'mw-tienda', nombre: 'Tienda virtual',
    descripcion: 'Master Web: tienda con catálogo, fichas, carrito, políticas y pagos desde tu hoja de productos',
    argumentHint: '[productos, cómo cobras]',
    prompt: 'Usa la skill master-web, módulo Tienda (references/tienda.md). Arma la tienda de esta web: si no existe insumos/productos.csv, créalo con scripts/tienda.py plantilla y llénalo con lo que haya en insumos/; luego tienda.py revisar en 0 graves y tienda.py construir con el modo de pago que corresponda (whatsapp si no hay pasarela). Ajusta tienda/tienda.css a los tokens de DESIGN.md, enlaza la tienda en el menú y termina con seo.py y audita_web.py en 0 graves.',
  },
  {
    comando: 'mw-pagos', nombre: 'Conectar pagos',
    descripcion: 'Master Web: conecta Wompi, Mercado Pago, Stripe o links de pago a la tienda, paso a paso',
    argumentHint: '[wompi | mercadopago | stripe | links]',
    prompt: 'Usa la skill master-web, módulo Pagos (references/pagos.md). Conecta los pagos de la tienda: recomiéndame la pasarela según mi país y volumen, verifica su documentación vigente, corre tienda.py construir con --pago, luego scripts/pagos.py probar (sin fallas) y revisar, y dame la salida de pagos.py guia <pasarela>: qué cuenta abro, qué llaves copio, qué variables pongo yo en Vercel y dónde registro el webhook. No me pidas llaves por el chat. Termina con la lista de pruebas en el preview (pago aprobado, rechazado y abandonado).',
  },
  {
    comando: 'mw-seo', nombre: 'SEO en todas las páginas',
    descripcion: 'Master Web: title, description, h1, schema, canonical, sitemap y enlaces internos en cada página',
    argumentHint: '[dominio https://...]',
    prompt: 'Usa la skill master-web, módulo SEO (references/seo.md). Corre scripts/seo.py sobre la web (con --dominio y --aplicar si te doy el dominio) y corrige página por página: title y description únicos, un h1, JSON-LD que corresponda, alt, canonical, enlaces internos sin huérfanas y SEO local. Termina con seo.py y audita_web.py en 0 graves.',
  },
  {
    comando: 'mw-aeo', nombre: 'AEO: respuestas para asistentes de IA',
    descripcion: 'Master Web: que ChatGPT, Gemini, Perplexity y Claude citen tu web (preguntas, FAQPage, llms.txt)',
    argumentHint: '[preguntas de tus clientes]',
    prompt: 'Usa la skill master-web, módulo AEO (references/aeo.md). Toma las preguntas reales de mis clientes (de la ficha, de insumos/ o de este mensaje), ponlas como títulos en las páginas que corresponden con la respuesta en la primera frase (50 palabras o menos), agrega FAQPage y LocalBusiness en JSON-LD, y corre seo.py para dejar llms.txt y robots.txt que no bloquee a los asistentes. Termina con seo.py sin avisos de AEO.',
  },
  {
    comando: 'mw-cro', nombre: 'Conversión (CRO)',
    descripcion: 'Master Web: una acción principal por página, botones que dicen qué pasa, WhatsApp prellenado',
    argumentHint: '[acción principal]',
    prompt: 'Usa la skill master-web, módulo CRO (references/cro.md). Revisa cada página: una acción principal arriba y repetida al final, botones que dicen lo que pasa, WhatsApp con ?text= distinto por página, qué pasa después del clic junto al botón, objeciones respondidas cerca del botón, formularios de 5 campos o menos y data-evento en los botones principales. Termina con audita_web.py en 0 graves y sin avisos de conversión.',
  },
  {
    comando: 'mw-fotos', nombre: 'Fotos reales mejoradas',
    descripcion: 'Master Web: adecúa y remasteriza tus fotos reales (luz, fondo, recorte, WebP) sin cambiar el producto',
    argumentHint: '[carpeta y para qué son]',
    prompt: 'Usa la skill master-web, módulo Fotos reales (references/fotos.md). Toma mis fotos de insumos/fotos/ (o la carpeta que te diga), clasifícalas, pásalas por scripts/fotos.py con el formato de su lugar (ficha, hero, vertical) y, si te lo pido, remasterízalas con Magnific o Higgsfield estimando el costo antes. Nunca cambies el producto ni inventes personas o lugares. Deja el <img srcset> con alt real en la web.',
  },
]

export function promptModulo(m: Modulo, detalle: string): string {
  return [m.prompt, detalle ? `\nDetalle: ${detalle}` : '', `\n${CIERRE}`].join('\n').trim()
}
