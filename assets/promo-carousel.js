(()=>{
  'use strict';
  const carousel=document.querySelector('[data-fdg-peek-carousel]');
  if(!carousel)return;
  const viewport=carousel.querySelector('.fdg-peek-viewport');
  const track=carousel.querySelector('.fdg-peek-track');
  const prev=carousel.querySelector('.fdg-peek-prev');
  const next=carousel.querySelector('.fdg-peek-next');
  const pause=carousel.querySelector('.fdg-peek-pause');
  const count=carousel.querySelector('.fdg-peek-count');
  const originals=[...track.querySelectorAll('.fdg-peek-slide')];
  const N=originals.length;
  if(!N)return;
  // Clone a full set on either side: a transition across the sixth/first boundary
  // looks identical, then the track silently jumps to the matching real slide.
  const clone=(item)=>{
    const el=item.cloneNode(true);
    el.classList.add('fdg-peek-clone');
    el.setAttribute('aria-hidden','true');
    el.removeAttribute('role');
    el.removeAttribute('aria-roledescription');
    el.removeAttribute('aria-label');
    const link=el.querySelector('a');
    if(link){link.tabIndex=-1;link.setAttribute('aria-hidden','true');}
    el.inert=true;
    return el;
  };
  const left=originals.map(clone), right=originals.map(clone);
  for(const item of left)track.insertBefore(item,track.firstChild);
  for(const item of right)track.appendChild(item);
  const slides=[...track.children];
  let index=N, moving=false, timer=null, userPaused=false, resetTimer=null;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReduced=()=>reduced.matches||document.documentElement.classList.contains('fdg-reduce-motion');
  const OFFSET=N;
  const INTERVAL=2000;
  const DURATION=580;
  const activeNumber=()=>((index-OFFSET)%N+N)%N;
  function place(animate){
    const slide=slides[index];
    if(!slide)return;
    const pos=(viewport.clientWidth-slide.offsetWidth)/2-slide.offsetLeft;
    track.style.transitionDuration=animate&&!isReduced()?`${DURATION}ms`:'0ms';
    track.style.transform=`translate3d(${pos}px,0,0)`;
    slides.forEach((s,i)=>s.classList.toggle('is-current',i===index));
    originals.forEach((s,i)=>{
      const link=s.querySelector('a');
      if(link)link.tabIndex=i===activeNumber()?0:-1;
    });
    count.textContent=`${activeNumber()+1} / ${N}`;
  }
  function wrapIfNeeded(){
    if(index>=N*2)index-=N;
    else if(index<N)index+=N;
    place(false);
    // Restore CSS transition so the next shift slides normally.
    track.getBoundingClientRect();
    track.style.transitionDuration='';
    moving=false;
  }
  function clear(){if(timer!==null){clearInterval(timer);timer=null;}}
  function canPlay(){return !userPaused&&!isReduced()&&!document.hidden;}
  function sync(){clear();if(canPlay())timer=setInterval(()=>advance(1),INTERVAL);}
  function advance(direction){
    if(moving)return;
    moving=true;
    index+=direction;
    place(true);
    if(isReduced())wrapIfNeeded();
    // A transition can be canceled by tab changes or resizing; keep a fallback.
    clearTimeout(resetTimer);
    resetTimer=setTimeout(()=>{if(moving)wrapIfNeeded();},DURATION+100);
  }
  track.addEventListener('transitionend',(event)=>{
    if(event.target===track&&event.propertyName==='transform'&&moving){
      clearTimeout(resetTimer);
      wrapIfNeeded();
    }
  });
  function manual(direction){advance(direction);sync();}
  prev.addEventListener('click',()=>manual(-1));
  next.addEventListener('click',()=>manual(1));
  pause.addEventListener('click',()=>{
    userPaused=!userPaused;
    pause.setAttribute('aria-pressed',String(userPaused));
    pause.textContent=userPaused?(document.documentElement.lang.startsWith('es')?'Reanudar':'Resume'):(document.documentElement.lang.startsWith('es')?'Pausar':'Pause');
    sync();
  });
  carousel.addEventListener('keydown',(event)=>{
    if(event.key==='ArrowLeft'){event.preventDefault();manual(-1)}
    if(event.key==='ArrowRight'){event.preventDefault();manual(1)}
  });
  document.addEventListener('visibilitychange',sync);
  if(reduced.addEventListener)reduced.addEventListener('change',()=>{place(false);sync()});
  const observer=new MutationObserver(()=>{place(false);sync()});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  if(window.ResizeObserver){new ResizeObserver(()=>place(false)).observe(viewport)}
  else window.addEventListener('resize',()=>place(false));
  // Initial rendering must be centered without visually scrolling through clones.
  place(false);
  track.getBoundingClientRect();
  track.style.transitionDuration='';
  sync();
})();
