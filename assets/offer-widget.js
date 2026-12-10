/* Florida Dental Group of Kendall — bilingual, accessible offer + animated floating launcher.
   Initial modal: first site arrival on any page. Bubble: available on every page.
   Reopens from the launcher with the reverse animation. No external dependencies. */
(() => {
  function init() {
    const script = document.currentScript || document.querySelector('script[src$="offer-widget.js"]');
    const iconUrl = script ? new URL('../favicon-48.png', script.src).href : '/favicon-48.png';
    const es = document.documentElement.lang.toLowerCase().startsWith('es');
    const lang = es ? 'es' : 'en';
    const storageKey = 'fdgk-exam-offer-dismissed-first-visit-v3';
    const forcePreview = location.protocol === 'file:' || new URLSearchParams(location.search).has('preview_offer');
    const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('fdg-reduce-motion');
    const copy = es ? {
      bubble: 'Oferta especial', sub: '$15 · Examen + rayos X', aria: 'Ver oferta de examen dental y rayos X por $15', close: 'Cerrar promoción',
      kicker: 'OFERTA ESPECIAL · KENDALL, MIAMI', title: 'Examen dental + rayos X',
      description: 'Consulta por nuestra oferta de examen dental y radiografías en Florida Dental Group of Kendall.', cleaning: 'La limpieza para adultos cuesta $71 por separado y no está incluida.',
      hours: 'Horario: lunes a viernes, de 9 a. m. a 5 p. m. (hora del Este)',
      note: 'Para llamar, comunícate durante el horario de atención. Puedes enviarnos un SMS en cualquier momento.',
      call: 'Llámanos', text: 'Envíanos un SMS',
      terms: 'Las tarifas anunciadas son tarifas mínimas. Consulta los procedimientos incluidos y los términos de vigencia con nuestro equipo. La limpieza ($71) y otros tratamientos son adicionales. La cita requiere confirmación.',
      sms: '¡Hola! Me interesa la oferta de examen dental y radiografías por $15. ¿Podrían darme más información?'
    } : {
      bubble: 'Special Offer', sub: '$15 · Exam + X-Rays', aria: 'View $15 dental exam and X-rays special offer', close: 'Close promotion',
      kicker: 'SPECIAL OFFER · KENDALL, MIAMI', title: 'Dental Exam + X-Rays',
      description: 'Ask about our dental exam and X-rays offer at Florida Dental Group of Kendall.', cleaning: 'Adult cleaning is $71 separately and is not included.',
      hours: 'Office hours: Monday–Friday, 9 AM–5 PM (ET)',
      note: 'For calls, please contact us during office hours. You can text us anytime.',
      call: 'Call Now', text: 'Text Us',
      terms: 'Advertised fees are minimum fees. Ask our team about included procedures and the offer period. Cleaning ($71) and additional treatment are separate. Appointments require confirmation.',
      sms: 'Hi! I am interested in the $15 dental exam and X-rays offer. Could you share the details?'
    };
    const markup = `
    <button type="button" class="offer-launcher" id="cleaning-offer-launcher" aria-label="${copy.aria}" aria-haspopup="dialog" aria-controls="cleaning-offer" aria-expanded="false">
      <span class="offer-launcher-logo"><img src="${iconUrl}" alt="" width="37" height="37" /></span>
      <span class="offer-launcher-text"><strong>${copy.bubble}</strong><small>${copy.sub}</small></span>
    </button>
    <dialog id="cleaning-offer" class="cleaning-offer" aria-labelledby="cleaning-offer-title" aria-describedby="cleaning-offer-description" data-offer-language="${lang}">
      <div class="cleaning-offer-panel">
        <button class="cleaning-offer-close" type="button" data-offer-close aria-label="${copy.close}">&times;</button>
        <div class="cleaning-offer-kicker">${copy.kicker}</div>
        <div class="cleaning-offer-price">$15</div>
        <h2 id="cleaning-offer-title">${copy.title}</h2>
        <p class="cleaning-offer-separate">${copy.cleaning}</p>
        <p id="cleaning-offer-description" class="cleaning-offer-description">${copy.description}</p>
        <p class="cleaning-offer-hours">${copy.hours}</p>
        <p class="cleaning-offer-hours-note">${copy.note}</p>
        <div class="cleaning-offer-actions">
          <a class="cleaning-offer-call" data-offer-action="call" href="tel:+13057352888">${copy.call}<small>(305) 735-2888</small></a>
          <a class="cleaning-offer-text" data-offer-action="text" href="sms:+17862384438?body=${encodeURIComponent(copy.sms)}">${copy.text}<small>(786) 238-4438</small></a>
        </div>
        <p class="cleaning-offer-terms">${copy.terms}</p>
      </div>
    </dialog>`;
    document.body.insertAdjacentHTML('beforeend', markup);
    const launcher = document.getElementById('cleaning-offer-launcher');
    const dialog = document.getElementById('cleaning-offer');
    const closeButton = dialog.querySelector('[data-offer-close]');
    let animating = false;
    let activeAnimation = null;
    let lockedOverflow = null;

    function showLauncher() {
      launcher.classList.add('is-visible');
      launcher.removeAttribute('aria-hidden');
      launcher.removeAttribute('tabindex');
      launcher.setAttribute('aria-expanded', 'false');
    }
    function hideLauncher() {
      launcher.classList.remove('is-visible');
      launcher.setAttribute('aria-hidden', 'true');
      launcher.setAttribute('tabindex', '-1');
      launcher.setAttribute('aria-expanded', 'true');
    }
    function rememberDismissal() {
      try { localStorage.setItem(storageKey, String(Date.now())); } catch (_) {}
    }
    function lockPage() {
      if (lockedOverflow) return;
      lockedOverflow = { body: document.body.style.overflow, html: document.documentElement.style.overflow };
      document.body.classList.add('cleaning-offer-open');
      document.documentElement.classList.add('cleaning-offer-open');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    }
    function unlockPage() {
      document.body.classList.remove('cleaning-offer-open');
      document.documentElement.classList.remove('cleaning-offer-open');
      document.body.style.overflow = lockedOverflow?.body ?? '';
      document.documentElement.style.overflow = lockedOverflow?.html ?? '';
      lockedOverflow = null;
    }
    function transformBetween(from, to) {
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      return `translate(${dx}px, ${dy}px) scale(${Math.max(.02, from.width/to.width)}, ${Math.max(.02, from.height/to.height)})`;
    }
    function openOffer(fromBubble = false) {
      if (dialog.open || animating) return;
      animating = true;
      // Capture the launcher position while it is still laid out.
      const bubbleRect = launcher.getBoundingClientRect();
      dialog.classList.remove('offer-is-closing');
      dialog.showModal(); // HTML top layer prevents header / footer overlap.
      lockPage();
      hideLauncher();
      const dialogRect = dialog.getBoundingClientRect();
      const start = fromBubble ? transformBetween(bubbleRect,dialogRect) : 'translateY(14px) scale(.965)';
      if (!reducedMotion() && dialog.animate) {
        activeAnimation = dialog.animate([
          {transform:start,opacity:fromBubble?.80:0,borderRadius:fromBubble?'999px':'24px'},
          {transform:'translate(0px, 0px) scale(1)',opacity:1,borderRadius:'24px'}
        ], {duration:fromBubble?490:330,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
        activeAnimation.finished.catch(()=>{}).then(()=>{
          if (activeAnimation) { activeAnimation.cancel(); activeAnimation=null; }
          animating=false;
        });
      } else { animating=false; }
      closeButton.focus({preventScroll:true});
    }
    function finishClose() {
      if (activeAnimation) { activeAnimation.cancel(); activeAnimation=null; }
      if (dialog.open) dialog.close();
      dialog.classList.remove('offer-is-closing');
      unlockPage();
      showLauncher();
      animating=false;
      launcher.focus({preventScroll:true});
    }
    function closeOffer() {
      if (!dialog.open || animating) return;
      animating = true;
      rememberDismissal();
      const dialogRect=dialog.getBoundingClientRect();
      const bubbleRect=launcher.getBoundingClientRect();
      dialog.classList.add('offer-is-closing');
      if (!reducedMotion() && dialog.animate) {
        activeAnimation=dialog.animate([
          {transform:'translate(0px, 0px) scale(1)',opacity:1,borderRadius:'24px'},
          {transform:transformBetween(bubbleRect,dialogRect),opacity:.12,borderRadius:'999px'}
        ], {duration:460,easing:'cubic-bezier(.46,0,.28,1)',fill:'forwards'});
        activeAnimation.finished.catch(()=>{}).then(finishClose);
      } else { finishClose(); }
    }
    // Escape: stop native instant dismissal so we can play the shrinking animation.
    dialog.addEventListener('cancel',e=>{e.preventDefault();closeOffer();});
    // Handle unexpected native closes without trapping scroll or hiding the launcher.
    dialog.addEventListener('close',()=>{
      if (animating) return;
      rememberDismissal();unlockPage();showLauncher();
    });
    closeButton.addEventListener('click',closeOffer);
    dialog.addEventListener('click',e=>{
      if (e.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) closeOffer();
    });
    dialog.querySelectorAll('[data-offer-action]').forEach(a=>a.addEventListener('click',()=>{rememberDismissal();}));
    launcher.addEventListener('click',()=>openOffer(true));

    // First arrival to the SITE (not just /): show once after two seconds.
    // After dismissal the launcher remains available on every page for 7 days.
    // Older version keys deliberately do not suppress this first-visit experience.
    let dismissed=0;
    try { dismissed=Number(localStorage.getItem(storageKey)||0); } catch (_) {}
    if (!forcePreview && dismissed && Date.now()-dismissed<7*86400000) {
      showLauncher();
    } else {
      window.setTimeout(()=>openOffer(false),2000);
    }
  }
  // The script is deferred in each HTML page; DOM is fully parsed by execution.
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
