import subprocess,base64,os,sys
F='node_modules/@fontsource-variable/'
subprocess.run(['npx','esbuild','src/main.js','--bundle','--minify','--format=iife','--target=safari16','--legal-comments=inline','--outfile=b.js','--log-level=warning'],check=True)
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
h=open('src/plantilla.html',encoding='utf8').read()
for k,v in {'BN':b(F+'bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2'),'BI':b(F+'bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2'),'HK':b(F+'hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2'),'FOTO':b('foto.webp') if os.path.exists('foto.webp') else '','JS':open('b.js',encoding='utf8').read().replace('</script','<\\/script')}.items(): h=h.replace('@@'+k+'@@',v)
open('nivel.html','w',encoding='utf8').write(h); print(len(h)//1024,'KB')
