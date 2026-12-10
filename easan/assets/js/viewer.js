const dialog=document.querySelector('dialog');
const links=Array.from(document.querySelectorAll('.piece'));
const picture=dialog.querySelector('.stage img'), count=dialog.querySelector('.tools span'), label=dialog.querySelector('.label'), details=dialog.querySelector('details');
let current=0;
function show(i){
 current=(i+links.length)%links.length;
 const link=links[current];
 picture.src=link.href;picture.alt=link.querySelector('img').alt;
 count.textContent=(current+1)+' / '+links.length;label.textContent=link.dataset.title||'';
 details.hidden=!link.dataset.transcription;details.open=false;
 details.querySelector('.text').textContent=link.dataset.transcription||'';
 details.querySelector('.signature').textContent=link.dataset.signature||'';
}
links.forEach((a,i)=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();show(i);dialog.showModal();document.body.style.overflow='hidden';
}));
dialog.querySelector('.prev').onclick=()=>show(current-1);
dialog.querySelector('.next').onclick=()=>show(current+1);
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));}});
