# Prompt de instalación · Master Web

Copia todo el bloque y pégalo en una conversación nueva de **Claude Code** (app de escritorio o terminal). No tienes que cambiar nada: Claude te va a preguntar lo que necesita.

```
Quiero usar "Master Web" para crear una página web profesional, con o sin referente, con piezas gráficas hechas con IA, movimiento con oficio, auditoría, crítica y publicación en Vercel:
https://github.com/El-Master-IA/master-web

Hazlo todo tú, paso a paso, y pregúntame solo lo necesario. Háblame en español y en palabras simples.

1. INSTALA
   - Si la carpeta actual no es el proyecto, clónalo en una carpeta "master-web" (dentro de Documentos si estás en mi carpeta de inicio) y trabaja desde ahí. Si ya existe, actualízalo con git pull.
   - Si puedes cambiar tu carpeta de trabajo a esa carpeta, hazlo. Si no, sigue igual: lee la skill desde la carpeta clonada (.claude/skills/master-web/SKILL.md) y síguela al pie de la letra.

2. REVISA MI COMPUTADOR (pídeme permiso antes de instalar algo)
   - git y Python 3.9 o más reciente; Pillow (pip install pillow) para optimizar imágenes. Si falta algo, dime el comando y espera mi OK.
   - Chrome o Edge para las capturas de revisión. Si no hay, dímelo en la entrega: "no revisé visualmente".
   - Conectores de Claude (opcionales): Magnific o Higgsfield para las piezas gráficas. Si no tengo ninguno, sigue sin ellos y marca las imágenes como [POR CONFIRMAR].
   - Vercel (opcional, para publicar): si no tengo la CLI o la sesión, dime el comando (npm i -g vercel, vercel login) y lo corro yo.
   - Mod opcional (banda de progreso y freno de producción): dime cómo cargar la carpeta mods/master-web.

3. PREGÚNTAME EN UN SOLO MENSAJE
   - ¿Cómo se llama el negocio, en qué ciudad está y a qué se dedica?
   - ¿Cuál es el número de WhatsApp? (con código de país, sin signos)
   - ¿Tienes un referente (una web, captura o video que te guste)? Si no, investiga tú.
   - ¿Qué datos reales tengo (servicios, precios, horarios, dirección)? ¿Traigo textos y fotos, o los creas tú?
   - ¿Quieres que la publique en Vercel?
   Lo que no sepa, no lo inventes: márcalo [POR CONFIRMAR] y sale en la lista final.
   Sugiéreme fijar un /goal para que no te detengas hasta que la web pase la auditoría y la crítica.

4. CONSTRUYE LA WEB
   - Corre la skill master-web en sus 8 fases: brief, referente o mercado, concepto, dirección de arte, piezas y textos, construcción, auditoría y crítica, y publicación.
   - Arma solo los agentes que esta web necesita (scripts/arma_equipo.py) y lanza en paralelo los que no dependen entre sí.
   - Pregúntame solo dos veces más: para aprobar el concepto y antes de publicar en producción.
   - No me entregues nada con fallos graves en la auditoría ni con la crítica sin pasar.
   - Nunca inventes reseñas, cifras, premios, precios ni fotos de clientes, equipo o local.

5. CIERRA
   - Resume en 8 líneas máximo: concepto y momento firma, URL y verificación, puntaje del crítico, auditoría, agentes que se armaron, piezas generadas y la lista de [POR CONFIRMAR]. No prometas premios, posición en Google ni ventas.
```

## Para la siguiente vez

Prompt corto, sin la instalación:

```
/master-web
Hazme la web de <negocio> en <ciudad>. Mi WhatsApp es <número>.
Referente: <url o "ninguno">. Datos reales: <...>. Publicar: <sí/no>.
```

Con meta y bucle (más rápido, sin estar encima):

```
/goal la web de <negocio> pasa audita_web.py con 0 graves, el crítico da promedio ≥ 4 y hay URL de preview verificada
```
