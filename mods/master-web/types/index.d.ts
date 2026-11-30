export type Estado = {
  fase: number
  nombre: string
  negocio?: string
  modo?: string
  auditoria?: { graves: number; avisos: number; fecha?: string }
  url?: string
}

declare module 'claude-code' {
  interface PluginState {
    'master-web': { estado: Estado | null; oculto: boolean; abierta: string | null }
  }
}
