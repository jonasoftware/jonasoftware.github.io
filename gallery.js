const image=document.querySelector('#screen'), view=document.querySelector('#view'), caption=document.querySelector('#caption'), frame=document.querySelector('.frame')
const titles=[image.alt,...Array.from(document.querySelectorAll('[data-screen] h3'), x=>x.textContent)]
let current=0
function show(i){
 current=(i+7)%7
 view.href=image.src='/assets/'+document.documentElement.lang.slice(0,2)+(current+1)+'.webp'
 image.alt=titles[current]
 frame.style.aspectRatio=660/[477,600,556,578,541,621,541][current]
 caption.firstElementChild.textContent='0'+(current+1)+' / 07'
 caption.lastChild.textContent=' '+image.alt
}
document.querySelector('#prev').onclick=()=>show(current-1)
document.querySelector('#next').onclick=()=>show(current+1)
document.querySelectorAll('[data-screen]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 show(+a.dataset.screen-1)
 view.focus({preventScroll:true})
 document.querySelector('.gallery').scrollIntoView({block:'center'})
}))
