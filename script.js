// ====== EDIT YOUR CONTACT DETAILS HERE ======
const CONTACT={
  phone:"0956 418 8643",
  email:"lerioasher@gmail.com",
  facebook:"https://www.facebook.com/asher.lerio.3",
  facebookLabel:"facebook.com/asher.lerio.3",
  instagram:"https://www.instagram.com/asherlerio/",
  instagramLabel:"instagram.com/asherlerio",
  location:"Bato-Bato, Mambusao, Capiz, Philippines",
  reference:"Elsa L. Adaniel, Teacher"
};
// =============================================
const $=s=>document.querySelector(s);
const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)};
const set=(id,val,href)=>{const a=$(id);a.querySelector('.val').textContent=val;if(href)a.href=href};
set('#c-phone',CONTACT.phone,'tel:'+CONTACT.phone.replace(/\s/g,''));
set('#c-mail',CONTACT.email,'mailto:'+CONTACT.email);
set('#c-fb',CONTACT.facebookLabel,CONTACT.facebook);
set('#c-ig',CONTACT.instagramLabel,CONTACT.instagram);
set('#c-map',CONTACT.location,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CONTACT.location));
set('#c-ref',CONTACT.reference);
$('#c-ref').addEventListener('click',e=>{e.preventDefault();navigator.clipboard?.writeText(CONTACT.reference);toast('Reference name copied. Contact details available on request.')});
$('#c-phone').addEventListener('contextmenu',e=>{e.preventDefault();navigator.clipboard?.writeText(CONTACT.phone);toast('Phone number copied')});

// mobile menu
const nv=$('.nav'),bg=$('.burger');
bg.addEventListener('click',()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
nv.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{nv.classList.remove('open');bg.setAttribute('aria-expanded',false)}));

// skills toggle
document.querySelectorAll('.skill-list li').forEach(li=>{
  const t=()=>{const o=li.classList.toggle('open');li.setAttribute('aria-expanded',o)};
  li.addEventListener('click',t);
  li.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});
});

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -12% 0px"});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});

// hero mouse parallax
const hero=document.querySelector('.hero');
const layers=hero.querySelectorAll('[data-depth]');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  hero.addEventListener('mousemove',e=>{
    const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
    layers.forEach(l=>{const d=+l.dataset.depth;l.style.transform=`translate(${x*d}px,${y*d}px)`});
  });
}

// nav colour: white over red/dark, dark over light sections
const nav=document.querySelector('.nav');
const dark=document.querySelectorAll('.hero,.contact');
const check=()=>{let over=false;dark.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<=40&&r.bottom>=40)over=true});nav.classList.toggle('dark',!over)};
addEventListener('scroll',check,{passive:true});check();
