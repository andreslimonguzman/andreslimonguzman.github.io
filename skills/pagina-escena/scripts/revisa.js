// Uso: node revisa.js pagina.html carpeta-de-capturas
// Toma capturas de portada, cada escena [data-s] al 0/33/66/100 % y cierre, y avisa de errores y desbordes.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,pag,out='capturas']=process.argv;
if(!pag){console.error('Falta la página: node revisa.js pagina.html carpeta');process.exit(2)}
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch();let mal=0;
 await Promise.all([['compu',1280,800],['celular',390,844],['quieta',390,844]].map(async([n,w,h])=>{
  const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:n=='quieta'?'reduce':'no-preference'});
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
  if(n=='quieta'){await p.screenshot({path:path.join(out,'quieta-completa.png'),fullPage:true});return}
  const S=await p.$$eval('[data-s]',e=>e.map((x,i)=>({i,id:x.id||'escena'+(i+1)})));
  for(const {i,id} of S)for(const q of[0,33,66,100]){
   await p.evaluate(([i,q])=>{const e=document.querySelectorAll('[data-s]')[i],r=e.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*q/100,behavior:'instant'})},[i,q]);
   await p.waitForTimeout(150);await foto(`${String(i+1).padStart(2,'0')}-${id}-${String(q).padStart(3,'0')}`)}
  await p.evaluate(()=>scrollTo({top:1e7,behavior:'instant'}));await p.waitForTimeout(200);await foto('99-cierre');
 }));
 await b.close();console.log(mal?`${mal} problema(s)`:'Sin errores ni desbordes. Falta mirar las capturas.');process.exit(mal?1:0)
})();
