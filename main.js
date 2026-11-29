(()=>{'use strict';
const cfg=window.WCA_CONFIG||{};
const $=(s)=>document.querySelector(s);
const nav=$('#mainNav'),menu=$('#menuToggle');
menu?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Luk menu':'Åbn menu');});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
$('#year').textContent=String(new Date().getFullYear());
const video=$('#heroVideo'),poster=$('#heroPoster'),fallback=$('#videoFallback');
if(cfg.heroVideoUrl&&typeof cfg.heroVideoUrl==='string'){
  video.muted=true; video.defaultMuted=true; video.loop=true; video.autoplay=true; video.playsInline=true; video.src=cfg.heroVideoUrl; video.hidden=false; poster.hidden=true; fallback.hidden=true; video.play().catch(()=>{});
  video.addEventListener('error',()=>{video.hidden=true;poster.hidden=false;fallback.hidden=false;fallback.querySelector('small').textContent='Videoen kunne ikke indlæses. Kontrollér stien i site-config.js.';});
}
const galleryImages=[
 ['assets/images/mirror-lime.webp','WCA / NEON FRAMES'],
 ['assets/images/neon-foam.webp','WCA / ORGANIC'],
 ['assets/images/neon-ribbons.webp','WCA / MOTION'],
 ['assets/images/mirror-gold.webp','WCA / MOMENT'],
 ['assets/images/perspective-grid.webp','WCA / PERSPECTIVE'],
 ['assets/images/signal-circuit.webp','WCA / SIGNAL']
];
const galleryDialog=$('#galleryDialog'),galleryImg=$('#galleryDialogImg');
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{const idx=Number(button.dataset.gallery);const item=galleryImages[idx];if(!item)return;galleryImg.src=item[0];galleryImg.alt=button.querySelector('img')?.alt||'WCA-konceptvisual';$('#galleryDialogLabel').textContent=item[1];galleryDialog.showModal();}));
$('#closeGallery')?.addEventListener('click',()=>galleryDialog.close());
galleryDialog?.addEventListener('click',e=>{if(e.target===galleryDialog)galleryDialog.close();});
const dlg=$('#contactDialog'),form=$('#contactForm'),status=$('#formStatus'),purpose=$('#leadPurpose');
function openContact(type){purpose.value=type==='quote'?'quote':'meeting';status.textContent='';dlg.showModal();setTimeout(()=>$('#leadName').focus(),0);}
document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',()=>openContact(b.dataset.contact)));
$('#closeContact')?.addEventListener('click',()=>dlg.close());
dlg?.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
function messageText(){return [
  'White Cube Anatomy – partnerforespørgsel',
  'Henvendelse: '+(purpose.value==='quote'?'Tilbud':'Møde'),
  'Navn: '+$('#leadName').value.trim(),
  'Arbejdsmail: '+$('#leadEmail').value.trim(),
  'Organisation: '+$('#leadCompany').value.trim(),
  'Eventtype: '+$('#leadType').value,
  '', 'Event / idé:', $('#leadMessage').value.trim()||'(ikke angivet)'
].join('\n');}
form?.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const subject='WCA – '+(purpose.value==='quote'?'Request a quote':'Meeting request')+' – '+$('#leadCompany').value.trim();
  const msg=messageText();
  if(cfg.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.contactEmail)){
    status.textContent='Din mailapp åbnes med en klargjort forespørgsel. Gennemse og send selv mailen.';
    window.location.href='mailto:'+cfg.contactEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);
  }else{
    try{await navigator.clipboard.writeText(msg);status.textContent='Forespørgslen er kopieret. Kontaktmailen er endnu ikke konfigureret på hjemmesiden. Indsæt teksten i en mail og tilføj modtageren.';}
    catch(err){status.textContent='Kontaktmailen er ikke konfigureret. Kopiér dine oplysninger manuelt og send dem til WCA.';}
  }
});
})();
