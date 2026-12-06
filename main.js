// LAUNCH OFFER: change this number when a spot is taken. 0 = offer off, normal prices.
const SPOTS_LEFT=5;
if(SPOTS_LEFT>0){document.body.classList.add('offer');document.querySelectorAll('.spots').forEach(e=>e.textContent=SPOTS_LEFT);document.querySelectorAll('.launch').forEach(e=>e.hidden=false);}
// CHRISTMAS LINE: shown until Dec 18, 2026 (end of day), then hides itself.
if(new Date()<new Date('2026-12-19T00:00:00+02:00'))document.querySelectorAll('.xmas').forEach(e=>e.hidden=false);
document.getElementById('yr').textContent=new Date().getFullYear();
// Mobile menu
{const b=document.querySelector('.menu-btn'),m=document.querySelector('nav ul');
 b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰';});}
// Whole price card is clickable
document.querySelectorAll('.price').forEach(c=>{const l=c.querySelector('a.btn');if(l)c.addEventListener('click',e=>{if(!e.target.closest('a'))location.href=l.href;});c.style.cursor='pointer';});
// Reveal on scroll
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
// Order form
if(document.getElementById('webForm')){
  const form=document.getElementById('webForm'),msg=document.getElementById('thanks'),btn=document.getElementById('sendBtn');
  const show=(t,ok)=>{msg.textContent=t;msg.style.borderColor=ok?'var(--orange)':'var(--red)';msg.classList.add('show');msg.scrollIntoView({behavior:'smooth',block:'center'});};
  const t=new URLSearchParams(location.search).get('type');
  if(t){const r=form.querySelector('input[name="Website type"][value="'+CSS.escape(t)+'"]');if(r)r.checked=true;}
  form.addEventListener('submit',async e=>{
    e.preventDefault();btn.disabled=true;btn.textContent='Sending...';
    try{
      const res=await fetch(form.action,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)});
      const data=await res.json();
      if(res.ok&&data.success){form.reset();show("✅ Thanks! Your request was sent. I'll get back to you within 24 hours.",true);}
      else show("❌ Something went wrong. Please try again in a minute.",false);
    }catch(err){show("❌ Couldn't send the request. Check your internet and try again.",false);}
    btn.disabled=false;btn.textContent='Send request';
  });
}

// Websites dropdown
{const sb=document.querySelector('.sites-btn'),sl=document.querySelector('.sites');
 if(sb){sb.addEventListener('click',e=>{e.stopPropagation();const o=sl.classList.toggle('show');sb.setAttribute('aria-expanded',o);});
  document.addEventListener('click',e=>{if(!sl.contains(e.target)){sl.classList.remove('show');sb.setAttribute('aria-expanded',false);}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){sl.classList.remove('show');sb.setAttribute('aria-expanded',false);}});}}
