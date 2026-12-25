// Plan, dashboard y coach. Los datos llegan por Nube (nube-prueba.js o nube-web.js).
{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
window.PILARES_COACH=['Liderazgo','Propósito, claridad y confianza','Diseño del trabajo','Conexión humana','Entorno e infraestructura','Salud y vitalidad','Cambio con sentido humano','Integración humano-IA','La persona'];
const MOMENTOS=['Al despertar','Por la mañana','A mediodía','Por la tarde','Por la noche','Cada semana','Cuando haga falta'];
const EVID={A:'La evidencia lo muestra',B:'La evidencia lo sugiere',C:'Plausible, sin prueba sólida','':'Aún sin evidencia revisada'};
const OBJETIVOS=[['Dormir mejor',['horario','poca-luz','cafeina']],['Concentrarme',['foco','pausas','repaso']],['Tener más calma',['presente','meditar','suspiro']],['Tener más energía',['luz-am','caminar','fuerza']],['Estar más con otros',['conexion','gratitud','juego']]];
const TOPE=3,ESTADO=[['energia','Energía'],['foco','Foco'],['animo','Ánimo']];
const S={perfil:{},plan:{},dias:{},semanas:{},chat:{}},pend={},llego={};
let vista='hoy',objetivo=0,dia='',nodo={},lista=false,pensando=null,borrador='',donde='nube';

// Fechas, siempre en hora local
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fecha=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
const mas=(s,n)=>{const d=fecha(s);d.setDate(d.getDate()+n);return iso(d)};
const hoy=()=>iso(new Date()),lunes=s=>mas(s,-((fecha(s).getDay()+6)%7));
const entre=(a,b)=>Math.round((fecha(b)-fecha(a))/864e5);
const dice=(s,o)=>fecha(s).toLocaleDateString('es',o);
const mayus=s=>s[0].toUpperCase()+s.slice(1);
const plural=(n,a,b)=>`${n} ${n===1?a:b}`;

// Guardado: una escritura a la vez por documento, la última gana
function guarda(col,id,o){
  if(o)S[col][id]=o;else delete S[col][id];
  const k=col+'/'+id,ya=k in pend;pend[k]=o;if(!ya)escribe(k,col,id);
  pinta();
}
async function escribe(k,col,id){
  let o;
  try{do{o=pend[k];await(o?Nube.guarda(col,id,JSON.parse(JSON.stringify(o))):Nube.borra(col,id))}while(pend[k]!==o);delete pend[k]}
  catch(e){delete pend[k];console.error(e);avisa('No se pudo guardar. Revisa la conexión y vuelve a intentarlo.')}
}
function recibe(col,m){
  llego[col]=true;Object.keys(pend).forEach(k=>{const[c,id]=k.split('/');if(c===col){if(pend[k])m[id]=pend[k];else delete m[id]}});
  S[col]=m;pinta();
}
let quita;function avisa(t){const a=$('aviso');a.textContent=t;a.hidden=false;clearTimeout(quita);quita=setTimeout(()=>a.hidden=true,5000)}

// Cuentas
const habitos=()=>Object.values(S.plan).filter(h=>nodo[h.id]&&h.estado!=='fuera');
const enMarcha=()=>habitos().filter(h=>h.estado==='marcha'&&h.meta>0);
const hecho=(id,d)=>!!(S.dias[d]&&S.dias[d].hechos&&S.dias[d].hechos[id]);
const veces=(id,a,b)=>{let n=0;for(let d=a;d<=b;d=mas(d,1))if(hecho(id,d))n++;return n};
function cumple(h,n,fin=hoy()){ // porcentaje en los últimos n días, contando desde que empezó
  if(!h.meta)return null;let a=mas(fin,1-n);if(a<h.desde)a=h.desde;const t=entre(a,fin)+1;if(t<1)return null;
  return Math.min(100,Math.round(veces(h.id,a,fin)/Math.max(1,Math.round(h.meta*t/7))*100));
}
function racha(h){
  if(!h.meta)return'';
  if(h.meta===7){let n=0,d=hoy(),perdon=-9,k=0;if(!hecho(h.id,d))d=mas(d,-1);
    for(;d>=h.desde;d=mas(d,-1),k++){if(hecho(h.id,d))n++;else if(k-perdon>=7&&n)perdon=k;else break}
    return n>1?`${n} días seguidos`:''}
  let n=0,l=lunes(hoy());if(veces(h.id,l,mas(l,6))<h.meta)l=mas(l,-7);
  while(mas(l,6)>=h.desde&&veces(h.id,l,mas(l,6))>=h.meta){n++;l=mas(l,-7)}
  return n>1?`${n} semanas seguidas`:'';
}
const listoYa=h=>h.estado==='marcha'&&h.meta>0&&entre(h.desde,hoy())>=20&&cumple(h,21)>=80;
const semana=()=>{const l=lunes(hoy()),hs=habitos().filter(h=>h.meta);let q=0,t=0;
  hs.forEach(h=>{const a=h.desde>l?h.desde:l,m=Math.max(1,Math.round(h.meta*(entre(a,mas(l,6))+1)/7));t+=m;q+=Math.min(m,veces(h.id,l,mas(l,6)))});return[q,t]};
const parte=d=>{const hs=habitos().filter(h=>h.meta===7&&h.desde<=d);return hs.length?hs.filter(h=>hecho(h.id,d)).length/hs.length:null};

// Acciones
function agrega(id){
  const n=nodo[id];if(!n)return;
  const meta=n.m===6?0:n.m===5?1:7;
  if(meta&&enMarcha().length>=TOPE){avisa('Ya tienes tres en marcha. Saca uno o espera a que se vuelva hábito.');return}
  const h=S.plan[id];
  guarda('plan',id,h?{...h,estado:'marcha',desde:hoy()}:{id,estado:'marcha',desde:hoy(),meta,ancla:''});
  avisa(`${n.n} ya está en tu plan.`);
}
function marca(id,d){const o=JSON.parse(JSON.stringify(S.dias[d]||{hechos:{}}));o.hechos=o.hechos||{};if(o.hechos[id])delete o.hechos[id];else o.hechos[id]=1;guarda('dias',d,o)}
function siente(k,v,d){const o=JSON.parse(JSON.stringify(S.dias[d]||{hechos:{}}));if(o[k]===v)delete o[k];else o[k]=v;guarda('dias',d,o)}

// Hoy
const nivel=e=>`<span class="ev">${EVID[e||'']}</span>`;
function pintaHoy(){
  if(dia>hoy()||entre(dia,hoy())>6)dia=hoy();
  const hs=habitos().sort((a,b)=>nodo[a.id].m-nodo[b.id].m),diarios=hs.filter(h=>h.meta===7),ya=diarios.filter(h=>hecho(h.id,dia)).length;
  const esHoy=dia===hoy(),dias=[...Array(7)].map((_,i)=>mas(hoy(),i-6));
  if(!hs.length){pon($('hoy'),`<div class="col"><h1>Empieza con uno</h1><p class="intro">¿Qué quieres mejorar primero?</p>${eligeHTML()}</div>${lado()}`);return}
  pon($('hoy'),`<div class="col"><h1>${esHoy?mayus(dice(dia,{weekday:'long',day:'numeric',month:'long'})):mayus(dice(dia,{weekday:'long',day:'numeric'}))}</h1>
<p class="intro">${!diarios.length?'Marca lo que hagas esta semana.':ya===diarios.length?'Todo lo de este día está hecho.':`${ya} de ${plural(diarios.length,'hecho','hechos')}.`}</p>
<div class="dias" role="group" aria-label="Día">${dias.map(d=>{const p=parte(d);return`<button data-dia="${d}" aria-pressed="${d===dia}" aria-label="${dice(d,{weekday:'long',day:'numeric'})}"><small>${dice(d,{weekday:'short'}).slice(0,3)}</small><b>${fecha(d).getDate()}</b><i style="--p:${Math.round((p||0)*100)}%"></i></button>`}).join('')}</div>
<ul class="habitos">${hs.map(h=>{const n=nodo[h.id],si=hecho(h.id,dia),r=racha(h),l=lunes(dia);
  const dato=[h.estado==='instalado'?'Ya es un hábito':'',h.meta===0?'':h.meta<7?`${veces(h.id,l,mas(l,6))} de ${h.meta} esta semana`:'',r].filter(Boolean).join('. ');
  return`<li${si?' class="si"':''}><button class="marca" data-marca="${h.id}" aria-pressed="${si}" aria-label="${esc(n.n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg></button>
<button class="cual" data-ver="${h.id}"><small>${h.ancla?'Después de '+esc(h.ancla):h.meta===7||!h.meta?MOMENTOS[n.m]:h.meta===1?'Una vez por semana':h.meta+' veces por semana'}</small><b>${esc(n.n)}</b><span>${esc(n.h)}</span>${dato?`<em>${dato}</em>`:''}</button>
${listoYa(h)?`<button class="listo" data-listo="${h.id}">Tres semanas al 80 % o más. Pasarlo a hábito</button>`:''}</li>`}).join('')}</ul>
${enMarcha().length<TOPE?`<details id="otro"${hs.length?'':' open'}><summary>Sumar otro protocolo</summary>${flojo()?'<p class="intro">Esta semana vas por debajo del 70 %. Quizá convenga afianzar lo que ya tienes antes de sumar.</p>':''}${eligeHTML()}</details>`:'<p class="tope">Tienes tres en marcha, el máximo. Cuando uno se vuelva hábito, se abre espacio para otro.</p>'}</div>${lado()}`);
}
const flojo=()=>enMarcha().some(h=>entre(h.desde,hoy())>=6&&cumple(h,7)<70);
const eligeHTML=()=>`<div class="metas" role="group" aria-label="Objetivo">${OBJETIVOS.map(([t],i)=>`<button data-meta="${i}" aria-pressed="${i===objetivo}">${t}</button>`).join('')}</div>
<ul class="elige">${OBJETIVOS[objetivo][1].map(id=>{const n=nodo[id],esta=S.plan[id]&&S.plan[id].estado!=='fuera';return`<li><button class="cual" data-ver="${id}"><small>${MOMENTOS[n.m]}</small><b>${esc(n.n)}</b><span>${esc(n.h)}</span>${nivel(n.e)}</button>${esta?'<span class="esta">En tu plan</span>':`<button class="boton" data-agrega="${id}">Agregar</button>`}</li>`}).join('')}</ul>
<p class="intro">También puedes elegir entre los ${NODOS.length} de la <button class="enlace" data-ir="mapa">red</button> o pedírselo al <button class="enlace" data-ir="coach">coach</button>.</p>`;
function lado(){
  const[q,t]=semana(),d=S.dias[dia]||{};
  return`<div class="lado"><h2>${t?`${q} de ${t}`:'Tu semana'}</h2><p>${t?'esta semana, de lunes a domingo.':'Aquí verás cuánto de tu plan vas cumpliendo.'}</p>
<h3>¿Cómo ${dia===hoy()?'estás hoy':'estabas'}?</h3>${ESTADO.map(([k,n])=>`<div class="escala" role="group" aria-label="${n}"><span>${n}</span>${[1,2,3,4,5].map(v=>`<button data-siente="${k}" data-v="${v}" aria-pressed="${d[k]===v}">${v}</button>`).join('')}</div>`).join('')}
<p class="pie">1 es muy baja y 5 muy alta. Con unos días, en Progreso verás si se mueve con tus hábitos.</p><button class="enlace" data-ir="sueno">${sueno.breve()}</button></div>`;
}

// Sueño: las cuentas y la vista están en sueno.js
const sueno=Sueno({S,nodo,hoy,mas,dice,mayus,entre,fecha,esc,guarda,avisa,hecho,habitos,enMarcha,flojo:()=>flojo(),nivel,marca,TOPE});

// Progreso
function pintaProgreso(){
  const hs=habitos().filter(h=>h.meta),L=[...Array(30)].map((_,i)=>mas(hoy(),i-29)),conDatos=L.filter(d=>ESTADO.some(([k])=>S.dias[d]&&S.dias[d][k]));
  const w=lunes(hoy()),nota=S.semanas[w]||{};
  const bajos=[],altos=[];L.forEach(d=>{const p=parte(d),e=S.dias[d]&&S.dias[d].energia;if(p!==null&&e)(p>=.7?altos:bajos).push(e)});
  const med=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1).replace('.',',');
  const mejor=hs.map(h=>[h,cumple(h,30)]).sort((a,b)=>b[1]-a[1]);
  pon($('progreso'),`<div class="ancho"><h1>${hs.length?`${mejor[0][1]} % en ${esc(nodo[mejor[0][0].id].n.toLowerCase())}`:'Tu progreso'}</h1>
<p class="intro">${hs.length?(hs.length>1?'Es el que mejor llevas. ':'')+'Cumplimiento de los últimos 30 días, o desde que empezaste.':'Cuando agregues un protocolo, aquí verás cada día cumplido.'}</p>
${hs.length?`<div class="tabla">${mejor.map(([h,p])=>`<div class="fila"><button data-ver="${h.id}">${esc(nodo[h.id].n)}</button><div class="puntos" role="img" aria-label="${veces(h.id,L[0],hoy())} días hechos de los últimos 30">${L.map(d=>`<i class="${hecho(h.id,d)?'si':d<h.desde?'antes':''}" title="${dice(d,{day:'numeric',month:'short'})}"></i>`).join('')}</div><b>${p} %</b></div>`).join('')}<div class="fila eje"><span></span><div><span>${dice(L[0],{day:'numeric',month:'short'})}</span><span>hoy</span></div><b></b></div></div>`:''}
<div class="dos"><section><h2>Cómo te sentiste</h2>${conDatos.length?ESTADO.map(([k,n])=>`<div class="serie"><span>${n}</span><div role="img" aria-label="${n}, últimos 30 días">${L.map(d=>{const v=S.dias[d]&&S.dias[d][k];return`<i style="height:${v?v*20:0}%" title="${dice(d,{day:'numeric',month:'short'})}${v?': '+v:''}"></i>`}).join('')}</div></div>`).join(''):'<p>Marca tu energía, foco y ánimo en Hoy. Tarda unos segundos.</p>'}
${altos.length>=5&&bajos.length>=5?`<p>Tu energía fue ${med(altos)} de 5 los días que cumpliste casi todo y ${med(bajos)} los demás. Es una comparación simple: no prueba que cumplir sea la causa.</p>`:conDatos.length?'<p>Con cinco días buenos y cinco flojos podrás comparar tu energía entre unos y otros.</p>':''}</section>
<section><h2>Cierre de la semana</h2><label for="bien">¿Qué te funcionó?</label><textarea id="bien" rows="2" maxlength="400">${esc(nota.bien)}</textarea><label for="cambio">¿Qué harás distinto la próxima?</label><textarea id="cambio" rows="2" maxlength="400">${esc(nota.cambio)}</textarea><button class="boton" data-cierre>Guardar</button></section></div>
<section class="datos"><h2>Tus datos</h2><p>${Nube.modo==='prueba'?(donde==='nube'?'Esta prueba guarda tu plan en tu espacio privado de esta página.':'Esta prueba guarda tu plan solo en este navegador.'):'Solo tu cuenta puede leer tu plan. No se vende ni se usa para publicidad.'} El coach recibe tu plan y tu avance cuando le escribes.</p><button class="enlace" data-copia>Copiar mis datos</button><button class="enlace" data-borra>Borrar todo</button>${Nube.salir?'<button class="enlace" data-salir>Cerrar sesión</button>':''}<a class="enlace" href="${Nube.modo==='web'?'privacidad.html':'#'}"${Nube.modo==='web'?'':' hidden'}>Privacidad</a></section></div>`);
}

// Coach
const charla=()=>Object.values(S.chat).sort((a,b)=>a.t-b.t);
function pintaCoach(){
  const c=charla(),caja=$('charla');
  const cambio=pon(caja,(c.length?c.map(m=>`<div class="${m.de}">${esc(m.texto).split(/\n+/).map(p=>`<p>${p}</p>`).join('')}${(m.proponer||[]).filter(id=>nodo[id]).map(id=>{const e=S.plan[id]&&S.plan[id].estado!=='fuera';return`<div class="sug"><button class="cual" data-ver="${id}"><b>${esc(nodo[id].n)}</b>${nivel(nodo[id].e)}</button>${e?'<span class="esta">En tu plan</span>':`<button class="boton" data-agrega="${id}">Agregar</button>`}</div>`}).join('')}</div>`).join('')
    :`<h1>Pregúntale al coach</h1><p class="intro">Conoce los ${NODOS.length} protocolos, su evidencia y tu plan. No sustituye a un profesional de salud.</p>`)+(pensando?'<div class="coach"><p class="espera">Pensando en tu plan…</p></div>':''));
  pon($('ideas'),(habitos().length?['¿Cómo voy esta semana?','Me cuesta cumplirlo, ¿qué cambio?','¿Qué me conviene sumar después?']:['Duermo mal, ¿por dónde empiezo?','Quiero concentrarme más en el trabajo','Tengo solo cinco minutos al día']).map(t=>`<button data-idea>${t}</button>`).join(''));
  $('enviar').disabled=!!pensando;if(cambio)caja.scrollTop=c.length?caja.scrollHeight:0;
}
const resumen=()=>({hoy:hoy(),plan:habitos().map(h=>({protocolo:nodo[h.id].n,id:h.id,estado:h.estado==='instalado'?'ya es hábito':'en marcha',desde:h.desde,dias_en_plan:entre(h.desde,hoy())+1,meta_por_semana:h.meta||'cuando haga falta',lo_une_a:h.ancla||'nada todavía',cumplimiento_7_dias:cumple(h,7),cumplimiento_30_dias:cumple(h,30),racha:racha(h)||'ninguna'})),
  estado_ultimos_14_dias:[...Array(14)].map((_,i)=>mas(hoy(),i-13)).filter(d=>S.dias[d]&&ESTADO.some(([k])=>S.dias[d][k])).map(d=>({dia:d,energia:S.dias[d].energia,foco:S.dias[d].foco,animo:S.dias[d].animo})),
  sueno_ultimas_14_noches:sueno.resumen(),
  cierre_de_semana:S.semanas[lunes(hoy())]||S.semanas[mas(lunes(hoy()),-7)]||null});
async function pregunta(t){
  t=t.trim().slice(0,600);if(!t||pensando)return;
  const k=Date.now(),turno={de:'yo',texto:t,t:k};pensando=new AbortController();borrador='';$('texto').value='';
  guarda('chat',String(k),turno);
  const reloj=setTimeout(()=>pensando&&pensando.abort(),90000);
  try{
    const r=await Nube.coach(charla().slice(-9).map(({de,texto})=>({de,texto})),resumen(),pensando.signal);
    if(!r||typeof r.respuesta!=='string'||!r.respuesta.trim())throw{code:'vacia'};
    const p=(Array.isArray(r.proponer)?r.proponer:[]).filter(id=>typeof id==='string'&&nodo[id]&&!(S.plan[id]&&S.plan[id].estado!=='fuera')).slice(0,3);
    pensando=null;guarda('chat',String(k+1),{de:'coach',texto:r.respuesta.slice(0,2500),proponer:p,t:k+1});
  }catch(e){
    pensando=null;console.error(e);guarda('chat',String(k));borrador=t;$('texto').value=t;
    avisa(e&&e.message&&Nube.modo==='web'&&e.code==='servidor'?e.message:e&&e.code==='rate_limited'?'El coach está muy ocupado. Prueba en unos minutos.':e&&e.code==='not_granted'?'El coach no tiene permiso para responder en esta vista.':'El coach no pudo responder. Tu mensaje sigue en el cuadro.');
  }finally{clearTimeout(reloj)}
  charla().slice(0,-40).forEach(m=>guarda('chat',String(m.t)));
}

// Mi plan, dentro del panel de cada protocolo
let abierto=null;
function pintaPanel(){
  const c=document.querySelector('#panel .miplan');if(!c||!abierto)return;
  const h=S.plan[abierto],n=nodo[abierto],firma=h?[h.estado==='fuera',h.meta,h.desde].join():'';
  if(c.dataset.firma===firma)return;c.dataset.firma=firma;
  if(!h||h.estado==='fuera'){c.innerHTML=`<button class="boton" data-agrega="${abierto}">Agregar a mi plan</button>`;return}
  c.innerHTML=`<h3>En tu plan desde el ${dice(h.desde,{day:'numeric',month:'long'})}</h3>
<label for="ancla">Lo haré después de…</label><input id="ancla" maxlength="60" placeholder="servirme el café" value="${esc(h.ancla)}">
${h.meta?`<label for="meta">Veces por semana</label><select id="meta">${[1,2,3,4,5,6,7].map(v=>`<option${v===h.meta?' selected':''}>${v}</option>`).join('')}</select>`:'<p>Úsalo cuando haga falta. No cuenta en tu porcentaje.</p>'}
<button class="enlace" data-fuera="${abierto}">Sacarlo de mi plan</button>`;
}
document.addEventListener('protocolo',e=>{abierto=e.detail.id;pintaPanel()});
$('panel').addEventListener('change',e=>{const h=S.plan[abierto];if(!h)return;
  if(e.target.id==='ancla')guarda('plan',abierto,{...h,ancla:e.target.value.trim().replace(/^despu[eé]s de\s+/i,'')});
  if(e.target.id==='meta')guarda('plan',abierto,{...h,meta:+e.target.value})});

// Solo se rehace lo que cambió, para no perder un toque mientras se guarda
function pon(e,h){if(e.__h===h)return false;e.__h=h;e.innerHTML=h;return true}

// Pintar y navegar
const escribiendo=()=>{const a=document.activeElement;return a&&/bien|cambio/.test(a.id)};
function pinta(){
  if(!lista)return;
  window.MIPLAN=new Set(habitos().map(h=>h.id));
  if(vista==='hoy'){const o=$('otro'),a=o&&o.open,y=$('hoy').scrollTop,f=document.activeElement&&document.activeElement.dataset;const sel=f&&(f.marca?`[data-marca="${f.marca}"]`:f.siente?`[data-siente="${f.siente}"][data-v="${f.v}"]`:f.dia?`[data-dia="${f.dia}"]`:f.meta?`[data-meta="${f.meta}"]`:'');
    pintaHoy();if(a&&$('otro'))$('otro').open=true;$('hoy').scrollTop=y;if(sel){const b=$('hoy').querySelector(sel);if(b)b.focus({preventScroll:true})}}
  if(vista==='sueno'&&!sueno.ocupado()){const f=document.activeElement&&document.activeElement.dataset,y=$('sueno').scrollTop,sel=f&&(f.ayer?`[data-ayer="${f.ayer}"]`:f.manana?`[data-manana="${f.manana}"]`:'');
    pon($('sueno'),sueno.html());$('sueno').scrollTop=y;if(sel){const q=$('sueno').querySelector(sel);if(q)q.focus({preventScroll:true})}}
  if(vista==='progreso'&&!escribiendo())pintaProgreso();
  if(vista==='coach')pintaCoach();
  if(vista==='mapa'&&window.Red)Red.dibuja();
  pintaPanel();
}
function ir(v){
  vista=v;['hoy','sueno','mapa','coach','progreso'].forEach(k=>$(k).hidden=k!==v);
  document.querySelectorAll('nav button').forEach(b=>b.dataset.ir===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(window.Red){Red.cierra();if(v==='mapa')Red.mide()}
  if(v==='progreso'&&document.activeElement)document.activeElement.blur();
  pinta();
}
let seguro=0;
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!lista)return;const d=b.dataset;
  if(sueno.clic(b,d,pinta))return;
  if(d.ir)ir(d.ir);else if(d.marca)marca(d.marca,dia);else if(d.ver)Red.abre(d.ver);else if(d.agrega)agrega(d.agrega);
  else if(d.dia){dia=d.dia;pinta()}else if(d.meta){objetivo=+d.meta;pinta()}
  else if(d.siente)siente(d.siente,+d.v,dia);
  else if(d.listo){guarda('plan',d.listo,{...S.plan[d.listo],estado:'instalado'});avisa('Ya es un hábito. Hay espacio para otro.')}
  else if(d.fuera)guarda('plan',d.fuera,{...S.plan[d.fuera],estado:'fuera'});
  else if('idea'in d)pregunta(b.textContent);
  else if('cierre'in d){guarda('semanas',lunes(hoy()),{bien:$('bien').value.trim(),cambio:$('cambio').value.trim()});avisa('Guardado. El coach lo tendrá en cuenta.')}
  else if('copia'in d)navigator.clipboard.writeText(JSON.stringify(S,null,1)).then(()=>avisa('Copiado. Pégalo donde quieras guardarlo.'),()=>avisa('El navegador no dejó copiar.'));
  else if('salir'in d)Nube.salir();
  else if('borra'in d){if(Date.now()-seguro>6000){seguro=Date.now();b.textContent='Pulsa otra vez para borrar todo. No se puede deshacer';return}
    seguro=0;borraTodo()}
});
async function borraTodo(){
  try{for(const c of['chat','dias','semanas','plan','perfil'])for(const id of Object.keys(S[c]))await Nube.borra(c,id);
    if(Nube.borrarCuenta)await Nube.borrarCuenta();location.reload()}
  catch(e){console.error(e);avisa(e&&e.code==='auth/requires-recent-login'?'Tus datos se borraron. Para borrar también la cuenta, cierra sesión, entra de nuevo y repite.':'No se pudo borrar todo. Vuelve a intentarlo.')}
}
$('sueno').oninput=e=>sueno.escribe(e);
$('sueno').onsubmit=e=>{e.preventDefault();sueno.envia()};
$('forma').onsubmit=e=>{e.preventDefault();pregunta($('texto').value)};
$('texto').oninput=e=>{borrador=e.target.value};
$('texto').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();pregunta(e.target.value)}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&lista&&dia!==hoy()&&ultimo!==hoy()){dia=ultimo=hoy();pinta()}});
let ultimo=hoy();

// Entrada
async function abre(){
  $('acceso').hidden=true;$('cargando').hidden=false;
  try{await Nube.contenido()}catch(e){console.error(e);$('cargando').textContent=(e&&e.message)||'No se pudo cargar. Recarga la página.';return}
  NODOS.forEach(n=>nodo[n.id]=n);dia=hoy();lista=true;$('cargando').hidden=true;$('app').hidden=false;
  const h=location.hash.slice(1),v=window.__estado||{};if(v.borrador){borrador=v.borrador;$('texto').value=borrador}
  ir(nodo[h]?'mapa':h==='sueno'?h:v.vista||'hoy');if(nodo[h])Red.abre(h);
}
window.App={
  // Se llama cuando hay sesión. Pide el consentimiento la primera vez
  async sesion(){
    ['perfil','plan','dias','semanas','chat'].forEach(c=>Nube.escucha(c,m=>{recibe(c,m);if(c==='perfil'&&!lista&&!abriendo)decide()},e=>{console.error(e);avisa('No se pudieron leer tus datos.');if(c==='perfil'&&!lista)$('cargando').textContent='No se pudieron leer tus datos. Recarga la página.'}));
  },
  guarda,avisa,esc,donde:d=>donde=d
};
let abriendo=false;
function decide(){
  $('cargando').hidden=true;
  if(S.perfil.yo&&S.perfil.yo.acepta){abriendo=true;abre();return}
  $('acceso').hidden=false;$('entrada').hidden=true;$('permiso').hidden=false;
}
$('permiso').onsubmit=e=>{e.preventDefault();if(!$('mayor').checked||!$('acepta').checked){avisa('Para seguir, marca las dos casillas.');return}
  abriendo=true;guarda('perfil','yo',{acepta:new Date().toISOString(),version:'2026-12-23'});abre()};
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({vista,borrador}));
const arranca=async d=>{window.__estado=d||{};const r=await Nube.inicia();if(r&&r.lista){donde=r.donde;App.sesion()}};
if(hot&&hot.ready)hot.ready(arranca);else arranca(hot&&hot.data);
}
