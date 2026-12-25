// Diario de sueño. Cada noche se guarda en el día en que la persona despierta: dias[fecha].sueno
// {a: apagó la luz, t: minutos en dormirse, v: minutos sin dormir a mitad de la noche, d: despertó, c: cómo durmió, de 1 a 5}
window.Sueno=k=>{
  const{S,nodo,hoy,mas,dice,mayus,entre,fecha,esc,guarda,avisa,hecho,habitos,enMarcha,flojo,nivel,TOPE}=k;
  const HABITOS=['horario','luz-am','cafeina','poca-luz','pantallas','fresco','alcohol','siesta','caminar','cardio'];
  const TARDE=[[5,'5 min'],[15,'15'],[30,'30'],[60,'1 h'],[90,'Más']],DESPIERTO=[[0,'Nada'],[10,'10 min'],[30,'30'],[60,'1 h'],[90,'Más']];
  const PREGUNTAS=[['t','¿Cuánto tardaste en dormirte?',TARDE],['v','¿Cuánto tiempo pasaste sin dormir a mitad de la noche?',DESPIERTO],['c','¿Cómo dormiste?',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']]]];
  let manana='',b=null,seguro=0;

  // Cuentas, en minutos
  const min=h=>{const[a,m]=h.split(':').map(Number);return a*60+m},dia=n=>((n%1440)+1440)%1440;
  const hora=n=>{n=dia(Math.round(n));return`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`};
  const dura=n=>{n=Math.round(n);const h=Math.floor(n/60),m=n%60;return h?`${h} h${m?` ${m} min`:''}`:`${m} min`};
  const cama=s=>dia(min(s.d)-min(s.a)),duerme=s=>cama(s)-s.t-s.v;
  const noche=f=>S.dias[f]&&S.dias[f].sueno||null;
  const noches=n=>[...Array(n)].map((_,i)=>mas(hoy(),i-n+1)).filter(noche).map(f=>({f,...noche(f)}));
  const corte=(a,p)=>{a=[...a].sort((x,y)=>x-y);const i=(a.length-1)*p,j=Math.floor(i);return a[j]+(a[Math.min(j+1,a.length-1)]-a[j])*(i-j)};
  const media=a=>a.reduce((x,y)=>x+y,0)/a.length;
  const dificil=s=>s.t>=30||s.v>=30;
  // Las horas dan la vuelta a medianoche, así que se miden desde 15 horas antes del último despertar
  const base=L=>min(L[L.length-1].d)-900,desde=(h,b0)=>dia(min(h)-b0);
  const activo=()=>!!(S.perfil.yo&&S.perfil.yo.sueno);

  function permiso(){return`<div class="col"><h1>Anota cómo duermes</h1>
<p class="intro">Cinco preguntas al despertar, menos de un minuto. Con unas noches verás tu horario real y qué hábitos van junto con tus mejores noches.</p>
<p class="intro">Tu sueño es un dato de salud. Se guarda en tu cuenta, no lo ve tu empresa, y el coach lo lee solo cuando le escribes. Puedes borrarlo aquí mismo cuando quieras.</p>
<button class="boton" data-sueno="activa">Acepto y empiezo mi diario</button>
<p class="intro">No es una prueba médica ni da un diagnóstico. <a href="../sueno/">Qué se sabe del sueño</a></p></div><div class="lado"><h3>Si algo te preocupa, no esperes al diario</h3><p>Roncar fuerte con pausas al respirar o dormirte sin querer de día son motivos para consultar ya.</p><p><a href="../sueno/#consulta">Cuándo consultar</a></p></div>`}

  function formulario(){
    const v=noche(manana);if(!b||b.f!==manana)b={f:manana,...(v||{})};
    return`<form id="noche" novalidate><div class="horas"><div><label for="sa">¿A qué hora apagaste la luz?</label><input type="time" id="sa" value="${esc(b.a)}"></div><div><label for="sd">¿A qué hora despertaste?</label><input type="time" id="sd" value="${esc(b.d)}"></div></div>
${PREGUNTAS.map(([q,t,o])=>`<div class="cuanto" role="group" aria-label="${t}"><p>${t}</p><div>${o.map(([n,x])=>`<button type="button" data-responde="${q}" data-n="${n}" aria-pressed="${b[q]===n}">${x}</button>`).join('')}</div>${q==='c'?'<small>1 es muy mal y 5 muy bien.</small>':''}</div>`).join('')}
<p class="error" role="alert" id="mal"></p><button class="boton">Guardar esta noche</button>${v?' <button type="button" class="enlace" data-sueno="deja">Dejarla como estaba</button>':''}</form>`}

  function linea(L){
    const b0=base(L),P=L.map(s=>{const fin=desde(s.d,b0);return{s,ini:fin-cama(s),fin}});
    const A=Math.floor((Math.min(...P.map(p=>p.ini))+b0)/60)*60-b0,Z=Math.ceil((Math.max(...P.map(p=>p.fin))+b0)/60)*60-b0,x=n=>((n-A)/(Z-A)*100).toFixed(2);
    const paso=Z-A>720?180:120,marcas=[];for(let n=Math.ceil((A+b0)/paso)*paso-b0;n<=Z;n+=paso)marcas.push(n);
    const de=new Map(P.map(p=>[p.s.f,p])),F=[...Array(14)].map((_,i)=>mas(hoy(),-i)).filter(f=>f>=L[0].f);
    return`<div class="noches"><div class="hora" aria-hidden="true"><span></span><div>${marcas.map(n=>`<i style="left:${x(n)}%">${hora(n+b0)}</i>`).join('')}</div><b></b></div>
${F.map(f=>{const p=de.get(f),d=`<span>${dice(f,{weekday:'short',day:'numeric'})}</span>`;if(!p)return`<div class="una">${d}<div></div><b>Sin anotar</b></div>`;const s=p.s;
      return`<div class="una" role="img" aria-label="${dice(f,{weekday:'long',day:'numeric'})}: de ${s.a} a ${s.d}, ${dura(duerme(s))} de sueño">${d}<div><i class="t" style="left:${x(p.ini)}%;width:${((p.fin-p.ini)/(Z-A)*100).toFixed(2)}%"><u style="left:${(s.t/cama(s)*100).toFixed(1)}%"></u></i></div><b>${dura(duerme(s))}</b></div>`}).join('')}</div>
<p class="pie">Cada barra va de cuando apagaste la luz a cuando despertaste. La parte clara es lo que tardaste en dormirte. Las horas de la derecha descuentan ese rato y lo que pasaste sin dormir a mitad de la noche.</p>`}

  function tipica(L){
    if(L.length<5)return`<h2>Tu noche típica</h2><p class="intro">${L.length?`Aparece con cinco noches. Llevas ${L.length}.`:'Aparece con cinco noches.'}</p>`;
    const b0=base(L),D=L.map(s=>desde(s.d,b0)),I=L.map((s,i)=>D[i]-cama(s)),va=corte(D,.1),vb=corte(D,.9),m=Math.round(corte(L.map(duerme),.5)/5)*5,r=n=>Math.round((n+b0)/5)*5;
    return`<h2>Duermes ${dura(m)} en una noche típica</h2><p class="intro">${m<420?'La recomendación para personas adultas es de siete horas o más.':'Estás en las siete horas o más que se recomiendan para personas adultas.'} Sueles apagar la luz hacia las ${hora(r(corte(I,.5)))}. ${vb-va<=60?`Despiertas casi siempre entre las ${hora(r(va))} y las ${hora(r(vb))}, un horario bastante constante.`:`Despiertas entre las ${hora(r(va))} y las ${hora(r(vb))}. Es mucha diferencia, y una hora de levantarse más fija suele ser un buen comienzo.`}</p>`}

  function compara(){
    const L=noches(60),filas=[],pone=(n,A,B,f,si,no)=>{if(A.length>=5&&B.length>=5)filas.push(`<div class="par"><b>${n}</b><div><span>${si}</span><strong>${f(media(A))}</strong><small>${A.length} noches</small></div><div><span>${no}</span><strong>${f(media(B))}</strong><small>${B.length} noches</small></div></div>`)};
    HABITOS.filter(id=>S.plan[id]&&nodo[id]).forEach(id=>{const A=[],B=[];L.filter(s=>mas(s.f,-1)>=S.plan[id].desde).forEach(s=>(hecho(id,mas(s.f,-1))?A:B).push(duerme(s)));pone(esc(nodo[id].n),A,B,n=>dura(Math.round(n/5)*5),'Si lo cumples','Si no')});
    const A=[],B=[];L.forEach(s=>{const e=S.dias[s.f].energia;if(e)(duerme(s)>=420?A:B).push(e)});pone('Tu energía ese día',A,B,n=>n.toFixed(1).replace('.',',')+' de 5','Con 7 h o más','Con menos');
    return`<h2>Tus hábitos y tus noches</h2>${filas.length?filas.join('')+'<p class="pie">Son promedios de tus propias noches. Que dos cosas vayan juntas no prueba que una cause la otra.</p>':'<p class="intro">Cuando un hábito tenga cinco noches cumplidas y cinco sin cumplir, aquí verás cuánto duermes en cada caso.</p>'}`}

  function siguiente(L){
    const faltan=HABITOS.filter(id=>nodo[id]&&!(S.plan[id]&&S.plan[id].estado!=='fuera'));
    if(L.length<5)return'<p>Con cinco noches anotadas te diremos por dónde empezar.</p>';
    if(enMarcha().length>=TOPE)return'<p>Ya tienes tres protocolos en marcha. Afianza esos antes de sumar otro.</p>';
    if(flojo())return'<p>Esta semana vas por debajo del 70 % en tu plan. Haz más fácil lo que ya tienes antes de sumar otro.</p>';
    const b0=base(L),D=L.map(s=>desde(s.d,b0)),mueve=corte(D,.9)-corte(D,.1),orden=[];
    if(mueve>60)orden.push(['horario','Tu hora de despertar cambia bastante de un día a otro.'],['luz-am','Tu hora de despertar cambia bastante de un día a otro.']);
    if(corte(L.map(s=>s.t),.5)>=30)orden.push(['poca-luz','Sueles tardar media hora o más en dormirte.'],['pantallas','Sueles tardar media hora o más en dormirte.']);
    if(corte(L.map(s=>s.v),.5)>=30)orden.push(['cafeina','Sueles pasar media hora o más sin dormir a mitad de la noche.'],['alcohol','Sueles pasar media hora o más sin dormir a mitad de la noche.']);
    if(corte(L.map(duerme),.5)<420)orden.push(['cafeina','Duermes menos de siete horas en una noche típica.'],['pantallas','Duermes menos de siete horas en una noche típica.']);
    const o=orden.find(([id])=>faltan.includes(id));
    if(!o)return'<p>Tus noches van bien o ya tienes en tu plan lo que sugeriríamos. No hace falta sumar nada.</p>';
    const n=nodo[o[0]];return`<p>${o[1]} Podrías probar esto:</p><button class="cual" data-ver="${n.id}"><b>${esc(n.n)}</b><span>${esc(n.h)}</span>${nivel(n.e)}</button><button class="boton" data-agrega="${n.id}">Agregar a mi plan</button>`}

  function lado(L){
    const ayer=mas(manana,-1),mios=habitos().filter(h=>HABITOS.includes(h.id));
    return`<div class="lado"><h3>Lo que hiciste el ${dice(ayer,{weekday:'long',day:'numeric'})}</h3>${mios.length?`<ul class="ayer">${mios.map(h=>{const si=hecho(h.id,ayer);return`<li${si?' class="si"':''}><button class="marca" data-ayer="${h.id}" aria-pressed="${si}" aria-label="${esc(nodo[h.id].n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg></button><button class="cual" data-ver="${h.id}"><b>${esc(nodo[h.id].n)}</b></button></li>`}).join('')}</ul>`:'<p>Todavía no tienes en tu plan hábitos que influyan en el sueño.</p>'}
<h3>Qué probar después</h3>${siguiente(L)}
<h3>¿Dudas?</h3><p><button class="enlace" data-ir="coach">Pregúntale al coach</button></p><p><a href="../sueno/">Lee la explicación completa del sueño</a></p></div>`}

  const alerta=()=>{const n=noches(21).filter(dificil).length;return n<9?'':`<div class="alerta"><h2>${n} noches difíciles en tres semanas</h2><p>Tardaste media hora o más en dormirte, o la pasaste sin dormir a mitad de la noche. Si esto te pasa desde hace tres meses y lo notas de día, consulta con un profesional de salud. Hay un tratamiento sin pastillas que funciona. <a href="../sueno/#consulta">Cuándo consultar</a></p></div>`};

  return{
    html(){
      if(!activo())return permiso();
      if(!manana||manana>hoy()||entre(manana,hoy())>6){manana=hoy();b=null}
      const L=noches(14),s=noche(manana),edita=!s||b&&b.f===manana,D=[...Array(7)].map((_,i)=>mas(hoy(),i-6)),es=manana===hoy();
      return`<div class="col"><h1>${s?`Dormiste ${dura(duerme(s))}`:es?'¿Cómo dormiste anoche?':`¿Cómo dormiste la noche del ${dice(mas(manana,-1),{weekday:'long'})}?`}</h1>
<div class="dias" role="group" aria-label="Mañana en que despertaste">${D.map(f=>`<button data-manana="${f}" aria-pressed="${f===manana}" aria-label="${dice(f,{weekday:'long',day:'numeric'})}${noche(f)?', anotada':''}"><small>${dice(f,{weekday:'short'}).slice(0,3)}</small><b>${fecha(f).getDate()}</b><i style="--p:${noche(f)?100:0}%"></i></button>`).join('')}</div>
${edita?formulario():`<p class="intro">Apagaste la luz a las ${hora(min(s.a))} y despertaste a las ${hora(min(s.d))}. ${s.c} de 5. <button class="enlace" data-sueno="corrige">Corregir</button></p>`}
${alerta()}${L.length?`<h2>Tus últimas noches</h2>${linea(L)}`:''}${tipica(L)}${compara()}
<p class="intro">¿Notas que pensar en estos datos te quita el sueño? Deja de anotar unas semanas. El diario está para ayudarte, no para ponerte nota.</p>
<button class="enlace" data-sueno="borra">Borrar mi diario de sueño</button></div>${lado(L)}`},
    ocupado:()=>{const a=document.activeElement;return!!(a&&a.type==='time')},
    breve(){const s=activo()&&noche(hoy());return s?`Dormiste ${dura(duerme(s))}`:'Anotar cómo dormiste'},
    resumen(){if(!activo())return undefined;return noches(14).map(s=>({desperto_el:s.f,apago_la_luz:s.a,desperto:s.d,tardo_en_dormirse_min:s.t,despierto_de_noche_min:s.v,horas_dormidas:+(duerme(s)/60).toFixed(1),como_durmio_1_a_5:s.c}))},
    // Devuelve true si el toque era del diario
    clic(q,d,pinta){
      if(d.manana){manana=d.manana;b=null;pinta()}
      else if(d.responde){b[d.responde]=+d.n;q.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===q))}
      else if(d.ayer)k.marca(d.ayer,mas(manana,-1));
      else if(d.sueno==='activa')guarda('perfil','yo',{...S.perfil.yo,sueno:new Date().toISOString()});
      else if(d.sueno==='corrige'){b={f:manana,...noche(manana)};pinta()}
      else if(d.sueno==='deja'){b=null;pinta()}
      else if(d.sueno==='borra'){if(Date.now()-seguro>6000){seguro=Date.now();q.textContent='Pulsa otra vez para borrar todas tus noches. No se puede deshacer';return true}
        seguro=0;b=null;Object.keys(S.dias).filter(noche).forEach(f=>{const{sueno,...o}=S.dias[f];guarda('dias',f,Object.keys(o).length>1||Object.keys(o.hechos||{}).length?o:undefined)});
        const{sueno,...yo}=S.perfil.yo;guarda('perfil','yo',yo);avisa('Borramos tu diario de sueño. Tu plan sigue igual.')}
      else return false;
      return true},
    escribe(e){if(b&&e.target.id==='sa')b.a=e.target.value;if(b&&e.target.id==='sd')b.d=e.target.value},
    envia(){
      const mal=t=>{document.getElementById('mal').textContent=t};
      if(!b.a||!b.d)return mal('Faltan las dos horas.');
      if(b.t===undefined||b.v===undefined||!b.c)return mal('Responde las tres preguntas. Vale una respuesta aproximada.');
      const n=duerme(b);if(cama(b)>960)return mal('Son más de 16 horas en la cama. Revisa las dos horas.');if(n<0)return mal('No cuadra: el tiempo sin dormir es mayor que la noche. Revisa las horas.');
      const{f,a,d,t,v,c}=b;b=null;if(document.activeElement)document.activeElement.blur();
      guarda('dias',f,{hechos:{},...S.dias[f],sueno:{a,d,t,v,c}});avisa('Noche guardada.')}
  }
};
