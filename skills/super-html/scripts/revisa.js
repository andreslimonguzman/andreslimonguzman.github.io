// Uso: node revisa.js pagina.html carpeta-de-capturas
// Recorre la página cada media pantalla (tope 36), en compu y celular, y arma hoja-compu.png y hoja-celular.png.
// También la abre con movimiento reducido, y avisa de errores, desbordes y botones chicos.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,pag,out='capturas']=process.argv;
if(!pag){console.error('Falta la página: node revisa.js pagina.html carpeta');process.exit(2)}
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let mal=0;
 await Promise.all([['compu',1280,800],['celular',390,844],['quieta',390,844],['quieta-compu',1280,800]].map(async([n,w,h])=>{
  const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:n.startsWith('quieta')?'reduce':'no-preference'});
  p.on('pageerror',e=>{mal++;console.log(n,'ERROR',e.message)});
  p.on('requestfailed',r=>console.log(n,'no cargó',r.url()));
  await p.goto('file://'+path.resolve(pag));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
  const foto=(x)=>p.screenshot({path:path.join(out,`${n}-${x}.png`)});
  const m=await p.evaluate(()=>({ancho:document.documentElement.scrollWidth,alto:document.documentElement.scrollHeight,
   chicos:[...document.querySelectorAll('button,input,select,textarea')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<44}).length,
   cortados:[...document.querySelectorAll('h1,h2,h3')].filter(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();return r.width>innerWidth}).map(e=>e.textContent.trim().slice(0,40))}));
  if(m.ancho>w){mal++;console.log(n,'SE DESBORDA',m.ancho,'>',w)}
  if(m.cortados.length)console.log(n,'títulos más anchos que la pantalla:',m.cortados.join(' | '));
  if(m.chicos)console.log(n,'controles de menos de 44px:',m.chicos);
  console.log(n,'alto en pantallas:',(m.alto/h).toFixed(1));
  await foto('00-portada');
  if(n.startsWith('quieta')){await p.screenshot({path:path.join(out,n+'-completa.png'),fullPage:true});return}
  const N=Math.max(6,Math.min(36,Math.round(2*m.alto/h))),fotos=[];
  for(let i=0;i<N;i++){
   await p.evaluate(q=>scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*q,behavior:'instant'}),i/(N-1));
   await p.waitForTimeout(250);const x=String(i+1).padStart(2,'0');await foto(x);fotos.push(x)}
  await p.close();
  // La hoja se arma con data: porque una página en blanco no puede leer archivos del disco.
  const c=n==='compu'?4:9,t=await b.newPage({viewport:{width:1600,height:900}});
  await t.setContent(`<style>body{margin:8px;display:grid;grid-template-columns:repeat(${c},1fr);gap:8px;font:14px sans-serif}img{width:100%;display:block}</style>`+
   fotos.map(x=>`<div>${x}<img src="data:image/png;base64,${fs.readFileSync(path.join(out,`${n}-${x}.png`)).toString('base64')}"></div>`).join(''));
  await t.screenshot({path:path.join(out,`hoja-${n}.png`),fullPage:true});await t.close();
 }));
 await b.close();console.log(mal?`${mal} problema(s)`:'Sin errores ni desbordes. Falta mirar hoja-compu.png y hoja-celular.png.');process.exit(mal?1:0)
})();
