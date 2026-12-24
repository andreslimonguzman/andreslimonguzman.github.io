const $=s=>document.querySelector(s),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mez=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('#foro'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
let W=0,H=0,D=1,alto=false,sucio=true,brillo=.4,punta=[0,0],puntaS=[0,0],enc=quieto?1:0,t0=0;

/* ---------- luz: cada foto es una sola fuente de luz; el sombreador las suma ---------- */
const VS=`#version 300 es
in vec2 p;out vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 u;out vec4 o;
uniform sampler2D b0,b1,b2,f0,f1,f2,f3,mk,pal;
uniform vec3 eb;uniform vec4 ef;uniform vec3 lb;uniform vec4 lf;uniform vec3 tl;uniform vec3 tw;
uniform vec4 caja;uniform vec2 par;uniform float ex,papel,fund,t,tit;uniform vec3 pc,ct;uniform vec4 pw;uniform vec2 foco;
vec3 q(sampler2D s,vec2 c,float e){vec3 v=texture(s,c).rgb;return v*v*v*e;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 c=caja.xy+u*caja.zw,b=(c-.5)/1.035+.5+par;
 vec3 far=vec3(0);
 if(lb.x>0.)far+=q(b0,b,eb.x)*lb.x;
 if(lb.y>0.){float k=.86+.14*sin(t*1.3+b.x*17.+3.*sin(b.x*7.+b.y*5.));far+=q(b1,b,eb.y)*lb.y*k;}
 if(lb.z>0.)far+=q(b2,b,eb.z)*lb.z;
 if(tit>0.){vec2 w=(u-pw.xy)/pw.zw;if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){float a=texture(pal,w).r*tit;far=mix(far,ct*(.42+.75*smoothstep(0.,1.,w.x)*lf.x+.25*lf.x),a);}}
 vec3 near=vec3(0);
 if(lf.x>0.)near+=q(f0,c,ef.x)*lf.x*tl;
 if(lf.y>0.)near+=q(f1,c,ef.y)*lf.y;
 if(lf.z>0.)near+=q(f2,c,ef.z)*lf.z;
 if(lf.w>0.)near+=q(f3,c,ef.w)*lf.w;
 vec3 x=(far*(1.-texture(mk,c).r)+near)*ex;
 x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);x=pow(x,vec3(1./2.2));
 x*=fund;
 /* la luz se come la imagen: primero lo brillante y lo cercano a la lampara */
 float lum=dot(x,vec3(.3,.59,.11)),q1=papel*1.75-(1.-lum)*.42-distance(c,foco)*.55-.10*sin(c.x*9.+c.y*5.);
 x=mix(x,pc,papel>=1.?1.:smoothstep(0.,.34,q1)*step(.0001,papel));
 x+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*mix(.030,.012,papel);
 o=vec4(x,1);
}`;
const FOCO={wide:[.79,.29],cel:[.69,.46],close:[.8,.2],cclose:[.7,.2],domo:[.7,.45],cdomo:[.5,.45]};
let P,U={},TX={};
function arma(){
  const s=(t,c)=>{const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
  P=gl.createProgram();gl.attachShader(P,s(gl.VERTEX_SHADER,VS));gl.attachShader(P,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(let i=0,n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(P,i).name;U[k]=gl.getUniformLocation(P,k)}
  ['b0','b1','b2','f0','f1','f2','f3','mk','pal'].forEach((k,i)=>gl.uniform1i(U[k],i));
}
function textura(img){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,t);
  for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);return t}
const foto=k=>new Promise((s,n)=>{const i=new Image;i.onload=()=>s(i);i.onerror=n;i.src=IMG[k]});
const CAPAS=['bg-dusk','bg-city','bg-dawn','fg-lamp','fg-dusk','fg-dawn','fg-city','mask'];
const cargando={};
function toma(n){return cargando[n]??=(async()=>{const q={};await Promise.all(CAPAS.filter(k=>IMG[n+'-'+k]).map(async k=>{q[k]=await foto(n+'-'+k)}));const r={};for(const k in q)r[k]=textura(q[k]);r.razon=q.mask.width/q.mask.height;TX[n]=r;sucio=true})()}
let txPal,razonPal=1;
function palabra(){const c=document.createElement('canvas'),x=c.getContext('2d'),f='300 400px "Newsreader Variable"';x.font=f;x.letterSpacing='-14px';const m=x.measureText('Nublo'),w=Math.ceil(m.width),a=Math.ceil(m.actualBoundingBoxAscent)+6;c.width=w+14;c.height=a+16;razonPal=c.width/c.height;const y=c.getContext('2d');y.font=f;y.letterSpacing='-14px';y.fillStyle='#fff';y.fillText('Nublo',2,a);if(txPal)gl.deleteTexture(txPal);txPal=textura(c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}

/* ---------- guion ---------- */
const E={};for(const s of document.querySelectorAll('.esc'))E[s.id]={el:s,p:0};
const txts=[...document.querySelectorAll('[data-b]')].map(e=>{const[a,b]=e.dataset.b.split(' ').map(Number);return{e,a,b,s:e.closest('.esc').id,v:-1}});
let yS=scrollY;
function mide(){const v=innerHeight;for(const k in E){const r=E[k].el;E[k].top=r.offsetTop;E[k].viaje=r.offsetHeight-v}}
/* p<0: la escena viene entrando; p>1: va saliendo */
const prog=(k,y)=>{const e=E[k],v=innerHeight;return y<e.top?(y-e.top)/v:y>e.top+e.viaje?1+(y-e.top-e.viaje)/v:(y-e.top)/e.viaje};

function estado(p){
  const s={toma:'wide',b:[0,0,0],f:[0,0,0,0],tl:[1,.94,.86],ex:1.5,zoom:1,ox:0,oy:0,papel:0,fund:1,tit:0};
  const i=p.inicio,v=p.vaso,l=p.luz,z=p.piezas,m=p.manana;
  if(i<1.5&&v<0){
    const noche=ss(.12,.78,i);
    const L=enc*mez(1,1.15,noche);
    s.b=[mez(1.25,.10,noche),ss(.25,.7,i)*1.25,0];s.f=[L,mez(1.25,.16,noche),0,ss(.25,.7,i)*.9];
    s.tit=1-ss(.10,.24,i);s.zoom=mez(1,1.16,ss(0,1.2,i));s.ox=alto?0:.05*ss(.1,1,i);
    s.fund=1-ss(1.2,1.5,i);
  }
  if(v>=-.5&&i>=1.5||v>=0&&l<-.5){
    s.toma='close';s.b=[.16,1.2,0];s.f=[mez(.9,1.25,ss(-.2,.8,v)),.3,0,0];s.zoom=mez(1.15,1.0,ss(-.5,1.3,v));
    s.fund=ss(-.5,-.25,v)*(1-ss(1.3,1.5,v));
  }
  if(l>=-.5&&v>=1){
    if(v>=1.5||l>=-.5){s.toma='domo';const b=mez(brillo,2.4,ss(.82,1.0,l)),n=ss(1,1.6,l);
    s.b=[.14,alto?.55:.5,0];s.f=[.06+b*1.25+n*9,.22,0,0];s.tl=[1,mez(.76,.96,cl(b)),mez(.52,.90,cl(b))];s.zoom=mez(1.08,1,ss(-.4,.6,l));
    s.fund=ss(-.5,-.25,l);s.papel=ss(1.05,1.92,l)}
  }
  if(z>=-.08){s.papel=1}
  if(z>.985){
    const a=ss(-.75,.1,m),off=ss(.12,.40,m);
    s.toma='wide';s.b=[.35*(1-a),0,mez(.55,.95,ss(-.3,.8,m))];s.f=[(1-off)*.75,.35*(1-a),mez(.55,.95,ss(-.3,.8,m)),0];
    s.papel=1-ss(-.5,.08,m);s.zoom=mez(1.10,1.0,ss(-.5,.9,m));
  }
  return s;
}
const RELOJ=[[-1,1180],[0,1180],[.9,1390],[1.6,1405],[2.5,1460],[3,1560],[3.9,1720],[4.2,1850],[5,1870]];
function hora(p){const x=p.manana>-.9?4+cl(p.manana+.9,0,1):p.piezas>-1?3+cl(p.piezas):p.luz>-.6?2+cl(p.luz):p.vaso>-.6?1+cl(p.vaso):cl(p.inicio);
  let a=RELOJ[0];for(const b of RELOJ){if(x<=b[0]){const m=Math.round(mez(a[1],b[1],(x-a[0])/((b[0]-a[0])||1)))%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}a=b}return'07:10'}

/* ---------- plano ---------- */
const OR=['plato','tallo','soq','foco','dome','finial'],SUBE={plato:0,tallo:.045,soq:.085,foco:.115,dome:.215,finial:.265};
const ROT={finial:['Remate','Latón torneado',.300,.02],dome:['Pantalla','Vidrio opalino, 19.6 cm',.255,.098],foco:['Foco','Se cambia a mano',.254,.021],soq:['Portalámpara','Latón',.211,.015],tallo:['Tallo','Latón envejecido',.11,.007],plato:['Base','13.5 cm de ancho',.012,.0675]};
const NS='http://www.w3.org/2000/svg',svg=$('#plano svg'),cx=$('#partes').getContext('2d'),lin={},cot=[],pz={},rot={};
function trazos(){
  const g=document.createElementNS(NS,'g');g.id='g';svg.append(g);
  for(const n of OR){const e=document.createElementNS(NS,'path'),d=PERF[n];
    e.setAttribute('d','M'+d.map(q=>q[0]+' '+-q[1]).join('L')+'M'+d.map(q=>-q[0]+' '+-q[1]).join('L'));e.setAttribute('pathLength',1);e.style.strokeDasharray='1 1';g.append(e);lin[n]=e}
  const c=(x1,y1,x2,y2,t,tx,ty,anc)=>{const k=document.createElementNS(NS,'g');k.innerHTML=`<line class="cota" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;svg.append(k);const s=document.createElementNS(NS,'text');s.textContent=t;s.setAttribute('text-anchor',anc);svg.append(s);cot.push({k,s,l:k.firstChild,c:[x1,y1,x2,y2,tx,ty]})};
  c(-.125,0,-.125,-.309,'31 cm',-.132,-.15,'end');c(-.098,-.335,.098,-.335,'19.6 cm',0,-.345,'middle');
  for(const n of OR){const d=document.createElement('div');d.className='pieza';d.innerHTML=`<b>${ROT[n][0]}</b><span>${ROT[n][1]}</span>`;$('#rotulos').append(d);rot[n]=d}
}
let mapa={w:0,h:0};
function plano(p,s,m){
  const c=$('#partes'),r=mapa.w&&mapa.W===W&&mapa.H===H?mapa:(()=>{const b=$('#plano').getBoundingClientRect();return mapa={x:b.left,y:b.top,w:b.width,h:b.height,W,H}})();
  const dp=Math.min(devicePixelRatio||1,2),cw=Math.round(W*dp),ch=Math.round(H*dp);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}
  const abre=ss(.40,.58,p)*(1-ss(.90,1.0,p)),solido=ss(.27,.38,p);
  const margen=alto?.05:.10,esc1=Math.min(r.h*(alto?.78:.76)/.345,r.w*(alto?.94/.275:.86/.30)),esc2=r.h*(alto?.90:.84)/.578;
  let e=mez(esc1,esc2,abre),y0=mez(r.h*(alto?.90:.90),r.h*(1-(alto?.07:.09)),abre),x0=mez(r.w*(alto?.62:.5),r.w*(alto?.30:.34),abre);
  /* regreso: el recorte viaja hasta su lugar exacto en la foto y ahi se disuelve */
  const vuelve=ss(-.92,-.42,m);c.style.opacity=1-ss(-.22,.06,m);
  if(vuelve>0&&TX[NOM('wide')]){const n=NOM('wide'),A=ANCLA[n],[bx,by,bw,bh]=encuadre({...s,toma:'wide'},n),X=(A[0]-bx)/bw*W-r.x,Y=(A[1]-by)/bh*H-r.y,E1=(A[1]-A[2])/bh*H/.309;e=mez(e,E1,vuelve);x0=mez(x0,X,vuelve);y0=mez(y0,Y,vuelve)}
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cw,ch);cx.setTransform(dp,0,0,dp,r.x*dp,r.y*dp);
  for(const n of OR){
    const dz=SUBE[n]*abre,q=ss(-.5+OR.indexOf(n)*.05,-.18+OR.indexOf(n)*.05,p);
    lin[n].setAttribute('transform',`translate(${x0} ${y0-dz*e}) scale(${e})`);lin[n].style.strokeDashoffset=1-q;lin[n].style.opacity=1-ss(.32,.42,p);
    if(solido>0&&pz[n]){const a=ss(.26+OR.indexOf(n)*.012,.34+OR.indexOf(n)*.012,p);cx.globalAlpha=a;const[ix,iy,iw,ih]=CAJ[n];cx.drawImage(pz[n],x0+ix*e,y0-(iy+dz)*e,iw*e,ih*e)}
    const k=ss(.52+(5-OR.indexOf(n))*.012,.58+(5-OR.indexOf(n))*.012,p)*(1-ss(.86,.90,p)),R=ROT[n],lx=x0+.098*e+(alto?18:44);
    rot[n].style.opacity=k;rot[n].style.transform=`translate(${lx}px,${y0-(R[2]+dz)*e-14}px)`;rot[n].style.setProperty('--guia',Math.max(0,lx-10-x0-R[3]*e-8)+'px');
  }
  const kc=ss(.20,.27,p)*(1-ss(.38,.42,p));
  for(const o of cot){const[a,b,c2,d,tx,ty]=o.c;o.l.setAttribute('x1',x0+a*e);o.l.setAttribute('y1',y0+b*e);o.l.setAttribute('x2',x0+c2*e);o.l.setAttribute('y2',y0+d*e);o.s.setAttribute('x',x0+tx*e);o.s.setAttribute('y',y0+ty*e);o.k.style.opacity=o.s.style.opacity=kc}
}

/* ---------- cuadro ---------- */
function talla(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,W<700?2:1.5);cv.width=Math.round(W*D);cv.height=Math.round(H*D);alto=W/H<.8;mide();mapa.w=0;sucio=true;if(gl&&P)for(const n of nombres())toma(n)}
const nombres=()=>alto?['cel','cclose','cdomo']:['wide','close','domo'];
const NOM=t=>alto?{wide:'cel',close:'cclose',domo:'cdomo'}[t]:t;
function encuadre(s,n){const T=TX[n],ra=W/H,rf=T.razon,foco=alto?(s.toma==='wide'?.56:s.toma==='domo'?.52:.5):.56;let w=1,h=1;if(ra<rf)w=ra/rf;else h=rf/ra;w/=s.zoom;h/=s.zoom;return[cl(foco-w*foco+s.ox,0,1-w),cl((1-h)*.55+s.oy,0,1-h),w,h]}
/* base y punta de la lampara en la foto, sacadas de la camara del modelo */
const ANCLA={wide:[.791,.796,.129],cel:[.690,.744,.390]};
function pinta(s,t){
  const n=NOM(s.toma),T=TX[n];if(!T)return false;
  gl.viewport(0,0,cv.width,cv.height);
  const[x,y,w,h]=encuadre(s,n);
  gl.uniform4f(U.caja,x,y,w,h);gl.uniform2f(U.par,puntaS[0]*.006,puntaS[1]*.004);gl.uniform2f(U.foco,...FOCO[n]);
  const e=k=>ESC[n+'-'+k]||0;
  gl.uniform3f(U.eb,e('bg-dusk'),e('bg-city'),e('bg-dawn'));gl.uniform4f(U.ef,e('fg-lamp'),e('fg-dusk'),e('fg-dawn'),e('fg-city'));
  gl.uniform3fv(U.lb,s.b.map((v,i)=>T[CAPAS[i]]?v:0));gl.uniform4fv(U.lf,s.f.map((v,i)=>T[CAPAS[3+i]]?v:0));gl.uniform3fv(U.tl,s.tl);
  gl.uniform1f(U.ex,s.ex);gl.uniform1f(U.papel,s.papel);gl.uniform1f(U.fund,s.fund);gl.uniform1f(U.t,t);gl.uniform1f(U.tit,s.tit);
  gl.uniform3f(U.pc,.894,.855,.784);gl.uniform3f(U.ct,.80,.66,.50);
  const pw=alto?.94:.775,pwx=alto?.03:.045,ph=pw*W/razonPal/H;gl.uniform4f(U.pw,pwx,alto?.20:.115,pw,ph);
  CAPAS.forEach((k,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[k]||T.mask)});gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,txPal);
  gl.drawArrays(gl.TRIANGLES,0,3);return true;
}
let ult=0,horaV='';
function cuadro(ms){
  const dt=Math.min(.05,(ms-ult)/1000);ult=ms;const y=scrollY;
  const k=quieto?1:1-Math.exp(-dt*11),antes=yS;yS+=(y-yS)*k;if(Math.abs(y-yS)<.3)yS=y;
  puntaS[0]+=(punta[0]-puntaS[0])*k*.5;puntaS[1]+=(punta[1]-puntaS[1])*k*.5;
  /* encendido: dos parpadeos y se queda */
  if(!quieto&&t0){const q=(ms-t0)/1000;const v=q<.7?0:q<.78?.55:q<.90?.08:q<.98?.7:q<1.06?.25:cl(.55+(q-1.06)/.9*.45);if(v!==enc){enc=v;sucio=true}}
  const p={};for(const n in E)p[n]=prog(n,yS);
  const s=estado(p),vive=!quieto&&s.b[1]>0&&s.papel<1&&(ms/33|0)%2===0,mueve=Math.abs(punta[0]-puntaS[0])+Math.abs(punta[1]-puntaS[1])>.004;
  if(sucio||antes!==yS||vive||mueve){
    if(gl&&P&&s.papel<1||sucio||s.papel>=1&&antes!==yS){if(gl&&P&&pinta(s,quieto?0:ms/1000)){sucio=false;document.documentElement.dataset.listo=1}}
    for(const x of txts){const q=p[x.s],v=ss(x.a,x.a+.09,q)*(1-ss(x.b,x.b+.07,q)),r=Math.round(v*1000)/1000;if(r===x.v)continue;x.v=r;x.e.style.opacity=r;x.e.style.transform=quieto?'':`translateY(${((1-ss(x.a,x.a+.09,q))*34-ss(x.b,x.b+.07,q)*22).toFixed(1)}px)`;x.e.style.visibility=r<.01?'hidden':'visible'}
    const pp=p.piezas,cerca=pp>-.6&&p.manana<.08;$('#capa').style.visibility=cerca?'visible':'hidden';if(cerca)plano(pp,s,p.manana);
    document.querySelector('.barra').classList.toggle('oscura',s.papel>.55||p.manana>-.3);$('.barra a').style.visibility=p.manana>-.6?'hidden':'visible';
    const h=hora(p);if(h!==horaV)$('#hora').textContent=horaV=h;
  }
  requestAnimationFrame(cuadro);
}

/* ---------- arranque ---------- */
const dim=$('#dim');dim.addEventListener('input',()=>{brillo=dim.value/100;$('#val').textContent=dim.value+' %';dim.style.setProperty('--v',dim.value+'%');dim.style.setProperty('--b',brillo);sucio=true});
if(matchMedia('(hover:hover)').matches&&!quieto)addEventListener('pointermove',e=>{punta=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1]},{passive:true});
let anc=0;addEventListener('resize',()=>{if(innerWidth===anc&&matchMedia('(hover:none)').matches){mide();sucio=true;return}anc=innerWidth;talla()});
const va=(id,q)=>scrollTo({top:E[id].top+E[id].viaje*q,behavior:quieto?'auto':'smooth'});
for(const a of document.querySelectorAll('a[href^="#"]'))a.addEventListener('click',e=>{e.preventDefault();const id=a.hash.slice(1);va(id,id==='luz'?.35:.62);if(id==='luz')dim.focus({preventScroll:true})});
$('#quiero').addEventListener('click',()=>$('#aviso').showModal());
(async()=>{
  anc=innerWidth;await document.fonts.load('300 40px "Newsreader Variable"','Nublo');
  trazos();for(const n of OR)foto('p-'+n).then(i=>{pz[n]=i;sucio=true});
  if(gl){try{arma()}catch(e){console.error(e);P=null}
    cv.addEventListener('webglcontextlost',e=>e.preventDefault());
    cv.addEventListener('webglcontextrestored',()=>{for(const k in cargando)delete cargando[k];TX={};txPal=null;arma();palabra();talla()})}
  if(!P)cv.style.display='none';else palabra();
  W=innerWidth;H=innerHeight;alto=W/H<.8;if(P)await toma(nombres()[0]);talla();t0=performance.now();requestAnimationFrame(cuadro);
})();
