/* Taller La Cadena · orden.js
   Todo el estado de la orden vive aquí. Lo marcado en los puntos de la bici, en las tarjetas y en las casillas
   es una sola lista; de ella salen el listado, la vista previa y el enlace de WhatsApp.
   Sin JavaScript los botones de WhatsApp siguen funcionando con el mensaje base que trae el HTML. */
(function () {
  'use strict';
  var NUMERO = '570000000000'; // [POR CONFIRMAR: número real del taller] — el de la prueba es ficticio
  var BASE = 'Hola, vi la web de Taller La Cadena y quiero abrir una orden para mi bici.';
  var VACIO = BASE + ' ¿Me cuenta cómo funciona?';
  var CIERRE = 'Quedo atento(a) para que me diga cuándo la puedo llevar.';
  var CLAVE = 'lacadena-orden';

  // Lista única de piezas: puntos de la bici, tarjetas y mensaje salen de aquí. Todas las líneas del mensaje son "- Pieza: síntoma".
  var CAT = [
    { id: 'cambios',     pieza: 'Cambios',     texto: 'Los cambios saltan' },
    { id: 'transmision', pieza: 'Transmisión', texto: 'La cadena suena o se sale' },
    { id: 'frenos',      pieza: 'Frenos',      texto: 'Los frenos no frenan' },
    { id: 'rueda',       pieza: 'Rueda',       texto: 'Rin torcido o pinchazo' },
    { id: 'direccion',   pieza: 'Dirección',   texto: 'Manubrio o dirección flojos' },
    { id: 'pinchazo',    pieza: 'Llanta',      texto: 'Se me pinchó' },
    { id: 'ruido',       pieza: 'Ruido',       texto: 'Suena al pedalear' },
    { id: 'general',     pieza: 'Mantenimiento general', texto: 'Quiero una revisión completa' }
  ];
  var porId = {};
  CAT.forEach(function (c) { porId[c.id] = c; });

  var marcado = {};  // id → true
  try {
    JSON.parse(sessionStorage.getItem(CLAVE) || '[]').forEach(function (id) { if (porId[id]) marcado[id] = true; });
  } catch (_) {}

  function items() { return CAT.filter(function (c) { return marcado[c.id]; }); }
  function mensaje() {
    var it = items();
    if (!it.length) return VACIO;
    return BASE + '\n\nLo que le pasa:\n' + it.map(function (c) { return '- ' + c.pieza + ': ' + c.texto.charAt(0).toLowerCase() + c.texto.slice(1); }).join('\n') + '\n\n' + CIERRE;
  }
  function enlace() { return 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(mensaje()); }

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return [].slice.call((ctx || document).querySelectorAll(sel)); }

  // Los textos de puntos y tarjetas se escriben desde la lista única (el HTML trae los mismos como respaldo sin JS)
  [].slice.call(document.querySelectorAll('.punto[data-orden-id], .card')).forEach(function (cont) {
    var btn = cont.hasAttribute('data-orden-id') ? cont : cont.querySelector('[data-orden-id]');
    var c = btn && porId[btn.getAttribute('data-orden-id')];
    if (!c) return;
    [].slice.call(cont.querySelectorAll('[data-n="pieza"]')).forEach(function (n) { n.textContent = c.pieza; });
    [].slice.call(cont.querySelectorAll('[data-n="sintoma"]')).forEach(function (n) { n.textContent = c.texto; });
  });

  var lista = $('[data-orden-lista]'), vacio = $('[data-orden-vacio]'), previa = $('[data-orden-mensaje]');
  var resumen = $('[data-orden-resumen]'), ver = $('[data-orden-ver]'), vaciar = $('[data-orden-vaciar]');
  var anuncio = $('[data-orden-anuncio]'), aviso = $('[data-orden-aviso]'), cuentas = $$('[data-orden-cuenta]');
  var anterior = -1;

  function render() {
    var it = items(), n = it.length;

    // Controles: puntos y tarjetas (aria-pressed) y casillas (checked)
    $$('[data-orden-id]').forEach(function (el) {
      var on = !!marcado[el.getAttribute('data-orden-id')];
      if (el.type === 'checkbox') el.checked = on;
      else {
        el.setAttribute('aria-pressed', on ? 'true' : 'false');
        var t = $('[data-orden-txt]', el);
        if (t) t.textContent = on ? 'En la orden · quitar' : 'Agregar a la orden';
      }
    });

    // Listado
    if (lista) {
      lista.textContent = '';
      it.forEach(function (c) {
        var li = document.createElement('li'); li.className = 'it';
        var p = document.createElement('span'); p.className = 'it__pieza'; p.textContent = c.pieza;
        var s = document.createElement('span'); s.className = 'it__serv'; s.textContent = c.texto;
        var q = document.createElement('button'); q.type = 'button'; q.className = 'it__quitar';
        q.setAttribute('data-quitar', c.id); q.setAttribute('aria-label', 'Quitar de la orden: ' + c.pieza + ', ' + c.texto); q.textContent = 'Quitar';
        li.appendChild(p); li.appendChild(s); li.appendChild(q); lista.appendChild(li);
      });
      lista.hidden = !n;
    }
    if (vacio) vacio.hidden = n > 0;
    if (vaciar) vaciar.hidden = !n;
    if (previa) previa.textContent = mensaje();
    var href = enlace();
    $$('[data-orden-wa]').forEach(function (a) { a.href = href; });

    // Contadores y resumen del hero
    cuentas.forEach(function (c) {
      c.textContent = String(n); c.classList.toggle('cab__n--tiene', n > 0);
      if (anterior !== -1 && n !== anterior) { c.classList.remove('cab__n--pop'); void c.offsetWidth; c.classList.add('cab__n--pop'); }
    });
    if (resumen) {
      if (!n) resumen.textContent = 'En la orden: nada todavía. Toque una pieza de la bici.';
      else {
        var nombres = it.slice(0, 3).map(function (c) { return c.pieza; }).join(', ');
        resumen.textContent = 'En la orden: ' + nombres + (n > 3 ? ' y ' + (n - 3) + ' más' : '') + '.';
      }
    }
    if (ver) ver.classList.toggle('hero__ver--on', n > 0);
    anterior = n;
    try { sessionStorage.setItem(CLAVE, JSON.stringify(it.map(function (c) { return c.id; }))); } catch (_) {}
  }

  function poner(id, on, desdePunto) {
    if (!porId[id]) return;
    if (on) marcado[id] = true; else delete marcado[id];
    render();
    if (anuncio) {
      var n = items().length;
      anuncio.textContent = porId[id].pieza + (on ? ' agregado a la orden. ' : ' quitado de la orden. ') + (n ? n + (n === 1 ? ' ítem en la orden.' : ' ítems en la orden.') : 'La orden está en blanco.');
    }
    if (desdePunto) {
      var p = $('.punto[data-orden-id="' + id + '"]');
      // Al tocar (sobre todo en celular, donde no hay hover): etiqueta con el nombre de la pieza ~1,8 s y aviso breve
      if (p) { p.classList.add('punto--dice'); clearTimeout(p._t); p._t = setTimeout(function () { p.classList.remove('punto--dice'); }, 1800); }
      if (aviso) {
        aviso.textContent = (on ? 'Agregado: ' : 'Quitado: ') + porId[id].pieza;
        aviso.classList.add('hero__aviso--on'); clearTimeout(aviso._t);
        aviso._t = setTimeout(function () { aviso.classList.remove('hero__aviso--on'); }, 1800);
      }
    }
  }

  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-quitar]');
    if (q) { poner(q.getAttribute('data-quitar'), false); return; }
    if (e.target.closest('[data-orden-vaciar]')) {
      Object.keys(marcado).forEach(function (k) { delete marcado[k]; });
      render();
      if (anuncio) anuncio.textContent = 'La orden está en blanco.';
      return;
    }
    var b = e.target.closest('button[data-orden-id]');
    if (b) poner(b.getAttribute('data-orden-id'), b.getAttribute('aria-pressed') !== 'true', b.classList.contains('punto'));
  });
  document.addEventListener('change', function (e) {
    var c = e.target;
    if (c && c.type === 'checkbox' && c.hasAttribute('data-orden-id')) poner(c.getAttribute('data-orden-id'), c.checked);
  });

  // giro360.js captura el puntero en el visor al empezar a arrastrar y eso se come el clic de los puntos
  // (el clic se dispara en el visor y no en el botón). Se suelta la captura cuando el toque es sobre un punto.
  var visor = $('.mw-giro');
  if (visor) visor.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.punto')) { try { visor.releasePointerCapture(e.pointerId); } catch (_) {} }
  });

  render();
})();
