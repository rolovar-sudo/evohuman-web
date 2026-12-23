// Red de protocolos: dibuja la red y el día en un lienzo, y el detalle en el panel.
{
const AREAS={luz:'Luz',sueno:'Sueño',mover:'Movimiento',calma:'Calma',comer:'Comida',foco:'Foco y aprendizaje',crecer:'Vida con otros'};
const PILARES=['Liderazgo','Propósito, claridad y confianza','Diseño del trabajo','Conexión humana','Entorno e infraestructura','Cambio con sentido humano','Integración humano-IA','Salud y vitalidad','La persona'];
const MOMENTOS=['Al despertar','Por la mañana','A mediodía','Por la tarde','Por la noche','Cada semana','Cuando haga falta'];
// Zona de cada pilar en la red: x, y, ancho, columnas. En fracciones del ancho y del alto
const ZONA=[[0,0,.19,1],[.19,0,.19,1],[.38,0,.38,2],[.35,.5,.165,1],[.77,0,.23,1],[0,.5,.185,1],[.185,.5,.165,1],[.512,.5,.325,2],[.837,.5,.163,1]];
const NIVEL={A:'La evidencia lo muestra',B:'La evidencia lo sugiere',C:'Plausible, sin prueba sólida'};
const $=i=>document.getElementById(i),lienzo=$('c'),x=lienzo.getContext('2d'),nota=$('nota'),panel=$('panel'),lista=$('lista');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const llano=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
let azar=7;const rnd=()=>(azar=(azar*16807)%2147483647)/2147483647;
let W=0,H=0,vista='red',sel=-1,sobre=-1,filtro=null,cam={x:0,y:0,z:1},T=1;
const vecinos=NODOS.map(()=>[]);
LAZOS.forEach((l,i)=>{vecinos[l.a].push([l.b,i]);vecinos[l.b].push([l.a,i])});
const deEpi=NODOS.map(()=>[]);
EPISODIOS.forEach((e,k)=>e[4].forEach(([n,min,f])=>deEpi[n].push([k,min,f])));
deEpi.forEach(l=>l.sort((a,b)=>b[2]-a[2]||(EPISODIOS[a[0]][1]<EPISODIOS[b[0]][1]?1:-1)));
NODOS.forEach(n=>{n.r=4.5+Math.sqrt(n.q)*.55;n.x=n.y=0});
const EP=EPISODIOS.map(()=>({x:0,y:0}));
const letra=(p,g)=>{x.font=`${g} ${p}px "Instrument Sans",Arial,sans-serif`};

// Posiciones
const MARGEN=38;
let titulos=[];
const largoT=(t,w)=>{letra(17,600);const r=parte(t,w).length>1;letra(14,500);return r};
function ponRed(w,h){
  azar=11;letra(14,500);titulos=[];
  const P=[],chico=W<760,filas=PILARES.map((_,g)=>NODOS.map((n,i)=>i).filter(i=>NODOS[i].g===g));let y0=0;
  filas.forEach((l,g)=>{
    const z=ZONA[g],cols=chico?1:z[3],x0=chico?18:MARGEN+z[0]*(w-MARGEN-10),ancho=chico?w-36:z[2]*(w-MARGEN-10)-14,arriba=chico?y0+26:z[1]*h+24,alto=chico?34:Math.min(40,(h/2-72)/Math.max(6.5,Math.ceil(l.length/cols)));
    titulos.push([x0,arriba,ancho,PILARES[g]]);
    l.forEach((i,j)=>{const n=NODOS[i],col=j%cols,fila=(j-col)/cols,largo=x.measureText(n.n).width+n.r*2+8,holgura=Math.max(0,ancho/cols-largo-6);
      P[i]={x:x0+n.r+col*ancho/cols+(chico?(j%2?.45:.05)+rnd()*.4:rnd()*.8)*holgura,y:arriba+(largoT(PILARES[g],ancho)?56:36)+(fila+(col?.45:0))*alto}});
    y0=arriba+36+l.length*alto;
  });
  return P;
}
const altoMovil=()=>PILARES.length*62+NODOS.length*34+20;
function ponDia(w,h){
  const col=MOMENTOS.map(()=>[]);NODOS.forEach((n,i)=>col[n.m].push(i));
  const P=[],paso=(w-MARGEN)/7;
  col.forEach((c,k)=>c.forEach((i,j)=>{P[i]={x:MARGEN+9+k*paso,y:66+j*Math.min(46,(h-90)/Math.max(...col.map(q=>q.length)))}}));
  return P;
}
let mapa={w:0,h:0};
function coloca(anim){
  const chico=W<760;
  mapa=vista==='red'?chico?{w:W,h:altoMovil()}:{w:Math.max(W,1240),h:Math.max(H,600)}:{w:Math.max(W,1120),h:Math.max(H,520)};
  const P=(vista==='red'?ponRed:ponDia)(mapa.w,mapa.h);
  NODOS.forEach((n,i)=>{n.ax=n.x;n.ay=n.y;n.bx=P[i].x;n.by=P[i].y});
  azar=99;
  EPISODIOS.forEach((e,k)=>{
    let sx=0,sy=0,s=0;e[4].forEach(([n,,f])=>{const w=f*f;sx+=P[n].x*w;sy+=P[n].y*w;s+=w});
    const a=rnd()*6.283,d=18+rnd()*62;EP[k].ax=EP[k].x;EP[k].ay=EP[k].y;
    EP[k].bx=s?sx/s+Math.cos(a)*d:-999;EP[k].by=s?sy/s+Math.sin(a)*d*.8:-999;
  });
  cam.z=Math.min(1,chico?1:Math.max(.5,Math.min(W/mapa.w,H/mapa.h)));cam.x=(W-mapa.w*cam.z)/2;cam.y=(H-mapa.h*cam.z)/2;
  if(chico){cam.x=0;cam.y=0;const n=NODOS[sel];if(n)cam.y=Math.min(0,Math.max(H-mapa.h,20-n.by))}
  T=anim&&!quieto?0:1;mueve();
}
let antes=0;
function mueve(t){
  if(T<1&&t){T=Math.min(1,T+Math.min(40,t-(antes||t))/800);antes=t}
  const s=1-(1-T)**3;
  NODOS.forEach(n=>{n.x=n.ax+(n.bx-n.ax)*s;n.y=n.ay+(n.by-n.ay)*s});
  EP.forEach(n=>{n.x=n.ax+(n.bx-n.ax)*s;n.y=n.ay+(n.by-n.ay)*s});
  dibuja();if(T<1)requestAnimationFrame(mueve);else antes=0;
}

// Dibujo
function curva(a,b){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,k=vista==='dia'?.0:.12;x.moveTo(a.x,a.y);
  if(vista==='dia'&&Math.abs(a.x-b.x)<2)x.quadraticCurveTo(a.x-Math.min(46,Math.abs(a.y-b.y)*.3),my,b.x,b.y);
  else if(vista==='dia')x.bezierCurveTo(mx,a.y,mx,b.y,b.x,b.y);
  else x.quadraticCurveTo(mx-(b.y-a.y)*k,my+(b.x-a.x)*k,b.x,b.y)}
function punto(n,color,fondo){
  x.beginPath();x.arc(n.x,n.y,n.r,0,7);x.fillStyle=n.e==='A'?color:fondo;x.fill();x.lineWidth=1.8;x.strokeStyle=color;if(!n.e)x.setLineDash([2.6,2.6]);x.stroke();x.setLineDash([]);
  if(window.MIPLAN&&MIPLAN.has(n.id)){x.beginPath();x.arc(n.x,n.y,n.r+4,0,7);x.lineWidth=2.4;x.strokeStyle='#FF7A45';x.stroke()}
  if(n.e==='B'){x.beginPath();x.arc(n.x,n.y,n.r,Math.PI/2,Math.PI*1.5);x.fillStyle=color;x.fill()}
}
function dibuja(){
  const d=devicePixelRatio||1,foco=sobre>=0?sobre:sel;
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);x.translate(cam.x,cam.y);x.scale(cam.z,cam.z);
  const cerca=new Set(foco>=0?[foco,...vecinos[foco].map(v=>v[0])]:filtro||[]),hay=foco>=0||filtro;
  if(vista==='red'){
    x.fillStyle=hay?'#E4E9E6':'#B9C5BF';EP.forEach(p=>{x.beginPath();x.arc(p.x,p.y,1.7,0,7);x.fill()});
    if(foco>=0){const n=NODOS[foco];x.strokeStyle='rgba(255,122,69,.28)';x.lineWidth=.8;x.beginPath();deEpi[foco].forEach(([k])=>{x.moveTo(n.x,n.y);x.lineTo(EP[k].x,EP[k].y)});x.stroke();
      x.fillStyle='#FF7A45';deEpi[foco].forEach(([k])=>{x.beginPath();x.arc(EP[k].x,EP[k].y,2.3,0,7);x.fill()})}
  }
  x.beginPath();if(vista==='red')LAZOS.forEach(l=>{if(foco<0||(l.a!==foco&&l.b!==foco))curva(NODOS[l.a],NODOS[l.b])});
  x.lineWidth=1.1;x.strokeStyle=hay?'#E9EEEB':'#BECBC4';x.stroke();
  if(foco>=0){x.beginPath();vecinos[foco].forEach(([v])=>curva(NODOS[foco],NODOS[v]));x.lineWidth=2.2;x.strokeStyle='#FF7A45';x.stroke()}
  if(vista==='dia'){letra(17,600);x.fillStyle='#13201B';x.textBaseline='alphabetic';MOMENTOS.forEach((m,k)=>x.fillText(m,MARGEN+k*(mapa.w-MARGEN)/7,28))}
  if(vista==='red'){letra(17,600);x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#fff';x.fillStyle=hay?'#4C5A53':'#13201B';titulos.forEach(([a,b,w,t])=>parte(t,w).forEach((q,k)=>{x.strokeText(q,a,b+k*20);x.fillText(q,a,b+k*20)}))}
  x.textBaseline='middle';
  const orden=[...NODOS.keys()].sort((a,b)=>cerca.has(a)-cerca.has(b));
  orden.forEach(i=>{const n=NODOS[i],vivo=!hay||cerca.has(i),yo=i===foco;
    punto(n,yo?'#FF5A1F':vivo?'#0E3B30':'#C9D2CC','#fff');
    letra(vista==='red'&&!hay?14:14,yo||(hay&&vivo)?600:500);
    x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#fff';const tx=n.x+n.r+6;
    const ls=vista==='dia'?parte(n.n,(mapa.w-MARGEN)/7-n.r*2-16):[n.n];
    ls.forEach((t,k)=>{const ty=n.y+(k-(ls.length-1)/2)*15;x.strokeText(t,tx,ty);x.fillStyle=vivo?'#13201B':'#8B9991';x.fillText(t,tx,ty)});
  });
}
function parte(t,w){const p=t.split(' '),r=[''];p.forEach(q=>{const s=(r[r.length-1]+' '+q).trim();if(x.measureText(s).width>w&&r[r.length-1])r.push(q);else r[r.length-1]=s});return r}

// Panel
function abre(i,saltar){
  sel=i;sobre=-1;const n=NODOS[i],v=vecinos[i].map(([k,l])=>[k,LAZOS[l]]).sort((a,b)=>(b[1].p?1:0)-(a[1].p?1:0)||b[1].q-a[1].q);
  panel.innerHTML=`<div class="alto"><span>${n.g<8?'Pilar: ':''}${PILARES[n.g]}. ${MOMENTOS[n.m]}</span><button class="cerrar">Cerrar</button></div>
<h2>${esc(n.n)}</h2>${n.e?'':`<div class="aun"><h3>Aún sin evidencia revisada</h3><p>${n.p?'Lo propone el libro':'Se trata en el podcast'}, pero EvoHuman todavía no ha contrastado los estudios. Tómalo como una idea, no como un hecho.</p></div>`}<p class="hacer">${esc(n.h)}</p><p class="para">${esc(n.w)}</p><div class="miplan"></div>
${n.o?`<div class="org"><h3>Lo que puede hacer la organización</h3><p>${esc(n.o)}</p></div>`:''}
${n.e?`<h3>${NIVEL[n.e]}</h3><p>${esc(n.t)}${n.u?` <a href="${esc(n.u)}" target="_blank" rel="noopener">Ver el estudio</a>`:' <small>Falta el enlace al estudio.</small>'}</p>`:''}
${n.c?`<div class="cuida"><h3>Ten cuidado</h3><p>${esc(n.c)}</p></div>`:''}
<h3>Se conecta con</h3><div class="une">${v.map(([k,l])=>`<button data-n="${k}"><b>${esc(NODOS[k].n)}</b><span>${esc(l.r)}</span><small>${l.p?`El libro los enlaza en la página ${l.p}`:'Conexión propuesta por EvoHuman'}${l.q?`. ${l.q===1?'1 episodio trata':l.q+' episodios tratan'} los dos`:''}</small></button>`).join('')}</div>
<h3>${n.q===1?'1 episodio lo trata':n.q+' episodios lo tratan'}</h3><ul class="epi">${epis(i,5)}</ul>${n.q>5?`<button class="mas">Ver los ${n.q}</button>`:''}
${n.p?`<h3>En el libro</h3><p>Protocols, de Andrew Huberman (2025), página ${esc(n.p)}.</p>`:''}`;
  muestra(saltar);if(location.hash!=='#'+n.id)history.replaceState(null,'','#'+n.id);
  document.dispatchEvent(new CustomEvent('protocolo',{detail:n}));
}
const epis=(i,k)=>deEpi[i].slice(0,k).map(([e,min])=>{const [t,f,u]=EPISODIOS[e],c=`<b lang="en">${esc(t)}</b><small>${f.slice(5)}/${f.slice(0,4)}${min?`, desde el minuto ${min}`:''}</small>`;return`<li>${u?`<a href="https://www.hubermanlab.com/episode/${esc(u)}" target="_blank" rel="noopener">${c}</a>`:c}</li>`}).join('');
function muestra(){const ya=!panel.hidden;panel.hidden=false;panel.scrollTop=0;document.body.classList.add('abierto');if(!ya)mide();else dibuja();marca()}
function cierra(){panel.hidden=true;sel=-1;document.body.classList.remove('abierto');history.replaceState(null,'',location.pathname+location.search);mide();marca()}
const marca=()=>lista.querySelectorAll('button').forEach(b=>+b.dataset.n===sel?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
panel.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.n)abre(+b.dataset.n);else if(b.className==='mas'){panel.querySelector('.epi').innerHTML=epis(sel,999);b.remove()}else if(b.classList.contains('cerrar'))cierra()};
$('fuentes').onclick=()=>{sel=-1;const l=NODOS.filter(n=>n.e).length;
  panel.innerHTML=`<div class="alto"><span>Fuentes y límites</span><button class="cerrar">Cerrar</button></div><h2>De dónde sale esto</h2>
<p class="hacer">Del libro Protocols (Andrew Huberman, 2025) y de ${EPISODIOS.length} publicaciones de su podcast, Huberman Lab, entre 2020 y diciembre de 2026.</p>
<p class="para">Los textos son un resumen de EvoHuman con palabras propias. Esta página no es de Andrew Huberman ni cuenta con su aval.</p>
<h3>Los pilares</h3><p>Cada protocolo está en el pilar desde el que la organización puede hacerlo más fácil. Salud y vitalidad reúne lo que hace que cuidarse sea fácil en el trabajo: la comida, el movimiento y los horarios que respetan el sueño. Los que dependen sobre todo de ti están en La persona, la base del modelo. Es una propuesta de EvoHuman.</p>
<h3>Las conexiones</h3><p>${LAZOS.filter(l=>l.p).length} de las ${LAZOS.length} vienen del propio libro y llevan su página. Las demás las propone EvoHuman.</p>
<h3>Los episodios</h3><p>Se enlazaron por los títulos de sus secciones, no por la transcripción completa. Puede haber alguno de más o de menos. ${EPISODIOS.filter(e=>!e[4].length).length} no coincidieron con ningún protocolo y no aparecen en la red.</p>
<h3>La evidencia</h3><p>${l} de los ${NODOS.length} protocolos tienen ya una valoración de su evidencia, y ${NODOS.filter(n=>n.u).length} llevan el enlace al estudio. Los otros ${NODOS.length-l} se muestran con el aviso «Aún sin evidencia revisada» y con el borde punteado.</p>
<h3>Lo que dejamos fuera</h3><p>Dosis de suplementos o fármacos, y afirmaciones que los estudios no sostienen, como esperar 90 minutos para el primer café o que el frío sube la dopamina de forma útil.</p>
<div class="cuida"><h3>No es consejo médico</h3><p>Si tienes una condición de salud, tomas medicación o estás en embarazo, habla con un profesional antes de cambiar algo.</p></div>`;muestra()};

// Lista
function pinta(){
  const g=vista==='dia'?MOMENTOS.map((m,k)=>[m,n=>n.m===k]):PILARES.map((t,k)=>[t,n=>n.g===k]);
  lista.innerHTML='<div>'+g.map(([t,f])=>{const l=NODOS.map((n,i)=>[n,i]).filter(([n,i])=>f(n)&&(!filtro||filtro.includes(i)));return l.length?`<section><h2>${t}</h2>${l.map(([n,i])=>`<button data-n="${i}">${esc(n.n)}${n.e?'':'<small>Aún sin evidencia revisada</small>'}</button>`).join('')}</section>`:''}).join('')+(filtro&&!filtro.length?'<p>Nada con esa palabra. Prueba con otra.</p>':'')+'</div>';marca()}
lista.onclick=e=>{const b=e.target.closest('button');if(b)abre(+b.dataset.n)};
document.querySelector('.vistas').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.v===vista)return;vista=b.dataset.v;
  document.querySelectorAll('.vistas button').forEach(q=>q.setAttribute('aria-pressed',q===b));mide(true)};
$('busca').oninput=e=>{const q=llano(e.target.value.trim());
  filtro=q.length<2?null:[...NODOS.keys()].filter(i=>{const n=NODOS[i];return llano([n.n,n.h,n.w,AREAS[n.a],PILARES[n.g]].join(' ')).includes(q)});
  pinta();dibuja()};
$('busca').onkeydown=e=>{if(e.key==='Enter'&&filtro&&filtro.length)abre(filtro[0])};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)cierra()});

// Puntero: arrastrar, acercar, elegir
const dedos=new Map();let ini=null,movido=0;
const aqui=e=>{const r=lienzo.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function busca(px,py){const mx=(px-cam.x)/cam.z,my=(py-cam.y)/cam.z;letra(14,500);let m=-1,d=1e9;
  NODOS.forEach((n,i)=>{const w=vista==='dia'?(mapa.w-MARGEN)/7-10:n.r*2+x.measureText(n.n).width+8;if(mx>n.x-n.r-6&&mx<n.x-n.r+w&&Math.abs(my-n.y)<16){const q=Math.abs(my-n.y);if(q<d){d=q;m=i}}});return m}
function buscaEp(px,py){if(vista!=='red')return-1;const mx=(px-cam.x)/cam.z,my=(py-cam.y)/cam.z;let m=-1,d=7;EP.forEach((p,k)=>{const q=Math.hypot(p.x-mx,p.y-my);if(q<d){d=q;m=k}});return m}
lienzo.onpointerdown=e=>{lienzo.setPointerCapture(e.pointerId);dedos.set(e.pointerId,aqui(e));movido=0;ini={x:cam.x,y:cam.y,p:aqui(e)}};
lienzo.onpointermove=e=>{const p=aqui(e);
  if(dedos.has(e.pointerId)){
    if(dedos.size===2){const o=[...dedos].find(q=>q[0]!==e.pointerId)[1],a=dedos.get(e.pointerId);acerca(Math.hypot(p[0]-o[0],p[1]-o[1])/(Math.hypot(a[0]-o[0],a[1]-o[1])||1),(p[0]+o[0])/2,(p[1]+o[1])/2);movido=99;ini={x:cam.x,y:cam.y,p}}
    else{movido=Math.max(movido,Math.hypot(p[0]-ini.p[0],p[1]-ini.p[1]));if(movido>5){cam.x=ini.x+p[0]-ini.p[0];cam.y=ini.y+p[1]-ini.p[1];limita();dibuja()}}
    dedos.set(e.pointerId,p);return}
  const i=busca(...p),k=i<0?buscaEp(...p):-1;lienzo.classList.toggle('toca',i>=0||k>=0);
  if(k>=0){nota.textContent=EPISODIOS[k][0];nota.style.left=Math.min(p[0]+14,W-300)+'px';nota.style.top=Math.min(p[1]+14,H-70)+'px'}
  nota.style.visibility=k>=0?'visible':'hidden';if(i!==sobre){sobre=i;dibuja()}};
lienzo.onpointerup=e=>{dedos.delete(e.pointerId);if(movido>5){const q=[...dedos.values()][0];if(q)ini={x:cam.x,y:cam.y,p:q};return}
  const p=aqui(e),i=busca(...p);if(i>=0)abre(i);else{const k=buscaEp(...p);if(k>=0&&EPISODIOS[k][4].length)abre([...EPISODIOS[k][4]].sort((a,b)=>b[2]-a[2])[0][0]);else if(sel>=0)cierra()}};
lienzo.onpointercancel=e=>dedos.delete(e.pointerId);
lienzo.onpointerleave=()=>{nota.style.visibility='hidden';if(sobre>=0){sobre=-1;dibuja()}};
lienzo.onwheel=e=>{e.preventDefault();acerca(Math.exp(-e.deltaY*.0015),...aqui(e))};
const limita=()=>{cam.x=Math.min(W*.6,Math.max(W*.4-mapa.w*cam.z,cam.x));cam.y=Math.min(H*.6,Math.max(H*.4-mapa.h*cam.z,cam.y))};
function acerca(f,px,py){const z=Math.max(.35,Math.min(3,cam.z*f));cam.x=px-(px-cam.x)*z/cam.z;cam.y=py-(py-cam.y)*z/cam.z;cam.z=z;limita();dibuja()}

function mide(anim){
  if(!lienzo.offsetParent)return;
  const r=lienzo.parentElement.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;
  const enLista=vista==='lista'||(vista==='dia'&&innerWidth<760);lista.hidden=!enLista;lienzo.style.visibility=enLista?'hidden':'visible';
  document.querySelector('#mapa footer span').hidden=enLista;$('peq').textContent=vista==='dia'?'Toca un hábito para ver con cuáles se conecta.':'Los puntos pequeños son episodios.';
  if(enLista){pinta();return}
  lienzo.width=W*d;lienzo.height=H*d;coloca(anim)}
let espera;addEventListener('resize',()=>{clearTimeout(espera);espera=setTimeout(()=>mide(),120)});
window.Red={abre:id=>{const i=NODOS.findIndex(n=>n.id===id);if(i>=0)abre(i)},cierra:()=>{if(!panel.hidden)cierra()},mide,dibuja:()=>{if(lienzo.offsetParent)dibuja()}};
const porHash=()=>{const i=NODOS.findIndex(n=>'#'+n.id===location.hash);if(i>=0)abre(i)};
addEventListener('hashchange',porHash);
const empieza=()=>{mide();porHash()};
empieza();if(document.fonts)document.fonts.load('500 14px "Instrument Sans"').then(()=>mide()).catch(()=>{});
}
