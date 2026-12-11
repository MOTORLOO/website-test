// ticker: duplicate track for a seamless loop
(function(){const t=document.getElementById('track');t.innerHTML+=t.innerHTML;})();
// fit masthead to width
function fitMast(){const m=document.getElementById('mast');m.style.fontSize='100px';m.style.right='auto';const w=m.getBoundingClientRect().width;m.style.right='';m.style.fontSize=Math.min(330,100*innerWidth*0.94/w)+'px';m.classList.add('fit')}
document.fonts.ready.then(fitMast);addEventListener('resize',fitMast);setTimeout(fitMast,1500);
// reveal on scroll
(function(){const els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach((e,i)=>{e.style.transitionDelay=(e.parentElement.querySelectorAll(':scope > .reveal').length>1?[...e.parentElement.children].indexOf(e)%4*80:0)+'ms';io.observe(e)});})();
// fallback if 3D never boots
setTimeout(()=>{if(!window.__3dok)document.body.classList.add('no3d')},4000);
