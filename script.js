const menu=document.querySelector('.menu');
const links=document.querySelector('.links');
if(menu&&links){
  menu.addEventListener('click',()=>{
    const opened=links.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(opened));
  });
  links.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    links.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
  }));
}
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.12});
  revealItems.forEach(item=>observer.observe(item));
}else{revealItems.forEach(item=>item.classList.add('visible'));}
