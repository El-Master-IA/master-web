// Revisa todas las demos: errores de consola, scroll horizontal y capturas a 375 y 1280.
const path = require('path');
const { chromium } = require('D:/Github/05-marca-propia/la-boveda-del-master/site/node_modules/playwright');
const repo = path.resolve(__dirname, '../..');
global.window = {}; require(path.join(repo, 'demos/catalogo.js'));
const piezas = window.MW_CATALOGO.piezas;
const http = require('http'), fs = require('fs');
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(repo, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
(async () => {
  const b = await chromium.launch(); const out = path.join(__dirname, 'capturas'); fs.mkdirSync(out, { recursive: true });
  const solo = process.argv[2];
  for (const p of piezas) {
    if (solo && !p.id.includes(solo)) continue;
    const errs = [];
    for (const [w, h] of [[1280, 800], [375, 760], [900, 560]]) {
      const pg = await b.newPage({ viewport: { width: w, height: h } });
      pg.on('pageerror', e => errs.push(`${w}: ${e.message}`));
      pg.on('console', m => m.type() === 'error' && errs.push(`${w}: ${m.text()}`));
      try {
        await pg.goto(`http://localhost:${srv.address().port}/${p.demo}`, { waitUntil: 'load', timeout: 15000 });
        await pg.waitForTimeout(1600);
        const hx = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (hx > 2) errs.push(`${w}: scroll horizontal ${hx}px`);
        await pg.screenshot({ path: path.join(out, `${p.id}-${w}.png`) });
        if (w === 1280 && false) { await pg.goto(`http://localhost:${srv.address().port}/${p.demo}?embed=1`); await pg.waitForTimeout(300);
          const vis = await pg.evaluate(() => { const r = document.querySelector('.mw-rotulo'); return r && getComputedStyle(r).display !== 'none'; });
          if (vis) errs.push('rótulo visible con ?embed=1'); }
      } catch (e) { errs.push(`${w}: ${e.message.split('\n')[0]}`); }
      await pg.close();
    }
    console.log(errs.length ? `✗ ${p.id}: ${errs.join(' | ')}` : `✓ ${p.id}`);
  }
  await b.close(); srv.close();
})();
