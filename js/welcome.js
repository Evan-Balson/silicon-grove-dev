

const welcomeDone=new Promise(resolve=>{
 const splash=document.getElementById('dawn'),bubble=document.getElementById('speech'),slot=document.getElementById('guide'),guide=new Image()
 let done=false,started=false
 guide.alt=''
 guide.onload=()=>{
  if(done||!guide.naturalWidth)return
  slot.replaceChildren(guide)
  slot.classList.add('playing')
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)begin()
 }
 const timers=[]
 function later(ms,fn){timers.push(setTimeout(fn,ms))}
 function finish(){
  if(done)return
  done=true;timers.forEach(clearTimeout)
  document.removeEventListener('keydown',advance)
  splash.removeEventListener('click',finish)
  resolve()
 }
 function advance(e){if(['Enter','Escape',' '].includes(e.key))finish()}
 if(location.hash){finish();return}
 splash.addEventListener('click',finish)
 document.addEventListener('keydown',advance)
 function greet(){
  if(done)return
  const message=document.createElement('p')
  message.textContent='Ah, a visitor! Come on in, have a look around.'
  bubble.replaceChildren(message)
  later(3000,finish)
 }
 function begin(){
  if(started||done)return
  started=true
  later(450,greet)
 }
 const still='assets/characters/guide-still.webp'
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){
 guide.src=still;greet();return
 }
 const dots=document.createElement('p')
 dots.className='typing';dots.setAttribute('aria-hidden','true')
 for(let i=0;i<3;i++)dots.append(document.createElement('i'))
 bubble.append(dots)
 guide.onerror=begin
 guide.src='assets/characters/guide-wave.webp'
 later(850,begin)
})
