
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.mobiletoggle'), nav=document.querySelector('nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('mobile-open');toggle.setAttribute('aria-expanded',String(open));});}
 document.querySelectorAll('.navbtn[data-menu]').forEach(btn=>btn.addEventListener('click',e=>{
  e.stopPropagation(); const item=btn.closest('.navitem'); const wasOpen=item.classList.contains('open');
  document.querySelectorAll('.navitem.open').forEach(x=>{x.classList.remove('open');x.querySelector('.navbtn')?.setAttribute('aria-expanded','false');});
  if(!wasOpen){item.classList.add('open');btn.setAttribute('aria-expanded','true');}
 }));
 document.addEventListener('click',()=>document.querySelectorAll('.navitem.open').forEach(x=>{x.classList.remove('open');x.querySelector('.navbtn')?.setAttribute('aria-expanded','false');}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.navitem.open').forEach(x=>x.classList.remove('open'));});
});
