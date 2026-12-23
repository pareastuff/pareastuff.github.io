# Τρέχει μέσα στον φάκελο fonts/ (εκεί βρίσκει τα γράμματα). Βγάζει λογότυπο, εικονίδια και title.png.
import math,subprocess
from playwright.sync_api import sync_playwright
I='#1d1033'
def star(x,y,r,f='#fff'):return f'<path transform="translate({x} {y}) scale({r})" d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="{f}"/>'
def rays(cx,cy,n=22):
    o=''
    for k in range(0,n,2):
        a,b=[2*math.pi*(k+d)/n for d in (0,1)];o+=f'<path d="M{cx} {cy}L{cx+900*math.cos(a):.1f} {cy+900*math.sin(a):.1f}L{cx+900*math.cos(b):.1f} {cy+900*math.sin(b):.1f}Z" fill="#ff6fb1"/>'
    return o
def note(x,y,s,r,c):return f'<g transform="translate({x} {y}) rotate({r}) scale({s})" stroke="{I}" stroke-width="7" stroke-linejoin="round" fill="{c}"><path d="M-12 24V-22L20-30V16" fill="none" stroke-width="17"/><path d="M-12 24V-22L20-30V16" fill="none" stroke="{c}" stroke-width="7"/><ellipse cx="-19" cy="25" rx="11" ry="9"/><ellipse cx="13" cy="17" rx="11" ry="9"/></g>'
# κασέτα (το ντέμο) που σηκώνει το δωδεκάρι
masc=f'''<g stroke="{I}" stroke-linejoin="round" stroke-linecap="round">
<path d="M118 196Q72 190 66 142" fill="none" stroke-width="34"/><path d="M118 196Q72 190 66 142" fill="none" stroke="#2b50ff" stroke-width="14"/>
<path d="M384 190Q424 176 422 146" fill="none" stroke-width="34"/><path d="M384 190Q424 176 422 146" fill="none" stroke="#2b50ff" stroke-width="14"/>
<g transform="rotate(-4 250 200)">
<rect x="106" y="98" width="288" height="198" rx="26" fill="#2b50ff" stroke-width="13"/>
<path d="M122 122q2-10 14-10h100" fill="none" stroke="#8fa6ff" stroke-width="8"/>
<rect x="130" y="124" width="240" height="122" rx="14" fill="#fff6dd" stroke-width="9"/>
<path d="M134 146h232" stroke="#ff4f6d" stroke-width="11" stroke-linecap="butt"/>
<path d="M168 296l14-36h136l14 36Z" fill="#1737b8" stroke-width="9"/><circle cx="207" cy="280" r="5" fill="{I}" stroke="none"/><circle cx="293" cy="280" r="5" fill="{I}" stroke="none"/>
<circle cx="194" cy="182" r="27" fill="#fff" stroke-width="9"/><circle cx="306" cy="182" r="27" fill="#fff" stroke-width="9"/>
<circle cx="199" cy="184" r="13.500" fill="{I}" stroke="none"/><circle cx="301" cy="184" r="13.500" fill="{I}" stroke="none"/><circle cx="204" cy="178" r="5" fill="#fff" stroke="none"/><circle cx="306" cy="178" r="5" fill="#fff" stroke="none"/>
<ellipse cx="156" cy="217" rx="13" ry="8" fill="#ff9ec4" stroke="none"/><ellipse cx="344" cy="217" rx="13" ry="8" fill="#ff9ec4" stroke="none"/>
<path d="M218 200Q250 208 282 200Q280 239 250 239Q220 239 218 200Z" fill="#8f1030" stroke-width="8"/><path d="M231 229q19-13 38 0q-8 8-19 8t-19-8Z" fill="#ff5f7d" stroke="none"/>
</g>
<g transform="translate(424 82) rotate(9)"><path d="M0 40V84" stroke-width="26"/><path d="M0 40V84" stroke="#c98a3a" stroke-width="9"/><circle r="55" fill="#ffd23d" stroke-width="12"/><path d="M-38-14A41 41 0 0 1-14-38" fill="none" stroke="#fff3bf" stroke-width="7"/><text x="-1" y="29" text-anchor="middle" font-family="X" font-weight="900" font-size="84" fill="{I}" stroke="none">12</text></g>
<circle cx="421" cy="146" r="18" fill="#fff" stroke-width="9"/>
<g transform="translate(66 128) rotate(-14)"><rect x="-10" y="-4" width="20" height="62" rx="8" fill="#3a3550" stroke-width="9"/><circle cy="-24" r="29" fill="#cfd6ea" stroke-width="10"/><path d="M-17-36L10-6M-6-46L20-18M17-36L-10-6M6-46L-20-18" stroke="#8a93b5" stroke-width="4"/><path d="M-27-9h54" stroke-width="9"/></g>
<circle cx="66" cy="152" r="18" fill="#fff" stroke-width="9"/></g>'''
def title(cx,y,s=1):
    t=lambda x,yy,fs,c,tx:f'<text x="{x}" y="{yy}" text-anchor="middle" font-family="X" font-weight="900" font-size="{fs}" {c}>{tx}</text>'
    out='';A=[(-34,0,66,'From Demo to','#ffd23d'),(10,112,142,'Douze','#fff')]
    st=f'fill="{I}" stroke="{I}" stroke-width="42" stroke-linejoin="round"'
    return f'<g transform="translate({cx} {y}) rotate(-5) scale({s})"><path d="M-120 0H100V30H140V95H-110Z" fill="{I}"/>'+''.join(t(a,b,f,st,tx) for a,b,f,tx,c in A)+''.join(t(a,b,f,f'fill="{c}"',tx) for a,b,f,tx,c in A)+'</g>'
# αυτοκόλλητο «A Eurovision game»
def badge(x,y,r=76):
    p=' '.join(f'{(r if k%2 else r*.9)*math.cos(math.pi*k/18):.1f},{(r if k%2 else r*.9)*math.sin(math.pi*k/18):.1f}' for k in range(36))
    t=lambda yy,fs,tx,c:f'<text y="{yy}" text-anchor="middle" font-family="X" font-weight="900" font-size="{fs}" fill="{c}">{tx}</text>'
    return f'<g transform="translate({x} {y}) rotate(9) scale({r/76})"><polygon points="{p}" fill="#19d3c5" stroke="{I}" stroke-width="11" stroke-linejoin="round"/>'+t(-23,29,'A',I)+f'<rect x="-73" y="-19" width="146" height="42" rx="7" fill="{I}"/>'+t(14,40,'Eurovision','#fff')+t(49,31,'game',I)+'</g>'
def svg(w,h,vb,body):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}">{body}</svg>'
sky=f'<rect x="-200" y="-200" width="912" height="912" fill="#ff4f9a"/>'+rays(250,220)
deco=star(46,54,19)+star(352,44,13)+star(478,262,15)+star(28,282,12)+note(148,58,.8,-10,'#ffd23d')+note(474,212,.62,12,'#19d3c5') 
full=sky+deco+f'<g transform="translate(6 -8) scale(.99)">{masc}</g>'+title(200,372,.93)+badge(420,402)
css=''.join(f"@font-face{{font-family:X;src:url(sofia-sans-extra-condensed-{k}-wght-normal.woff2);font-weight:1 1000;unicode-range:{u}}}" for k,u in [('latin','U+0-FF'),('greek','U+370-3FF')])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def shot(n,w,h,vb,body,tr=False,sc=1):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=sc);open('t.html','w').write(f'<meta charset=utf-8><style>{css}body{{margin:0}}svg{{display:block}}</style>'+svg(w,h,vb,body));pg.goto('file://'+__import__("os").getcwd()+'/t.html');pg.evaluate('document.fonts.ready');pg.wait_for_timeout(200);pg.screenshot(path=n,omit_background=tr);pg.close()
    shot('i2.png',512,512,'0 0 512 512',full,sc=2)
    shot('m2.png',512,512,'-104 -104 720 720',full,sc=2)
    shot('ti.png',900,500,'-190 -100 900 500',title(256,120)+badge(505,112,88),True,2)
    b.close()
from PIL import Image
i=Image.open('i2.png').convert('RGB');L=Image.LANCZOS
i.resize((512,512),L).save('icon-512.png')
for s in(192,180):i.resize((s,s),L).save(f'icon-{s}.png')
for s in(32,96):i.crop((130,20,980,620)).resize((1024,723)) and i.crop((180,20,800,640) if s==32 else (0,0,1024,1024)).resize((s,s),L).save(f'favicon-{s}.png')
Image.open('m2.png').convert('RGB').resize((512,512),L).save('icon-maskable-512.png')
t=Image.open('ti.png');t=t.crop(t.getbbox());t=t.resize((640,round(640*t.height/t.width)),L);t.save('title.png');print(t.size)
W=Image.new('RGB',(1700,520),(27,59,224));W.paste(i.resize((512,512),L),(0,0));W.paste(t,(530,20),t);W.paste(Image.open('icon-maskable-512.png').resize((300,300)),(1190,0));W.paste(Image.open('icon-192.png'),(1190,310));W.paste(Image.open('favicon-96.png'),(1400,310));W.paste(Image.open('favicon-32.png'),(1510,310));W.save('sheet.png')
