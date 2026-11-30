# Catálogo de estilos y efectos

Un estilo es una dirección de arte de partida, no una plantilla: el concepto de cada web sigue saliendo del
negocio (`conceptos.md`). Los efectos son piezas de movimiento; cada uno respeta `motion.md` (un solo momento
firma, reduced-motion, solo transform/opacity). Copia el prompt que necesites después de `/master-web`.

## Estilos (elige uno o mezcla dos)

| # | Estilo | Para qué negocio | Rasgos |
|---|---|---|---|
| 1 | **Producto oscuro de estudio** | Bicicletas, tecnología, autos, relojes, bebidas | Fondo grafito, producto protagonista con luz de borde, titular ancho en mayúsculas + segunda línea fina, puntos sobre piezas |
| 2 | **Editorial de revista** | Restaurantes, hoteles, moda, arquitectura | Serif de display grande, retícula de columnas, fotos a sangre con pie de foto, mucho blanco |
| 3 | **Lujo minimal** | Joyería, estética, inmobiliaria premium | Paleta de 2 colores, tracking amplio, fotos grandes, movimiento muy lento y escaso |
| 4 | **Artesanal / material** | Panaderías, cerámica, café, talleres | Texturas del oficio (papel, madera, harina), tipografía con carácter, fotos de manos y proceso |
| 5 | **Popular latino / rótulo** | Tiendas de barrio, comida, eventos | Colores saturados de la calle, tipografía de rótulo pintado, ilustración, energía alta |
| 6 | **Retícula suiza** | Estudios, consultoras, B2B, arquitectura | Grilla visible, sans neutra, números grandes, alineación estricta, un color de acento |
| 7 | **Brutalista** | Agencias, música, moda joven | Bordes duros, tipografía gigante, contraste extremo, layout intencionalmente "crudo" |
| 8 | **Collage / zine** | Cultura, educación, marcas personales | Recortes, cinta, fotos con borde, mezcla de tipografías, sensación hecha a mano |
| 9 | **Cinematográfico** | Turismo, eventos, inmobiliaria, deportes | Video o secuencia de fondo, textos cortos sobre imagen, ritmo de tráiler |
| 10 | **Claro y preciso (SaaS)** | Software, apps, servicios digitales | Fondo claro, capturas reales del producto, bento de funciones, microinteracciones |

**Prompt para elegir estilo:**
```
Usa el estilo <número o nombre> del catálogo de Master Web, adaptado a mi negocio. Antes de construir, muéstrame en 3 líneas cómo lo vas a aplicar (paleta, tipografías y momento firma).
```

**Prompt para comparar estilos antes de decidir:**
```
Propón 3 estilos distintos del catálogo para mi negocio y, para cada uno, genera una sola imagen de cómo se vería el hero (con Magnific o Higgsfield). Espera a que yo elija uno antes de construir.
```

## Efectos (máximo uno como momento firma; los demás, discretos)

| Efecto | Estado | Cuándo | Prompt |
|---|---|---|---|
| **Producto que se gira con el mouse** | listo (`giro360.js`) | Un producto físico protagonista | E1 |
| **Secuencia al hacer scroll** | listo (`giro360.js` + `data-scroll`) | Contar cómo se arma o se usa el producto | E2 |
| **Antes y después** | listo (`antes-despues.js`) | Reparaciones, estética, remodelación, limpieza | E3 |
| **Titular con máscara** | listo (`motion.css`) | El h1 cuando no compite con otro gesto | E4 |
| **Subrayado que se dibuja** | listo (`motion.css`) | Una palabra clave, una vez | E4 |
| **Galería horizontal al hacer scroll** | por receta | Portafolios, menús, colecciones | E5 |
| **Parallax de capas suave** | por receta | Paisajes, turismo, escenas con profundidad | E6 |
| **Video de fondo en el hero** | por receta | Lugares, eventos, procesos | E7 |
| **Contador de cifras reales** | por receta | Cuando hay cifras con fuente | E8 |
| **Cinta de servicios o marcas** | por receta | Listas largas que no merecen sección | E9 |
| **Vista explotada del producto** | por receta | Productos con piezas (bicis, gadgets, muebles) | E10 |
| **Transición entre páginas** | por receta | Sitios de varias páginas (Next.js) | E11 |
| **Botones magnéticos** | por receta | Solo escritorio, marcas jóvenes | E12 |

### E1 · Producto que se gira con el mouse
```
Quiero que <producto> sea el protagonista del hero y se pueda girar con el mouse como si fuera 3D.
Genera una foto de perfil sobre fondo de estudio, conviértela en un video de órbita de 360° en Higgsfield (primer y último cuadro iguales, dime el costo antes) y úsala con el visor giro360 de Master Web, con puntos sobre las partes importantes que lleven a la acción principal.
```

### E2 · Secuencia al hacer scroll
```
Haz una sección donde, al bajar, <producto> se arme / gire / se use paso a paso como en las páginas de producto de Apple.
Genera el video de la secuencia (Higgsfield, 6-8 s, dime el costo antes), conviértelo en cuadros con piezas.py giro y usa giro360 con data-scroll="true" dentro de un .mw-secuencia de 300vh, con 3 textos cortos que aparezcan en los momentos clave.
```

### E3 · Antes y después
```
Agrega una sección "antes y después" con el comparador deslizable de Master Web (antes-despues.js).
Usa mis fotos reales de insumos/; si no tengo, deja el espacio marcado [POR CONFIRMAR: fotos reales de antes y después] y no generes fotos falsas de trabajos.
```

### E4 · Titular con máscara y subrayado
```
El titular del hero entra con la máscara de Master Web (.mw-mascara) y la palabra "<palabra>" se subraya sola (.mw-marca). Nada más se mueve en el hero.
```

### E5 · Galería horizontal al hacer scroll
```
Convierte la sección <sección> en una galería horizontal que avanza al bajar: contenedor de 300vh con un carril sticky que se desplaza con translateX según el progreso del scroll (animation-timeline: view() con respaldo por IntersectionObserver). En celular y con movimiento reducido, que sea un carrusel normal con scroll-snap.
```

### E6 · Parallax de capas suave
```
Haz el hero con 3 capas (fondo, medio, frente) generadas por separado con fondo transparente, que se desplacen a 0.2×, 0.5× y 1× del scroll, sin pasar de 40 px de diferencia. Con movimiento reducido, las capas quietas.
```

### E7 · Video de fondo en el hero
```
Genera un video de 6 s en loop para el fondo del hero (Higgsfield, sin texto, sin personas reconocibles, dime el costo antes), comprímelo a menos de 2 MB, ponle póster y un velo oscuro para que el texto se lea con contraste ≥ 4.5:1. Con movimiento reducido o datos ahorrados, solo el póster.
```

### E8 · Contador de cifras reales
```
Agrega un contador que suba de 0 a la cifra cuando entra en pantalla (600-800 ms, curva --mw-arrive) solo para cifras reales con fuente que estén en la ficha. Si no hay cifras con fuente, no lo hagas.
```

### E9 · Cinta de servicios
```
Pon una cinta horizontal con los servicios que se desplaza lento (30-40 s por vuelta), se pausa al pasar el mouse o al enfocarla, y se queda quieta con movimiento reducido.
```

### E10 · Vista explotada del producto
```
Haz una vista explotada de <producto>: genera la imagen del producto armado y la del producto con sus piezas separadas en el mismo ángulo, y un video corto que pase de una a otra (Higgsfield, primer cuadro = armado, último = explotado, dime el costo antes). Úsalo como secuencia al hacer scroll con etiquetas de cada pieza.
```

### E11 · Transición entre páginas
```
En el sitio de varias páginas, usa la View Transitions API para que la imagen principal pase de la tarjeta del listado a la página de detalle. Con movimiento reducido, cambio instantáneo.
```

### E12 · Botones magnéticos
```
Haz que el botón principal se acerque ligeramente al cursor (máximo 8 px, solo con @media (hover: hover) and (pointer: fine)) y vuelva con --mw-arrive. En celular no hay efecto.
```

## Reglas para cualquier efecto
- Uno es el momento firma; los demás no compiten con él (si dudas, quítalo).
- Todo efecto con imágenes o video de IA: estima el costo antes y muestra el oficio, nunca personas reales del negocio.
- Movimiento reducido y sin JavaScript: contenido completo y quieto.
- Peso: video ≤ 2 MB, secuencias ≤ 1 MB (72 cuadros WebP de 1600 px rondan 800 KB).
- Después de agregarlo: `audita_web.py` en 0 graves y el crítico vuelve a mirar el movimiento.
