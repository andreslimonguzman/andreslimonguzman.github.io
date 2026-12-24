// Uso: node revisa.js pagina.html carpeta-de-capturas
// Toma capturas de portada, cada sección en 11 cortes y cierre, y avisa de errores y desbordes.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,pag,out='capturas']=process.argv;
if(!pag){console.error('Falta la página: node revisa.js pagina.html carpeta');process.exit(2)}
// Cada sección de primer nivel cuenta, tenga o no data-s. Once cortes, para cachar cruces de texto y huecos.
const SEL='[data-s],main>section:not(:has([data-s])),body>section:not(:has([data-s]))',PASOS=[0,10,20,30,40,50,60,70,80,90,100];
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch();let mal=0;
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
  const S=await p.$$eval(SEL,e=>e.map((x,i)=>({i,id:x.id||x.parentNode.id||'escena'+(i+1)})));
  for(const {i,id} of S)for(const q of PASOS){
   await p.evaluate(([i,q,SEL])=>{const e=document.querySelectorAll(SEL)[i],r=e.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*q/100,behavior:'instant'})},[i,q,SEL]);
   await p.waitForTimeout(150);await foto(`${String(i+1).padStart(2,'0')}-${id}-${String(q).padStart(3,'0')}`)}
  await p.evaluate(()=>scrollTo({top:1e7,behavior:'instant'}));await p.waitForTimeout(200);await foto('99-cierre');
 }));
 await b.close();console.log(mal?`${mal} problema(s)`:'Sin errores ni desbordes. Falta mirar las capturas.');process.exit(mal?1:0)
})();
