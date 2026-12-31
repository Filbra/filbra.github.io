(() => {
 const box=document.querySelector('.panorama'), slides=[...box.querySelectorAll('figure')], play=box.querySelector('.play'), it=document.documentElement.lang==='it';
 let i=0,timer;
 function show(n){
 i=(n+slides.length)%slides.length;
 slides.forEach((s,j)=>{s.classList.toggle('current',i===j);s.setAttribute('aria-hidden',i!==j)});
 box.querySelector('.pager span').textContent=slides[i].querySelector('figcaption').textContent;
 box.querySelector('output').textContent='0'+(i+1)+' / 0'+slides.length;
 }
 function toggle(on){
 clearInterval(timer);timer=on?setInterval(()=>show(i+1),9000):null;
 play.textContent=on?'Ⅱ':'▶︎';play.setAttribute('aria-label',on?(it?'Pausa':'Pause'):(it?'Riproduci':'Play'));
 }
 play.onclick=()=>toggle(!timer);
 for(const dir of [-1,1])box.querySelector(dir<0?'.prev':'.next').onclick=()=>{toggle(false);show(i+dir)};
 show(0);toggle(!matchMedia('(prefers-reduced-motion: reduce)').matches);
})();
