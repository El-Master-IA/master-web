import { expect, test } from 'claude-code/testing'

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
