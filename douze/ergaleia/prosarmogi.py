#!/usr/bin/env python3
"""Παίρνει το index.html μιας νέας έκδοσης (από το zip, dodeka/paihnidi/index.html) και το φέρνει στα μέτρα του site.
   python3 -I douze/ergaleia/prosarmogi.py <index.html της νέας έκδοσης>
   Βγάζει: douze/index.html, style.css, js/data.js, js/game.js, manifest.webmanifest, sw.js"""
import re,sys,json,time,pathlib
T=pathlib.Path(__file__).resolve().parent;D=T.parent;h=open(sys.argv[1],encoding='utf8').read()
NAME='From Demo to Douze';DESC='Από το πρώτο ντέμο ως το τελευταίο δωδεκάρι: διάλεξε τραγούδι, στήσε τη σκηνή και περίμενε τους βαθμούς.'
css='\n'.join(re.findall(r'<style>(.*?)</style>',h,re.S))+'\n'+(T/'site.css').read_text('utf8')
js=re.findall(r'<script>(.*?)</script>',h,re.S);assert len(js)>=5
sys.path.insert(0,str(T));from diorthoseis import fix
game=fix(js[-1]);mark='window.__t=';assert game.count(mark)==1,'δεν βρέθηκε το σημείο που μπαίνει το site.js'
# το save είναι const: το site.js το τυλίγει, άρα γίνεται let
assert game.count('const save=')==1;game=game.replace('const save=','let save=').replace(mark,(T/'skini3d.js').read_text('utf8')+(T/'eikones.js').read_text('utf8')+(T/'organosi.js').read_text('utf8')+(T/'pinakes.js').read_text('utf8')+(T/'suno.js').read_text('utf8')+(T/'voithos.js').read_text('utf8')+(T/'protasi.js').read_text('utf8')+(T/'apotelesmata.js').read_text('utf8')+(T/'site.js').read_text('utf8')+(T/'stoudio.js').read_text('utf8')+(T/'xorigoi.js').read_text('utf8')+(T/'ixoi.js').read_text('utf8')+(T/'menou.js').read_text('utf8')+(T/'gkar.js').read_text('utf8')+(T/'skinika.js').read_text('utf8')+(T/'tolmira.js').read_text('utf8')+(T/'asteria.js').read_text('utf8')+(T/'neoi.js').read_text('utf8')+(T/'istories.js').read_text('utf8')+(T/'antrika.js').read_text('utf8')+(T/'styl.js').read_text('utf8')+(T/'atelie.js').read_text('utf8')+(T/'sxolia.js').read_text('utf8')+(T/'xores.js').read_text('utf8')+(T/'dyskolo.js').read_text('utf8')+(T/'imitel.js').read_text('utf8')+(T/'diorg.js').read_text('utf8')+(T/'zontani.js').read_text('utf8')+(T/'xartis.js').read_text('utf8')+(T/'grafeio.js').read_text('utf8')+(T/'fones.js').read_text('utf8')+(T/'tameia.js').read_text('utf8')+(T/'senaria.js').read_text('utf8')+(T/'bootcamp.js').read_text('utf8')+(T/'enarxi.js').read_text('utf8')+(T/'idees.js').read_text('utf8')+(T/'vimata.js').read_text('utf8')+(T/'fimi.js').read_text('utf8')+(T/'doueta.js').read_text('utf8')+(T/'mousiki.js').read_text('utf8')+(T/'tragoudia.js').read_text('utf8')+(T/'xoroi.js').read_text('utf8')+(T/'prosopa7.js').read_text('utf8')+(T/'soma7.js').read_text('utf8')+(T/'proves.js').read_text('utf8')+(T/'sxolia7.js').read_text('utf8')+(T/'rako.js').read_text('utf8')+(T/'rouxa40.js').read_text('utf8')+(T/'xores7.js').read_text('utf8')+(T/'kyklakia.js').read_text('utf8')+mark)
# τα πρόσωπα μπαίνουν νωρίτερα, πριν από τη σκηνή
mk2='// ---------- σκηνή ----------\nconst PROPS';assert game.count(mk2)==1;game=game.replace(mk2,(T/'prosopa.js').read_text('utf8')+mk2)
# τα χρώματα της βραδιάς γίνονται μεταβλητές (--h0 ως --h8): τις γεμίζει η th3() του organosi.js με τον συνδυασμό της χρονιάς
def paint(m):
    sel,b=m.group(1),m.group(2);M={'16080b':0,'341019':1,'4b1826':2,'45182a':2,'251016':2,'5b2432':3,'ffb14d':4,'ff5a2c':5,'a3162a':6,'0c0406':7,'f0c9b5':8,'3a0a16':0}
    if 'hostm' in sel or 'hp3' in sel or sel.strip().startswith(('.hm','@','dialog')):return m.group(0)
    if re.search(r'\.(vj|voter|tw|smp|vk|vl|spk|gr\b|duel)',sel):M={**M,'ffd23d':4,'ff4f9a':5,'1b3be0':6,'10153a':0}
    return sel+'{'+re.sub(r'#([0-9a-f]{6})(?![0-9a-f])',lambda c:f"var(--h{M[c.group(1)]},#{c.group(1)})" if c.group(1) in M else c.group(0),b)+'}'
css=re.sub(r'([^{}]*)\{([^{}]*)\}',paint,css)
body=re.search(r'<main id="app">.*?</dialog>',h,re.S).group(0)
(D/'js').mkdir(exist_ok=True)
(D/'style.css').write_text(css.replace('<\\/','</'),'utf8');(D/'js/data.js').write_text('\n;'.join(js[:-1]),'utf8');(D/'js/game.js').write_text(game,'utf8')
common=re.search(r'<style>\*\{touch-action.*?</script>',(D.parent/'koumpi/index.html').read_text('utf8'),re.S).group(0)
v=time.strftime('%Y%m%d%H%M')
(D/'index.html').write_text(f'''<!DOCTYPE html>
<html lang="el"><head><meta charset="utf-8"><script src="/assets/share.js"></script><script src="/assets/ixos.js"></script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><script src="/assets/bigpc.js"></script>{common}
<title>{NAME}</title><!--og--><meta property="og:title" content="{NAME}"><meta property="og:description" content="{DESC}"><meta property="og:type" content="website"><meta property="og:url" content="https://pareastuff.gr/douze/"><meta property="og:image" content="https://pareastuff.gr/douze/icon-512.png"><meta name="twitter:card" content="summary"><!--/og-->
<meta name="description" content="{DESC}"><meta name="theme-color" content="#10153a">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png"><link rel="icon" type="image/png" sizes="96x96" href="favicon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="icon-192.png"><link rel="apple-touch-icon" sizes="180x180" href="icon-180.png"><link rel="manifest" href="manifest.webmanifest"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{NAME}">
<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="pc.css"></head><body>
{body}
<noscript>Το παιχνίδι χρειάζεται JavaScript.</noscript>
<script src="js/data.js"></script>
<script src="js/pals.js"></script>
<script src="js/arena.js"></script>
<script src="js/game.js"></script>
<script src="js/pc.js"></script>
<script>if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{{}})</script>
<script defer src="/assets/tvbtn.js"></script>
</body></html>
''','utf8')
(D/'manifest.webmanifest').write_text(json.dumps({"name":NAME,"short_name":NAME,"lang":"el","id":"/douze/","start_url":"./","scope":"./","display":"standalone","background_color":"#1b3be0","theme_color":"#10153a","icons":[{"src":f"icon-{s}.png","sizes":f"{s}x{s}","type":"image/png"} for s in(192,512)]+[{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False),'utf8')
core=['/assets/share.js','/assets/ixos.js','/assets/bigpc.js','./','index.html','style.css','pc.css','js/data.js','js/game.js','js/pc.js','js/pals.js','js/arena.js','js/three.min.js','manifest.webmanifest','title.png','all-games.png','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png']+sorted('fonts/'+f.name for f in (D/'fonts').iterdir())
sw=(D.parent/'koumpi/sw.js').read_text('utf8');sw=re.sub(r"const CACHE='[^']*';const CORE=\[.*?\];const REST=\[.*?\];",lambda m:f"const CACHE='douze-{v}';const CORE={json.dumps(core)};const REST=[];",sw,flags=re.S).replace("'koumpi-'","'douze-'")
assert 'koumpi' not in sw;(D/'sw.js').write_text(sw,'utf8');print('έτοιμο',v)
