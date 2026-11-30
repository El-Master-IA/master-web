# Ejemplo · Taller La Cadena (negocio ficticio)

Web hecha de punta a punta con Master Web a partir de 2 referentes: una landing oscura de bicicletas
eléctricas y un hero de producto de una bici de ruta. Las capturas de los referentes **no** están incluidas
porque son de terceros; sus fichas medidas (`referentes/ficha-*.json`) sí.

## Qué ver aquí
| Archivo | Qué es |
|---|---|
| `DESIGN.md` | Brief, mercado, 3 conceptos puntuados, tokens con contraste calculado, movimiento, secciones y puntos sobre la bici |
| `textos.md` | Textos sin frases de plantilla; lo que no se sabe va como `[POR CONFIRMAR]` |
| `referentes/` | Lo que se tomó y lo que no de cada referente |
| `web/` | La página estática terminada: ábrela con cualquier servidor local |

## Pruébala
```
cd web
python -m http.server 8080
```
Abre `http://localhost:8080`, arrastra la bici para girarla y toca un punto para agregarlo a la orden.

## Cómo se hizo
1. Bici de perfil generada con Magnific → video de órbita de 360° (8 s) en Higgsfield con esa foto como
   primer y último cuadro → 72 cuadros WebP con `piezas.py giro`.
2. Visor `giro360.js`: arrastre con inercia, una vuelta al cargar, vuelta al perfil en reposo, puntos que
   solo aparecen de perfil.
3. Auditoría: 0 graves. Crítico independiente: 4,0/5 (movimiento 4,5).

El WhatsApp de la web es un número de ejemplo (`570000000000`): cámbialo por el tuyo.
