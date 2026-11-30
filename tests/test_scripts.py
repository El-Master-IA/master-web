"""Pruebas de los scripts de master-web. Correr desde la raíz: python -m unittest discover tests"""
import json, subprocess, sys, tempfile, unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SKILL = RAIZ / ".claude" / "skills" / "master-web"
S = SKILL / "scripts"
sys.path.insert(0, str(S))

import audita_web, estado, arma_equipo, piezas, onboarding, genera_comandos  # noqa: E402


def correr(*args, cwd=None):
    return subprocess.run([sys.executable, *map(str, args)], capture_output=True, text=True, encoding="utf-8", cwd=cwd)


class Auditoria(unittest.TestCase):
    def test_malo_tiene_graves(self):
        graves = [m for n, m in audita_web.auditar(SKILL / "ejemplo" / "malo") if n == "GRAVE"]
        self.assertGreaterEqual(len(graves), 6)

    def test_bueno_sin_graves(self):
        graves = [m for n, m in audita_web.auditar(SKILL / "ejemplo" / "bueno") if n == "GRAVE"]
        self.assertEqual(graves, [])

    def test_motion_sin_reduced_es_grave(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "index.html").write_text('<html lang="es"><head><meta name="viewport" content="x"><title>Prueba de motion</title>'
                                               '<link rel="stylesheet" href="e.css"></head><body><h1>Hola</h1></body></html>', encoding="utf-8")
            (Path(d) / "e.css").write_text("h1{transition: all 2s ease-in-out}", encoding="utf-8")
            res = audita_web.auditar(d)
            self.assertTrue(any(n == "GRAVE" and "reduced-motion" in m for n, m in res))
            self.assertTrue(any(n == "AVISO" and "transition: all" in m for n, m in res))
            self.assertTrue(any(n == "AVISO" and "curvas literales" in m for n, m in res))

    def test_archivo_inexistente_es_grave(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "index.html").write_text('<html lang="es"><head><meta name="viewport" content="x"><title>Archivo que falta</title></head>'
                                               '<body><h1>Hola</h1><img src="img/no.webp" alt="x" width="1" height="1"></body></html>', encoding="utf-8")
            self.assertTrue(any(n == "GRAVE" and "no existen" in m for n, m in audita_web.auditar(d)))

    def test_guarda_estado(self):
        with tempfile.TemporaryDirectory() as d:
            r = correr(S / "audita_web.py", SKILL / "ejemplo" / "malo", "--raiz", d)
            self.assertEqual(r.returncode, 1)
            self.assertGreater(estado.leer(d)["auditoria"]["graves"], 0)


class Equipo(unittest.TestCase):
    def test_solo_lo_necesario(self):
        with tempfile.TemporaryDirectory() as d:
            r = correr(S / "arma_equipo.py", "--raiz", d, "--web", "w")
            self.assertEqual(r.returncode, 0, r.stderr)
            agentes = sorted(p.stem for p in (Path(d) / ".claude" / "agents").glob("*.md"))
            self.assertEqual(agentes, ["mw-constructor", "mw-critico", "mw-investigador", "mw-motion"])

    def test_con_referente_y_publicar(self):
        with tempfile.TemporaryDirectory() as d:
            correr(S / "arma_equipo.py", "--raiz", d, "--referente", "https://example.com", "--publicar", "--piezas")
            eq = json.loads((Path(d) / ".master-web" / "equipo.json").read_text(encoding="utf-8"))
            nombres = [a["nombre"] for a in eq["agentes"]]
            self.assertIn("mw-referentes", nombres)
            self.assertNotIn("mw-investigador", nombres)
            self.assertEqual(nombres[-1], "mw-desplegador")
            ola_piezas = [o for o in eq["olas"] if "mw-piezas" in o["agentes"]][0]
            self.assertNotIn("mw-constructor", ola_piezas["agentes"])


class Estado(unittest.TestCase):
    def test_fases(self):
        with tempfile.TemporaryDirectory() as d:
            estado.fase(5, d)
            self.assertEqual(estado.leer(d)["nombre"], "Piezas gráficas")
            with self.assertRaises(SystemExit):
                estado.fase(9, d)


class Piezas(unittest.TestCase):
    def test_plan_y_verifica(self):
        with tempfile.TemporaryDirectory() as d:
            _, ps = piezas.plan(d, "Prueba", 2, True, False, {"og"})
            self.assertEqual(len(ps), 7)
            filas, faltan = piezas.verifica(d)
            self.assertEqual(set(faltan), {"hero", "hero-movil", "favicon"})


class Despliegue(unittest.TestCase):
    def test_no_publica_con_graves(self):
        with tempfile.TemporaryDirectory() as d:
            correr(S / "audita_web.py", SKILL / "ejemplo" / "malo", "--raiz", d)
            r = correr(S / "despliega.py", SKILL / "ejemplo" / "malo", "--raiz", d, "--seco")
            self.assertNotEqual(r.returncode, 0)
            self.assertIn("graves", r.stderr + r.stdout)


    def test_no_publica_si_cambio_tras_auditar(self):
        import shutil
        with tempfile.TemporaryDirectory() as d:
            web = Path(d) / "web"
            shutil.copytree(SKILL / "ejemplo" / "bueno", web)
            correr(S / "audita_web.py", web, "--raiz", d)
            ok = correr(S / "despliega.py", web, "--raiz", d, "--seco")
            self.assertEqual(ok.returncode, 0, ok.stderr)
            (web / "index.html").write_text((web / "index.html").read_text(encoding="utf-8") + "<!-- cambio -->", encoding="utf-8")
            r = correr(S / "despliega.py", web, "--raiz", d, "--seco")
            self.assertNotEqual(r.returncode, 0)
            self.assertIn("cambió", r.stderr + r.stdout)


class Onboarding(unittest.TestCase):
    def test_iniciar_resumen_y_brief_con_ficha(self):
        import onboarding
        with tempfile.TemporaryDirectory() as d:
            ins, ficha, creada = onboarding.iniciar(d)
            self.assertTrue(creada and ficha.exists() and (ins / "LEEME.txt").exists())
            (ins / "menu.pdf").write_bytes(b"%PDF-1.4")
            (ins / "logo.png").write_bytes(b"x")
            (ins / "enlaces.txt").write_text("https://ejemplo.com\nnota sin url\n", encoding="utf-8")
            t = ficha.read_text(encoding="utf-8").replace("- **Nombre:**", "- **Nombre:** Café Prueba", 1)
            ficha.write_text(t, encoding="utf-8")
            r = onboarding.resumen(d)
            self.assertEqual(len(r["insumos"]["documentos"]), 1)
            self.assertEqual(len(r["insumos"]["imagenes"]), 1)
            self.assertEqual(r["enlaces"], ["https://ejemplo.com"])
            self.assertEqual(r["campos_llenos"], 1)
            self.assertIn("Colores de marca (hex si los tienes)", r["campos_vacios"])
            # iniciar otra vez no pisa la ficha
            _, _, creada2 = onboarding.iniciar(d)
            self.assertFalse(creada2)
            out = correr(S / "nuevo_brief.py", "--negocio", "Café Prueba", "--ciudad", "X", "--oficio", "café",
                         "--whatsapp", "573000000000", "--out", d, "--ficha", ficha)
            self.assertEqual(out.returncode, 0, out.stderr)
            design = (Path(d) / "DESIGN.md").read_text(encoding="utf-8")
            self.assertIn("## Contexto del negocio (de la ficha)", design)
            self.assertIn("Café Prueba", design)
            self.assertLess(design.index("Contexto del negocio"), design.index("## Referentes / Mercado"))


class Preparar(unittest.TestCase):
    def test_revisar_no_instala_y_da_json(self):
        r = correr(S / "preparar.py", "--revisar", "--json")
        self.assertEqual(r.returncode, 0, r.stderr)
        d = json.loads(r.stdout)
        self.assertEqual(d["instalado"], [])
        for k in ("python", "pillow", "git", "navegador", "ffmpeg", "vercel"):
            self.assertIn(k, d["estado"])
        self.assertTrue(any("Magnific" in f for f in d["falta_persona"]))


class NextExportado(unittest.TestCase):
    """Modo Next.js: `output: 'export'` deja la web en out/; auditoría, huella y deploy deben usar out/."""
    def test_audita_y_publica_out(self):
        import shutil
        sys.path.insert(0, str(S))
        import despliega
        with tempfile.TemporaryDirectory() as d:
            app = Path(d) / "app"
            shutil.copytree(SKILL / "ejemplo" / "bueno", app / "out")
            (app / "package.json").write_text('{"scripts":{"build":"next build"}}', encoding="utf-8")
            self.assertEqual(audita_web.carpeta_publicable(app), app / "out")
            graves = [m for n, m in audita_web.auditar(app) if n == "GRAVE"]
            self.assertEqual(graves, [])
            self.assertEqual(despliega.publicable(app, seco=True), app / "out")
            self.assertEqual(audita_web.huella(app), audita_web.huella(app / "out"))

    def test_next_sin_export_avisa(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "package.json").write_text("{}", encoding="utf-8")
            res = audita_web.auditar(d)
            self.assertTrue(any(n == "GRAVE" and "output: 'export'" in m for n, m in res))


if __name__ == "__main__":
    unittest.main()


class Catalogo(unittest.TestCase):
    def test_catalogo_valido_y_completo(self):
        datos = genera_comandos.cargar()
        self.assertGreaterEqual(len(datos["piezas"]), 40)
        familias = {p["familia"] for p in datos["piezas"]}
        self.assertEqual(familias, {f["id"] for f in datos["familias"]})
        self.assertEqual(len({p["comando"] for p in datos["piezas"]}), len(datos["piezas"]))

    def test_cada_pieza_tiene_demo(self):
        self.assertEqual(genera_comandos.demos_faltantes(genera_comandos.cargar()), [])

    def test_generados_al_dia(self):
        r = correr(S / "genera_comandos.py", "--revisar", cwd=RAIZ)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
