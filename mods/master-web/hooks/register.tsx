import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Estado } from '../types'
import { CATALOGO, type Pieza } from './catalogo'
import { MODULOS, promptModulo, type Modulo } from './modulos'

// master-web · mod compañero de la skill.
// 1) Cuando hay una web en curso (.master-web/estado.json), recuerda las reglas duras en el prompt.
// 2) Banda sobre el prompt con la fase, la auditoría y la URL publicada.
// 3) Bloquea el deploy a producción si la última auditoría tiene fallos graves o no existe.

const ESTADO = '.master-web/estado.json'
const estado = atom({ plugin: 'master-web', key: 'estado' } as const, null)
const oculto = atom({ plugin: 'master-web', key: 'oculto' } as const, false)
const abierta = atom({ plugin: 'master-web', key: 'abierta' } as const, null)  // familia desplegada en el panel

// ── Catálogo: comandos /mw-, panel, goal y loop ─────────────────────────────────────────────
const PANEL = 'master-web-catalogo'
const TITULO = 'Catálogo Master Web'
const META_GOAL = 'la web pasa python <skill>/scripts/audita_web.py con 0 graves, el agente mw-critico da promedio de 4 o más y hay una URL de preview de Vercel verificada'
const META_LOOP = 'corre mw-critico sobre la web; si no pasa, pásale sus 5 peores momentos a mw-constructor, vuelve a auditar con audita_web.py y repite. Para al pasar o en la 3.ª vuelta.'
const ESTILOS = CATALOGO.piezas.filter(p => p.familia === 'estilos')
const EFECTOS = CATALOGO.piezas.filter(p => p.familia !== 'estilos')

const norma = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
/** Busca por id exacto, por id con prefijo mw- o por nombre; separa la pieza del resto de lo escrito. */
export function buscar(lista: Pieza[], texto: string): { pieza: Pieza | null; resto: string } {
  const limpio = texto.trim()
  if (!limpio) return { pieza: null, resto: '' }
  const [primera, ...demas] = limpio.split(/\s+/)
  const clave = norma(primera ?? '').replace(/^mw-/, '')
  const exacta = lista.find(p => p.id === clave)
  if (exacta) return { pieza: exacta, resto: demas.join(' ') }
  const todo = norma(limpio)
  const porNombre = lista.find(p => todo.startsWith(norma(p.nombre)) || norma(p.nombre).startsWith(clave) || p.id.startsWith(clave))
  if (porNombre) return { pieza: porNombre, resto: demas.join(' ') }
  return { pieza: null, resto: limpio }
}

/** El prompt que recibe Claude al correr una pieza. */
export function promptDe(p: Pieza, detalle: string): string {
  const fam = CATALOGO.familias.find(f => f.id === p.familia)?.nombre ?? p.familia
  return [
    `Usa la skill master-web. Pieza del catálogo: «${p.nombre}» (${fam}, /${p.comando}, estado: ${p.estado}).`,
    `Demo de referencia en el repo de Master Web: ${p.demo}.`,
    '',
    p.prompt,
    detalle ? `\nDetalle para esta web: ${detalle}` : '',
    '\nSi no hay una web de Master Web en curso en esta carpeta, pregúntame primero a qué web se aplica.',
  ].join('\n').trim()
}

export function listado(lista: Pieza[] = CATALOGO.piezas): string {
  return CATALOGO.familias
    .map(f => {
      const ps = lista.filter(p => p.familia === f.id)
      if (!ps.length) return ''
      return `${f.nombre}\n` + ps.map(p => `  /${p.comando.padEnd(24)} ${p.nombre} · ${p.cuando}`).join('\n')
    })
    .filter(Boolean)
    .join('\n\n')
}

async function correrPieza($: EngineInterface, p: Pieza, detalle: string) {
  // Desde command.run no se puede enviar un prompt (esperaría el turno que el hook retiene): se difiere un instante.
  $.clock.after(30, () => void $.prompt.submit({ text: promptDe(p, detalle), asUser: true }).catch(() => undefined))
  return { text: `Master Web · ${p.nombre}: enviado a Claude${detalle ? ` (${detalle})` : ''}.` }
}

async function correrModulo($: EngineInterface, m: Modulo, detalle: string) {
  $.clock.after(30, () => void $.prompt.submit({ text: promptModulo(m, detalle), asUser: true }).catch(() => undefined))
  return { text: `Master Web · ${m.nombre}: enviado a Claude${detalle ? ` (${detalle})` : ''}.` }
}

const FASES = ['Brief', 'Referente', 'Concepto', 'Dirección de arte', 'Piezas gráficas', 'Construcción', 'Auditoría y crítica', 'Publicación']

const REGLAS = `# Master Web (mod): hay una web en curso en este proyecto
- Fuente de verdad: DESIGN.md y .master-web/estado.json. Avanza la fase con scripts/estado.py, no a mano.
- Nunca inventes reseñas, cifras, premios, precios ni fotos de clientes: [POR CONFIRMAR].
- Solo arma los agentes que el brief necesita (scripts/arma_equipo.py) y lánzalos en paralelo cuando no dependan entre sí.
- Constructor y crítico son agentes distintos. No entregues con graves en scripts/audita_web.py.
- Producción en Vercel solo con OK explícito del dueño; el mod bloquea --prod si la auditoría tiene graves.`

// Todo lo que puede tocar producción: --prod, --target production, promote, alias, rollback, redeploy.
// Falla cerrado: cualquier mención de vercel o despliega.py junto a una señal de producción, en cualquier
// parte del comando (bash -c, env, sudo, py, subshells, saltos de línea incluidos), cuenta como deploy.
// Única excepción: el texto de un mensaje de commit/PR (-m, --message, --body, --title, -b, -t entre comillas).
// Sin excepciones por texto: se revisa el comando completo (falsos positivos aceptados; para PRs y commits
// que hablen del deploy usa --body-file / -F con un archivo). La API cruda de Vercel cuenta siempre como producción.
const MENCIONA = /\b(vercel(\.cmd|\.exe)?|vc(\.cmd|\.exe)?|despliega\.py)\b/i
const API_CRUDA = /api\.vercel\.com|VERCEL_TOKEN/i
// Deliberadamente amplio (falla cerrado): cualquier "prod" (--prod, production, $'prod'…) o los verbos de alias.
// Es una barrera local de conveniencia; el control real son los permisos de la cuenta de Vercel.
const A_PROD = /(prod|promote|alias|rollback|redeploy|primer-despliegue)/i  // --primer-despliegue también sale en producción
// Una expansión usada como comando ($V, ${V}, $(…), `…`) no se puede resolver: con señal de producción, frena.
const EXPANSION = /[$`]/  // cualquier $ o backtick es una expansión que no se resuelve: con señal de prod, frena
const tocaProduccion = (cmd: string) => {
  // ver"cel" y v\ercel cuentan como vercel; $ pasa a separador para que $'vercel' tampoco se esconda.
  const plano = cmd.replace(/[\\'"`]/g, '').replace(/\$/g, ' ')
  if (API_CRUDA.test(plano)) return true
  if (!A_PROD.test(plano)) return false
  return MENCIONA.test(plano) || EXPANSION.test(cmd)
}

async function leerEstado($: EngineInterface): Promise<Estado | null> {
  try {
    if (!(await $.fs.exists(ESTADO))) return null
    return JSON.parse(await $.fs.read(ESTADO)) as Estado
  } catch {
    return null
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const r = await next(e)
    const fijos = [
      { name: 'mw-catalogo', description: 'Master Web: abre el panel con todos los estilos y efectos' },
      { name: 'mw-estilo', description: 'Master Web: aplica un estilo del catálogo', argumentHint: '<estilo> [detalle]' },
      { name: 'mw-efecto', description: 'Master Web: agrega un efecto del catálogo', argumentHint: '<efecto> [dónde o sobre qué]' },
      { name: 'mw-goal', description: 'Master Web: /goal hasta 0 graves, crítico ≥ 4 y preview verificado', argumentHint: '[meta extra]' },
      { name: 'mw-loop', description: 'Master Web: /loop crítico → constructor, máximo 3 vueltas', argumentHint: '[instrucción extra]' },
    ]
    for (const c of fijos) await $.command.register(c).catch(() => undefined)
    for (const m of MODULOS) await $.command.register({ name: m.comando, description: m.descripcion.slice(0, 120), argumentHint: m.argumentHint }).catch(() => undefined)
    for (const p of CATALOGO.piezas) {
      const tipo = p.familia === 'estilos' ? 'Estilo' : 'Efecto'
      await $.command.register({ name: p.comando, description: `${tipo} · ${p.nombre}: ${p.cuando}`.slice(0, 120), argumentHint: '[detalle]' }).catch(() => undefined)
    }
    await update($, estado, () => null)
    const leido = await leerEstado($)
    await update($, estado, () => leido)
    return r
  })

  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    const leido = await leerEstado($)
    await update($, estado, () => leido)
    return r
  })

  on('command.run', async ($, e, next) => {
    const cmd = e.command
    if (!cmd.startsWith('mw-')) return next(e)
    if (cmd === 'mw-catalogo') {
      await $.ui.open({ id: PANEL, title: TITULO }).catch(() => undefined)
      const negocio = MODULOS.map(m => `  /${m.comando.padEnd(24)} ${m.nombre}`).join('\n')
      return { text: `${TITULO} · ${CATALOGO.piezas.length} piezas (panel abierto)\n\nPara tu negocio\n${negocio}\n\n${listado()}\n\nDemos vivas en demos/index.html del repo.`, isTextDisplayOnly: true as const }
    }
    if (cmd === 'mw-estilo' || cmd === 'mw-efecto') {
      const lista = cmd === 'mw-estilo' ? ESTILOS : EFECTOS
      const { pieza, resto } = buscar(lista, e.args)
      if (!pieza) {
        const que = e.args.trim() ? `No encontré «${e.args.trim()}». ` : ''
        return { text: `${que}Opciones de /${cmd}:\n\n${listado(lista)}`, isTextDisplayOnly: true as const }
      }
      return correrPieza($, pieza, resto)
    }
    if (cmd === 'mw-goal') {
      const args = [META_GOAL, e.args.trim()].filter(Boolean).join('; ')
      $.clock.after(30, () => void $.command.run({ command: 'goal', args }).catch(() => undefined))
      return { text: `Master Web · /goal ${args}` }
    }
    if (cmd === 'mw-loop') {
      const args = [META_LOOP, e.args.trim()].filter(Boolean).join(' ')
      $.clock.after(30, () => void $.command.run({ command: 'loop', args }).catch(() => undefined))
      return { text: `Master Web · /loop ${args}` }
    }
    const modulo = MODULOS.find(m => m.comando === cmd)
    if (modulo) return correrModulo($, modulo, e.args.trim())
    const pieza = CATALOGO.piezas.find(p => p.comando === cmd)
    if (!pieza) return next(e)
    return correrPieza($, pieza, e.args.trim())
  })

  on('ui.render', { component: 'Pane', requestId: PANEL }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const fam = await read($, abierta)
    return (
      <Box flexDirection="column">
        <Text dimColor>{CATALOGO.piezas.length} piezas · toca una familia y luego la pieza para enviarla a Claude</Text>
        <Text>Para tu negocio</Text>
        {MODULOS.map(m => (
          <Button key={`m-${m.comando}`} label={`/${m.comando} · ${m.nombre}`} onPress={() => void correrModulo($, m, '')} />
        ))}
        <Text>Estilos y efectos</Text>
        {CATALOGO.familias.map(f => {
          const ps = CATALOGO.piezas.filter(p => p.familia === f.id)
          const va = fam === f.id
          return (
            <Box key={f.id} flexDirection="column">
              <Button key={`f-${f.id}`} label={`${va ? '▾' : '▸'} ${f.nombre} (${ps.length})`} onPress={() => update($, abierta, a => (a === f.id ? null : f.id))} />
              {va && <Text dimColor>{f.descripcion}</Text>}
              {va && ps.map(p => (
                <Box key={p.id} flexDirection="column">
                  <Button key={`p-${p.id}`} label={`/${p.comando} · ${p.nombre}`} onPress={() => void correrPieza($, p, '')} />
                  <Text dimColor>{`   ${p.cuando}`}</Text>
                </Box>
              ))}
            </Box>
          )
        })}
      </Box>
    )
  })

  on('prompt.compose', async ($, e, next) => {
    const r = await next(e)
    if (!(await $.fs.exists(ESTADO).catch(() => false))) return r
    return { sections: [...r.sections, { id: 'master-web:reglas', text: REGLAS, scope: 'session' as const }] }
  })

  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    if (!tocaProduccion(e.command)) return next(e)
    // Sin rastro de Master Web en este proyecto (ni .master-web/ ni estado), el mod no interviene.
    // Con la carpeta pero sin estado, cuenta como "sin auditoría" y bloquea (falla cerrado).
    const marca = await $.fs.exists('.master-web').catch(() => true)
    if (!marca && !(await $.fs.exists(ESTADO).catch(() => true))) return next(e)
    const est = await leerEstado($)
    const aud = est?.auditoria
    if (!aud) {
      return { deny: 'master-web: no hay auditoría registrada. Corre scripts/audita_web.py <carpeta> antes de publicar en producción.' }
    }
    if (typeof aud.graves !== 'number' || aud.graves !== 0) {
      return { deny: `master-web: la última auditoría no está en 0 graves (${String(aud.graves)}). Corrígelos y vuelve a auditar antes de producción.` }
    }
    return next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: 'master-web: falló la revisión previa al deploy; vuelve a intentarlo.' }))

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    let est = await read($, estado)
    if (est === null) est = await leerEstado($)  // dibujar es puro: se lee, no se guarda
    if (e.props.hasSurvey || est === null || (await read($, oculto))) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const total = FASES.length
    const aud = est.auditoria
    const audTxt = aud ? (aud.graves > 0 ? ` · auditoría: ${aud.graves} graves` : ` · auditoría: 0 graves, ${aud.avisos} avisos`) : ''
    return (
      <Box>
        <Text dimColor>
          Master Web{est.negocio ? ` · ${est.negocio}` : ''} · fase {est.fase}/{total} {est.nombre}
          {est.modo ? ` · ${est.modo}` : ''}
          {audTxt}
          {est.url ? ` · ${est.url}` : ''}{' '}
        </Text>
        <Button key="catalogo" label="Catálogo" onPress={() => void $.ui.open({ id: PANEL, title: TITULO })} />
        <Button key="ocultar" label="Ocultar" onPress={() => update($, oculto, () => true)} />
      </Box>
    )
  })
}
