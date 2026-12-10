(()=>{
  'use strict';
  const root=document.querySelector('[data-open-dental-booking]'); if(!root)return;
  const lang=root.getAttribute('data-lang')==='es'?'es':'en';
  const copy={en:{
    cleaning:'Dental cleaning',routine:'Routine visit',veneers:'Veneers consultation','smile-design':'Smile design consultation',other:'Other service consultation',
    ready:'Live times come from Open Dental. Choose the matching appointment reason inside its calendar. Consultations are for evaluation, not full treatment.',
    fallback:'The live Open Dental calendar is not connected yet. Please request a callback below; submitting the form will not create an appointment.',
    readyLabel:'Live calendar is available', fallbackLabel:'Appointment request only',
    launch:'See available appointments', callback:'Request an appointment callback',
    existingUnavailable:'Existing-patient online scheduling is not enabled; contact our team instead.',
  },es:{
    cleaning:'Limpieza dental',routine:'Consulta rutinaria',veneers:'Consulta de carillas','smile-design':'Consulta de diseño de sonrisa',other:'Consulta de otro servicio',
    ready:'Los horarios provienen de Open Dental. Elige el motivo de cita correspondiente dentro del calendario. Las consultas son evaluaciones, no tratamientos completos.',
    fallback:'El calendario en vivo de Open Dental aún no está conectado. Solicita que te contactemos abajo; enviar el formulario no crea una cita.',
    readyLabel:'Calendario en vivo disponible',fallbackLabel:'Solo solicitud de contacto',
    launch:'Ver horarios disponibles',callback:'Solicitar que me llamen',
    existingUnavailable:'Las citas en línea para pacientes actuales no están habilitadas. Contacta al equipo.',
  }}[lang];
  const config=window.FDG_BOOKING_CONFIG||{};
  function allowed(url){try{const u=new URL(url);return u.protocol==='https:'&&(u.hostname==='patientviewer.com'||u.hostname.endsWith('.patientviewer.com'));}catch{return false;}}
  const newUrl=allowed(config.newPatientUrl)?config.newPatientUrl:null;
  const existingUrl=allowed(config.existingPatientUrl)?config.existingPatientUrl:null;
  let choice='cleaning'; let frameUrl='';
  const buttons=Array.from(root.querySelectorAll('[data-booking-type]'));
  const heading=root.querySelector('[data-booking-heading]');
  const status=root.querySelector('[data-booking-status]');
  const context=root.querySelector('[data-booking-context]');
  const launch=root.querySelector('[data-booking-launch]');
  const frame=root.querySelector('[data-booking-frame]');
  const frameArea=root.querySelector('[data-booking-scheduler]');
  const open=root.querySelector('[data-booking-open]');
  const patientKind=root.querySelector('[data-patient-kind]');
  const kinds=Array.from(root.querySelectorAll('input[name="patientkind"]'));
  function mode(){return kinds.find(x=>x.checked)?.value||'new';}
  function selectedUrl(){return mode()==='existing'?existingUrl:newUrl;}
  function refresh(){
    const ready=!!selectedUrl();
    heading.textContent=copy[choice];
    buttons.forEach(b=>{const on=b.dataset.bookingType===choice;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
    status.textContent=ready?copy.readyLabel:copy.fallbackLabel;
    context.textContent=ready?copy.ready:(mode()==='existing'&&newUrl?copy.existingUnavailable:copy.fallback);
    launch.textContent=ready?copy.launch:copy.callback;
    frameArea.hidden=true;
    frame.removeAttribute('src');
    frameUrl='';
  }
  if(newUrl||existingUrl){ patientKind.hidden=!existingUrl; }
  else {patientKind.hidden=true;}
  buttons.forEach(b=>b.addEventListener('click',()=>{choice=b.dataset.bookingType;refresh();}));
  kinds.forEach(k=>k.addEventListener('change',refresh));
  launch.addEventListener('click',()=>{
    const target=selectedUrl();
    if(!target){document.getElementById('contact-request')?.scrollIntoView({behavior:'smooth',block:'start'});return;}
    // Open Dental owns scheduling, availability, verification, confirmations, and patient data.
    // No date/time or patient details are stored or sent by the clinic website.
    if(frameUrl!==target){frame.src=target;frameUrl=target;}
    open.href=target;
    frameArea.hidden=false;
    frameArea.scrollIntoView({behavior:'smooth',block:'start'});
  });
  const query=new URLSearchParams(location.search).get('booking');
  if(query&&copy[query])choice=query;
  refresh();
})();
