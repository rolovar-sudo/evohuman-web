// Registro, guardado y coach en la web: Firebase para la cuenta y los datos, PHP para el contenido y la IA.
window.Nube=(()=>{
  const $=i=>document.getElementById(i);
  let auth,fs,yo=null,dentro=false;
  const col=c=>fs.collection('usuarios').doc(yo.uid).collection(c);
  const fallo=(m,c='servidor')=>Object.assign(new Error(m),{code:c});
  const ERR={'auth/email-already-in-use':'Ese correo ya tiene cuenta. Entra con tu contraseña.','auth/invalid-email':'Revisa el correo.','auth/weak-password':'Usa una contraseña de 8 caracteres o más.','auth/password-does-not-meet-requirements':'Usa una contraseña de 8 caracteres o más.','auth/invalid-credential':'El correo o la contraseña no coinciden.','auth/wrong-password':'El correo o la contraseña no coinciden.','auth/user-not-found':'El correo o la contraseña no coinciden.','auth/too-many-requests':'Demasiados intentos. Espera unos minutos.','auth/network-request-failed':'No hay conexión. Vuelve a intentarlo.'};
  const dice=e=>ERR[e&&e.code]||'No se pudo completar. Vuelve a intentarlo.';
  const vuelta=()=>({url:location.origin.replace('//www.','//')+location.pathname});
  function muestra(html){$('cargando').hidden=true;$('app').hidden=true;$('acceso').hidden=false;$('permiso').hidden=true;$('entrada').hidden=false;$('entrada').innerHTML=html}
  const espera=(f,si)=>f.querySelectorAll('button').forEach(b=>b.disabled=si);

  function formulario(modo,correo='',nota=''){
    const crear=modo==='crear',olvido=modo==='olvido';
    muestra(`<form id="cuenta"><h2>${crear?'Crea tu cuenta':olvido?'Cambia tu contraseña':'Entra a tu cuenta'}</h2>
<p class="intro">${crear?'Es gratis. Te enviaremos un correo para confirmar que eres tú.':olvido?'Te enviaremos un enlace para elegir una nueva.':'Tu plan te espera donde lo dejaste.'}</p>
<label for="correo">Correo</label><input id="correo" type="email" autocomplete="username" required maxlength="160">
${olvido?'':`<label for="clave">Contraseña${crear?', 8 caracteres o más':''}</label><input id="clave" type="password" autocomplete="${crear?'new-password':'current-password'}" required${crear?' minlength="8"':''}>`}
<button class="boton">${crear?'Crear cuenta':olvido?'Enviar enlace':'Entrar'}</button><p class="error" role="alert" id="nota2"></p>
<p class="intro"><button type="button" class="enlace" data-modo="${crear?'entrar':'crear'}">${crear?'Ya tengo cuenta':'Crear una cuenta'}</button>${crear||olvido?'':' <button type="button" class="enlace" data-modo="olvido">Olvidé mi contraseña</button>'}</p>
<p class="intro"><a href="privacidad.html">Qué datos guardamos y para qué</a></p></form>`);
    $('correo').value=correo;$('nota2').textContent=nota;
    $('cuenta').onclick=e=>{const b=e.target.closest('[data-modo]');if(b)formulario(b.dataset.modo,$('correo').value)};
    $('cuenta').onsubmit=async e=>{
      e.preventDefault();const c=$('correo').value.trim().toLowerCase(),f=e.target;espera(f,true);$('nota2').textContent='';
      try{
        if(crear){const r=await auth.createUserWithEmailAndPassword(c,$('clave').value);await r.user.sendEmailVerification(vuelta()).catch(console.error)}
        else if(olvido){await auth.sendPasswordResetEmail(c,vuelta()).catch(x=>{if(x.code!=='auth/user-not-found')throw x});formulario('entrar',c,'Si ese correo tiene cuenta, el enlace va en camino. Mira también en no deseados.')}
        else await auth.signInWithEmailAndPassword(c,$('clave').value);
      }catch(x){console.error(x);$('nota2').textContent=dice(x);espera(f,false)}
    };
  }
  function confirma(){
    muestra(`<form id="cuenta"><h2>Confirma tu correo</h2><p class="intro">Enviamos un enlace a <b id="aquien"></b>. Ábrelo y vuelve aquí. Si no lo ves, mira en no deseados.</p>
<button class="boton">Ya lo confirmé</button><p class="error" role="alert" id="nota2"></p>
<p class="intro"><button type="button" class="enlace" data-otra>Enviar otra vez</button> <button type="button" class="enlace" data-fin>Usar otro correo</button></p></form>`);
    $('aquien').textContent=auth.currentUser.email;
    $('cuenta').onsubmit=async e=>{e.preventDefault();try{await auth.currentUser.reload();if(auth.currentUser.emailVerified)await entra(auth.currentUser);else $('nota2').textContent='Todavía no aparece confirmado. Abre el enlace del correo y prueba otra vez.'}catch(x){$('nota2').textContent=dice(x)}};
    $('cuenta').onclick=async e=>{if(e.target.closest('[data-fin]'))auth.signOut();
      if(e.target.closest('[data-otra]'))try{await auth.currentUser.sendEmailVerification(vuelta());$('nota2').textContent='Enviado.'}catch(x){$('nota2').textContent=dice(x)}};
  }
  async function entra(u){
    if(dentro)return;dentro=true;yo=u;
    $('acceso').hidden=true;$('cargando').hidden=false;
    await u.getIdToken(true); // para que las reglas vean el correo ya confirmado
    App.sesion();
  }
  async function pide(ruta,cuerpo,senal){
    const r=await fetch('api/'+ruta,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...cuerpo,token:await yo.getIdToken()}),signal:senal});
    const j=await r.json().catch(()=>null);if(!r.ok||!j)throw fallo(j&&j.error||'El servidor no respondió. Vuelve a intentarlo.');return j;
  }
  return{
    modo:'web',
    async inicia(){
      const c=window.EVOHUMAN_FIREBASE;
      if(!window.firebase||!c||!c.apiKey){$('cargando').textContent='El registro todavía no está activo.';return{lista:false}}
      firebase.initializeApp(c);auth=firebase.auth();auth.languageCode='es';fs=firebase.firestore();
      auth.onAuthStateChanged(u=>{
        if(!u){if(dentro){location.reload();return}formulario('crear')}
        else if(!u.emailVerified)confirma();
        else entra(u).catch(e=>{console.error(e);dentro=false;formulario('entrar',u.email,dice(e))});
      });
      return{lista:false,donde:'nube'};
    },
    async contenido(){
      const d=await pide('contenido.php',{});
      window.NODOS=d.nodos;window.LAZOS=d.lazos;window.EPISODIOS=d.episodios;
      await new Promise((ok,mal)=>{const s=document.createElement('script');s.src='red.js?v=3';s.onload=ok;s.onerror=mal;document.body.append(s)});
    },
    escucha(c,da,falla){col(c).onSnapshot(s=>{const m={};s.docs.forEach(d=>m[d.id]=d.data());if(c==='perfil'&&s.metadata.fromCache&&s.empty)return;da(m)},falla)},
    guarda:(c,id,o)=>col(c).doc(id).set(o),
    borra:(c,id)=>col(c).doc(id).delete(),
    coach:(turnos,datos,senal)=>pide('coach.php',{turnos,datos},senal),
    salir:()=>auth.signOut(),
    borrarCuenta:()=>auth.currentUser.delete()
  };
})();
