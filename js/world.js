
const $=id=>document.getElementById(id), W=$('world'),R=$('room'),M=$('map'),P=()=>matchMedia('(orientation: portrait)').matches
const art={lantern_short:'assets/world/lantern_short.webp',rocks:'assets/world/rocks.webp',ml:'assets/world/ml.webp',island_base:'assets/world/island_base.png',ic_chip:'assets/world/ic_chip.webp',ram:'assets/world/ram.webp',radar:'assets/world/radar.webp',pine:'assets/world/pine.webp',hpc:'assets/world/hpc.webp',lilypads:'assets/world/lilypads.webp',home:'assets/world/home.webp',turtle_02:'assets/world/turtle_02.webp',blossom:'assets/world/blossom.webp',turtle_01:'assets/world/turtle_01.webp',architecture:'assets/world/architecture.webp',shrub:'assets/world/shrub.webp',mountain:'assets/world/mountain.webp',embedded:'assets/world/embedded.webp',antenna:'assets/world/antenna.webp',capacitor:'assets/world/capacitor.webp',bridge:'assets/world/bridge.webp',turtle_03:'assets/world/turtle_03.webp',}, names={home:'Home',hpc:'HPC',ml:'ML / AI',embedded:'Embedded',architecture:'Architecture'},sub=['About · Skills · Resume','Parallel · GPU · Performance','Models · Training · Inference','Workshop under construction','Software Design · Patterns · Integration']
let p,scale,z=1,dx=0,dy=0,t=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,actors=[],routes={},signal,selected='',last,dragged=false
function say(s){$('statusText').textContent=s||((p?'Tap':'Click')+' any building to explore Evan’s engineering portfolio')}
for(let i=0;i<145;i++)$('stars').insertAdjacentHTML('beforeend','<i class=star style="left:'+Math.random()*100+'%;top:'+Math.random()*80+'%;width:'+(1+Math.random()*2)+'px;aspect-ratio:1;animation-delay:-'+Math.random()*5+'s"></i>')
const add=(tag,x,y,w,html='',fn,label)=>{let e=document.createElement(tag);e.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px';e.innerHTML=html;if(fn){e.setAttribute('aria-label',label);e.onclick=()=>{if(!dragged)fn(e)}}W.append(e);return e}
function sprite(k,x,y,w,fn,label=k){
if(k==='pine'){
 const low=p?y>135:y>96
 if(low){let stem=add('div',x-w*.049,y-w*.25,w*.098);stem.style.cssText+=';height:'+w*.29+'px;background:linear-gradient(90deg,#231b19,#614436,#291d18);border-radius:30%;pointer-events:none'}
 let tree=add('div',x-w/2,y,w,'<img alt="" src="'+art[k]+'">');tree.style.transform='translateY(-100%)'
 if(!low)tree.style.maskImage='linear-gradient(black 76%,transparent 91%)'
 else {
  const bush=sprite('shrub',x+w*.045,y+w*.09,w*.56)
  if(!p && x===362 && y===112)bush.className='hpcFrontBush'
 }
 return tree}
let e=add(fn?'button':'div',x-w/2,y,w,'<img alt="" src="'+art[k]+'">',fn,label);e.style.transform='translateY(-100%)';return e}
let ctx,pondShape,splash,swim,trailTime=0,freezeUntil=-1,cloudSeed=913
function rand(){cloudSeed=(Math.imul(1664525,cloudSeed)+1013904223)>>>0;return cloudSeed/4294967296}
const grain=Float32Array.from({length:65536},rand),mix=(a,b,f)=>a+(b-a)*f,ease=x=>x*x*(3-2*x)
function noise(x,y){
let a=Math.floor(x),b=Math.floor(y),u=ease(x-a),v=ease(y-b),j=(b&255)*256,k=((b+1)&255)*256,l=a&255,r=(a+1)&255
return mix(mix(grain[j+l],grain[j+r],u),mix(grain[k+l],grain[k+r],u),v)}
function clouds(){
for(let [i,left,bottom,width,duration,opacity] of [[0,-37,-8,101,95,.62],[1,36,-12,113,112,.78],[2,-27,-21,114,79,.66],[3,-42,-18,121,71,.54],[4,27,-23,138,93,.59],[5,-17,-26,151,99,.34]]){
let bank=document.createElement('div')
bank.className='skybank'
bank.innerHTML='<div class="vapor drift"></div>'
bank.style.cssText='left:'+(P()?[ -74,15,-29,-81,18,-32 ][i]:left)+'%;width:'+width+'%;opacity:'+opacity+';--period:'+duration*.55+'s;--delay:-'+duration*(.17+i*.046)+'s;--dir:'+(i%2?'alternate-reverse':'alternate')+';--flip:'+(i%3?-1:1)+';filter:blur('+(i<2?1.7:i===5?5:.7)+'px) saturate(.8) brightness('+(i<2?.77:1)+')'
;(i<3?$('sky'):M).append(bank)
}}
function haze(x,y,w,alpha,d,flip){
let e=add('div',x-w/2,y,w)
e.className='vapor hillfog'
e.style.opacity=alpha;e.style.animationDuration=d+'s'
e.style.animationDirection=flip?'alternate':'alternate-reverse'
e.style.cssText+=';--flip:'+(flip?-1:1)
}
function waterSetup(Y){
let el=add('canvas',pondX(397),pondY(309),p?380.8:320);el.width=640;el.height=610;el.style.height=(p?423.95:305)+'px';el.style.pointerEvents='none'
ctx=el.getContext('2d');ctx.setTransform(2,0,0,2,-794,-618)
pondShape=new Path2D('M424 354 Q438 332 462 334 Q490 323 512 335 Q525 335 532 349 Q546 365 579 366 Q610 369 621 381 Q651 382 663 409 L598 438 Q589 419 565 414 Q541 413 536 397 Q525 376 499 372 Q475 378 463 372 Q434 376 424 354Z')
}
function paintWater(){
let c=ctx;c.clearRect(397,309,320,305)
c.save();c.clip(pondShape)
let g=c.createLinearGradient(500,329,482,411)
;['#143947','#2c6572','#36818a','#215769','#317582','#569b9f'].forEach((v,i)=>g.addColorStop(i/5,v))
c.fillStyle=g;c.fillRect(410,320,270,135)
c.save();c.shadowBlur=11;c.shadowColor='#071e2e';c.strokeStyle='#18333899';c.lineWidth=2.4;c.stroke(pondShape);c.restore()
let shade=c.createRadialGradient(537,371,3,537,371,46);shade.addColorStop(0,'#051427dd');shade.addColorStop(1,'#08122b00');c.fillStyle=shade;c.fillRect(490,324,96,96)
for(let j=0;j<210;j++){
let x=421+j*47%245,y=332+j*31.493%101,a=noise(x/14+t*.4,y/7-t*.36)
c.fillStyle=j%3?'#dcffff':'#142c4b';c.globalAlpha=.49*a**2
c.beginPath();c.ellipse(x+5*Math.sin(j+t*.8),y+1.4*Math.sin(j*3+t),2+7*a,.34+a*.48,-.12,0,7);c.fill()}
c.lineWidth=.65;c.strokeStyle='#c4ffff'
for(let j=0;j<6;j++){
let d=(t*.65+j/6)%1,q=swimmer(t-1.5*d)
c.globalAlpha=.42*(1-d);c.beginPath();c.ellipse(q[0],q[1],6+13*d,2+5*d,0,0,7);c.stroke()}
if(splash){let [x,y,start]=splash;for(let j=0;j<3;j++){let d=t-start-j*.19;if(d<0||d>1.6)continue;c.globalAlpha=.9*(1-d/1.6);c.beginPath();c.ellipse(x,y,30*d,15*d,0,0,7);c.stroke()}}
c.restore()
// Project the current along the sloping lip. The flow accelerates as it falls.
for(let i=0;i<109;i++){
let u=i/108,x=597+u*65,y=437-u*29+1.5*Math.sin(u*6),r=noise(i*.15,1),f=noise(i*.36,t*1.4),width=.8+f*.65
let grad=c.createLinearGradient(0,y-10,0,y+154)
let brightness=Math.floor(42+r*85+f*48)
grad.addColorStop(0,'rgba(105,205,219,0)');grad.addColorStop(.062,'rgba(205,255,255,'+(.38+f*.6)+')')
grad.addColorStop(.13,'rgb('+brightness+','+(brightness+60)+','+(brightness+80)+')')
grad.addColorStop(.36,'rgba(56,124,162,.86)');grad.addColorStop(1,'rgba(121,188,209,0)')
c.strokeStyle=grad;c.lineWidth=width;c.beginPath();c.moveTo(x-7,y-10);c.quadraticCurveTo(x+2,y-3,x+4,y+10);c.bezierCurveTo(x+9,y+37,x+7+r*5,y+78,x+7+15*(u-.5),y+156);c.stroke()
for(let j=0;j<3;j++){
let a=(t*(.64+.2*r)+j/3+noise(i*.145,4))%1,d=141*a*a,b=x+8*(1-Math.exp(-d/14))+r*a*3
c.strokeStyle='rgba(221,255,255,'+((1-a)*(.16+.48*f))+')';c.lineWidth=.35+.6*r;c.beginPath();c.moveTo(b,y+d);c.lineTo(b+1.5*(1-a),y+d+2+17*a);c.stroke()}
}
for(let j=0;j<38;j++){
let a=(t*.45+j*.619)%1,x=605+66*noise(j*4,5)+a*24*Math.sin(j),y=426+125*a,r=6+22*a
let fog=c.createRadialGradient(x,y,0,x,y,r);fog.addColorStop(0,'rgba(219,245,255,'+.15*Math.sin(Math.PI*a)+')');fog.addColorStop(1,'rgba(210,244,255,0)');c.fillStyle=fog;c.fillRect(x-r,y-r,r*2,r*2)}
}
function swimmer(time){
 const a=time*.123+.13*Math.sin(time*.28)
 return [464+17*Math.sin(a)+1.4*Math.sin(a*2),353+6*Math.cos(a)-2.1*Math.sin(a)+.72*Math.sin(time*.62)]
}
let stroll
function walk(time){
 const nodes=p?[[500,605],[451,610],[441,667],[455,739],[502,774],[553,736],[551,665],[547,610],[498,688],[502,643],[501,728],[404,570],[598,567]]:
 [[494,312],[433,313],[390,302],[369,280],[411,325],[538,307],[597,303],[637,285],[646,317],[602,329],[570,311]]
 const edges=p?[[1,7,9],[0,2,11],[1,3,8,9],[2,4,10],[3,5,10],[4,6,10],[5,7,8,9],[0,6,12],[2,6,9,10],[0,2,6,8],[3,4,5,8],[1],[7]]:
 [[1,5],[0,2,4],[1,3,4],[2],[1,2],[0,6,10],[5,7,8,9],[6,8],[6,7,9],[6,8,10],[5,9]]
 if(!stroll||stroll.p!==p)stroll={p,from:0,to:0,start:time,duration:0,until:time+.7}
 let m=stroll
 if(time>=m.until){
 let options=edges[m.to].filter(k=>k!==m.from)
 if(!options.length)options=edges[m.to]
 m.from=m.to;m.to=options[Math.floor(Math.random()*options.length)]
 let [x,y]=nodes[m.from],[u,v]=nodes[m.to]
 m.start=time;m.duration=Math.hypot(u-x,v-y)/((p?14:9)*(1+.27*Math.random()))
 m.until=time+m.duration+(Math.random()<.42?2+Math.random()*5:.24)
 }
 let u=m.duration?Math.max(0,Math.min(1,(time-m.start)/m.duration)):1
 return nodes[m.from].map((x,i)=>mix(x,nodes[m.to][i],u-.105*Math.sin(6.283185*u)))
}
function bank(){
 const el=add('canvas',pondX(397),pondY(309),p?380.8:320)
 el.width=960;el.height=440;el.style.height=(p?203.87:146.67)+'px';el.style.pointerEvents='none'
 const c=el.getContext('2d');c.setTransform(3,0,0,3,-1191,-927)
 let n=82
 function rnd(){n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}
 function stone(x,y,r){
 c.save();c.translate(x,y);c.scale(1,.67);c.rotate(rnd()*.6-.3)
 c.fillStyle='#10222bab';c.beginPath();c.ellipse(0,r*.42,r*1.25,r*.92,0,0,7);c.fill()
 let g=c.createLinearGradient(0,-r,0,r)
 g.addColorStop(0,'#b3a58b');g.addColorStop(.4,'#827b67');g.addColorStop(.48,'#605f54');g.addColorStop(1,'#323740')
 c.beginPath();for(let i=0;i<8;i++){let a=i*.7854,d=r*(.79+.32*rnd());c.lineTo(Math.cos(a)*d,Math.sin(a)*d)}c.closePath()
 c.fillStyle=g;c.fill();c.strokeStyle='#20223199';c.lineWidth=.46;c.stroke()
 for(let j=0;j<10;j++){
 c.fillStyle=['#435734','#637137','#96a356','#485a2c'][j%4];c.beginPath();c.ellipse((rnd()-.5)*r*1.65,-r*(.28+.56*rnd()),.3+r*rnd()*.32,.22+r*.14,0,0,7);c.fill()}
 c.restore()
 }
 for(let coast of [[[425,354],[435,344],[448,337],[463,334],[482,330],[505,333],[522,338],[531,348],[540,357],[555,364],[580,366],[605,372],[621,381],[642,386],[659,402]],[[424,355],[432,364],[445,371],[462,373],[480,375],[495,373],[514,378],[530,390],[540,405],[556,413],[575,416],[589,424],[596,436]]]){
 for(let i=1;i<coast.length;i++){
 let [x,y]=coast[i-1],[u,v]=coast[i],len=Math.hypot(u-x,v-y)
 for(let j=0;j<len;j+=3+rnd()*5){
 let a=mix(x,u,j/len),b=mix(y,v,j/len)
 if(a>484&&a<519&&b>361||a>553&&a<591&&b<369)continue
 stone(a,b+1.8*rnd()-1,2.1+rnd()*4)
 if(rnd()<.7)stone(a-2,b+2,1+rnd()*2)
 if(rnd()<.55){for(let k=0;k<7;k++){c.strokeStyle=k%2?'#96aa55':'#445d34';c.lineWidth=.65;c.beginPath();c.moveTo(a,b-1);c.quadraticCurveTo(a,b-4,a+rnd()*8-4,b-3-rnd()*6);c.stroke()}}
 }
 }
 }
}
let paints=[]
function facade(el,key){
 const img=el.firstChild,registry=paints
 function mount(){
 if(registry!==paints||!img.naturalWidth)return
 const cv=document.createElement('canvas'),w=cv.width=img.naturalWidth,h=cv.height=img.naturalHeight,c=cv.getContext('2d')
 cv.style.cssText='display:block;width:100%;height:auto;pointer-events:none'
 const [ox,oy,s]={hpc:[0,2,390/580],ml:[418.5,0,315/567],embedded:[29.6,315,315/499],architecture:[421,315,315/511],home:[0,653,390/634]}[key]
 function banner(x,y,a,b,lean,hang=false){
 c.save();c.translate(x,y);c.transform(1,lean,0,1,0,0)
 c.beginPath();c.rect(0,0,a,b);c.clip()
 c.transform(1,-lean,0,1,0,0);c.translate(-x,-y)
 const u=Math.round((x-ox)/s),v=Math.round((y-oy-3)/s),height=Math.ceil((b+lean*a+8)/s)
 c.save();c.setTransform(1,0,0,1,0,0)
 for(let j=0;j<Math.ceil(a/s)+1;j++){
 let f=j*s/a,phase=t*3.6-f*6+x,dy=(hang?1.6:4)*Math.sin(phase)*(hang?1:f)
 c.drawImage(img,u+j,v+dy,1,height,u+j,v,1,height)
 c.fillStyle=Math.cos(phase)>0?'white':'#16082a';c.globalAlpha=.115*Math.abs(Math.cos(phase));c.fillRect(u+j,v,1,height);c.globalAlpha=1
 }
 c.restore();c.restore()
 }
 function screen(x,y,a,b,tilt,color,line,frame){
 c.save();c.translate(x,y);c.transform(1,tilt,0,1,0,0)
 if(frame){c.fillStyle='#101727';c.fillRect(a*.45,b,4,6);c.fillRect(a*.27,b+4,a*.5,3);c.fillStyle='#344257';c.strokeStyle='#0e1325';c.lineWidth=2;c.fillRect(-3,-3,a+6,b+6);c.strokeRect(-3,-3,a+6,b+6)}
 c.fillStyle=line?'#281e40':'#092039';c.fillRect(0,0,a,b)
 c.shadowColor=c.fillStyle=color;c.shadowBlur=4
 c.globalAlpha=.25;for(let i=1;i<4;i++)c.fillRect(0,i*b/4,a,.65)
 c.globalAlpha=1
 if(line){c.strokeStyle=color;c.lineWidth=1.7;c.beginPath()
 for(let i=0;i<a;i++){let q=i/a;c.lineTo(i,b*(.74-.49*q+.11*Math.sin(q*14+t*2)+.05*Math.cos(q*31+t*4)))}c.stroke()}
 else for(let j=0;j<7;j++){let l=b*(.45+.23*Math.sin(t*2.5+j*1.6)+.12*Math.cos(j+t*4));c.fillRect((j+.22)*a/7,b*.91-l,a*.09,l)}
 c.restore()
 }
 function repaint(){
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.drawImage(img,0,0)
 c.setTransform(1/s,0,0,1/s,-ox/s,-oy/s)
 if(key==='hpc')screen(113,193,59,32,.49,'#5edfff',false,true)
 if(key==='ml'){banner(704,142,33,27,.23);screen(635,219,48,29,-.44,'#dda6ff',true,true)}
 if(key==='architecture')banner(636,411,48,80,.38)
 if(key==='home')for(let [x,y,l] of [[83,736,.5],[163,778,.5],[212,785,-.5],[293,743,-.5]])banner(x,y,14,42,l,true)
 if(key==='embedded'){
 c.save();c.translate(300,432);c.transform(1,.5,0,1,0,0);c.fillStyle='#89f5ef';c.shadowBlur=3;c.shadowColor='#35fff8'
 for(let i=0;i<7;i++)c.fillRect(1,i*3.7,3+(i*11+Math.floor(t*9))%27,1.1)
 c.restore()}
 }
 repaint();registry.push(repaint);el.append(cv);img.style.display='none'
 }
 if(img.complete)mount();else img.onload=mount
}
let direction=1
function updatePeople(){
 for(let w of actors.slice(0,4)){
  if(!w.ctx)continue
  let age=t-w.start,hello=age>=0&&age<2
  let f=hello?24+Math.min(15,Math.floor(age*8)):Math.floor(t*9+w.index*3)%24
  if(f===w.last||!workerAtlas.naturalWidth)continue
  let n=w.index*40+f
  drawWorker(w.ctx,n)
  w.last=f
 }
}
function moveActors(){
 updatePeople()
 let greeting=t<freezeUntil
 if(!greeting)trailTime+=Math.min(.09,t-(moveActors.prev||0))
 moveActors.prev=t
 let pair=actors[4],turtle=actors[5]
 let [x,y]=walk(trailTime,false),[nx,ny]=walk(trailTime+.06,false)
 if(Math.abs(nx-x)>.025)direction=nx>x?1:-1
 let frame=greeting?8+Math.min(3,Math.floor((2.1-(freezeUntil-t))*4)):Math.hypot(nx-x,ny-y)>.055?Math.floor(trailTime*4.6)%6:7
 if(pair.dataset.f!=frame){pair.firstChild.src=pairFrames[frame];pair.dataset.f=frame}
 pair.style.left=x-pair.offsetWidth/2+'px';pair.style.top=y+'px'
 pair.firstChild.style.transform='scaleX('+direction+')'
 let [tx,ty]=swimmer(t),right=swimmer(t+.08)[0]>tx
 let swim=right?1:2+Math.floor(t*1.2)%2
 if(turtle.dataset.f!=swim){turtle.firstChild.src=art['turtle_0'+swim];turtle.dataset.f=swim}
 turtle.style.left=pondX(tx)-turtle.offsetWidth/2+'px';turtle.style.top=(pondY(ty)+turtle.offsetWidth*.32)+'px'
 turtle.firstChild.style.transform='rotate('+(Math.sin(t*.93)*2.5)+'deg)'
}
function welcomeParty(){
 if(quiet())return
 actors.slice(0,4).forEach((worker,j)=>worker.start=t+[.04,.4,.9,1.3][j])
 freezeUntil=t+2.1
}
clouds()
let base=new Image
const fromDisk=location.protocol==='file:'
if(!fromDisk)base.src=art.island_base
const tall=new Image()
if(!fromDisk)tall.src='assets/world/island-portrait.webp'
const pondX=x=>p?406+(x-424)*1.19:x,pondY=y=>p?816+(y-331)*1.39:y
function layout(){
p=P();paints=[];W.replaceChildren();actors=[];signal=null;z=1;dx=dy=0;say();$('brand').textContent='EVAN BALSON'
let Y=y=>p?y*1.56:y
let b=add('canvas',0,0,1000);b.id='base';b.width=p?1152:1635;b.height=p?1400:841;let c=b.getContext('2d')
if(p){
 b.style.maskImage='none'
 c.drawImage(tall,0,540,1152,1400,0,0,1152,1400)
 c.clearRect(0,895,27,505)
}else c.drawImage(base,0,0,b.width,b.height)
for(let side of [-1,1])haze(500+side*260,Y(21)-(p?180:107),p?600:462,.27,67,side>0)
for(let [x,y,w,mirror,depth] of (p?[[377,74,324,1,1],[682,80,351,-1,1],[245,93,461,1,0],[790,91,407,-1,0]]:[[367,85,194,-1,1],[656,86,216,1,1],[232,105,294,1,0],[790,106,259,-1,0]])){
let m=sprite('mountain',x,Y(y),w);m.className='ridge';m.firstChild.style.transform='scaleX('+mirror+')';m.style.filter='brightness('+(depth?.62:.8)+') sepia(.33) saturate(.79) hue-rotate(-18deg)';m.style.opacity=depth?.65:.94;m.style.filter+=' blur('+(depth?1.6:.62)+'px)'}
for(let side of [-1,1]){
haze(500+side*282,Y(46)-(p?107:74),p?545:412,.4,53,side<0)
haze(500+side*367,Y(78)-(p?78:55),p?332:247,.43,40,side>0)
}
for(let side of [-1,1])for(let j=0;j<15;j++){let x=500+side*(55+22*j),y=Y(91+Math.sin(j*1.3)*11+Math.max(0,j-10)*8)
let pine=sprite('pine',x,y,(p?65:39)*(1+.28*Math.sin(j*5)));pine.style.filter='brightness(.69)';pine.style.opacity=.88}

if(p){
for(let side of [-1,1]){
 for(let [x,y,w] of [[396,176,78],[354,144,92],[301,95,70],[428,205,56],[332,235,52],[243,79,55],[126,101,78],[66,137,61],[26,144,51],[292,349,53],[259,483,51],[424,740,69],[385,687,80],[326,642,72]])sprite('pine',500+x*side,y,w)
 for(let [x,y,w] of [[268,308,57],[273,396,56],[240,542,67],[398,782,64],[253,872,52],[204,893,66],[126,918,60],[73,981,69]])sprite('shrub',500+x*side,y,w)
}
for(let [x,y,w] of [[633,119,118],[835,156,134],[895,243,72],[361,880,82]])sprite('blossom',x,y,w)
}else{
for(let side of [-1,1])for(let [x,y,w] of [[398,119,56],[359,97,69],[315,73,63],[138,112,48],[99,89,52],[428,144,47],[385,158,41],[423,286,54],[390,261,46],[365,247,38],[78,100,54],[40,106,55],[171,388,35],[91,418,43]])sprite(y>300?'shrub':'pine',500+x*side,Y(y),w*(p?1.55:1))
for(let [x,y,w] of [[650,91,94],[862,143,90],[872,174,58],[379,366,65]])sprite('blossom',x,Y(y),w*(p?1.38:1))
}
initCopper()
let buildings=p?{hpc:[287,266,326],ml:[713,271,342],home:[500,565,443],embedded:[284,816,328],architecture:[716,819,324]}:{hpc:[264,167,218],ml:[736,171,220],home:[500,297,310],embedded:[201,351,205],architecture:[796,355,210]}
function building(k){let [x,y,w]=buildings[k];let el=sprite(k,x,y,w,()=>go(k),names[k]);el.id='obj'+k;if(k==='embedded'){el.setAttribute('aria-label','Embedded Systems · Coming soon');el.setAttribute('aria-haspopup','dialog')}else facade(el,k)}
building('hpc')
const frontBush=W.querySelector('.hpcFrontBush')
if(frontBush){frontBush.style.pointerEvents='none';W.append(frontBush)}
building('ml')
let dish=sprite('radar',p?318:286,p?44:19,p?73:46,()=>send('Radio uplink','r','-embedded','ml','-ml','embedded'),'Satellite dish');dish.firstChild.className='dish'
sprite('antenna',p?213:128,p?592:218,p?79:45,()=>send('Sensor data','-r','-embedded','hpc','-hpc'),'Antenna')
building('home');building('embedded');building('architecture')
sprite('ram',p?823:861,p?809:350,p?132:90,()=>send('Memory response',...(p?['-lowR','-architecture','hpc']:['-architecture','hpc'])),'RAM')
sprite('ic_chip',p?208:167,p?826:359,p?72:42,()=>send('Peripheral event',...(p?['-low','-embedded','architecture']:['-embedded','architecture'])),'Peripheral chip')
sprite('capacitor',p?370:322,p?560:266,p?32:21,()=>send('Clock enable','hpc','ml','architecture'),'Capacitor')
for(let [x,y] of [[417,351],[471,334],[646,393],[566,423]])sprite('rocks',pondX(x),pondY(y),p?38:27)
waterSetup(Y)
let pond=add('button',pondX(422),pondY(333),p?278.46:234,'',()=>{if(!paused&&(!splash||t-splash[2]>.5))splash=[477,352,t];say('Chip turtle · Pond patrol')},'Pond')
pond.onpointerdown=e=>{let r=pond.getBoundingClientRect();if(!paused)splash=[422+(e.clientX-r.left)/r.width*234,333+(e.clientY-r.top)/r.height*88,t]}
pond.style.cssText+=';height:'+(p?122.32:88)+'px;border-radius:50%'
sprite('lilypads',pondX(605),pondY(410),p?62:53)
let turtle=sprite('turtle_01',0,0,p?24:18,()=>say('Chip turtle · Swimming through the grove'),'turtle')
turtle.style.filter='drop-shadow(0 2px 1px #06324b88)';
bank()
for(let [x,y] of [[546,337],[610,360]])sprite('lantern_short',pondX(x),pondY(y),p?37:27).style.filter='drop-shadow(0 1px 1px #181320) drop-shadow(0 -4px 5px #ffbf4255)'
let archway=sprite('bridge',pondX(541),pondY(397),p?141:116)
archway.style.filter='drop-shadow(1px 3px 2px #10192a88) brightness(.91)'
if(p)archway.style.transform+=' scaleY(1.1)'
for(let [x,y] of [[483,386],[520,397],[592,359]])sprite('rocks',pondX(x),pondY(y),p?20:15)

for(let [k,x,y] of (p?[['hpc',313,312],['ml',693,314],['embedded',414,831],['arch',684,753]]:[['hpc',384,154],['ml',649,175],['embedded',355,298],['arch',678,300]])){
let index=['hpc','ml','arch','embedded'].indexOf(k),label=names[k==='arch'?'architecture':k]
let width=(p?54:33)*(index===3?1.15:1)
if(k!=='arch'){
 let [cx,by,bw]=buildings[k], [fx,offset]=({hpc:[.547,.157],ml:[.39,.186],embedded:[.736,.258]})[k]
 x=cx+bw*(fx-.5);y=by-bw*offset+width*.065
}
if(k==='embedded'){actors.push({index});continue}
let e=add('button',x-width/2,y,width,'<canvas width="336" height="288"></canvas>',()=>{worker.start=t;say(label+' · Hello from the team!');updatePeople()},label+' engineer')
e.style.transform='translateY(-100%)';e.className='specialist'
let worker={index,start:-100,last:-1,ctx:e.firstChild.getContext('2d')}
actors.push(worker)}
let pair=add('button',0,0,p?62:40,'<img alt="" src="'+pairFrames[7]+'">',()=>{freezeUntil=t+2.1;say('Hello from Silicon Grove!');moveActors()},'Capacitor villager and transistor dog')
pair.className='companion';pair.style.transform='translateY(-100%)';actors.push(pair)
actors.push(turtle)
routes=p?{hpc:[[468,311],[468,280],[361,215]],ml:[[532,311],[532,280],[639,215]],embedded:[[331,522],[288,555],[288,637]],architecture:[[669,522],[712,555],[712,637]],r:[[318,-10],[213,462]]}:{hpc:[[395,181],[305,137]],ml:[[605,181],[695,137]],embedded:[[395,270],[344,293],[344,316],[296,350],[248,326]],architecture:[[605,270],[656,293],[656,316],[704,350],[752,326]],r:[[286,-15],[128,149]]}
let glow=add('div',0,0,15);glow.id='padGlow';glow.style.pointerEvents='none'
let light=add('div',0,0,8);light.id='light';light.style.cssText+=';height:8px;border-radius:50%;background:white;box-shadow:0 0 12px 5px #169eff;pointer-events:none;display:none'
let tags=p?[[500,169],[219,-64],[751,-52],[156,412],[837,454]]:[[500,64],[238,-31],[742,-40],[65,239],[881,141]]
const glyphs=['M3 11L12 3 21 11M5 10V21H10V14H14V21H19V10','M3 4H21V11H3ZM3 14H21V21H3ZM6 7H8M6 17H8','M12 4L4 17H20ZM12 4V12L4 17M12 12L20 17M10 4A2 2 0 1 0 14 4A2 2 0 1 0 10 4','M7 6L2 12 7 18M17 6L22 12 17 18M14 4L10 20','M9 3H15V8H9ZM3 16H9V21H3ZM15 16H21V21H15ZM12 8V12M6 16V12H18V16']
Object.keys(names).forEach((k,i)=>{
 let [x,y]=tags[i],obj=$('obj'+k),title=names[k]
 let e=add('button',x,y,'auto','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[i]+'"/></svg><b>'+title+'</b><span>'+sub[i]+'</span>',()=>go(k),title+' · '+sub[i])
 e.className='sign '+k;e.id='tag'+k
 e.style.setProperty('--tone',['#ffcd79','#93dcff','#e0adff','#ffbd77','#ebcdac'][i])
 for(let button of [e,obj]){
  const highlight=on=>{e.classList.toggle('near',on);obj.classList.toggle('near',on)}
  button.onpointerenter=ev=>{if(ev.pointerType!=='touch'&&!pts.size)highlight(true)}
  button.onpointerleave=button.onblur=()=>highlight(false)
  button.onfocus=()=>{if(button.matches(':focus-visible'))highlight(true)}
  button.onpointerdown=()=>highlight(true)
  button.onpointerup=button.onpointercancel=()=>highlight(false)
 }
})
fit(true);tick()
}
let cameraFrame=0,viewZ=1,viewX=0,viewY=0,lastPaint=0
function paintCamera(time){
 let beforeZoom=viewZ
 let elapsed=lastPaint?Math.min(60,time-lastPaint):16
 lastPaint=time
 let f=paused||matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-elapsed/(pts.size?37:88))
 viewZ+=(z-viewZ)*f;viewX+=(dx-viewX)*f;viewY+=(dy-viewY)*f
 let done=Math.abs(viewZ-z)*scale*600+Math.abs(viewX-dx)+Math.abs(viewY-dy)<.05
 if(done){viewZ=z;viewX=dx;viewY=dy}
 let s=viewZ*scale
 W.style.transform='translate3d('+(innerWidth/2-500*s+viewX)+'px,'+(innerHeight/2+14-(p?531:209)*s+viewY)+'px,0) scale('+s+')'
 const still=paused||matchMedia('(prefers-reduced-motion: reduce)').matches
 const zoomDepth=still?0:Math.log(viewZ),nx=still?0:Math.tanh(viewX/innerWidth),ny=still?0:Math.tanh(viewY/innerHeight)
 const warp=still||done?0:Math.tanh((viewZ-beforeZoom)*70/elapsed)
 for(let [id,d] of [['nebula',.033],['starfield',.067]]){
  let plane=$(id)
  plane.style.transform='translate3d('+(nx*d*48)+'%,'+(ny*d*48-zoomDepth*d*8)+'%,0) scale('+(1+zoomDepth*d)+')'
 }
 const rim=innerHeight/2+14+(p?551:251)*scale
 const baseline=Math.min(innerHeight*.91,rim)
 document.querySelectorAll('.skybank').forEach((el,i)=>{
  let d=[.06,.08,.11,.15,.18,.21][i],side=i%2?1:-1
  let h=Math.min(innerHeight*.43,innerWidth*(p?.59:.35))
  let top=baseline-h*[.58,.49,.32,.17,.09,.03][i]
  let offset=innerWidth*d*(nx*.67+side*zoomDepth*.19)
  let lift=h*d*(ny*.87+zoomDepth*.34+warp*.13)
  el.style.left=(p?[-74,15,-29,-81,18,-32]:[-37,36,-27,-42,27,-17])[i]+'%'
  el.style.height=h+'px'
  el.style.top=top+'px'
  el.style.transformOrigin=(side<0?'72%':'28%')+' 68%'
  el.style.transform='translate3d('+offset+'px,'+lift+'px,0) perspective('+Math.round(innerWidth*2.5)+'px) rotateX('+(d*(zoomDepth*14+warp*22))+'deg) skewX('+(side*d*(zoomDepth*5+warp*11))+'deg) scale('+(1+d*(zoomDepth+.17*warp))+','+(1+d*(zoomDepth*.42-.26*warp))+')'
 })
 cameraFrame=done?0:requestAnimationFrame(paintCamera)
 if(done)lastPaint=0
}
function fit(reset=false){
 scale=Math.min(innerWidth/(p?1000:1070),(innerHeight-(innerHeight<550?48:84))/(p?1490:650))
 let s=z*scale;dx=Math.max(-500*s,Math.min(500*s,dx));dy=Math.max(-300*s,Math.min(300*s,dy))
 if(reset){viewZ=z;viewX=dx;viewY=dy}
 if(!cameraFrame)paintCamera(performance.now())
}
function zoom(f,x=innerWidth/2,y=innerHeight/2+14){
 let old=z;z=Math.max(1,Math.min(3.5,z*f))
 let k=z/old,ax=x-innerWidth/2,ay=y-innerHeight/2-14
 dx=ax+(dx-ax)*k;dy=ay+(dy-ay)*k
 if(z===1)dx=dy=0
 fit()
}

M.onwheel=e=>{e.preventDefault();zoom(Math.exp(-Math.max(-200,Math.min(200,e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)))*.0015),e.clientX,e.clientY)}
let pts=new Map(),start
function pinch(){let [a,b]=pts.values();return [Math.hypot(a.x-b.x,a.y-b.y),(a.x+b.x)/2,(a.y+b.y)/2]}
M.onpointerdown=e=>{if(!pts.size){dragged=false;start=e}else dragged=true;pts.set(e.pointerId,e);e.target.setPointerCapture(e.pointerId)}
M.onpointermove=e=>{
 let a=pts.get(e.pointerId);if(!a)return
 let prev=pts.size===2&&pinch();pts.set(e.pointerId,e)
 if(prev&&prev[0]>1){let [d,x,y]=pinch();dx+=x-prev[1];dy+=y-prev[2];zoom(d/prev[0],x,y)}
 else if(dragged||Math.hypot(e.x-start.x,e.y-start.y)>6){dragged=true;dx+=e.x-a.x;dy+=e.y-a.y;fit()}
}
M.onpointerup=M.onpointercancel=M.onlostpointercapture=e=>pts.delete(e.pointerId)
function send(label,...list){say(label+' · '+list.map(k=>names[k.replace('-','')]||'Radio').join(' → '));signal={list,time:t}}
let copper,traceMap
function initCopper(){
let el=add('canvas',0,0,1000)
el.width=p?1152:1635;el.height=p?1400:841;el.style.pointerEvents='none'
copper=el.getContext('2d')
let baseCtx=$('base').getContext('2d'),sy=el.height/841
traceMap={}
for(let id of ['hpc','ml','embedded','architecture',...(p?['north','south','southR','side','sideR','spur','spurR','branch','branchR','low','lowR']:[])]){
let top=id=='hpc'||id=='ml',right=id=='architecture'||id=='ml'
let route=top?[[626,287],[519,234]]:[[634,452],[578,482],[578,519],[488,566],[416,530]]
let outline=top?[[498,242],[542,220],[648,274],[607,301]]:[[616,439],[657,461],[601,492],[600,526],[492,583],[477,581],[395,536],[434,515],[489,543],[555,509],[555,473]]
if(p){
 route=top?[[539,368],[539,324],[414,245]]:[[394,601],[333,642],[333,747]]
 outline=top?[[391,258],[434,232],[559,310],[559,365],[516,365],[516,337]]:[[363,582],[415,616],[356,655],[356,739],[307,754],[307,630]]
}
if(p){
 const extra={
 north:[[[576,370],[576,207],[418,78]],[[405,66],[467,80],[545,137],[607,137],[702,78],[751,66],[752,119],[637,189],[604,327],[604,369],[550,369],[550,325],[515,193],[405,119]]],
 south:[[[555,632],[555,846],[441,914],[400,889]],[[526,634],[575,634],[575,865],[452,929],[432,927],[388,902],[506,829]]],
 side:[[[345,487],[252,487],[252,320],[170,257]],[[146,244],[216,243],[283,307],[283,439],[342,479],[342,530],[213,530],[223,341],[142,290]]],
 spur:[[[339,537],[249,537],[249,734],[160,785]],[[205,513],[339,513],[339,564],[273,621],[273,749],[174,812],[132,764],[217,715]]],
 branch:[[[399,424],[357,360],[291,360]],[[278,337],[352,334],[432,394],[391,431],[339,389],[278,390]]],
 low:[[[419,902],[348,950],[242,968]],[[404,899],[442,923],[314,1021],[221,993],[231,939],[332,926]]]
 }
 let k=id.replace(/R$/,'')
 if(extra[k]){[route,outline]=extra[k];right=id.endsWith('R')}
}
let transform=([x,y])=>p?[right?1152-x:x,y]:[right?1635-x:x,y]
outline=outline.map(transform);route=route.map(transform)
let x0=Math.floor(Math.min(...outline.map(a=>a[0]))),y0=Math.floor(Math.min(...outline.map(a=>a[1])))
let w=Math.ceil(Math.max(...outline.map(a=>a[0])))-x0,h=Math.ceil(Math.max(...outline.map(a=>a[1])))-y0
let src=baseCtx.getImageData(x0,y0,w,h).data,frame=copper.createImageData(w,h),points=[]
let segments=[],total=0
for(let i=1;i<route.length;i++){
let [x,y]=route[i-1],dx=route[i][0]-x,dy=route[i][1]-y,len=Math.hypot(dx,dy)
segments.push({x,y,dx,dy,len,start:total});total+=len}
for(let j=0;j<h;j++)for(let i=0;i<w;i++){
let index=4*(j*w+i),r=src[index],g=src[index+1],b=src[index+2]
if(r<(p?135:150)||r-g<9||g-b<19||p&&b>158)continue
let x=x0+i+.5,y=y0+j+.5,inside=false
for(let k=0;k<outline.length;k++){
let [a,d]=outline[k],[e,f]=outline[(k+1)%outline.length]
if((d>y)!=(f>y)&&x<a+(y-d)*(e-a)/(f-d))inside=!inside}
if(!inside)continue
if(p&&y>885&&x>674&&x<725&&y>922&&g-b<49)continue
if(p&&id==='embedded'&&y>730&&x>330&&y>727+.57*(x-330))continue
let best=Infinity,distance=0
for(let s of segments){
let u=Math.max(0,Math.min(1,((x-s.x)*s.dx+(y-s.y)*s.dy)/(s.len*s.len)))
let delta=(x-s.x-u*s.dx)**2+(y-s.y-u*s.dy)**2
if(delta<best){best=delta;distance=s.start+s.len*u}}
points.push([index,distance/total,Math.min(1,(r-(p?134:149))/(p?52:66))])
}
traceMap[id]={x0,y0,w,h,points,frame}
}}
function illuminate(id,phase,triggered){
let {x0,y0,w,h,points,frame}=traceMap[id],data=frame.data
let surface=copper.canvas
if(surface.dataset.trace!==id){
surface.dataset.trace=id;surface.width=w;surface.height=h
surface.style.left=x0/(p?1.152:1.635)+'px';surface.style.top=y0/(p?1.152:1.635)+'px';surface.style.width=w/(p?1.152:1.635)+'px'
}
let center=phase*1.42-.21
for(let [index,distance,mask] of points){
let a=Math.max(0,1-Math.abs(distance-center)/.225),power=ease(a)
data[index]=triggered?28+104*power:146+73*power
data[index+1]=triggered?154+97*power:51+111*power
data[index+2]=255
data[index+3]=Math.round(255*mask*Math.min(1,1.55*power))}
copper.putImageData(frame,0,0)
copper.canvas.style.filter=triggered?'drop-shadow(0 0 2px #009eff) drop-shadow(0 0 4px #13baff88)':'drop-shadow(0 0 2px #991aff) drop-shadow(0 0 4px #913aff80)'
}
function pulse(){
let c=copper,l=$('light'),pad=$('padGlow')
c.clearRect(0,0,1635,1951);l.style.display=pad.style.display='none'
let f=signal?(t-signal.time)/1.25:t/(p?1.48:2.6)
let key=signal?signal.list[Math.floor(f)]:p?['hpc','-north','ml','sideR','-architecture','south','low','-embedded','spur','-side','branch','-hpc','ml','branchR','spurR','architecture','southR','lowR','embedded'][Math.floor(f)%19]:['hpc','-ml','embedded','-architecture','ml','-hpc','architecture','-embedded'][Math.floor(f)%8]
if(!key){signal=null;say();return}
let rev=key[0]=='-',id=key.replace('-',''),path=routes[id],q=(f%1)*(signal||p?1:1.62)
if(q>=1)return
let phase=rev?1-q:q
if(id=='r'){
let [[x,y],[X,Y]]=path;l.style.left=mix(x,X,phase)-4+'px';l.style.top=mix(y,Y,phase)-4+'px';l.style.display='block';return
}
let left=id=='hpc'||id=='embedded',upper=id=='hpc'||id=='ml',side=left?-1:1
let strength=Math.min(1,(1-phase)*9)*Math.exp(-phase*5)
if(['hpc','ml','architecture','embedded'].includes(id))pad.style.cssText='pointer-events:none;border-radius:50%;background:#fff9c5;box-shadow:0 0 6px 3px #ffcd46,0 0 17px 7px #ff7300;transform:translate(-50%,-50%);width:'+(p?22:15)+'px;height:'+(p?12:8)+'px;left:'+(500+side*(upper?108:110)*(p?443/310:1))+'px;top:'+((p?565:297)-(upper?116:75)*(p?443/310:1))+'px;opacity:'+strength
illuminate(id,phase,!!signal)
}
function tick(){
moveActors();paintWater();for(let paint of paints)paint()
pulse()
}
let prev=0
function loop(now){if(ready&&!busy&&!paused&&R.hidden&&!document.hidden&&now-prev>40){t+=Math.min(.08,(now-prev)/1000);prev=now;if(actors.length&&ctx)tick()}requestAnimationFrame(loop)}requestAnimationFrame(loop)
function motion(){document.body.classList.toggle('still',paused);document.body.classList.toggle('paused',paused||!R.hidden)}
motion()
let journey=0,animations=[],busy=false,ready=false,first=true
const veil=$('passage'),dawn=$('dawn')
const easy='cubic-bezier(.22,.72,.24,1)'
function quiet(){return paused||matchMedia('(prefers-reduced-motion: reduce)').matches}
function animateLayer(el,frames,ms,easing=easy){
 if(!el||quiet()||!el.animate)return Promise.resolve()
 let a=el.animate(frames,{duration:ms,easing,fill:'both'})
 animations.push(a)
 return a.finished.catch(()=>{})
}
function clearTravel(){
 ++mistSerial;veil.style.opacity=0;
 animations.splice(0).forEach(a=>a.cancel())
 veil.style.visibility='hidden';document.body.classList.remove('travelling')
}
function groveTexture(name){
 if(name==='sky')return new URL(getComputedStyle(document.documentElement).getPropertyValue('--sky').trim().slice(4,-1).replace(/^["']|["']$/g,''),new URL('css/world.css',document.baseURI)).href
 return art[name]
}
let mistSerial=0,mistClock=0
function cloudPass(opening,ms){
 if(quiet())return Promise.resolve()
 const id=++mistSerial,can=veil.firstElementChild,ratio=innerWidth/innerHeight
 let w=can.width=Math.round(Math.min(212,212*ratio)),h=can.height=Math.round(w/ratio)
 const c=can.getContext('2d'),img=c.createImageData(w,h),rgba=img.data
 const start=performance.now(),clock=mistClock
 veil.style.visibility='visible';veil.style.opacity=1
 return new Promise(resolve=>{
 function draw(now){
 if(id!==mistSerial)return resolve()
 let f=Math.min(1,Math.max(0,(now-start)/ms)),coverage=opening?1-f:f
 let time=clock+f*ms*.00062
 mistClock=time
 let k=1-.33*coverage,step=2/Math.min(w,h),front=coverage*2.13-1.89
 let index=0
 for(let j=0;j<h;j++){
 let y=(j-h*.5)*step*k
 for(let i=0;i<w;i++){
 let x=(i-w*.5)*step*k
 let edge=Math.sqrt(((i/w-.5)*1.65)**2+((j/h-.5)*1.6)**2)
 let a=noise(x*1.24+time*.56+32,y*1.24-time*.34+19)
 let b=noise(x*1.61-time*.55+15,y*1.61+a*.84+17)
 let u=x*2.55+a*.86+time*.44,v=y*2.55+b*.94-time*.68
 let fog=.5*a+.24*b+.14*noise(u,v)+.073*noise(u*2.3-time,v*2.3)+.032*noise(u*4.7,v*4.7-time)+.015*noise(u*9,v*9)
 let density=ease(Math.min(1,Math.max(0,(front+edge*.94+(fog-.5)*1.42+.36)*1.6)))
 let light=139+fog*96+32*(a-b)+15*density
 rgba[index++]=light+5;rgba[index++]=light+7;rgba[index++]=light+22
 rgba[index++]=255*Math.min(1,density*.96+coverage**3*.24+Math.max(0,coverage-.84)*6.25)*Math.min(1,coverage*7)
 }}
 c.putImageData(img,0,0)
 if(f<1)requestAnimationFrame(draw);else resolve()
 }
 draw(start)
 })
}
const waitFrame=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
function focusBuilding(key){
 let el=$('obj'+key)
 if(!el)return 'scale(1.12)'
 let b=el.getBoundingClientRect(),x=b.left+b.width*.5,y=b.top+b.height*.7
 let zoom=Math.min(2.5,Math.max(1.23,innerWidth*.51/Math.max(1,b.width)))
 return 'translate3d('+(innerWidth*.5-x*zoom)+'px,'+(innerHeight*.5-y*zoom)+'px,0) scale('+zoom+')'
}
function showSite(){
 const notice=$('siteNotice')
 notice.querySelector('img').src=art.embedded
 if(!notice.open)notice.showModal()
}
function go(k='',i=''){
 if(busy)return
 $('menu').hidden=true
 if(k==='embedded'&&R.hidden){showSite();return}
 let hash=k+(i!==''?'/'+i:'')
 if(location.hash.slice(1)==hash){if(!k)layout();return}
 location.hash=hash
}
function openInterior(key,v){
 let frame=document.createElement('iframe')
 frame.allowFullscreen=true
 frame.title=names[key]+' • Silicon Grove'
 return new Promise((resolve,reject)=>{
 let alarm=setTimeout(()=>reject(Error('Room timeout')),12000)
 frame.onload=async()=>{
  if(!frame.isConnected||!frame.contentWindow.present)return
  try{
   await frame.contentWindow.present(key==='architecture'?'arch':key,/^[0-9]+$/.test(v)?Number(v):-1)
   await waitFrame();clearTimeout(alarm);resolve(frame)
  }catch(e){clearTimeout(alarm);reject(e)}
 }
 if(fromDisk)frame.srcdoc=window.localGrove.room
 else frame.src='rooms.html'
 R.replaceChildren(frame)
 })
}
async function render(){
 if(!ready)return
 let [key,v]=location.hash.slice(1).split('/'),prior=selected,enter=Object.hasOwn(names,key),seq=++journey
 const construction=key==='embedded'
 if($('siteNotice').open)$('siteNotice').close()
 if(construction){enter=false;history.replaceState(null,'',location.pathname+location.search)}
 clearTravel();busy=true;document.body.classList.add('travelling')
 selected=enter?key:''
 signal=null;$('menu').hidden=true
 M.inert=true;M.style.transformOrigin='0 0'
 document.querySelector('header').inert=true
 const active=()=>journey===seq
 try{
 if(enter){
  const zoom=first?Promise.resolve():animateLayer(M,[{transform:'translate3d(0,0,0) scale(1)'},{transform:focusBuilding(key)}],780,'cubic-bezier(.44,.04,.27,1)')
  R.style.opacity='0';R.hidden=false;R.inert=true;motion()
  let pending=openInterior(key,v)
  let cover=first?Promise.resolve():cloudPass(false,790)
  let [frame]=await Promise.all([pending,zoom,cover])
  if(!active())return
  clearTravel();document.body.classList.add('travelling')
  R.style.opacity='1';R.inert=false
  if(first)await animateLayer(dawn,[{opacity:1},{opacity:0}],480)
  else await cloudPass(true,670)
  if(active())frame.focus({preventScroll:true})
 }else{
  if(!first&&!R.hidden)await cloudPass(false,430)
  if(!active())return
  R.hidden=true;R.replaceChildren();R.style.opacity='';motion();say()
  clearTravel();document.body.classList.add('travelling')
  let from=first?'translate3d('+(-innerWidth*.042)+'px,'+(-innerHeight*.043)+'px,0) scale(1.085)':focusBuilding(prior)
  await Promise.all([
    first?animateLayer(dawn,[{opacity:1},{opacity:0}],630):Promise.resolve(),
    animateLayer(M,[{transform:from},{transform:'translate3d(0,0,0) scale(1)'}],first?1280:1130),
    cloudPass(true,first?1420:1260)])
 }
 }catch(error){
  if(!active())return
  console.error(error);selected='';R.hidden=true;R.replaceChildren();history.replaceState(null,'',location.pathname+location.search)
  say('The room could not open. Select a building to retry.')
 }finally{
  if(active()){
   clearTravel();if(first&&!enter)welcomeParty();first=false;busy=false;dawn.remove()
   M.inert=document.querySelector('header').inert=!R.hidden
   if(R.hidden)$('tag'+prior)?.focus({preventScroll:true});if(construction)showSite()
   motion()
  }
 }
}
async function startGrove(){
 if(fromDisk){
  await new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.onload=resolve
   script.onerror=()=>reject(Error('Extract the complete ZIP before opening index.html.'))
   script.src='js/local.js'
   document.head.append(script)
  })
  base.src=window.localGrove.landscape
  tall.src=window.localGrove.portrait
 }
 let sky=new Image(),mist=new Image()
 for(let [im,name] of [[sky,'--sky'],[mist,'--cloud']]){
 let val=getComputedStyle(document.documentElement).getPropertyValue(name).trim()
 im.src=new URL(val.slice(4,-1).replace(/^["']|["']$/g,''),new URL('css/world.css',document.baseURI)).href
 }
 if(base.decode)await base.decode()
 else if(!base.complete)await new Promise((ok,fail)=>{base.onload=ok;base.onerror=fail})
 await tall.decode()
 layout()
 let images=[sky,mist,workerAtlas,...W.querySelectorAll('img')]
 await Promise.allSettled(images.map(im=>im.decode?.()))
 updatePeople()
 await welcomeDone
 await waitFrame()
 if(p!==P())layout()
 ready=true
 render()
}
let nav=['World map','About','Experience','Resume','Contact','Projects']
function links(){return nav.map((n,i)=>`<button onclick="jump(${i})">${n}</button>`).join('')}
document.querySelector('nav').innerHTML=links()
function jump(i){if(!i){$('menu').hidden=true;z=1;dx=dy=0;fit();return}if(i==5){if($('menu').hidden)menu(true);else $('menu').hidden=true}else if(i)go('home',[0,0,2,3,4][i]);else go()}
function menu(all){$('menu').innerHTML=(all?'':links().split('<button onclick="jump(5)')[0])+'<strong>Projects</strong>'+Object.keys(names).filter(k=>k!=='home').map(k=>`<button onclick="go('${k}')">${names[k]}${k==='embedded'?' · Coming soon':''} ›</button>`).join('');$('menu').hidden=false}
$('hamb').onclick=()=>$('menu').hidden?menu(false):$('menu').hidden=true
M.addEventListener('pointerdown',()=>$('menu').hidden=true)

function userPaused(){return paused}
onhashchange=render;onresize=()=>{if(ready&&p!==P()&&base.naturalWidth)layout();else if(p!==undefined)fit()}
document.addEventListener('visibilitychange',motion)
onkeydown=e=>{if($('siteNotice').open)return;if(e.key=='Tab'||e.key=='Enter')dragged=false;if(e.key=='Escape'){if(!$('menu').hidden)$('menu').hidden=true;else if(!R.hidden)go(location.hash.includes('/')?selected:'');else zoom(.01)}}
startGrove().catch(error=>{
 console.error(error)
 dawn.remove();ready=true;busy=false;clearTravel()
 if(!actors.length&&base.naturalWidth)layout()
 say('Choose a district from Projects to explore the portfolio.')
})
// Keep the next paddle frames available before the turtle turns.
const paddleCache = [art.turtle_02,art.turtle_03].map(src=>{
 const frame=new Image()
 frame.fetchPriority='low'
 frame.src=src
 return frame
})
