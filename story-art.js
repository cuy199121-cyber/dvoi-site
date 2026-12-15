(()=>{
const q=s=>document.querySelector(s),stage=q('.artStage'),modal=document.createElement('dialog')
modal.className='artModal'
modal.setAttribute('aria-label','원화 확대')
modal.innerHTML='<img class="artLarge" alt=""><button type="button" class="closeArt" aria-label="닫기">×</button>'
document.body.append(modal)
const full=q('.artLarge')
function zoom(img){
 full.src=img.src;full.alt=img.alt;full.classList.remove('big');modal.showModal();modal.scrollTo(0,0)
}
full.onclick=()=>{full.classList.toggle('big');modal.scrollTo((modal.scrollWidth-modal.clientWidth)/2,0)}
q('.closeArt').onclick=()=>modal.close()
document.querySelectorAll('.plate button').forEach(b=>b.onclick=()=>zoom(b.querySelector('img')))
if(!stage)return
const tabs=Array.from(document.querySelectorAll('#art .pick')),img=q('.artWork img')
let pos=0,start=null,block=0
function show(i){
 pos=(i+tabs.length)%tabs.length
 const b=tabs[pos]
 tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
 img.src=b.dataset.art;img.alt=b.textContent+' 원화'
 q('.artLabel strong').textContent=b.textContent;q('.artLabel span').textContent=b.dataset.job
 q('.artIndex').textContent=String(pos+1).padStart(2,'0')+' / '+tabs.length
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
q('.prev').onclick=()=>show(pos-1);q('.next').onclick=()=>show(pos+1)
q('.zoom').onclick=q('.artWork').onclick=()=>{if(Date.now()>block)zoom(img)}
q('#art').addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(pos+(e.key==='ArrowLeft'?-1:1));if(tabs.includes(e.target))tabs[pos].focus()}
})
stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
stage.addEventListener('touchend',e=>{
 if(!start)return
 const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;start=null
 if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.3){block=Date.now()+450;show(pos+(dx<0?1:-1))}
},{passive:true})
show(0)
})()
