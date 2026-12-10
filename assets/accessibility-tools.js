(()=>{
 const es=document.documentElement.lang.toLowerCase().startsWith('es');
 const t=es?{
  aria:'Opciones de accesibilidad',title:'Opciones de accesibilidad',desc:'Personaliza cómo se muestra este sitio.',bigger:'Texto más grande',biggest:'Texto extra grande',contrast:'Alto contraste',links:'Subrayar enlaces',font:'Fuente legible',spacing:'Más espacio',motion:'Reducir movimiento',reset:'Restablecer',close:'Cerrar',instagram:'Visitar el Instagram de Florida Dental Group',note:'Estas herramientas no sustituyen las funciones de accesibilidad del navegador o lector de pantalla.'
 }:{aria:'Accessibility options',title:'Accessibility options',desc:'Customize how this website looks and feels.',bigger:'Larger text',biggest:'Extra-large text',contrast:'High contrast',links:'Underline links',font:'Readable font',spacing:'More spacing',motion:'Reduce motion',reset:'Reset settings',close:'Close',instagram:'Visit Florida Dental Group on Instagram',note:'These options supplement browser and assistive technology accessibility features.'};
 const ico='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><circle cx="12" cy="4" r="2"/><path d="M5 8h14M12 8v13M12 12l-5 9m5-9 5 9"/></svg>';
 const ig='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg>';
 const modes={bigger:'fdg-large-text',biggest:'fdg-larger-text',contrast:'fdg-high-contrast',links:'fdg-underlined-links',font:'fdg-readable-font',spacing:'fdg-spacing',motion:'fdg-reduce-motion'};
 const STORAGE='fdgk-a11y-preferences-v1';
 let state={};try{state=JSON.parse(localStorage.getItem(STORAGE)||'{}')||{}}catch(e){state={}}
 function apply(){
  if(state.bigger&&state.biggest)state.bigger=false;
  Object.entries(modes).forEach(([k,c])=>document.documentElement.classList.toggle(c,!!state[k]));
  document.querySelectorAll('[data-fdg-option]').forEach(b=>b.setAttribute('aria-pressed',String(!!state[b.dataset.fdgOption])));
  try{localStorage.setItem(STORAGE,JSON.stringify(state))}catch(e){}
 }
 const root=document.createElement('div');root.className='fdg-floating-a11y';
 root.innerHTML=`<a class="fdg-instagram-fixed" aria-label="${t.instagram}" title="Instagram" href="https://www.instagram.com/floridadentalg/" target="_blank" rel="noopener noreferrer">${ig}</a>
 <button type="button" class="fdg-accessibility-trigger" aria-label="${t.aria}" title="${t.aria}" aria-expanded="false" aria-controls="fdg-accessibility-panel">${ico}</button>
 <section class="fdg-accessibility-panel" id="fdg-accessibility-panel" role="region" aria-label="${t.title}" hidden><button class="fdg-accessibility-close" type="button" aria-label="${t.close}">×</button><h2>${t.title}</h2><p>${t.desc}</p><div class="fdg-accessibility-options">${Object.keys(modes).map(k=>`<button type="button" data-fdg-option="${k}" aria-pressed="false">${t[k]}</button>`).join('')}</div><button type="button" class="fdg-accessibility-reset">${t.reset}</button><small class="fdg-accessibility-note">${t.note}</small></section>`;
 document.body.appendChild(root);
 const trigger=root.querySelector('.fdg-accessibility-trigger'),panel=root.querySelector('.fdg-accessibility-panel'),close=root.querySelector('.fdg-accessibility-close');
 function toggle(open){panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open)close.focus();else trigger.focus();}
 trigger.addEventListener('click',()=>toggle(panel.hidden));close.addEventListener('click',()=>toggle(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)});
 document.addEventListener('click',e=>{if(!root.contains(e.target)&&!panel.hidden){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}});
 root.querySelectorAll('[data-fdg-option]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.fdgOption;state[k]=!state[k];if(k==='bigger'&&state[k])state.biggest=false;if(k==='biggest'&&state[k])state.bigger=false;apply()}));
 root.querySelector('.fdg-accessibility-reset').addEventListener('click',()=>{state={};apply()});
 apply();
})();
