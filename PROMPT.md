# Prompts de Master Web

Copia el bloque que necesites y pégalo en **Claude Code** (app de escritorio o terminal).

## 1 · Instalar (una sola vez, todo automático)

```
Instala "Master Web" en mi computador para crear páginas web profesionales con Claude Code:
https://github.com/El-Master-IA/master-web

Hazlo todo tú y en automático, en español y en palabras simples. Instala lo que haga falta sin preguntarme en cada paso; solo detente si algo necesita que yo inicie sesión o pague.

1. Clona el repo en una carpeta "master-web" dentro de Documentos (si ya existe, actualízala con git pull). Si no tengo git, instálalo con el gestor de mi sistema (winget, brew o apt).
2. Copia la carpeta .claude/skills/master-web del repo a mi carpeta de skills de Claude Code (~/.claude/skills/master-web), para que /master-web funcione en cualquier proyecto.
3. Instala el mod: corre "claude plugin marketplace add El-Master-IA/master-web" y "claude plugin install master-web@master-web".
4. Prepara mi computador: corre "python .claude/skills/master-web/scripts/preparar.py" desde la carpeta del repo. Instala solo lo que falta (Pillow, ffmpeg, la CLI de Vercel).
5. Al final dame una tabla con lo que quedó listo y, aparte, lo que me toca a mí (por ejemplo "vercel login" o conectar Magnific o Higgsfield en Claude). Dime que reinicie Claude Code y dame el prompt para crear mi primera web.
```

## 2 · Crear una web (cada vez)

Crea una carpeta para el proyecto. Si tienes material del negocio (logo, fotos, menú, PDF, capturas de webs que
te gustan), ponlo dentro de una subcarpeta `insumos/`. Abre Claude Code en esa carpeta y pega:

```
/master-web
Quiero una web para <negocio>, <a qué se dedica>, en <ciudad>.
Es para: <mi negocio / un cliente (quién aprueba)>.
Mi WhatsApp: <número con código de país>.
Lo que tengo: <revisa la carpeta insumos/ / no tengo nada todavía>.
Referente: <url, captura o "ninguno">.
Publicar en Vercel: <sí / no>.

Antes de diseñar, haz el onboarding: lee insumos/, llena la ficha de negocio y hazme en un solo mensaje solo las preguntas que falten para que la web suene y se vea como mi negocio. Si te digo "no sé" o "decide tú", decide y sigue.
```

## 3 · Onboarding a fondo (opcional, si quieres el mejor resultado)

```
Antes de la web, entrevístame para llenar la ficha de negocio completa (ficha-negocio.md). Hazme las preguntas por bloques de máximo 5 (negocio, cliente, oferta, acción, marca, estilo, contenido real, proyecto), con ejemplos de respuesta, y espera mi respuesta entre bloques. Lee también todo lo que hay en insumos/ y mis redes (te las paso) para no preguntarme lo que ya está ahí. Al final muéstrame la ficha resumida en 10 líneas para confirmarla.
```

## 4 · Que no se detenga hasta terminar (opcional)

```
/goal la web pasa audita_web.py con 0 graves, el crítico independiente da promedio ≥ 4 sin criterios < 3 y hay una URL de preview de Vercel verificada
```

## 5 · Pulir sin estar encima (opcional)

```
/loop corre mw-critico sobre la web; si no pasa, pásale sus 5 peores momentos a mw-constructor (o a mw-motion si es movimiento) y repite. Para al pasar o a la 3.ª vuelta.
```

## 6 · Estilos

```
Usa el estilo <número o nombre> del catálogo de Master Web (references/estilos.md), adaptado a mi negocio. Antes de construir, muéstrame en 3 líneas cómo lo vas a aplicar (paleta, tipografías y momento firma).
```

```
Propón 3 estilos distintos del catálogo para mi negocio y, para cada uno, genera una sola imagen de cómo se vería el hero (con Magnific o Higgsfield). Espera a que yo elija antes de construir.
```

Estilos del catálogo: 1 producto oscuro de estudio · 2 editorial de revista · 3 lujo minimal · 4 artesanal / material ·
5 popular latino / rótulo · 6 retícula suiza · 7 brutalista · 8 collage / zine · 9 cinematográfico · 10 claro y preciso (SaaS).

## 7 · Efectos (uno como momento firma)

**Producto que se gira con el mouse**
```
Quiero que <producto> sea el protagonista del hero y se pueda girar con el mouse como si fuera 3D. Genera una foto de perfil sobre fondo de estudio, conviértela en un video de órbita de 360° en Higgsfield (primer y último cuadro iguales, dime el costo antes) y úsala con el visor giro360, con puntos sobre las partes importantes.
```

**Secuencia al hacer scroll (estilo página de producto)**
```
Haz una sección donde, al bajar, <producto> se arme / gire / se use paso a paso. Genera el video de la secuencia (Higgsfield, 6-8 s, dime el costo antes), conviértelo en cuadros con piezas.py giro y usa giro360 con data-scroll="true" dentro de un .mw-secuencia de 300vh, con 3 textos cortos en los momentos clave.
```

**Antes y después**
```
Agrega una sección "antes y después" con el comparador deslizable (antes-despues.js). Usa mis fotos reales de insumos/; si no tengo, deja el espacio marcado [POR CONFIRMAR] y no generes fotos falsas de trabajos.
```

**Vista explotada del producto**
```
Haz una vista explotada de <producto>: imagen armado e imagen con las piezas separadas en el mismo ángulo, y un video corto de una a otra (Higgsfield, primer cuadro = armado, último = explotado, dime el costo antes). Úsalo como secuencia al hacer scroll con etiquetas de cada pieza.
```

**Galería horizontal al hacer scroll**
```
Convierte la sección <sección> en una galería horizontal que avanza al bajar (contenedor de 300vh con carril sticky y translateX según el scroll). En celular y con movimiento reducido, carrusel normal con scroll-snap.
```

**Video de fondo en el hero**
```
Genera un video de 6 s en loop para el fondo del hero (Higgsfield, sin texto ni personas reconocibles, dime el costo antes), comprímelo a menos de 2 MB, con póster y un velo para que el texto tenga contraste ≥ 4.5:1. Con movimiento reducido, solo el póster.
```

**Parallax de capas suave**
```
Haz el hero con 3 capas (fondo, medio, frente) generadas por separado con fondo transparente, que se desplacen a 0.2×, 0.5× y 1× del scroll, sin pasar de 40 px de diferencia. Con movimiento reducido, quietas.
```

**Titular con máscara y palabra subrayada**
```
El titular del hero entra con la máscara (.mw-mascara) y la palabra "<palabra>" se subraya sola (.mw-marca). Nada más se mueve en el hero.
```

**Tienda con pagos**
```
Agrega una tienda a la web de <negocio>: los productos están en insumos/productos.csv (o en el PDF de insumos/). Cobro por <WhatsApp | links de pago | Wompi | Mercado Pago>. Usa /mw-tienda y luego /mw-pagos. No inventes precios: lo que falte, [POR CONFIRMAR].
```

**SEO, AEO y conversión en todas las páginas**
```
Deja todas las páginas de la web optimizadas: /mw-seo con el dominio https://<dominio>, /mw-aeo con estas preguntas que me hacen los clientes: <pregunta 1>, <pregunta 2>, <pregunta 3>, y /mw-cro con la acción principal "<escribir por WhatsApp | reservar | comprar>".
```

**Mis fotos reales, mejoradas**
```
Puse mis fotos en insumos/fotos/. Con /mw-fotos déjalas listas para la web: las de producto en formato ficha con fondo <color>, la del local como hero. Remasteriza con Magnific solo las que tengan mala luz y dime el costo antes.
```

**Más efectos:** son 43 piezas en total. Con el mod instalado escribe `/mw-catalogo` para verlas en un panel, o
`/mw-efecto <nombre>` y `/mw-<nombre>` para usarlas directo. Todas tienen su demo viva en `demos/index.html`.

## 8 · Publicar en producción (solo cuando el dueño aprueba)

```
El dueño aprobó publicar en producción. Corre la auditoría otra vez y, si está en 0 graves, publica con despliega.py --prod. Si el proyecto de Vercel es nuevo, avísame antes: su primer despliegue sale en producción.
```
