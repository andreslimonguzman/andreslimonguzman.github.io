"""Junta todo en un solo HTML. Uso: python empaca.py <carpeta de renders> <carpeta de letras> <salida.html>"""
import sys,os,io,re,base64,json,math,numpy as np
from PIL import Image
import bpy
R,L,OUT=sys.argv[1:4];AQ=os.path.dirname(os.path.abspath(__file__))
def rd(p):
    i=bpy.data.images.load(os.path.abspath(p));i.colorspace_settings.name='Non-Color';a=np.array(i.pixels[:],dtype=np.float32).reshape(i.size[1],i.size[0],4)[::-1];bpy.data.images.remove(i);return a
def tm(x):x=np.maximum(x,0);return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
def uri(im,q,al=False):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,**({'alpha_quality':90} if al else {}));return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
rng=np.random.default_rng(3)
IMG={};ESC={};CAJ={}
for f in sorted(os.listdir(R)):
    if not f.endswith('.exr') or f.startswith('p-'):continue
    k=f[:-4];a=rd(f'{R}/{f}');c=np.maximum(a[...,:3],0)
    # la pantalla puede brillar mucho: se recorta arriba para no perder las sombras
    e=float(min(np.percentile(c,99.97),6.0));e=max(e,1e-4)
    v=np.cbrt(np.clip(c/e,0,1))*255+rng.uniform(-.5,.5,c.shape)
    IMG[k]=uri(Image.fromarray(np.clip(v,0,255).round().astype('uint8')),93 if '-bg-' in k else 93);ESC[k]=round(e,5)
    if '-fg-lamp' in k:IMG[k.replace('fg-lamp','mask')]=uri(Image.fromarray((np.clip(a[...,3],0,1)*255).round().astype('uint8')).convert('RGB'),88)
# piezas: recortadas, con su lugar en metros (camara ortografica: alto .36 m, centro z=.155)
for n in('plato','tallo','soq','foco','dome','finial'):
    p=f'{R}/p-{n}.exr'
    if not os.path.exists(p):continue
    a=rd(p);al=np.clip(a[...,3:4],0,1);h,w=al.shape[:2];ys,xs=np.where(al[...,0]>.004);x0,x1,y0,y1=max(xs.min()-2,0),min(xs.max()+3,w),max(ys.min()-2,0),min(ys.max()+3,h)
    c=tm(np.where(al>0,a[...,:3]/np.maximum(al,1e-4),0)*float(os.environ.get('EXP','1.05')))
    im=Image.fromarray((np.concatenate([c,al],2)[y0:y1,x0:x1]*255).round().astype('uint8'),'RGBA')
    m=.36/h;CAJ[n]=[round(v,5) for v in((x0-w/2)*m,.155+(h/2-y0)*m,(x1-x0)*m,(y1-y0)*m)];IMG['p-'+n]=uri(im,88,True)
# perfiles del mismo modelo: el dibujo de linea coincide con la pieza
ns={'math':math};src=open(f'{os.path.dirname(os.path.abspath(R))}/pieza_full.py').read()
sp=re.search(r"def smoothprof.*?\n    return out\+\[p\[-1\]\]\n",src,re.S).group(0);exec(sp,ns)
for v in('base','tallo','soc','bul','fin'):exec(re.search(rf"^{v}=\[.*\]$",src,re.M).group(0),ns)
exec(re.search(r"^R=.098.*?^i_=.*?$",src,re.S|re.M).group(0),ns)
q=lambda p,n:[[round(a,5),round(b,5)] for a,b in ns['smoothprof'](p,n)]
PERF={'plato':q(ns['base'],3),'tallo':q(ns['tallo'],3),'soq':q(ns['soc'],2),'foco':q(ns['bul'],4),'dome':q([(0,.291)]+ns['o_']+ns['lip']+[(0,.1952)],2),'finial':q(ns['fin'],3)}
def letra(fam,arch,peso):return f'@font-face{{font-family:"{fam}";font-weight:{peso};font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(open(arch,"rb").read()).decode()}) format("woff2")}}'
import glob
g=lambda s:glob.glob(f'{L}/*/package/files/{s}')[0]
css=letra('Newsreader Variable',g('newsreader-latin-opsz-normal.woff2'),'200 800')+letra('Hanken Grotesk Variable',g('hanken-grotesk-latin-wght-normal.woff2'),'100 900')
# respaldo sin WebGL: la portada ya prendida
def suma(n):
    b=rd(f'{R}/{n}-bg-dusk.exr')[...,:3]*.9;f=rd(f'{R}/{n}-fg-lamp.exr');d=rd(f'{R}/{n}-fg-dusk.exr')[...,:3]*.9
    return Image.fromarray((tm((b*(1-f[...,3:4])+f[...,:3]+d)*1.5)*255).astype('uint8'))
res=uri(suma('wide').resize((960,600)),62)
h=open(f'{AQ}/plantilla.html').read()
h=h.replace('/*LETRAS*/',css).replace('RESPALDO',res).replace('/*IMAGENES*/{}',json.dumps(IMG)).replace('/*ESCALAS*/{}',json.dumps(ESC)+';\nconst CAJ='+json.dumps(CAJ)+';\nconst PERF='+json.dumps(PERF)).replace('/*MOTOR*/',open(f'{AQ}/motor.js').read())
open(OUT,'w').write(h)
for k in IMG:print(f'{k:16s}{len(IMG[k])//1365:5d} KB  {ESC.get(k,"")}')
print('TOTAL',round(len(h)/1e6,2),'MB')
