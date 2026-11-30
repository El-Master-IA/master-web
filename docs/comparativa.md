# Master Web frente a claude-webkit (Tododeia)

Comparación hecha el 30-nov-2026 leyendo el código de claude-webkit (MIT) y midiendo Master Web en la
prueba real de [prueba-taller-la-cadena.md](prueba-taller-la-cadena.md). Solo hechos verificables.

| Tema | claude-webkit | Master Web |
|---|---|---|
| Qué carga | 21 skills siempre, con una tabla de precedencia de 78 líneas para resolver choques | 1 skill y 8 agentes; `arma_equipo.py` crea solo los que pide la web (prueba sin referente: 7; con referente y textos del cliente: 5; mínimo: 4) |
| Stack | Siempre Next.js 16 + Tailwind + shadcn (npm install y build) | Estática por defecto (sin build, 425 KB en la prueba); Next.js exportado solo si hay varias páginas o lógica |
| Paralelismo | Secuencial por fases | Olas: los agentes sin dependencia se lanzan en un mismo mensaje (copy ∥ piezas; referente ∥ investigación) |
| Referentes | `web-reader` extrae texto; no mide estilo ni guarda tokens | `mw-referentes` captura a 375/768/1280, mide paleta, tipografía, retícula, ritmo y curvas, y deja una ficha JSON con `tomar` / `no_tomar` |
| Sin referente | Cuestionario de 4 rondas | `mw-investigador` mira la competencia real y escribe "lo que todos hacen igual" y "el espacio libre" |
| Piezas gráficas | No genera; pide fotos o usa placeholders | Magnific o Higgsfield por MCP, revisadas una a una, optimizadas a WebP; og:image con texto compuesto (no generado) |
| Movimiento | 8 skills de motion que se solapan | Un sistema (`motion.css` 3 KB + `revela.js` 1 KB) con curvas y duraciones de Master Motion y la lista de tells AI-01…AI-54 |
| Calidad objetiva | Checklists para marcar a mano | `audita_web.py`: 30+ comprobaciones automáticas, código 1 con graves |
| Calidad percibida | Revisión de motion por skill | Crítico independiente (otro agente, Opus) con rúbrica y umbral fijado antes de mirar; bucle de máximo 3 vueltas. Prueba: 3,8 → 4,1 |
| Capturas | 3 anchos, sin revisión sistemática | 375/768/1280 exactos (iframe para 375), con movimiento reducido para ver todo |
| Deploy | Endpoint no documentado; un 401/403 lo da por listo; timeout no falla | CLI de Vercel con la sesión del dueño; siempre `--target=preview` salvo `--prod`; verifica título (también en previews protegidos con `vercel curl`) |
| Seguridad del deploy | Sin freno | Producción exige auditoría en 0 graves y la misma huella sha256 de la carpeta; el mod bloquea `--prod`, `--target production`, `promote`, `alias`, `rollback` |
| Honestidad del contenido | Reglas de copy | Nada inventado: `[POR CONFIRMAR]` sale en la entrega; la auditoría marca frases de plantilla, cifras y premios sin fuente |
| Para no parar a medias | — | `/goal` con condición medible y `/loop` para el bucle de crítica |
| Pruebas | — | 13 pruebas de scripts (`python -m unittest discover tests`) + 5 del mod con el motor de Claude Code (`claude plugin test mods/master-web`) |

## Tiempos medidos en la prueba (agentes)
investigador 69 s · copy 60 s y piezas 84 s en paralelo · constructor 295 s · motion 61 s · crítico 214 s ·
corrección 236 s · crítico 230 s · deploy y verificación < 1 min. Unos 20 minutos de agentes de punta a
punta, con 3 pausas humanas posibles (arranque, concepto, producción).

## Lo que webkit hace y Master Web no
- Cuestionario guiado en inglés y español: Master Web trabaja en español y pregunta en un solo mensaje.
- Despliegue sin ninguna cuenta como camino principal: aquí es opcional (`--sin-cuenta`) y solo con autorización.
