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
            self.assertEqual(agentes, ["mw-constructor", "mw-critico", "mw-investigador", "mw-motion", "mw-seo-cro"])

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


PRODUCTOS = """id,nombre,categoria,precio,precio_antes,descripcion,imagen,alt,stock,variantes,link_pago,destacado
frenos,Ajuste de frenos,Servicios,45000,,Revisamos pastillas y cables y dejamos el frenado parejo el mismo dia.,img/a.png,Freno de disco ajustado,,,,si
kit,Kit de transmision,Repuestos,"320.000",360000,Cadena y pinon nuevos instalados con limpieza incluida para tu bici.,img/a.png,Transmision limpia,3,8 vel|11 vel,https://checkout.example/kit,
full,Mantenimiento completo,Servicios,[POR CONFIRMAR],,,,,,,,
"""


def web_base(d):
    import shutil
    web = Path(d) / "web"
    shutil.copytree(SKILL / "ejemplo" / "bueno", web)
    (web / "img").mkdir()
    from PIL import Image
    Image.new("RGB", (40, 40), (200, 120, 60)).save(web / "img" / "a.png")
    (Path(d) / "p.csv").write_text(PRODUCTOS, encoding="utf-8")
    return web


class Tienda(unittest.TestCase):
    def test_revisar_hoja(self):
        with tempfile.TemporaryDirectory() as d:
            web_base(d)
            prods, probs = __import__("tienda").leer_hoja(Path(d) / "p.csv")
            self.assertEqual([p["id"] for p in prods], ["frenos", "kit", "full"])
            self.assertEqual(prods[1]["precio"], 320000)
            self.assertIsNone(prods[2]["precio"])
            self.assertEqual(prods[1]["variantes"], ["8 vel", "11 vel"])
            self.assertFalse([m for n, m in probs if n == "GRAVE"])

    def test_construye_tienda_sin_graves(self):
        with tempfile.TemporaryDirectory() as d:
            web = web_base(d)
            r = correr(S / "tienda.py", "construir", web, "--productos", Path(d) / "p.csv", "--negocio", "Taller",
                       "--whatsapp", "573001234567", "--pago", "wompi", "--dominio", "https://taller.example")
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            t = web / "tienda"
            for f in ("index.html", "kit/index.html", "carrito/index.html", "gracias/index.html", "politicas/cambios/index.html",
                      "productos.json", "carrito.js", "tienda.css"):
                self.assertTrue((t / f).exists(), f)
            self.assertTrue((web / "api" / "checkout.js").exists())
            self.assertIn("includeFiles", (web / "vercel.json").read_text(encoding="utf-8"))
            ficha = (t / "kit" / "index.html").read_text(encoding="utf-8")
            self.assertIn('"@type": "Product"', ficha)
            self.assertIn('"price": 320000', ficha)
            self.assertNotIn('"price"', (t / "full" / "index.html").read_text(encoding="utf-8"))
            graves = [m for n, m in audita_web.auditar(web) if n == "GRAVE"]
            self.assertEqual(graves, [])

    def test_tienda_sin_politicas_es_grave(self):
        import shutil
        with tempfile.TemporaryDirectory() as d:
            web = web_base(d)
            correr(S / "tienda.py", "construir", web, "--productos", Path(d) / "p.csv", "--negocio", "T", "--whatsapp", "573001234567")
            shutil.rmtree(web / "tienda" / "politicas" / "cambios")
            self.assertTrue(any(n == "GRAVE" and "políticas" in m for n, m in audita_web.auditar(web)))

    def test_link_de_pago_inseguro_es_grave(self):
        with tempfile.TemporaryDirectory() as d:
            web_base(d)
            hoja = Path(d) / "p.csv"
            hoja.write_text(PRODUCTOS.replace("https://checkout.example/kit", "http://inseguro"), encoding="utf-8")
            _, probs = __import__("tienda").leer_hoja(hoja)
            self.assertTrue(any(n == "GRAVE" and "https" in m for n, m in probs))


class SeoAeo(unittest.TestCase):
    def test_sitemap_robots_llms_y_canonical(self):
        with tempfile.TemporaryDirectory() as d:
            web = web_base(d)
            correr(S / "tienda.py", "construir", web, "--productos", Path(d) / "p.csv", "--negocio", "Taller", "--whatsapp", "573001234567")
            r = correr(S / "seo.py", web, "--dominio", "https://taller.example", "--aplicar")
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            mapa = (web / "sitemap.xml").read_text(encoding="utf-8")
            self.assertIn("https://taller.example/tienda/kit/", mapa)
            self.assertNotIn("carrito", mapa)  # noindex
            robots = (web / "robots.txt").read_text(encoding="utf-8")
            self.assertIn("User-agent: GPTBot", robots)
            self.assertIn("Sitemap: https://taller.example/sitemap.xml", robots)
            self.assertTrue((web / "llms.txt").exists())
            self.assertIn('rel="canonical" href="https://taller.example/"', (web / "index.html").read_text(encoding="utf-8"))

    def test_aeo_detecta_preguntas_y_faq(self):
        sys.path.insert(0, str(S))
        import seo
        with tempfile.TemporaryDirectory() as d:
            web = Path(d)
            (web / "index.html").write_text("""<!doctype html><html lang="es"><head><title>Panadería El Horno · Envigado</title></head><body>
<h1>Pan</h1><h2>¿Hacen domicilios?</h2><p>Sí, en Envigado y Sabaneta, de 7 a. m. a 11 a. m.</p>
<h2>¿Cuánto cuesta el pan?</h2><p>Desde $5.000.</p></body></html>""", encoding="utf-8")
            _, res = seo.revisar(web)
            textos = " ".join(m for _, m in res)
            self.assertIn("2 preguntas sin FAQPage", textos)
            self.assertIn("sin LocalBusiness", textos)
            self.assertNotIn("ningún título en forma de pregunta", textos)


class CRO(unittest.TestCase):
    def test_boton_generico_y_sin_accion(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "index.html").write_text('<!doctype html><html lang="es"><head><meta name="viewport" content="x"><title>Una prueba de CRO</title></head>'
                                                '<body><h1>Hola</h1><p>Texto</p><a href="/x">Más información</a></body></html>', encoding="utf-8")
            res = audita_web.auditar(d)
            textos = " ".join(m for _, m in res)
            self.assertIn("no encontré ninguna", textos)
            self.assertIn("más información", textos)


class Fotos(unittest.TestCase):
    def test_endereza_borra_gps_y_recorta(self):
        from PIL import Image
        with tempfile.TemporaryDirectory() as d:
            ent = Path(d) / "in"; ent.mkdir()
            im = Image.new("RGB", (600, 400), (150, 140, 175))
            ex = im.getexif(); ex[0x0112] = 6; ex[0x010F] = "TelefonoX"
            im.save(ent / "Mi Foto.jpg", exif=ex.tobytes())
            r = correr(S / "fotos.py", ent, Path(d) / "out", "--formato", "ficha", "--anchos", "200,300")
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            with Image.open(Path(d) / "out" / "mi-foto-300.webp") as out:
                self.assertEqual(out.size, (300, 300))
                self.assertEqual(dict(out.getexif()), {})
            reg = json.loads((Path(d) / "out" / "fotos.json").read_text(encoding="utf-8"))
            self.assertIn("metadatos borrados (GPS, teléfono, fecha)", reg[0]["operaciones"])



class Pagos(unittest.TestCase):
    def test_probar_las_tres_pasarelas(self):
        import shutil
        if not shutil.which("node"):
            self.skipTest("sin Node.js")
        for pasarela in ("wompi", "mercadopago", "stripe"):
            with tempfile.TemporaryDirectory() as d:
                web = web_base(d)
                correr(S / "tienda.py", "construir", web, "--productos", Path(d) / "p.csv", "--negocio", "T",
                       "--whatsapp", "573001234567", "--pago", pasarela)
                r = correr(S / "pagos.py", "probar", web)
                self.assertEqual(r.returncode, 0, pasarela + " " + r.stdout + r.stderr)
                self.assertIn("rechaza un evento con firma falsa", r.stdout)
                self.assertIn("cobra el real", r.stdout)

    def test_guia_y_revisar(self):
        r = correr(S / "pagos.py", "guia", "wompi")
        self.assertIn("WOMPI_INTEGRITY_SECRET", r.stdout)
        with tempfile.TemporaryDirectory() as d:
            web = web_base(d)
            correr(S / "tienda.py", "construir", web, "--productos", Path(d) / "p.csv", "--negocio", "T", "--whatsapp", "573001234567", "--pago", "wompi")
            (web / "vercel.json").unlink()
            r = correr(S / "pagos.py", "revisar", web)
            self.assertEqual(r.returncode, 1)
            self.assertIn("includeFiles", r.stdout)


if __name__ == "__main__":
    unittest.main()
