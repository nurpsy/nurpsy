const menu=document.querySelector('.menu');
document.querySelector('.toggle').addEventListener('click',()=>menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('t').value=b.dataset.topic;}));
const kform=document.getElementById('kform');
if(kform)kform.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value;
  const su=encodeURIComponent('Henvendelse via nurpsy.no: '+v('t'));
  const bo=encodeURIComponent('Navn: '+v('n')+'\nKontakt: '+v('k')+'\nForetrukket språk: '+v('l')+'\n\n'+v('m'));
  window.location.href='mailto:uzbek.najmuddin@gmail.com?subject='+su+'&body='+bo;
});
