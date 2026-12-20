"""Genera el documento adicional desde capturas y resultados reales.
Instalación opcional: pip install -r requirements-docs.txt
"""
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
import json
import os
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader

ROOT = Path(__file__).resolve().parent.parent
PROJECT_ROOT = Path(os.environ.get('EFT_PROYECTO_DIR', str(ROOT.parent / 'semana 9'))).resolve()
EVIDENCE_ROOT = PROJECT_ROOT / 'evidencias'
summary = json.loads((EVIDENCE_ROOT / 'resumen.json').read_text())
if not summary['ok']:
    raise SystemExit('Regenera evidencias correctas antes del documento.')
output = EVIDENCE_ROOT / 'Cristian_Nahuas_PFY2202_EFT_Capturas.pdf'
width, height = landscape(A4)
navy = HexColor('#112d43')
gray = HexColor('#647181')
figures = [
    ('Inicio: una entrada clara al catálogo', 'documento-inicio.png',
     'Explorar catálogo y elegir un género inician consultas reales de la colección.'),
    ('Catálogo: búsqueda y disponibilidad', 'documento-catalogo.png',
     'Búsqueda aplicada a toda la colección antes del límite de diez libros por género.'),
    ('Libro: datos y copias coherentes', 'documento-libro-escritorio.png',
     'Orgullo y prejuicio: una copia disponible, dos prestadas y tres copias en total.'),
    ('Usuario: préstamos activos y fechas', 'documento-prestamos.png',
     'Camila Rojas tiene tres préstamos activos, con fecha de préstamo y devolución prevista.'),
    ('Historial: devolución efectiva', 'documento-devueltos.png',
     'Jane Eyre fue devuelto. Su fecha efectiva se distingue del plazo y no resta disponibilidad.'),
    ('Consulta adaptable en móvil', 'documento-libro-movil.png',
     'Detalle de datos y copias en móvil de 390 px. La revisión comprueba ausencia de desbordamiento.'),
]
for _, filename, _ in figures:
    if not (EVIDENCE_ROOT / 'capturas' / filename).exists():
        raise SystemExit(f'Falta {filename}: ejecuta npm run test:navegadores.')
pdf = canvas.Canvas(str(output), pagesize=(width, height))
pdf.setTitle('Lecturas para Todos - Evidencias EFT PFY2202')
pdf.setAuthor('Cristián Nahuas')
pdf.setSubject('Aplicación React, integraciones mock y pruebas de la biblioteca')


def frame(page, title, subtitle):
    pdf.setFillColor(navy)
    pdf.setFont('Helvetica-Bold', 9)
    pdf.drawString(42, height - 35, 'PFY2202 / EVALUACIÓN FINAL TRANSVERSAL / SEMANA 9')
    pdf.setFont('Helvetica-Bold', 22)
    pdf.drawString(42, height - 72, title)
    pdf.setFillColor(gray)
    pdf.setFont('Helvetica', 10)
    pdf.drawString(42, height - 95, subtitle)
    pdf.setStrokeColor(HexColor('#dce3e6'))
    pdf.line(42, 39, width - 42, 39)
    pdf.setFont('Helvetica', 8)
    pdf.drawString(42, 24, 'Cristián Nahuas | Lecturas para Todos')
    pdf.drawRightString(width - 42, 24, f'{page} / {len(figures) + 1}')


date = datetime.fromisoformat(summary['date'].replace('Z', '+00:00')).astimezone(ZoneInfo('America/Santiago'))
frame(1, 'Lecturas para Todos', 'Documento adicional de capturas y verificaciones del sistema en funcionamiento')
pdf.setFillColor(navy)
pdf.setFont('Helvetica-Bold', 13)
pdf.drawString(42, height - 140, 'Una biblioteca de consulta, de principio a fin')
pdf.setFont('Helvetica', 11)
for i, line in enumerate([
    'Catálogo por género, título, autor o ISBN; máximo diez libros por género.',
    'Fichas de libros con copias disponibles, prestadas y prestatarios actuales.',
    'Usuarios con préstamos activos, plazos y devoluciones efectivas.',
    'React Router, React Redux y Tailwind; consultas REST y GraphQL con MSW.',
]):
    pdf.drawString(42, height - 166 - i * 22, line)
pdf.setFont('Helvetica-Bold', 13)
pdf.drawString(42, 302, 'Resultados de la verificación principal')
pdf.setFont('Helvetica', 10)
pdf.setFillColor(gray)
pdf.drawString(42, 281, f'Ejecución: {date:%d-%m-%Y %H:%M} (Chile). Formato y ESLint correctos.')
pdf.setFillColor(navy)
pdf.drawString(42, 258, f'Jest/RTL: {summary["jest"]["passed"]}/{summary["jest"]["tests"]} pruebas aprobadas. Cypress: {sum(run["passed"] for run in summary["cypress"])} recorridos aprobados.')
cols = [42, 205, 405]
pdf.setFont('Helvetica-Bold', 10)
for x, label in zip(cols, ['Métrica de código', 'Jest / RTL', 'Cypress E2E']):
    pdf.drawString(x, 225, label)
pdf.setFont('Helvetica', 10)
for i, (key, label) in enumerate([('statements', 'Sentencias'), ('branches', 'Ramas'), ('functions', 'Funciones'), ('lines', 'Líneas')]):
    y = 202 - i * 21
    pdf.drawString(cols[0], y, label)
    pdf.drawString(cols[1], y, str(summary['coverage'][key]['pct']) + '%')
    pdf.drawString(cols[2], y, str(summary['e2eCoverage'][key]['pct']) + '%')
pdf.setFont('Helvetica', 9)
pdf.setFillColor(gray)
pdf.drawString(42, 96, 'Los informes de Jest y E2E se miden por separado. Las capturas siguientes proceden de la aplicación ejecutada.')
pdf.drawString(42, 78, 'Fuentes de verificación: evidencias/resumen.json, logs, capturas y reportes de cobertura incluidos en el proyecto.')
pdf.drawString(42, 60, 'La grabación personal en Kaltura y la publicación del repositorio público son pasos externos pendientes.')
pdf.showPage()
for page, (title, filename, caption) in enumerate(figures, start=2):
    frame(page, title, 'Captura original de Chromium; sin alterar el contenido de la aplicación')
    image = ImageReader(str(EVIDENCE_ROOT / 'capturas' / filename))
    iw, ih = image.getSize()
    scale = min((width - 84) / iw, (height - 176) / ih)
    w, h = iw * scale, ih * scale
    pdf.drawImage(image, (width - w) / 2, 65 + (height - 176 - h) / 2,
                  width=w, height=h, preserveAspectRatio=True, mask='auto')
    pdf.setFillColor(gray)
    pdf.setFont('Helvetica', 8)
    pdf.drawString(42, 48, caption)
    pdf.showPage()
pdf.save()
print(output)
