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
assert game.count('const save=')==1;game=game.replace('const save=','let save=').replace(mark,(T/'skini3d.js').read_text('utf8')+(T/'site.js').read_text('utf8')+mark)
body=re.search(r'<main id="app">.*?</dialog>',h,re.S).group(0)
(D/'js').mkdir(exist_ok=True)
(D/'style.css').write_text(css.replace('<\\/','</'),'utf8');(D/'js/data.js').write_text('\n;'.join(js[:-1]),'utf8');(D/'js/game.js').write_text(game,'utf8')
common=re.search(r'<style>\*\{touch-action.*?</script>',(D.parent/'koumpi/index.html').read_text('utf8'),re.S).group(0)
v=time.strftime('%Y%m%d%H%M')
(D/'index.html').write_text(f'''<!DOCTYPE html>
<html lang="el"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><script src="/assets/bigpc.js"></script>{common}
<title>{NAME}</title><!--og--><meta property="og:title" content="{NAME}"><meta property="og:description" content="{DESC}"><meta property="og:type" content="website"><meta property="og:url" content="https://pareastuff.gr/douze/"><meta property="og:image" content="https://pareastuff.gr/douze/icon-512.png"><meta name="twitter:card" content="summary"><!--/og-->
<meta name="description" content="{DESC}"><meta name="theme-color" content="#10153a">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png"><link rel="icon" type="image/png" sizes="96x96" href="favicon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="icon-192.png"><link rel="apple-touch-icon" sizes="180x180" href="icon-180.png"><link rel="manifest" href="manifest.webmanifest"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{NAME}">
<link rel="stylesheet" href="style.css"></head><body>
{body}
<noscript>Το παιχνίδι χρειάζεται JavaScript.</noscript>
<script src="js/data.js"></script>
<script src="js/pals.js"></script>
<script src="js/arena.js"></script>
<script src="js/game.js"></script>
<script>if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{{}})</script>
<script defer src="/assets/tvbtn.js"></script>
</body></html>
''','utf8')
(D/'manifest.webmanifest').write_text(json.dumps({"name":NAME,"short_name":NAME,"lang":"el","id":"/douze/","start_url":"./","scope":"./","display":"standalone","background_color":"#1b3be0","theme_color":"#10153a","icons":[{"src":f"icon-{s}.png","sizes":f"{s}x{s}","type":"image/png"} for s in(192,512)]+[{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False),'utf8')
core=['./','index.html','style.css','js/data.js','js/game.js','js/pals.js','js/arena.js','js/three.min.js','manifest.webmanifest','title.png','all-games.png','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png']+sorted('fonts/'+f.name for f in (D/'fonts').iterdir())
sw=(D.parent/'koumpi/sw.js').read_text('utf8');sw=re.sub(r"const CACHE='[^']*';const CORE=\[.*?\];const REST=\[.*?\];",lambda m:f"const CACHE='douze-{v}';const CORE={json.dumps(core)};const REST=[];",sw,flags=re.S).replace("'koumpi-'","'douze-'")
assert 'koumpi' not in sw;(D/'sw.js').write_text(sw,'utf8');print('έτοιμο',v)
