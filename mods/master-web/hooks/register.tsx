import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Estado } from '../types'

// master-web · mod compañero de la skill.
// 1) Cuando hay una web en curso (.master-web/estado.json), recuerda las reglas duras en el prompt.
// 2) Banda sobre el prompt con la fase, la auditoría y la URL publicada.
// 3) Bloquea el deploy a producción si la última auditoría tiene fallos graves o no existe.

const ESTADO = '.master-web/estado.json'
const estado = atom({ plugin: 'master-web', key: 'estado' } as const, null)
const oculto = atom({ plugin: 'master-web', key: 'oculto' } as const, false)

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
        <Button key="ocultar" label="Ocultar" onPress={() => update($, oculto, () => true)} />
      </Box>
    )
  })
}
