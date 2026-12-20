"""Prepara una copia para GitHub conservando código, documentación y evidencias."""
from pathlib import Path
import argparse
import json
import os
import re
import shutil

SUPPORT = Path(__file__).resolve().parent.parent
PROJECT = Path(os.environ.get('EFT_PROYECTO_DIR', str(SUPPORT.parent / 'semana 9'))).resolve()
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--destino', type=Path, default=SUPPORT / 'entrega/lecturas-para-todos-eft-github')
args = parser.parse_args()
target = args.destino.resolve()
if target.exists():
    raise SystemExit('El destino ya existe. Se conserva intacto; elige otra carpeta con --destino.')
summary = json.loads((PROJECT / 'evidencias/resumen.json').read_text())
if not summary.get('ok'):
    raise SystemExit('Primero genera evidencias correctas con npm run evidencias.')

excluded = {'.DS_Store', '.git', '.venv', '.vite', '__pycache__', 'node_modules', 'modernize', 'tmp', 'archivo', 'dist', 'entrega', 'test-results', 'playwright-report'}
def ignore(folder, names):
    return [name for name in names if name in excluded or name.startswith('.env') or name.endswith(('.pyc', '.log'))]

# Una lista explícita evita incorporar otras semanas o material privado del equipo.
target.mkdir(parents=True)
project = target / 'semana 9'
support = target / 'semana 9 - material de apoyo'
project.mkdir()
support.mkdir()
for name in ['src', 'public', 'tests', 'cypress', 'scripts', 'evidencias', 'coverage', 'coverage-e2e', '.vscode']:
    shutil.copytree(PROJECT / name, project / name, ignore=ignore)
for source in PROJECT.iterdir():
    if source.is_file() and re.search(r'(\.(json|js|cjs|html)|^\.gitignore)$', source.name):
        shutil.copy2(source, project / source.name)
for name in ['README.md', 'requirements-docs.txt', 'docs', 'scripts']:
    source = SUPPORT / name
    if source.is_dir():
        shutil.copytree(source, support / name, ignore=ignore)
    else:
        shutil.copy2(source, support / name)

shutil.copy2(SUPPORT / 'docs/README_GITHUB.md', target / 'README.md')
shutil.copy2(PROJECT / '.gitignore', target / '.gitignore')
(target / '.gitattributes').write_text('''* text=auto
*.js text eol=lf
*.jsx text eol=lf
*.mjs text eol=lf
*.cjs text eol=lf
*.json text eol=lf
*.md text eol=lf
*.txt text eol=lf
*.yml text eol=lf
*.py text eol=lf
*.png binary
*.jpg binary
*.jpeg binary
*.webp binary
*.pdf binary
*.ttf binary
''')

# GitHub solo descubre los workflows en la raíz del repositorio.
workflow = (PROJECT / '.github/workflows/verify.yml').read_text()
assert '    runs-on: ubuntu-latest\n' in workflow
workflow = workflow.replace('    runs-on: ubuntu-latest\n', '''    runs-on: ubuntu-latest
    timeout-minutes: 20
    defaults:
      run:
        working-directory: "semana 9"
''', 1)
workflow = workflow.replace('          cache: npm\n', '          cache: npm\n          cache-dependency-path: "semana 9/package-lock.json"\n', 1)
workflow = workflow.replace('      - run: npm run test:navegadores\n', '      - run: npm run test:navegadores\n      - run: node scripts/generar-evidencias.mjs --solo-informe\n', 1)
workflow = workflow.replace('            coverage\n            coverage-e2e\n            evidencias\n', '            semana 9/coverage\n            semana 9/coverage-e2e\n            semana 9/evidencias\n')
workflow_path = target / '.github/workflows/verify.yml'
workflow_path.parent.mkdir(parents=True)
workflow_path.write_text(workflow)

files = [p for p in target.rglob('*') if p.is_file()]
for file in files:
    if file.stat().st_size >= 50 * 1024 * 1024:
        raise SystemExit(f'Revisa el tamaño antes de subir: {file.relative_to(target)}')
    if any(part in excluded for part in file.relative_to(target).parts):
        raise SystemExit(f'Archivo no previsto: {file.relative_to(target)}')
print(f'Copia preparada: {target}')
print(f'{len(files)} archivos; {sum(p.stat().st_size for p in files) / 1024 / 1024:.1f} MB. Evidencias incluidas.')
print('El repositorio remoto se conecta después de crear y revisar el commit local.')
