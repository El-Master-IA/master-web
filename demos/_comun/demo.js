// demos/_comun/demo.js — marca el modo incrustado (?embed=1) antes de pintar
// y pliega el rótulo a una píldora (se abre al tocarlo) para que no tape la demo.
(function () {
  if (/[?&]embed=1/.test(location.search)) document.documentElement.classList.add('mw-embed');
  document.addEventListener('DOMContentLoaded', function () {
    var r = document.querySelector('.mw-rotulo');
    if (!r) return;
    var plegar = function () { r.classList.add('mw-plegado'); };
    // Abierto unos segundos para leerlo; luego se pliega. En pantallas chicas, plegado de una.
    if (window.innerWidth < 700) plegar(); else setTimeout(plegar, 3500);
    r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); r.setAttribute('aria-label', 'Mostrar u ocultar la descripción');
    var alternar = function () { r.classList.toggle('mw-plegado'); };
    r.addEventListener('click', alternar);
    r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); } });
  });
})();
