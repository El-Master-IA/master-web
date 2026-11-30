# Prompts de Master Web

Copia el bloque que necesites y pégalo en **Claude Code** (app de escritorio o terminal). No tienes que cambiar
nada del primero: Claude te pregunta lo que falta.

## 1 · Instalar (una sola vez)

```
Quiero instalar "Master Web" para crear páginas web profesionales con Claude Code, con o sin referente, con piezas gráficas hechas con IA, movimiento con oficio, auditoría, crítica y publicación en Vercel:
https://github.com/El-Master-IA/master-web

Hazlo todo tú, paso a paso, en español y en palabras simples. Pídeme permiso antes de instalar cualquier cosa.

1. DESCARGA
   - Clona el repo en una carpeta "master-web" dentro de Documentos (si ya existe, actualízala con git pull).
   - Si no tengo git, dime cómo instalarlo para mi sistema y espera.

2. INSTALA LA SKILL PARA TODAS MIS SESIONES
   - Copia la carpeta .claude/skills/master-web del repo a mi carpeta de skills de Claude Code (~/.claude/skills/master-web).
   - Así /master-web queda disponible en cualquier proyecto.

3. INSTALA EL MOD (banda de progreso y freno de producción)
   - Corre: claude plugin marketplace add El-Master-IA/master-web
   - Corre: claude plugin install master-web@master-web
   - Si no puedes correrlos, dime que escriba yo en Claude Code: /plugin marketplace add El-Master-IA/master-web y luego /plugin install master-web@master-web

4. REVISA MI COMPUTADOR
   - Python 3.9 o más reciente y la librería Pillow (paquete pillow) para optimizar imágenes.
   - Chrome o Edge para las capturas de revisión.
   - ffmpeg (opcional): solo para convertir un video en una pieza que se gira con el mouse.
   - Vercel (opcional, para publicar): la CLI (npm i -g vercel). El "vercel login" lo hago yo.
   - Conectores de Claude (opcionales): Magnific o Higgsfield para las piezas gráficas. Si no tengo ninguno, sigue sin ellos.
   Dime en una tabla qué tengo, qué falta y el comando para cada cosa. No instales nada sin mi OK.

5. CIERRA
   - Dime que reinicie Claude Code para que cargue la skill y el mod, y dame el prompt para crear mi primera web.
```

## 2 · Crear una web (cada vez)

Abre Claude Code en una carpeta vacía para el proyecto y pega:

```
/master-web
Hazme la web de <negocio> en <ciudad>. Mi WhatsApp es <número con código de país>.
Referente: <url, captura o "ninguno">.
Datos reales: <servicios, precios, horarios, dirección; lo que no sepas, márcalo [POR CONFIRMAR]>.
¿Traigo textos y fotos?: <sí / no, créalos tú>.
Publicar en Vercel: <sí / no>.
```

## 3 · Que no se detenga hasta terminar (opcional, justo después del anterior)

```
/goal la web pasa audita_web.py con 0 graves, el crítico independiente da promedio ≥ 4 sin criterios < 3 y hay una URL de preview de Vercel verificada
```

## 4 · Pulir sin estar encima (opcional)

```
/loop corre mw-critico sobre la web; si no pasa, pásale sus 5 peores momentos a mw-constructor (o a mw-motion si es movimiento) y repite. Para al pasar o a la 3.ª vuelta.
```

## 5 · Producto que se gira con el mouse (opcional)

```
Quiero que <producto> sea el protagonista del hero y se pueda girar con el mouse como si fuera 3D.
Genera una foto de perfil sobre fondo de estudio, conviértela en un video de órbita de 360° en Higgsfield (primer y último cuadro iguales, dime el costo antes) y úsala con el visor giro360 de Master Web, con puntos sobre las partes importantes.
```

## 6 · Publicar en producción (solo cuando el dueño aprueba)

```
El dueño aprobó publicar en producción. Corre la auditoría otra vez y, si está en 0 graves, publica con despliega.py --prod. Si el proyecto de Vercel es nuevo, avísame antes: su primer despliegue sale en producción.
```
