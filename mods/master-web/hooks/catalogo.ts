// ARCHIVO GENERADO por .claude/skills/master-web/scripts/genera_comandos.py desde catalogo/catalogo.json.
// No lo edites a mano: cambia el JSON y vuelve a correr el script.

export type Familia = { id: string; nombre: string; descripcion: string }
export type Pieza = { id: string; familia: string; nombre: string; cuando: string; prompt: string; estado: 'listo' | 'receta'; comando: string; demo: string }

export const CATALOGO: { familias: Familia[]; piezas: Pieza[] } = {
  "familias": [
    {
      "id": "estilos",
      "nombre": "Estilos",
      "descripcion": "Direcciones de arte de partida. El concepto sigue saliendo del negocio."
    },
    {
      "id": "producto",
      "nombre": "Producto",
      "descripcion": "Mostrar un producto físico como si se pudiera tocar."
    },
    {
      "id": "scroll",
      "nombre": "Scroll",
      "descripcion": "Contar una historia mientras la persona baja."
    },
    {
      "id": "texto",
      "nombre": "Texto",
      "descripcion": "Titulares y palabras que se mueven con intención."
    },
    {
      "id": "cursor",
      "nombre": "Cursor y hover",
      "descripcion": "Respuestas al mouse. Solo escritorio; en celular, nada o algo equivalente."
    },
    {
      "id": "fondos",
      "nombre": "Fondos",
      "descripcion": "Ambiente detrás del contenido, sin robarle la lectura."
    },
    {
      "id": "layouts",
      "nombre": "Layouts",
      "descripcion": "Formas de ordenar una página que no se ven de plantilla."
    },
    {
      "id": "navegacion",
      "nombre": "Navegación",
      "descripcion": "Moverse por el sitio con continuidad."
    },
    {
      "id": "datos",
      "nombre": "Datos y microinteracciones",
      "descripcion": "Cifras, gráficas, botones y formularios que se sienten vivos."
    }
  ],
  "piezas": [
    {
      "id": "producto-oscuro",
      "familia": "estilos",
      "nombre": "Producto oscuro de estudio",
      "cuando": "Bicicletas, tecnología, autos, relojes, bebidas",
      "prompt": "Usa el estilo «Producto oscuro de estudio» de Master Web: fondo grafito, el producto protagonista con luz de borde, titular ancho en mayúsculas con una segunda línea fina y puntos sobre las piezas importantes. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-producto-oscuro",
      "demo": "demos/estilos/producto-oscuro.html"
    },
    {
      "id": "editorial",
      "familia": "estilos",
      "nombre": "Editorial de revista",
      "cuando": "Restaurantes, hoteles, moda, arquitectura",
      "prompt": "Usa el estilo «Editorial de revista» de Master Web: serif de display grande, retícula de columnas, fotos a sangre con pie de foto y mucho blanco. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-editorial",
      "demo": "demos/estilos/editorial.html"
    },
    {
      "id": "lujo-minimal",
      "familia": "estilos",
      "nombre": "Lujo minimal",
      "cuando": "Joyería, estética, inmobiliaria premium",
      "prompt": "Usa el estilo «Lujo minimal» de Master Web: paleta de 2 colores, tracking amplio, fotos grandes y movimiento muy lento y escaso. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-lujo-minimal",
      "demo": "demos/estilos/lujo-minimal.html"
    },
    {
      "id": "artesanal",
      "familia": "estilos",
      "nombre": "Artesanal / material",
      "cuando": "Panaderías, cerámica, café, talleres",
      "prompt": "Usa el estilo «Artesanal / material» de Master Web: texturas del oficio (papel, madera, harina), tipografía con carácter y fotos de manos y proceso. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-artesanal",
      "demo": "demos/estilos/artesanal.html"
    },
    {
      "id": "popular-latino",
      "familia": "estilos",
      "nombre": "Popular latino / rótulo",
      "cuando": "Tiendas de barrio, comida, eventos",
      "prompt": "Usa el estilo «Popular latino / rótulo» de Master Web: colores saturados de la calle, tipografía de rótulo pintado, ilustración y energía alta. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-popular-latino",
      "demo": "demos/estilos/popular-latino.html"
    },
    {
      "id": "reticula-suiza",
      "familia": "estilos",
      "nombre": "Retícula suiza",
      "cuando": "Estudios, consultoras, B2B, arquitectura",
      "prompt": "Usa el estilo «Retícula suiza» de Master Web: grilla visible, sans neutra, números grandes, alineación estricta y un solo color de acento. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-reticula-suiza",
      "demo": "demos/estilos/reticula-suiza.html"
    },
    {
      "id": "brutalista",
      "familia": "estilos",
      "nombre": "Brutalista",
      "cuando": "Agencias, música, moda joven",
      "prompt": "Usa el estilo «Brutalista» de Master Web: bordes duros, tipografía gigante, contraste extremo y un layout intencionalmente crudo, sin perder legibilidad. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-brutalista",
      "demo": "demos/estilos/brutalista.html"
    },
    {
      "id": "collage-zine",
      "familia": "estilos",
      "nombre": "Collage / zine",
      "cuando": "Cultura, educación, marcas personales",
      "prompt": "Usa el estilo «Collage / zine» de Master Web: recortes, cinta, fotos con borde y mezcla de tipografías, con sensación hecha a mano. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-collage-zine",
      "demo": "demos/estilos/collage-zine.html"
    },
    {
      "id": "cinematografico",
      "familia": "estilos",
      "nombre": "Cinematográfico",
      "cuando": "Turismo, eventos, inmobiliaria, deportes",
      "prompt": "Usa el estilo «Cinematográfico» de Master Web: video o secuencia de fondo, textos cortos sobre imagen y ritmo de tráiler. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-cinematografico",
      "demo": "demos/estilos/cinematografico.html"
    },
    {
      "id": "saas-claro",
      "familia": "estilos",
      "nombre": "Claro y preciso (SaaS)",
      "cuando": "Software, apps, servicios digitales",
      "prompt": "Usa el estilo «Claro y preciso (SaaS)» de Master Web: fondo claro, capturas reales del producto, bento de funciones y microinteracciones. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-saas-claro",
      "demo": "demos/estilos/saas-claro.html"
    },
    {
      "id": "aurora-vidrio",
      "familia": "estilos",
      "nombre": "Aurora y vidrio",
      "cuando": "Bienestar, apps, fintech, marcas tech amables",
      "prompt": "Usa el estilo «Aurora y vidrio» de Master Web: una malla de degradados que se mueve muy lento y tarjetas de vidrio esmerilado encima, con contraste de texto de 4.5:1 como mínimo. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-aurora-vidrio",
      "demo": "demos/estilos/aurora-vidrio.html"
    },
    {
      "id": "retro-digital",
      "familia": "estilos",
      "nombre": "Retro digital",
      "cuando": "Videojuegos, música, tiendas de nicho, eventos",
      "prompt": "Usa el estilo «Retro digital» de Master Web: guiños Y2K y de pantalla CRT (líneas de barrido, píxel, cromo) usados con medida para que se siga leyendo bien. Antes de construir, muéstrame en 3 líneas la paleta, las tipografías y el momento firma.",
      "estado": "listo",
      "comando": "mw-retro-digital",
      "demo": "demos/estilos/retro-digital.html"
    },
    {
      "id": "giro360",
      "familia": "producto",
      "nombre": "Producto que se gira",
      "cuando": "Un producto físico protagonista",
      "prompt": "Quiero que <producto> sea el protagonista del hero y se pueda girar con el mouse como si fuera 3D. Genera una foto de perfil sobre fondo de estudio, conviértela en un video de órbita de 360° en Higgsfield (primer y último cuadro iguales, dime el costo antes) y úsala con el visor giro360 de Master Web, con puntos sobre las partes importantes que lleven a la acción principal.",
      "estado": "listo",
      "comando": "mw-giro360",
      "demo": "demos/producto/giro360.html"
    },
    {
      "id": "vista-explotada",
      "familia": "producto",
      "nombre": "Vista explotada",
      "cuando": "Productos con piezas: bicis, gadgets, muebles",
      "prompt": "Haz una vista explotada de <producto>: genera la imagen del producto armado y la del producto con sus piezas separadas en el mismo ángulo, y un video corto que pase de una a otra (Higgsfield, primer cuadro armado y último explotado, dime el costo antes). Úsalo como secuencia al hacer scroll con una etiqueta por pieza.",
      "estado": "receta",
      "comando": "mw-vista-explotada",
      "demo": "demos/producto/vista-explotada.html"
    },
    {
      "id": "antes-despues",
      "familia": "producto",
      "nombre": "Antes y después",
      "cuando": "Reparaciones, estética, remodelación, limpieza",
      "prompt": "Agrega una sección «antes y después» con el comparador deslizable de Master Web (antes-despues.js). Usa mis fotos reales de insumos/; si no tengo, deja el espacio marcado [POR CONFIRMAR: fotos reales de antes y después] y no generes fotos falsas de trabajos.",
      "estado": "listo",
      "comando": "mw-antes-despues",
      "demo": "demos/producto/antes-despues.html"
    },
    {
      "id": "lupa",
      "familia": "producto",
      "nombre": "Lupa de detalle",
      "cuando": "Joyería, textiles, piezas finas, arte",
      "prompt": "En la foto de <producto>, agrega una lupa que amplíe el detalle al pasar el mouse (en celular, al tocar y arrastrar). Usa una versión de la imagen al doble de resolución solo para la lupa y que con movimiento reducido sea un zoom fijo al tocar.",
      "estado": "receta",
      "comando": "mw-lupa",
      "demo": "demos/producto/lupa.html"
    },
    {
      "id": "scroll-secuencia",
      "familia": "scroll",
      "nombre": "Secuencia al hacer scroll",
      "cuando": "Contar cómo se arma o se usa el producto",
      "prompt": "Haz una sección donde, al bajar, <producto> se arme, gire o se use paso a paso como en las páginas de producto de Apple. Genera el video de la secuencia (Higgsfield, 6-8 s, dime el costo antes), conviértelo en cuadros con piezas.py giro y usa giro360 con data-scroll=\"true\" dentro de un .mw-secuencia de 300vh, con 3 textos cortos que aparezcan en los momentos clave.",
      "estado": "listo",
      "comando": "mw-scroll-secuencia",
      "demo": "demos/scroll/scroll-secuencia.html"
    },
    {
      "id": "galeria-horizontal",
      "familia": "scroll",
      "nombre": "Galería horizontal",
      "cuando": "Portafolios, menús, colecciones",
      "prompt": "Convierte la sección <sección> en una galería horizontal que avanza al bajar: contenedor de 300vh con un carril sticky que se desplaza con translateX según el progreso del scroll (animation-timeline: view() con respaldo por IntersectionObserver). En celular y con movimiento reducido, que sea un carrusel normal con scroll-snap.",
      "estado": "receta",
      "comando": "mw-galeria-horizontal",
      "demo": "demos/scroll/galeria-horizontal.html"
    },
    {
      "id": "parallax-capas",
      "familia": "scroll",
      "nombre": "Parallax de capas",
      "cuando": "Paisajes, turismo, escenas con profundidad",
      "prompt": "Haz el hero con 3 capas (fondo, medio y frente) con fondo transparente, que se desplacen a 0.2×, 0.5× y 1× del scroll, sin pasar de 40 px de diferencia. Con movimiento reducido, las capas quietas.",
      "estado": "receta",
      "comando": "mw-parallax-capas",
      "demo": "demos/scroll/parallax-capas.html"
    },
    {
      "id": "seccion-fija",
      "familia": "scroll",
      "nombre": "Sección fija con pasos",
      "cuando": "Procesos de 3 o 4 pasos, cómo funciona",
      "prompt": "Haz la sección <sección> fija mientras se baja: a un lado un visual que cambia y al otro 3-4 pasos que avanzan con el scroll, con un indicador de progreso. En celular y con movimiento reducido, los pasos uno debajo del otro.",
      "estado": "receta",
      "comando": "mw-seccion-fija",
      "demo": "demos/scroll/seccion-fija.html"
    },
    {
      "id": "barra-lectura",
      "familia": "scroll",
      "nombre": "Barra de lectura",
      "cuando": "Blogs, guías, artículos largos",
      "prompt": "Agrega arriba una barra fina de progreso de lectura en los artículos (animation-timeline: scroll() con respaldo en JS), del color de acento y sin tapar el menú.",
      "estado": "receta",
      "comando": "mw-barra-lectura",
      "demo": "demos/scroll/barra-lectura.html"
    },
    {
      "id": "revelado",
      "familia": "scroll",
      "nombre": "Revelado escalonado",
      "cuando": "Listas, tarjetas y bloques que entran al aparecer",
      "prompt": "Haz que los bloques de <sección> entren escalonados al aparecer en pantalla con revela.js de Master Web (data-revela y --mw-i), con el total del escalonado por debajo de 600 ms y todo visible sin JavaScript.",
      "estado": "listo",
      "comando": "mw-revelado",
      "demo": "demos/scroll/revelado.html"
    },
    {
      "id": "titular-mascara",
      "familia": "texto",
      "nombre": "Titular con máscara",
      "cuando": "El h1 cuando no compite con otro gesto",
      "prompt": "El titular del hero entra con la máscara de Master Web (.mw-mascara) y la palabra «<palabra>» se subraya sola (.mw-marca). Nada más se mueve en el hero.",
      "estado": "listo",
      "comando": "mw-titular-mascara",
      "demo": "demos/texto/titular-mascara.html"
    },
    {
      "id": "letras-por-partes",
      "familia": "texto",
      "nombre": "Letras por partes",
      "cuando": "Titulares cortos de marca, lanzamientos",
      "prompt": "Haz que el titular <titular> entre palabra por palabra (o letra por letra si es muy corto) con escalonado, total por debajo de 600 ms, curva --mw-arrive y aria-label con el texto completo para lectores de pantalla.",
      "estado": "receta",
      "comando": "mw-letras-por-partes",
      "demo": "demos/texto/letras-por-partes.html"
    },
    {
      "id": "texto-descifra",
      "familia": "texto",
      "nombre": "Texto que se descifra",
      "cuando": "Tecnología, seguridad, lanzamientos",
      "prompt": "Haz que la frase <frase> aparezca descifrándose desde caracteres aleatorios, una sola vez al entrar en pantalla, en menos de 1 s, con aria-label del texto final y sin efecto con movimiento reducido.",
      "estado": "receta",
      "comando": "mw-texto-descifra",
      "demo": "demos/texto/texto-descifra.html"
    },
    {
      "id": "degradado-vivo",
      "familia": "texto",
      "nombre": "Titular con degradado vivo",
      "cuando": "Marcas jóvenes, apps, eventos",
      "prompt": "Pon un degradado con mis colores de marca dentro de las letras del titular, moviéndose muy lento (12-20 s por vuelta). Con movimiento reducido, el degradado quieto. Comprueba el contraste en el color más claro.",
      "estado": "receta",
      "comando": "mw-degradado-vivo",
      "demo": "demos/texto/degradado-vivo.html"
    },
    {
      "id": "cinta-servicios",
      "familia": "texto",
      "nombre": "Cinta de servicios",
      "cuando": "Listas largas que no merecen sección",
      "prompt": "Pon una cinta horizontal con los servicios que se desplaza lento (30-40 s por vuelta), se pausa al pasar el mouse o al enfocarla y se queda quieta con movimiento reducido.",
      "estado": "receta",
      "comando": "mw-cinta-servicios",
      "demo": "demos/texto/cinta-servicios.html"
    },
    {
      "id": "botones-magneticos",
      "familia": "cursor",
      "nombre": "Botones magnéticos",
      "cuando": "Solo escritorio, marcas jóvenes",
      "prompt": "Haz que el botón principal se acerque ligeramente al cursor (máximo 8 px, solo con @media (hover: hover) and (pointer: fine)) y vuelva con --mw-arrive. En celular no hay efecto.",
      "estado": "receta",
      "comando": "mw-botones-magneticos",
      "demo": "demos/cursor/botones-magneticos.html"
    },
    {
      "id": "tarjetas-inclinacion",
      "familia": "cursor",
      "nombre": "Tarjetas con inclinación 3D",
      "cuando": "Productos, planes, portafolio",
      "prompt": "Haz que las tarjetas de <sección> se inclinen en 3D siguiendo el cursor (máximo 6°) con un brillo que se mueve con él, solo en escritorio y nada con movimiento reducido.",
      "estado": "receta",
      "comando": "mw-tarjetas-inclinacion",
      "demo": "demos/cursor/tarjetas-inclinacion.html"
    },
    {
      "id": "foco-luz",
      "familia": "cursor",
      "nombre": "Foco de luz",
      "cuando": "Secciones oscuras de funciones o servicios",
      "prompt": "En la sección oscura <sección>, haz que un foco de luz suave siga al cursor y encienda los bordes de las tarjetas cercanas. Solo escritorio; en celular, bordes visibles fijos.",
      "estado": "receta",
      "comando": "mw-foco-luz",
      "demo": "demos/cursor/foco-luz.html"
    },
    {
      "id": "cursor-propio",
      "familia": "cursor",
      "nombre": "Cursor propio",
      "cuando": "Portafolios creativos, agencias",
      "prompt": "Agrega un cursor propio que acompañe al cursor del sistema y cambie de forma sobre enlaces e imágenes. Que se oculte en táctil y con movimiento reducido, y que nunca reemplace el foco del teclado.",
      "estado": "receta",
      "comando": "mw-cursor-propio",
      "demo": "demos/cursor/cursor-propio.html"
    },
    {
      "id": "video-hero",
      "familia": "fondos",
      "nombre": "Video de fondo en el hero",
      "cuando": "Lugares, eventos, procesos",
      "prompt": "Genera un video de 6 s en loop para el fondo del hero (Higgsfield, sin texto ni personas reconocibles, dime el costo antes), comprímelo a menos de 2 MB, ponle póster y un velo oscuro para que el texto se lea con contraste de 4.5:1 o más. Con movimiento reducido o datos ahorrados, solo el póster.",
      "estado": "receta",
      "comando": "mw-video-hero",
      "demo": "demos/fondos/video-hero.html"
    },
    {
      "id": "malla-degradado",
      "familia": "fondos",
      "nombre": "Malla de degradados",
      "cuando": "Apps, bienestar, marcas tech",
      "prompt": "Pon de fondo en el hero una malla de degradados con mis colores que se mueva muy lento (CSS, sin video), por debajo del 10 % de opacidad en zonas de texto. Con movimiento reducido, quieta.",
      "estado": "receta",
      "comando": "mw-malla-degradado",
      "demo": "demos/fondos/malla-degradado.html"
    },
    {
      "id": "grano-textura",
      "familia": "fondos",
      "nombre": "Grano y textura",
      "cuando": "Marcas cálidas, editorial, artesanal",
      "prompt": "Agrega un grano de película sutil sobre la página (SVG feTurbulence en una capa fija, opacidad 4-8 %) para quitarle lo plano al diseño, sin afectar la lectura ni el rendimiento.",
      "estado": "receta",
      "comando": "mw-grano-textura",
      "demo": "demos/fondos/grano-textura.html"
    },
    {
      "id": "bento",
      "familia": "layouts",
      "nombre": "Retícula bento",
      "cuando": "Funciones de un producto, servicios variados",
      "prompt": "Organiza <sección> como una retícula bento: tarjetas de tamaños distintos según la importancia, una microinteracción al pasar el mouse y en celular una sola columna en el mismo orden de importancia.",
      "estado": "receta",
      "comando": "mw-bento",
      "demo": "demos/layouts/bento.html"
    },
    {
      "id": "tarjetas-apiladas",
      "familia": "layouts",
      "nombre": "Tarjetas que se apilan",
      "cuando": "Pasos, casos, beneficios uno por uno",
      "prompt": "Haz que las tarjetas de <sección> se apilen unas sobre otras al bajar (position: sticky con una leve escala de las de atrás). Con movimiento reducido, una lista normal.",
      "estado": "receta",
      "comando": "mw-tarjetas-apiladas",
      "demo": "demos/layouts/tarjetas-apiladas.html"
    },
    {
      "id": "pantalla-dividida",
      "familia": "layouts",
      "nombre": "Pantalla dividida",
      "cuando": "Producto + explicación, servicios con imagen fuerte",
      "prompt": "Haz <sección> en pantalla dividida: una mitad fija con el visual y la otra con el contenido que se desplaza. En celular, apiladas.",
      "estado": "receta",
      "comando": "mw-pantalla-dividida",
      "demo": "demos/layouts/pantalla-dividida.html"
    },
    {
      "id": "transicion-paginas",
      "familia": "navegacion",
      "nombre": "Transición entre páginas",
      "cuando": "Sitios de varias páginas (Next.js o estáticos)",
      "prompt": "En el sitio de varias páginas, usa la View Transitions API para que la imagen principal pase de la tarjeta del listado a la página de detalle. Con movimiento reducido, cambio instantáneo.",
      "estado": "receta",
      "comando": "mw-transicion-paginas",
      "demo": "demos/navegacion/transicion-paginas.html"
    },
    {
      "id": "menu-pantalla",
      "familia": "navegacion",
      "nombre": "Menú a pantalla completa",
      "cuando": "Sitios con pocas secciones y marca fuerte",
      "prompt": "Haz un menú que se abra a pantalla completa con los enlaces entrando escalonados. Accesible: aria-expanded, Escape lo cierra y el foco queda dentro mientras está abierto.",
      "estado": "receta",
      "comando": "mw-menu-pantalla",
      "demo": "demos/navegacion/menu-pantalla.html"
    },
    {
      "id": "contador",
      "familia": "datos",
      "nombre": "Contador de cifras",
      "cuando": "Solo cuando hay cifras reales con fuente",
      "prompt": "Agrega un contador que suba de 0 a la cifra cuando entra en pantalla (600-800 ms, curva --mw-arrive) solo para cifras reales con fuente que estén en la ficha. Si no hay cifras con fuente, no lo hagas.",
      "estado": "receta",
      "comando": "mw-contador",
      "demo": "demos/datos/contador.html"
    },
    {
      "id": "grafica-dibuja",
      "familia": "datos",
      "nombre": "Gráfica que se dibuja",
      "cuando": "Resultados, comparaciones, informes",
      "prompt": "Haz una gráfica SVG de <datos> que se dibuje al entrar en pantalla (stroke-dashoffset), con etiquetas legibles y la tabla de datos accesible. Solo con datos reales y su fuente.",
      "estado": "receta",
      "comando": "mw-grafica-dibuja",
      "demo": "demos/datos/grafica-dibuja.html"
    },
    {
      "id": "boton-estados",
      "familia": "datos",
      "nombre": "Botón con estados",
      "cuando": "Formularios, reservas, compras",
      "prompt": "Haz que el botón de <acción> muestre sus estados: normal, cargando, listo y error, con transiciones cortas (160-360 ms), aria-live para anunciar el cambio y sin que el botón cambie de tamaño.",
      "estado": "receta",
      "comando": "mw-boton-estados",
      "demo": "demos/datos/boton-estados.html"
    },
    {
      "id": "formulario-amable",
      "familia": "datos",
      "nombre": "Formulario amable",
      "cuando": "Reservas, contacto, cotizaciones",
      "prompt": "Haz el formulario de <formulario> con validación amable en línea: mensajes claros al salir de cada campo, sin rojo agresivo, aria-live, y un estado de enviado que diga qué pasa después.",
      "estado": "receta",
      "comando": "mw-formulario-amable",
      "demo": "demos/datos/formulario-amable.html"
    }
  ]
}
