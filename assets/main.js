// open / closed status in Kyiv time (daily 9:00–19:00)
(function(){
  const el=document.getElementById('openStatus'); if(!el) return;
  const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kyiv',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
  const h=+p.find(x=>x.type==='hour').value, m=+p.find(x=>x.type==='minute').value, t=h*60+m;
  const open=t>=540&&t<1140;
  el.classList.toggle('is-open',open);
  el.querySelector('b').textContent=open?'Відчинено · до 19:00':(t<540?'Зачинено · відкриємось о 9:00':'Зачинено · завтра з 9:00');
})();

// header border on scroll
(function(){const h=document.querySelector('.header');const f=()=>h.classList.toggle('is-scrolled',scrollY>8);f();addEventListener('scroll',f,{passive:true})})();

// reveal on scroll
(function(){
  const els=document.querySelectorAll('.sec-head,.menu__group,.barber,.quote,.about__text,.pillars,.gallery img,details,.facts,.cta-band');
  if(!('IntersectionObserver' in window)) return;
  els.forEach(e=>e.classList.add('reveal'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
})();

// GA4 events for every booking / call / route click
document.addEventListener('click',e=>{const a=e.target.closest('[data-ev]');if(a&&window.gtag)gtag('event',a.dataset.ev.startsWith('book')?'book_click':'contact_click',{placement:a.dataset.ev})});
document.getElementById('y').textContent=new Date().getFullYear();

// map: load Google Maps iframe only on tap
(function(){
  const m=document.getElementById('map'); if(!m) return;
  m.querySelector('.map__load').addEventListener('click',()=>{
    m.innerHTML='<iframe title="KARMA men studio на мапі" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=%D0%B2%D1%83%D0%BB%D0%B8%D1%86%D1%8F%20%D0%92%D0%B0%D1%81%D0%B8%D0%BB%D1%8F%20%D0%9F%D0%BE%D1%80%D0%B8%D0%BA%D0%B0%2047%2C%20%D0%92%D1%96%D0%BD%D0%BD%D0%B8%D1%86%D1%8F&z=16&output=embed"></iframe>';
    m.classList.add('is-live');
  },{once:true});
})();
