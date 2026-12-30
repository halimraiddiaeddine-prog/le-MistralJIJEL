document.documentElement.classList.add('js-reveal-ready');
(function(){
 const WHATSAPP='213550161652'; // À CONFIRMER : ce numéro doit avoir WhatsApp
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
  items.forEach(i=>io.observe(i));
 }else items.forEach(i=>i.classList.add('in'));
 const f=document.getElementById('form'),$=id=>document.getElementById(id);
 f.hidden=false;
 const pad=n=>String(n).padStart(2,'0'),now=new Date();
 $('date').min=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
 f.addEventListener('input',()=>{$('resultat').hidden=true;$('erreur').textContent=''});
 f.addEventListener('submit',e=>{
  e.preventDefault();
  const d=$('date').value,h=$('heure').value,n=$('nom').value.trim();
  const day=new Date(d+'T12:00'),friday=day.getDay()===5,open=friday?'18:00':'11:30';
  let err='';
  if(!n||!d||!h)err='Merci de remplir tous les champs.';
  else if(d<$('date').min)err='Choisissez une date à venir.';
  else if(h<open||h>'22:30')err=(friday?'Le vendredi':'Ce jour-là')+', nous sommes ouverts de '+open+' à 22:30.';
  else if(new Date(d+'T'+h)<new Date())err='Cette heure est déjà passée.';
  $('erreur').textContent=err;
  if(err){$('resultat').hidden=true;return}
  const msg='Bonjour Le Mistral,\nJe souhaite réserver une table.\nNom : '+n+'\nDate : '+day.toLocaleDateString('fr-FR')+'\nHeure : '+h+'\nPersonnes : '+$('nb').value;
  $('message').textContent=msg;
  $('wa').href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg);
  $('resultat').hidden=false;
 });
})();

(function(){
 const btn=document.getElementById('ouvrir-menu'),menu=document.getElementById('menu');
 const chips=[...menu.querySelectorAll('.chips a')],cats=[...menu.querySelectorAll('.cat')];
 function show(open){menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)}
 function pick(id){
  cats.forEach(c=>c.classList.toggle('open',c.id===id));
  chips.forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('active',on);a.setAttribute('aria-current',on)});
 }
 btn.addEventListener('click',()=>show(!menu.classList.contains('open')));
 document.querySelectorAll('a[href="#carte"]').forEach(a=>a.addEventListener('click',()=>show(true)));
 chips.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pick(a.hash.slice(1))}));
})();

(function(){
 const head=document.querySelector('.header'),top=()=>head.classList.toggle('top',scrollY<=2);
 top();addEventListener('scroll',top,{passive:true});
 const box=document.querySelector('.lights');
 for(let s=0;s<18;s++)for(let k=0;k<7;k++){
  const i=document.createElement('i');
  i.style.cssText='left:'+(s*5.8+1)+'%;top:'+(k*13+(s%3)*4+3)+'%;animation-delay:-'+((s*7+k*11)%32)/10+'s';
  box.appendChild(i);
 }
})();
