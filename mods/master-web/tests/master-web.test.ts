import { expect, mock, test } from 'claude-code/testing'

const conGraves = { fase: 7, nombre: 'Auditoría y crítica', negocio: 'Prueba', auditoria: { graves: 2, avisos: 1 } }
const limpia = { fase: 8, nombre: 'Publicación', negocio: 'Prueba', auditoria: { graves: 0, avisos: 1 } }

// El motor de pruebas responde fs.exists / fs.read: aquí se simula .master-web/estado.json.
function disco(on: any, inicial: object | null) {
  const caja = { estado: inicial as object | null }
  on('fs.exists', (_: unknown, e: { path: string }) => ({
    value: (e.path.endsWith('estado.json') || e.path.endsWith('.master-web')) && caja.estado !== null,
  }))
  on('fs.read', (_: unknown, e: { path: string }) => {
    if (e.path.endsWith('estado.json') && caja.estado) return { value: JSON.stringify(caja.estado) }
    throw new Error('no existe')
  })
  return caja
}

test('bloquea --prod con graves en la auditoría', async ($, on) => {
  disco(on, conGraves)
  let corrio = false
  on('tool.call', () => { corrio = true; return { result: [{ type: 'text', text: 'publicado' }] } })
  const r = await $.tool.call({ tool: 'Bash', command: 'vercel deploy --prod' })
  expect(String(r.deny)).toContain('0 graves')
  expect(corrio).toBe(false)
})

test('bloquea las otras vías a producción', async ($, on) => {
  disco(on, conGraves)
  on('tool.call', () => ({ result: [{ type: 'text', text: 'ok' }] }))
  for (const command of [
    'python despliega.py web --prod',
    'vercel deploy web --target production',
    'vercel promote https://x.vercel.app',
    'vercel alias set a.vercel.app b.com',
    'vercel rollback',
  ]) {
    const r = await $.tool.call({ tool: 'Bash', command })
    expect(typeof r.deny).toBe('string')
  }
})

test('deja pasar --prod con 0 graves y los preview siempre', async ($, on) => {
  const caja = disco(on, limpia)
  on('tool.call', () => ({ result: [{ type: 'text', text: 'publicado' }] }))
  const prod = await $.tool.call({ tool: 'Bash', command: 'vercel deploy --prod' })
  expect(prod.deny).toBeUndefined()
  caja.estado = conGraves
  const preview = await $.tool.call({ tool: 'Bash', command: 'vercel deploy --target=preview' })
  expect(preview.deny).toBeUndefined()
})

test('falla cerrado con texto y deja pasar lo que no toca producción', async ($, on) => {
  disco(on, conGraves)
  on('tool.call', () => ({ result: [{ type: 'text', text: 'ok' }] }))
  // Mencionar el deploy en un mensaje también frena: para eso existen --body-file y -F.
  const msg = await $.tool.call({ tool: 'Bash', command: 'git commit -m "freno de --prod para vercel"' })
  expect(typeof msg.deny).toBe('string')
  for (const command of [
    'gh pr create --body-file pr.md',
    'git commit -F mensaje.txt',
    'echo listo',
    'vercel deploy --target=preview',
  ]) {
    const r = await $.tool.call({ tool: 'Bash', command })
    expect(r.deny).toBeUndefined()
  }
  const r = await $.tool.call({ tool: 'Bash', command: 'npm run build && vercel deploy out --prod' })
  expect(typeof r.deny).toBe('string')
})

test('no se salta con envoltorios ni subshells', async ($, on) => {
  disco(on, conGraves)
  on('tool.call', () => ({ result: [{ type: 'text', text: 'ok' }] }))
  for (const command of [
    'bash -c "vercel deploy --prod"',
    'env FOO=1 vercel deploy --prod',
    'py -3 scripts/despliega.py web --prod',
    'echo x & vercel deploy --prod',
    'cd web\nvercel deploy --prod',
    '$(vercel deploy --prod)',
    'vercel deploy --target="production"',
    'vc deploy --prod',
    'ver"cel" deploy --prod',
    'V=vercel; $V deploy --prod',
    'vercel deploy --target  =  production',
    "vercel deploy --target=$'production'",
    'vercel deploy --target=$TARGET_PROD',
    'git commit -m "$(vercel deploy --prod)"',
    'curl -X POST https://api.vercel.com/v13/deployments -d \'{"target":"production"}\'',
  ]) {
    const r = await $.tool.call({ tool: 'Bash', command })
    expect(typeof r.deny).toBe('string')
  }
})

test('fuera de un proyecto de Master Web no interviene', async ($, on) => {
  disco(on, null)
  on('tool.call', () => ({ result: [{ type: 'text', text: 'ok' }] }))
  const r = await $.tool.call({ tool: 'Bash', command: 'vercel deploy --prod' })
  expect(r.deny).toBeUndefined()
})

test('sin auditoría registrada, producción queda bloqueada', async ($, on) => {
  disco(on, { fase: 6, nombre: 'Construcción' })
  on('tool.call', () => ({ result: [{ type: 'text', text: 'publicado' }] }))
  const r = await $.tool.call({ tool: 'Bash', command: 'vercel --prod' })
  expect(typeof r.deny).toBe('string')
})

test('la banda muestra negocio, fase y auditoría', async ($, on) => {
  disco(on, conGraves)
  for (const surface of ['terminal', 'desktop'] as const) {
    
    const ui = await $.ui.mount({ plugin: 'master-web', surface, component: 'AbovePrompt', props: {} as never })
    const texto = JSON.stringify(await ui.find({ type: 'Text' }))
    expect(texto).toContain('fase')
    expect(texto).toContain('2 graves')
    await ui.unmount()
  }
})

// ── Catálogo: comandos /mw-, panel, goal y loop ──
function motor(on: any) {
  const registrados: string[] = []
  const enviados: string[] = []
  const corridos: { command: string; args: string }[] = []
  on('command.register', (_: unknown, e: { name: string }) => { registrados.push(e.name); return { value: { command: e.name } } })
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_: unknown, e: { cwd: string }) => ({ cwd: e.cwd }))
  on('prompt.submit', (_: unknown, e: { text: string }) => { enviados.push(e.text); return { text: e.text } })
  on('command.run', (_: unknown, e: { command: string; args: string }) => { corridos.push(e); return { text: 'ok' } })
  disco(on, null)
  const reloj = mock.clock(on)
  return { registrados, enviados, corridos, reloj }
}
const correr = ($: any, command: string, args = '') =>
  $.command.run({ command, args, presentation: { layout: 'main', columns: 100 } })

test('registra el catálogo, los generales y un atajo por pieza', async ($, on) => {
  const m = motor(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  for (const n of ['mw-catalogo', 'mw-estilo', 'mw-efecto', 'mw-goal', 'mw-loop', 'mw-giro360', 'mw-editorial', 'mw-formulario-amable']) {
    expect(m.registrados).toContain(n)
  }
  expect(m.registrados.length).toBeGreaterThan(40)
})

test('un atajo envía su prompt con el detalle', async ($, on) => {
  const m = motor(on)
  const r = await correr($, 'mw-giro360', 'una cafetera italiana')
  expect(String(r.text)).toContain('Producto que se gira')
  await m.reloj.advance(100)
  expect(m.enviados.length).toBe(1)
  expect(m.enviados[0]).toContain('giro360')
  expect(m.enviados[0]).toContain('una cafetera italiana')
})

test('/mw-efecto con nombre desconocido lista las opciones y no envía nada', async ($, on) => {
  const m = motor(on)
  const r = await correr($, 'mw-efecto', 'volar-por-el-espacio')
  expect(String(r.text)).toContain('No encontré')
  expect(String(r.text)).toContain('/mw-giro360')
  expect(String(r.text)).not.toContain('/mw-editorial')
  expect(m.enviados.length).toBe(0)
})

test('/mw-estilo encuentra por id y pasa el resto como detalle', async ($, on) => {
  const m = motor(on)
  await correr($, 'mw-estilo', 'editorial restaurante de mariscos')
  await m.reloj.advance(100)
  expect(m.enviados[0]).toContain('Editorial de revista')
  expect(m.enviados[0]).toContain('restaurante de mariscos')
})

test('/mw-goal y /mw-loop lanzan /goal y /loop', async ($, on) => {
  const m = motor(on)
  await correr($, 'mw-goal')
  await correr($, 'mw-loop')
  await m.reloj.advance(100)
  expect(m.corridos.map(c => c.command)).toEqual(['goal', 'loop'])
  expect(m.corridos[0].args).toContain('0 graves')
})

test('el panel muestra las familias y despliega una', async ($, on) => {
  motor(on)
  const PANEL = {
    plugin: 'master-web', component: 'Pane', requestId: 'master-web-catalogo',
    props: { title: 'Catálogo Master Web', isFocused: true, bodyColumns: 60, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
  } as const
  const ui = await $.ui.mount({ ...PANEL, surface: 'desktop' })
  expect(await ui.find({ key: 'f-producto' })).toBeTruthy()
  expect(await ui.find({ key: 'p-giro360' })).toBeFalsy()
  await ui.press({ key: 'f-producto' })
  expect(await ui.find({ key: 'p-giro360' })).toBeTruthy()
  await ui.unmount()
})

// ── Módulos de negocio: tienda, pagos, SEO, AEO, CRO, fotos ──
test('registra los módulos de negocio', async ($, on) => {
  const m = motor(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  for (const n of ['mw-tienda', 'mw-pagos', 'mw-seo', 'mw-aeo', 'mw-cro', 'mw-fotos']) expect(m.registrados).toContain(n)
})

test('/mw-tienda envía el prompt del módulo con el detalle', async ($, on) => {
  const m = motor(on)
  const r = await correr($, 'mw-tienda', '40 productos y cobro por Nequi')
  expect(String(r.text)).toContain('Tienda virtual')
  await m.reloj.advance(100)
  expect(m.enviados.length).toBe(1)
  expect(m.enviados[0]).toContain('tienda.py')
  expect(m.enviados[0]).toContain('40 productos y cobro por Nequi')
  expect(m.enviados[0]).toContain('POR CONFIRMAR')
})

test('/mw-aeo y /mw-fotos usan sus guías', async ($, on) => {
  const m = motor(on)
  await correr($, 'mw-aeo')
  await correr($, 'mw-fotos', 'fotos del local')
  await m.reloj.advance(100)
  expect(m.enviados[0]).toContain('references/aeo.md')
  expect(m.enviados[1]).toContain('fotos.py')
  expect(m.enviados[1]).toContain('Nunca cambies el producto')
})

test('/mw-catalogo lista también los módulos de negocio', async ($, on) => {
  motor(on)
  const r = await correr($, 'mw-catalogo')
  expect(String(r.text)).toContain('Para tu negocio')
  expect(String(r.text)).toContain('/mw-pagos')
})
