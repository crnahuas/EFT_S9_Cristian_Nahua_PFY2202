"""Genera un HTML autónomo de lectura desde docs/GUION_KALTURA.md. Sin dependencias externas."""
from pathlib import Path
import html
import json
import re

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'docs/GUION_KALTURA.md'
OUTPUT = ROOT / 'docs/GUION_PANTALLA.html'
text = SOURCE.read_text(encoding='utf-8')

def inline(value):
    value = html.escape(value)
    value = re.sub(r'`([^`]+)`', lambda m: '<code>' + m[1].replace('/', '/<wbr>') + '</code>', value)
    value = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', value)
    value = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', lambda m: m[1], value)
    return value

def blocks(value):
    lines = value.strip().splitlines()
    out, paragraph, listing = [], [], None
    def flush():
        if paragraph:
            out.append('<p>' + inline(' '.join(paragraph)) + '</p>')
            paragraph.clear()
    def close_list():
        nonlocal listing
        if listing:
            out.append(f'</{listing}>')
            listing = None
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            flush(); i += 1; continue
        if line.startswith('```'):
            flush(); close_list(); code = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith('```'):
                code.append(lines[i].strip()); i += 1
            out.append('<pre><code>' + html.escape('\n'.join(code)) + '</code></pre>')
            i += 1; continue
        if line.startswith('|'):
            flush(); close_list(); rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                row = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?', c.replace(' ', '')) for c in row):
                    rows.append(row)
                i += 1
            if rows:
                out.append('<div class="table-wrap"><table><thead><tr>' + ''.join('<th>' + inline(c) + '</th>' for c in rows[0]) + '</tr></thead><tbody>')
                for row in rows[1:]: out.append('<tr>' + ''.join('<td>' + inline(c) + '</td>' for c in row) + '</tr>')
                out.append('</tbody></table></div>')
            continue
        numbered = re.match(r'^(\d+)\.\s+(.*)', line)
        bullet = re.match(r'^-\s+(.*)', line)
        if numbered or bullet:
            flush(); kind = 'ol' if numbered else 'ul'
            if listing != kind:
                close_list(); listing = kind; out.append(f'<ol start="{int(numbered[1])}">' if numbered else '<ul>')
            out.append('<li>' + inline(numbered[2] if numbered else bullet[1]) + '</li>')
        elif re.match(r'^#{2,4}\s', line):
            flush(); close_list(); out.append('<h3>' + inline(re.sub(r'^#+\s*', '', line)) + '</h3>')
        elif re.fullmatch(r'\*\*[^*]+\*\*', line):
            flush(); close_list(); out.append('<h3>' + inline(line.strip('*')) + '</h3>')
        else:
            close_list(); paragraph.append(line)
        i += 1
    flush(); close_list()
    return ''.join(out)

def quotes(value):
    result, part = [], []
    for line in value.splitlines():
        if line.startswith('>'):
            content = line[1:].strip()
            if content: part.append(content)
            elif part: result.append(inline(' '.join(part))); part = []
        elif part:
            result.append(inline(' '.join(part))); part = []
    if part: result.append(inline(' '.join(part)))
    return result

matches = list(re.finditer(r'^## (\d+)\. (.*?) · (.*?)$', text, re.M))
assert len(matches) == 10
scenes = []
for i, match in enumerate(matches):
    end = matches[i+1].start() if i+1 < len(matches) else text.index('## Control antes de entregar el video')
    scenes.append({'number': int(match[1]), 'title': match[2], 'duration': match[3], 'body': text[match.end():end]})
pages = []

def add(scene, speech, actions, phase=''):
    pages.append({'scene': scene['number'], 'title': scene['title'], 'duration': scene['duration'], 'phase': phase, 'speech': speech, 'actions': actions})

for scene in scenes:
    body = scene['body']
    phases = re.split(r'^### ' + str(scene['number']) + r'\.\d+ ', body, flags=re.M)[1:]
    if phases:
        for phase in phases:
            name, content = phase.split('\n', 1)
            actions = content.split('**Mostrar**', 1)[1].split('**Decir**', 1)[0]
            assert quotes(content), f"Falta narración: {name}"
            add(scene, quotes(content), blocks(actions), name)
    else:
        actions = body.split('**Mostrar**', 1)[1].split('**Decir**', 1)[0]
        if scene['number'] == 10:
            spoken = quotes(body)
            assert len(spoken) == 6
            add(scene, spoken[:2], blocks(actions))
            pages[-1]['published'] = spoken[2:4]
            pages[-1]['rehearsal'] = spoken[4:6]
        else:
            add(scene, quotes(body), blocks(actions))

for scene in scenes:
    selected = [p for p in pages if p['scene'] == scene['number']]
    for i, page in enumerate(selected): page.update(part=i+1, parts=len(selected))
prep = text.split('## Preparación antes de grabar', 1)[1].split('## 1.', 1)[0]
checklist = text.split('## Control antes de entregar el video', 1)[1]
model = {'scenes': [{k:s[k] for k in ['number', 'title', 'duration']} for s in scenes], 'pages': pages, 'preparation': blocks(prep), 'checklist': blocks(checklist)}

TEMPLATE = r'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Guion de pantalla · Lecturas para Todos</title>
<style>
:root{--bg:#f2f1ea;--paper:#fffefa;--ink:#17251e;--muted:#59655c;--line:#cbd1c7;--accent:#244b40;--active:#e4eddf;--read-size:34px;--action-size:25px;font-family:Arial,Helvetica,sans-serif;color:var(--ink);background:var(--bg);color-scheme:light}
:root[data-theme="dark"]{--bg:#141a16;--paper:#1c241e;--ink:#f3f3e9;--muted:#bac6b8;--line:#425044;--accent:#c2dabc;--active:#334538;color-scheme:dark}
*{box-sizing:border-box}body{margin:0}button,select,input{font:inherit}button,select{min-height:38px;border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:3px;padding:7px 11px}button{cursor:pointer}button:hover,button[aria-pressed="true"]{background:var(--active)}button:disabled{opacity:.36;cursor:default}button.primary{background:var(--accent);color:var(--paper);border-color:var(--accent)}:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.app{height:100vh;height:100dvh;display:grid;grid-template-rows:auto minmax(0,1fr) auto}.top{padding:12px 20px 10px;border-bottom:1px solid var(--line)}.top-row{display:flex;align-items:center;justify-content:space-between;gap:18px}.identity{font-size:17px;font-weight:700;white-space:nowrap}.identity small{font-size:13px;color:var(--muted);font-weight:400;margin-left:10px}.tools{display:flex;align-items:center;gap:7px;flex-wrap:wrap;justify-content:end}.size-value{font-size:15px;min-width:42px;text-align:center;font-variant-numeric:tabular-nums}.scene-row{display:flex;align-items:center;gap:14px;margin-top:10px}.scene-select{width:min(380px,38vw);font-size:15px;min-width:160px}.scene-heading{flex:1;min-width:0}.scene-heading h1{font-size:clamp(20px,1.7vw,29px);line-height:1.15;margin:0;font-weight:600}.scene-heading p{font-size:13px;color:var(--muted);margin:5px 0 0}.navigation{display:flex;gap:7px;align-items:center;flex-shrink:0}.navigation button{font-size:15px}.parts{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}.parts:empty{display:none}.parts button{font-size:14px;min-height:32px;padding:5px 10px}.parts button[aria-current="step"]{background:var(--active);border-color:var(--accent)}.workspace{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);min-height:0;background:var(--paper)}.panel{display:flex;flex-direction:column;min-height:0;min-width:0}.panel+ .panel{border-left:1px solid var(--line)}.panel-heading{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:11px 24px;border-bottom:1px solid var(--line);background:var(--bg);flex-shrink:0}.panel-heading h2{font-size:17px;margin:0;font-weight:700}.panel-heading span{color:var(--muted);font-size:13px}.reader,.actions{min-height:0;overflow:auto;padding:24px 30px 64px;scrollbar-width:thin;scrollbar-color:var(--line) transparent;overscroll-behavior:contain}.reader{font-size:var(--read-size);line-height:1.5;letter-spacing:.005em}.reader:focus:not(:focus-visible){outline:0}.reader p{margin:0 0 1.05em;max-width:78ch}.reader p:last-child{margin-bottom:0}.reader code{font-size:.84em}.actions{font-size:var(--action-size);line-height:1.5}.actions p{margin:0 0 1em}.actions ol,.actions ul{margin:0;padding-left:1.4em}.actions li{padding-left:.1em;margin:0 0 .85em}.actions h3{font-size:.95em;margin:1.1em 0 .6em}.actions h3:first-child{margin-top:0}.actions strong{font-weight:700}code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;font-size:.86em;background:var(--active);padding:.06em .2em;border-radius:2px}pre{position:relative;margin:1em 0;padding:18px 16px;background:var(--bg);border:1px solid var(--line);white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45}pre code{background:transparent;padding:0;font-size:.87em}pre .copy{display:block;margin-top:12px;font-size:15px;min-height:34px}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:.88em;table-layout:fixed}th,td{text-align:left;vertical-align:top;padding:12px 9px;border-bottom:1px solid var(--line);overflow-wrap:anywhere}th{font-size:.83em;font-weight:600;color:var(--muted)}th:first-child{width:44%}td code{font-size:.84em}.closing-note{font-size:.72em;color:var(--muted);border-top:1px solid var(--line);padding-top:1em;margin-top:1.1em}.closing-label{font-size:15px;display:block;color:var(--muted);margin:0 0 14px}.closing-label select{display:block;max-width:100%;font-size:17px;margin-top:6px}.footer{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap;border-top:1px solid var(--line);padding:8px 20px;font-size:13px;color:var(--muted)}.playback{display:flex;align-items:center;gap:13px;flex-wrap:wrap}.playback button{font-size:14px;min-height:34px}.speed{display:flex;align-items:center;gap:8px}.speed input{width:100px;accent-color:var(--accent)}.key-help{font-size:12px}.status{min-width:100px}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}dialog{width:min(1100px,92vw);max-height:88vh;background:var(--paper);color:var(--ink);border:1px solid var(--line);padding:0;border-radius:4px}dialog::backdrop{background:#0008}.dialog-header{position:sticky;top:0;background:var(--paper);border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 24px;z-index:1}.dialog-header h2{font-size:23px;margin:0}.dialog-body{padding:24px 30px;font-size:21px;line-height:1.55}.dialog-body li{margin-bottom:.7em}.dialog-body p{margin:0 0 .9em}.dialog-body pre{font-size:19px}.dialog-body h3{font-size:22px;margin:28px 0 14px}.dialog-note{color:var(--muted);font-size:17px}.dialog-body a{color:inherit}.dialog-tabs{display:flex;gap:7px}.dialog-tabs button[aria-pressed="true"]{border-color:var(--accent);background:var(--active)}
@media(min-width:2100px){.top{padding-inline:28px}.reader,.actions{padding-inline:38px}.panel-heading{padding-inline:32px}}
@media(max-width:1100px){.identity small{display:none}.top{padding:10px 14px}.reader,.actions{padding:20px 22px 50px}.scene-select{width:250px}.scene-row{gap:10px}.scene-heading h1{font-size:22px}.key-help{display:none}.tools button{font-size:14px;padding:6px 9px}.panel-heading{padding:10px 20px}}
@media(max-width:850px){.top-row{align-items:start}.identity{font-size:15px;padding-top:8px}.tools{gap:5px}.scene-row{flex-wrap:wrap}.scene-heading{order:-1;flex-basis:100%}.scene-select{width:100%;flex:1}.workspace{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) minmax(0,1fr)}.panel+ .panel{border-left:0;border-top:1px solid var(--line)}.reader,.actions{padding:16px 20px 40px}.top{padding:8px 12px}.parts{margin-top:6px;flex-wrap:nowrap;overflow:auto}.parts button{white-space:nowrap}.footer{padding:7px 12px;gap:8px}.speed input{width:70px}.navigation button{padding-inline:10px}.tools #fullscreen{display:none}.tools #prepare{font-size:13px}.panel-heading span{display:none}.dialog-header{padding:12px 16px;flex-wrap:wrap}.dialog-body{padding:16px;font-size:18px}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style>
</head>
<body>
<div class="app">
<header class="top">
 <div class="top-row">
  <div class="identity">Guion de presentación <small>Cristián Nahuas · PFY2202</small></div>
  <div class="tools">
   <button id="smaller" aria-label="Reducir tamaño de letra" title="Reducir letra (−)">A−</button>
   <output id="font-value" class="size-value" aria-label="Tamaño de letra"></output>
   <button id="larger" aria-label="Aumentar tamaño de letra" title="Aumentar letra (+)">A+</button>
   <button id="theme" aria-pressed="false">Modo oscuro</button>
   <button id="prepare">Preparación</button>
   <button id="fullscreen" title="Pantalla completa (F)">Pantalla completa</button>
  </div>
 </div>
 <div class="scene-row">
  <label class="sr-only" for="scene">Escena del guion</label><select id="scene" class="scene-select"></select>
  <div class="scene-heading"><h1 id="scene-title"></h1><p id="scene-meta"></p></div>
  <div class="navigation"><button id="prev" title="Anterior (←)">← Anterior</button><button id="next" title="Siguiente (→)">Siguiente →</button></div>
 </div>
 <nav id="parts" class="parts" aria-label="Partes de la escena"></nav>
</header>
<main class="workspace">
 <section class="panel" aria-labelledby="read-heading">
  <div class="panel-heading"><h2 id="read-heading">Qué decir</h2><span>Lee al mostrar el resultado</span></div>
  <div id="reader" class="reader" tabindex="0" role="region" aria-label="Narración de la escena"></div>
 </section>
 <aside class="panel" aria-labelledby="show-heading">
  <div class="panel-heading"><h2 id="show-heading">Qué hacer</h2><span>Hazlo en este orden</span></div>
  <div id="actions" class="actions" tabindex="0" role="region" aria-label="Acciones de la escena"></div>
 </aside>
</main>
<footer class="footer">
 <div class="playback"><button id="play" aria-pressed="false" title="Desplazamiento automático (Espacio)">Iniciar desplazamiento</button><label class="speed">Velocidad <input id="speed" type="range" min="6" max="48" step="1" value="18" aria-label="Velocidad de desplazamiento"></label><span id="status" class="status" role="status">Lectura manual</span></div>
 <div class="key-help">← → pasos · ↑ ↓ texto · Espacio pausa · + − letra · F pantalla completa</div>
</footer>
</div>
<dialog id="preparation" aria-labelledby="prep-title">
 <div class="dialog-header"><h2 id="prep-title">Antes de grabar</h2><div class="dialog-tabs"><button id="prep-tab" aria-pressed="true">Preparación</button><button id="check-tab" aria-pressed="false">Revisión final</button><button id="close-dialog">Cerrar</button></div></div>
 <div id="prep-content" class="dialog-body"></div>
</dialog>
<script type="application/json" id="script-data">__MODEL__</script>
<script>
'use strict';
const data=JSON.parse(document.getElementById('script-data').textContent);
const $=id=>document.getElementById(id);
const reader=$('reader'),actions=$('actions');
let saved={};try{saved=JSON.parse(localStorage.getItem('eft-guion-pantalla-v1')||'{}')||{};}catch{}
let current=Number.isInteger(saved.scene)?Math.max(0,data.pages.findIndex(p=>p.scene===saved.scene&&p.part===(saved.part||1))):Number.isInteger(saved.page)?Math.max(0,Math.min(data.pages.length-1,saved.page)):0;
let font=Number.isFinite(saved.font)?Math.max(22,Math.min(56,saved.font)):(innerWidth>=1700?34:30);
let dark=saved.dark===true,closing=saved.closing==='published'?'published':'rehearsal';
let playing=false,lastTime=0,frame=0,autoPosition=0;
const speed=Number.isFinite(saved.speed)?Math.max(6,Math.min(48,saved.speed)):18;
$('speed').value=speed;
function persist(){try{localStorage.setItem('eft-guion-pantalla-v1',JSON.stringify({page:current,scene:data.pages[current].scene,part:data.pages[current].part,font,dark,closing,speed:Number($('speed').value)}));}catch{}}
function applyFont(){document.documentElement.style.setProperty('--read-size',font+'px');document.documentElement.style.setProperty('--action-size',Math.max(20,Math.round(font*.74))+'px');$('font-value').value=font+' px';persist();}
function applyTheme(){document.documentElement.dataset.theme=dark?'dark':'light';$('theme').textContent=dark?'Modo claro':'Modo oscuro';$('theme').setAttribute('aria-pressed',String(dark));persist();}
function pause(message='Lectura manual'){playing=false;lastTime=0;cancelAnimationFrame(frame);$('play').textContent='Iniciar desplazamiento';$('play').setAttribute('aria-pressed','false');$('status').textContent=message;}
function tick(time){if(!playing)return;if(lastTime){const delta=Math.min((time-lastTime)/1000,.08);autoPosition+=Number($('speed').value)*delta;reader.scrollTop=autoPosition;}lastTime=time;if(reader.scrollTop+reader.clientHeight>=reader.scrollHeight-2){pause('Fin de este paso');return;}frame=requestAnimationFrame(tick);}
function togglePlay(){if(playing){pause('Desplazamiento en pausa');return;}if(reader.scrollHeight<=reader.clientHeight+2){pause('El texto cabe completo');return;}if(reader.scrollTop+reader.clientHeight>=reader.scrollHeight-2)reader.scrollTop=0;playing=true;lastTime=0;autoPosition=reader.scrollTop;$('play').textContent='Pausar desplazamiento';$('play').setAttribute('aria-pressed','true');$('status').textContent='Desplazamiento activo';frame=requestAnimationFrame(tick);}
function addCopyButtons(container){container.querySelectorAll('pre').forEach(pre=>{const code=pre.querySelector('code');const button=document.createElement('button');button.type='button';button.className='copy';button.textContent='Copiar comando';button.addEventListener('click',async()=>{const value=code.textContent;let ok=false;try{await navigator.clipboard.writeText(value);ok=true;}catch{const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();try{ok=document.execCommand('copy');}catch{}area.remove();}button.textContent=ok?'Copiado':'Selecciona el comando para copiar';setTimeout(()=>button.textContent='Copiar comando',2000);});pre.append(button);});}
function renderSpeech(){const page=data.pages[current];let speech=[...page.speech];let label='';if(page.scene===10){const published=closing==='published';label='<p class="closing-label">'+(published?'Cierre con repositorio publicado':'Cierre de ensayo · GitHub pendiente')+'</p>';reader.innerHTML=speech.map(p=>'<p>'+p+'</p>').join('')+'<div class="closing-note">'+label+'</div>'+page[closing].map(p=>'<p>'+p+'</p>').join('');}else{reader.innerHTML=speech.map(p=>'<p>'+p+'</p>').join('');}}
function render(focus=true){pause();const page=data.pages[current];$('scene').value=String(page.scene);$('scene-title').textContent=page.phase||page.title;$('scene-meta').textContent='Escena '+page.scene+' de 10'+(page.parts>1?' · Parte '+page.part+' de '+page.parts:'')+' · '+page.duration+' orientativos';$('prev').disabled=current===0;$('next').disabled=current===data.pages.length-1;const nav=$('parts');nav.replaceChildren();if(page.parts>1){data.pages.forEach((p,index)=>{if(p.scene!==page.scene)return;const b=document.createElement('button');b.type='button';b.textContent=p.part+'. '+p.phase;if(index===current)b.setAttribute('aria-current','step');b.onclick=()=>{current=index;render();};nav.append(b);});}renderSpeech();actions.innerHTML=page.actions;if(page.scene===10){const label=document.createElement('label');label.className='closing-label';label.textContent='Cierre que vas a usar';const select=document.createElement('select');select.setAttribute('aria-label','Estado del repositorio para el cierre');for(const [value,text]of [['rehearsal','Ensayo · GitHub pendiente'],['published','Repositorio público verificado']]){const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option);}select.value=closing;select.onchange=()=>{closing=select.value;renderSpeech();reader.scrollTop=0;persist();};label.append(select);actions.prepend(label);}addCopyButtons(actions);reader.scrollTop=0;actions.scrollTop=0;persist();if(focus)reader.focus({preventScroll:true});}
function move(delta){const next=Math.max(0,Math.min(data.pages.length-1,current+delta));if(next!==current){current=next;render();}}
for(const scene of data.scenes){const o=document.createElement('option');o.value=scene.number;o.textContent=String(scene.number).padStart(2,'0')+' · '+scene.title;$('scene').append(o);}
$('scene').onchange=()=>{current=data.pages.findIndex(p=>p.scene===Number($('scene').value));render();};$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('smaller').onclick=()=>{font=Math.max(22,font-2);applyFont();};$('larger').onclick=()=>{font=Math.min(56,font+2);applyFont();};$('theme').onclick=()=>{dark=!dark;applyTheme();};$('play').onclick=togglePlay;$('speed').oninput=persist;
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{$('status').textContent='Usa la pantalla completa del navegador';}}
$('fullscreen').onclick=fullscreen;document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa';});
function prep(which){$('prep-content').innerHTML=which==='checklist'?data.checklist:data.preparation;$('prep-tab').setAttribute('aria-pressed',String(which!=='checklist'));$('check-tab').setAttribute('aria-pressed',String(which==='checklist'));$('prep-title').textContent=which==='checklist'?'Revisión antes de entregar':'Antes de grabar';addCopyButtons($('prep-content'));}
$('prepare').onclick=()=>{pause();prep('preparation');$('preparation').showModal();};$('prep-tab').onclick=()=>prep('preparation');$('check-tab').onclick=()=>prep('checklist');$('close-dialog').onclick=()=>$('preparation').close();
document.addEventListener('keydown',event=>{if($('preparation').open||event.ctrlKey||event.metaKey||event.altKey)return;if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName))return;const key=event.key;if(key===' '&&['BUTTON','A'].includes(document.activeElement.tagName))return;if(key==='ArrowRight'){event.preventDefault();move(1);}else if(key==='ArrowLeft'){event.preventDefault();move(-1);}else if(key===' '){event.preventDefault();togglePlay();}else if(key==='ArrowDown'||key==='PageDown'){event.preventDefault();reader.scrollBy(0,key==='PageDown'?reader.clientHeight*.72:font*1.5);}else if(key==='ArrowUp'||key==='PageUp'){event.preventDefault();reader.scrollBy(0,key==='PageUp'?-reader.clientHeight*.72:-font*1.5);}else if(key==='+'||key==='='){event.preventDefault();font=Math.min(56,font+2);applyFont();}else if(key==='-'){event.preventDefault();font=Math.max(22,font-2);applyFont();}else if(key.toLowerCase()==='f'){event.preventDefault();fullscreen();}else if(key==='Home'){event.preventDefault();current=0;render();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause('Desplazamiento en pausa');});
applyFont();applyTheme();render(false);
</script>
</body></html>'''
def plain(value):
    value = re.sub(r'`([^`]+)`', r'\1', value)
    value = re.sub(r'\*\*([^*]+)\*\*', r'\1', value)
    return value

reading = ['GUION DE LECTURA - LECTURAS PARA TODOS', 'Cristián Nahuas - EFT PFY2202', 'Las acciones están en GUION_KALTURA.md y GUION_PANTALLA.html. Lee solo un cierre, según el estado de GitHub.']
for scene in scenes:
    reading.append(f"{scene['number']}. {scene['title']} · {scene['duration']}")
    body = scene['body']
    phases = re.split(r'^### ' + str(scene['number']) + r'\.\d+ ', body, flags=re.M)[1:]
    sections = phases if phases else [body]
    for content in sections:
        if phases:
            name, content = content.split('\n', 1)
            reading.append(name)
        chunks = re.split(r'^(### Cierre[^\n]+)$', content, flags=re.M)
        for chunk in chunks:
            if chunk.startswith('### Cierre'):
                reading.append(chunk.removeprefix('### '))
                continue
            paragraphs, paragraph = [], []
            for line in chunk.splitlines() + ['']:
                if line.startswith('>') and line[1:].strip():
                    paragraph.append(line[1:].strip())
                elif paragraph:
                    paragraphs.append(plain(' '.join(paragraph)))
                    paragraph = []
            reading.extend(paragraphs)
(ROOT / 'docs/GUION_LECTURA.txt').write_text('\n\n'.join(reading) + '\n', encoding='utf-8')

OUTPUT.write_text(TEMPLATE.replace('__MODEL__', json.dumps(model, ensure_ascii=False).replace('</', '<\\/')), encoding='utf-8')
print(f'HTML autónomo preparado: {OUTPUT}')
print(f'{len(scenes)} escenas, {len(pages)} pasos de lectura. No necesita conexión ni servidor.')
