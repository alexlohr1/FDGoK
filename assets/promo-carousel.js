(()=>{
  const carousel=document.querySelector('[data-fdg-promo-carousel]');
  if(!carousel)return;
  const track=carousel.querySelector('.fdg-promo-track');
  const slides=Array.from(carousel.querySelectorAll('.fdg-promo-slide'));
  const dots=Array.from(carousel.querySelectorAll('.fdg-promo-dot'));
  const prev=carousel.querySelector('.fdg-promo-prev');
  const next=carousel.querySelector('.fdg-promo-next');
  const pause=carousel.querySelector('.fdg-promo-toggle');
  const spanish=document.documentElement.lang.toLowerCase().startsWith('es');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const INTERVAL_MS=5500;
  let index=0, timer=null, manualPaused=false, hovering=false, focused=false;
  const isReduced=()=>reduced.matches||document.documentElement.classList.contains('fdg-reduce-motion');
  function update(){
    track.style.transform=`translateX(-${index*100}%)`;
    slides.forEach((slide,i)=>{
      const active=i===index, link=slide.querySelector('a');
      slide.setAttribute('aria-hidden',String(!active));
      link.tabIndex=active?0:-1;
    });
    dots.forEach((dot,i)=>{dot.setAttribute('aria-current',String(i===index));dot.setAttribute('aria-label',(spanish?'Ver promoción ':'Show offer ')+(i+1));});
  }
  function canPlay(){return !manualPaused&&!hovering&&!focused&&!document.hidden&&!isReduced();}
  function stop(){if(timer!==null){window.clearInterval(timer);timer=null;}}
  function sync(){stop();if(canPlay())timer=window.setInterval(()=>{index=(index+1)%slides.length;update();},INTERVAL_MS);}
  function go(i){index=(i+slides.length)%slides.length;update();sync();}
  prev.addEventListener('click',()=>go(index-1));
  next.addEventListener('click',()=>go(index+1));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>go(i)));
  pause.addEventListener('click',()=>{
    manualPaused=!manualPaused;
    pause.setAttribute('aria-pressed',String(manualPaused));
    pause.textContent=manualPaused?(spanish?'Reanudar':'Resume'):(spanish?'Pausar':'Pause');
    sync();
  });
  carousel.addEventListener('mouseenter',()=>{hovering=true;sync();});
  carousel.addEventListener('mouseleave',()=>{hovering=false;sync();});
  carousel.addEventListener('focusin',()=>{focused=true;sync();});
  carousel.addEventListener('focusout',(e)=>{if(!carousel.contains(e.relatedTarget)){focused=false;sync();}});
  document.addEventListener('visibilitychange',sync);
  if(reduced.addEventListener)reduced.addEventListener('change',sync);
  const observer=new MutationObserver(sync);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  update();sync();
})();
