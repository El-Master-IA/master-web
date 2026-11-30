/* Taller La Cadena · hero.js
   1) Encuadra la bici según el ancho (escritorio: a la derecha; celular: arriba y centrada) antes de que giro360.js dibuje.
   2) Decide de qué lado abre la etiqueta de cada punto para que no se salga del visor.
   Va antes de giro360.js a propósito: su ResizeObserver corre primero y deja data-zoom/x/y listos. */
(function () {
  var caja = document.querySelector('.mw-giro');
  if (!caja) return;
  var movil = window.matchMedia('(max-width: 47.99em)');
  var CX = 0.495, CY = 0.565, ANCHO_BICI = 0.5, ALTO_BICI = 0.55;   // dónde está la bici dentro del cuadro de 1600×900

  function encuadre() {
    var r = caja.getBoundingClientRect(), W = r.width, H = r.height;
    if (!W || !H) return;
    var k0 = Math.max(W / 1600, H / 900), frac, centro, vert;
    if (movil.matches) { frac = 0.78; centro = 0.5; vert = 0.62; }
    else { frac = W < 1100 ? 0.56 : 0.62; centro = W < 1100 ? 0.68 : 0.665; vert = 0.56; }
    // la bici cabe a lo ancho (frac) y a lo alto (80 % del visor); nunca menos de 1 para que la foto cubra todo el visor
    var zoom = Math.min(2.2, Math.max(1, Math.min(frac * W / (1600 * ANCHO_BICI * k0), 0.8 * H / (900 * ALTO_BICI * k0))));
    var w = 1600 * k0 * zoom, h = 900 * k0 * zoom;
    caja.dataset.zoom = zoom.toFixed(3);
    caja.dataset.x = ((centro * W - (W - w) / 2 - CX * w) / W).toFixed(3);
    caja.dataset.y = ((vert * H - (H - h) / 2 - CY * h) / H).toFixed(3);
  }
  encuadre();
  if ('ResizeObserver' in window) new ResizeObserver(encuadre).observe(caja);
  else window.addEventListener('resize', encuadre);

  var puntos = [].slice.call(caja.querySelectorAll('.punto'));
  caja.addEventListener('mw-giro', function () {
    var w = caja.clientWidth;
    puntos.forEach(function (p) {
      var x = parseFloat(p.style.left);
      if (isNaN(x)) return;
      var derecha = w - x - 38, izquierda = x - 38;
      var izq = p.hasAttribute('data-lado') ? p.getAttribute('data-lado') === 'izq' : (derecha < 280 && izquierda > derecha);
      p.classList.toggle('punto--izq', izq);
      p.style.setProperty('--etq', Math.max(110, Math.min(272, (izq ? izquierda : derecha) - 8)) + 'px');
    });
  });

  caja.addEventListener('pointerdown', function () { caja.classList.add('hero__visor--tocado'); }, { once: true });
})();
