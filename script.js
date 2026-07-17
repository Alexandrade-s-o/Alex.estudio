const header=document.querySelector('.site-header');
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const dot=document.querySelector('.cursor-dot');

const progress=document.querySelector('.scroll-progress');
const parallaxItems=[...document.querySelectorAll('.parallax')];
const imageParallax=[...document.querySelectorAll('.image-parallax')];
const shiftedServices=[...document.querySelectorAll('.service[data-shift]')];
const contactOrbit=document.querySelector('.contact-orbit');
let ticking=false;

function updateScrollScene(){
  const y=window.scrollY;
  const max=document.documentElement.scrollHeight-innerHeight;
  header.classList.toggle('scrolled',y>24);
  progress.style.transform=`scaleX(${max>0?y/max:0})`;

  parallaxItems.forEach(el=>{
    const rect=el.parentElement.getBoundingClientRect();
    const speed=Number(el.dataset.speed||0);
    const offset=(rect.top-innerHeight*.5)*speed;
    el.style.setProperty('--parallax-y',`${offset}px`);
  });

  imageParallax.forEach(img=>{
    const box=img.parentElement.getBoundingClientRect();
    const center=(box.top+box.height/2)-innerHeight/2;
    img.style.setProperty('--image-y',`${center*-.055}px`);
  });

  shiftedServices.forEach(item=>{
    const rect=item.getBoundingClientRect();
    const visible=Math.max(-1,Math.min(1,(rect.top-innerHeight*.5)/innerHeight));
    item.style.setProperty('--shift-x',`${visible*Number(item.dataset.shift)*42}px`);
  });
  if(contactOrbit){
    const contact=document.querySelector('.contact').getBoundingClientRect();
    contactOrbit.style.setProperty('--scroll-rotation',String((innerHeight-contact.top)*.025));
  }
  ticking=false;
}

window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScrollScene);ticking=true}},{passive:true});
window.addEventListener('resize',updateScrollScene);
updateScrollScene();

menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  document.body.style.overflow=open?'hidden':'';
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  document.body.style.overflow='';
}));

if(matchMedia('(pointer:fine)').matches){
  window.addEventListener('mousemove',e=>{dot.style.left=`${e.clientX}px`;dot.style.top=`${e.clientY}px`});
  document.querySelectorAll('a,button,.project').forEach(el=>{
    el.addEventListener('mouseenter',()=>{dot.style.width='34px';dot.style.height='34px'});
    el.addEventListener('mouseleave',()=>{dot.style.width='9px';dot.style.height='9px'});
  });
}

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('.split-text').forEach(title=>{
  const nodes=[...title.childNodes];
  title.innerHTML='';
  nodes.forEach(node=>{
    if(node.nodeType===3){
      node.textContent.split(/(\s+)/).forEach(word=>{
        if(!word.trim()){title.append(word);return}
        const span=document.createElement('span');span.className='word';span.textContent=word;title.append(span);
      });
    }else title.append(node);
  });
});

const form=document.querySelector('#contactForm');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  const subject=encodeURIComponent(`Nuevo proyecto — ${data.get('service')}`);
  const body=encodeURIComponent(`Nombre: ${data.get('name')}\nEmail: ${data.get('email')}\nServicio: ${data.get('service')}\n\n${data.get('message')}`);
  form.querySelector('.form-status').textContent='Abriendo tu correo para enviar el brief…';
  window.location.href=`mailto:hola@alexestudio.co?subject=${subject}&body=${body}`;
});
