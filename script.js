const intro=document.getElementById('intro'),login=document.getElementById('login'),
form=document.getElementById('form'),input=document.getElementById('code'),error=document.getElementById('error'),
btn=form.querySelector('button');
const VALID_LENS=new Set([9,16]);
const rawValue=()=>input.value.replace(/[^a-z0-9]/gi,'').toUpperCase().slice(0,16);
const formatCode=raw=>raw.length>9?(raw.match(/.{1,4}/g)||[]).join('-'):raw;
const isReady=()=>VALID_LENS.has(rawValue().length);
setTimeout(()=>{intro.classList.add('done');login.classList.remove('hidden');const ft=document.getElementById('foot');ft.classList.remove('hidden');requestAnimationFrame(()=>{login.classList.add('show');ft.classList.add('show')});input.focus()},2700);
const syncBtn=()=>{btn.disabled=!isReady()};
input.addEventListener('input',()=>{
  input.value=formatCode(rawValue());
  error.textContent='';
  syncBtn();
});
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const raw=rawValue();
  if(!VALID_LENS.has(raw.length)){error.textContent='Ingresa un código válido.';return}
  btn.disabled=true;error.textContent='';
  try{
    const r=await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:raw})});
    const d=await r.json().catch(()=>({}));
    if(r.ok&&d.ok){login.style.transition='opacity .3s,transform .3s';login.style.opacity=0;login.style.transform='scale(.97)';setTimeout(()=>{window.location.href='home.html'},280);return}
    error.textContent=d.error||'Código incorrecto.';
    input.classList.remove('shake');void input.offsetWidth;input.classList.add('shake');
  }catch{error.textContent='No se pudo verificar. Intenta de nuevo.';}
  finally{syncBtn()}
});
syncBtn();
