// ticker: repeat the words until each half of the track is at least as wide as the screen, then the -50% loop
// never shows a gap on wide monitors. The duration grows with the copies so the speed stays 28s per copy.
(function(){const t=document.getElementById('track'),base=t.innerHTML;let n=0;
  function fill(){const w=n?t.scrollWidth/(2*n):t.scrollWidth,k=Math.max(1,Math.ceil(Math.max(screen.width,innerWidth)/w));
    if(k!==n){n=k;t.innerHTML=base.repeat(2*n);t.style.animationDuration=28*n+'s';}}
  fill();document.fonts.ready.then(fill);addEventListener('resize',fill);})();
// fit masthead to width: the spec's size is 94% of the viewport width, capped at 330px.
// MAST_SIZE scales that: 80% on desktop, full size in the phone layout (below 820px). Keep in step with LOGO_SIZE in hero3d.js.
const MAST_SIZE=()=>innerWidth<820?1:0.8;
function fitMast(){const m=document.getElementById('mast');m.style.fontSize='100px';m.style.right='auto';const w=m.getBoundingClientRect().width;m.style.right='';m.style.fontSize=MAST_SIZE()*Math.min(330,100*innerWidth*0.94/w)+'px';m.classList.add('fit')}
document.fonts.ready.then(fitMast);addEventListener('resize',fitMast);setTimeout(fitMast,1500);
// reveal on scroll
(function(){const els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach((e,i)=>{e.style.transitionDelay=(e.parentElement.querySelectorAll(':scope > .reveal').length>1?[...e.parentElement.children].indexOf(e)%4*80:0)+'ms';io.observe(e)});})();
// fallback if 3D never boots
setTimeout(()=>{if(!window.__3dok)document.body.classList.add('no3d')},4000);
