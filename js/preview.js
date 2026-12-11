(function(){
  if(location.hash==='#mobile-preview'){document.documentElement.classList.add('preview-mode');return;}
  const box=document.getElementById('phonebox'),phone=document.getElementById('phone'),btns=document.querySelectorAll('[data-view]');
  function fit(){const s=Math.min(1,(innerHeight-104)/868,(innerWidth-40)/414);phone.style.transform='scale('+s+')';}
  function set(v){
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
    if(v==='mobile'){
      if(!phone.firstChild){const f=document.createElement('iframe');f.title='MOTORLOO on a phone';f.src=location.pathname+location.search+'#mobile-preview';phone.appendChild(f);}
      fit();box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    }else{box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  }
  btns.forEach(b=>b.addEventListener('click',()=>set(b.dataset.view)));
  box.addEventListener('click',e=>{if(e.target===box)set('desktop')});
  addEventListener('keydown',e=>{if(e.key==='Escape')set('desktop')});
  addEventListener('resize',fit);
})();
