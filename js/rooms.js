
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function exitRoom(){parent.go()}
function svgNode(tag,attrs){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n}
const room=document.getElementById('room'), roomVisual=document.getElementById('room-visual'), roomDetail=document.getElementById('room-detail');
const pauseMotion=()=>document.body.classList.contains('motionoff')||reduced.matches;
const rooms={
 ml:{label:'ML / AI',title:'ML / AI Lab',kicker:'District 02 · Machine learning',code:'',desc:'Machine Learning · AI Systems · Applied Intelligence',items:[['speaker','Speaker Diarization','My AI implementation for speaker diarization: identifying who speaks when in multi-speaker audio.','Problem and context|Implementation overview|Recorded demonstration'],['decision','Decision Support Opportunity Network','A decision-support project exploring opportunities and choices as a connected network.','Problem and context|Network concept|Recorded demonstration'],['semantic','Semantic AI Software Defined Controller','My attempt to create an AI-powered semantic software-defined controller.','Motivation|Prototype demonstration|High-level approach']]},
 hpc:{"label": "HPC", "title": "HPC Lab", "kicker": "District 01 · High-performance computing", "code": "", "desc": "Parallel Computing · GPU Acceleration · Research Engineering", "items":hpcCatalog},
 arch:{label:'Architecture',title:'Architecture Lab',kicker:'District 03 · Software architecture',code:'UML / COMPONENT / INTERFACE',desc:'System Architecture · Solution Design · Project Portfolio',items:[['stock','StockShark','Architecture project','Overview|Design decisions|Implementation|Evidence and results'],['fit','FitXchange','Architecture project','Overview|Design decisions|Implementation|Evidence and results'],['bnb','Express BnB','Architecture project','Overview|Design decisions|Implementation|Evidence and results']]},
 embedded:{label:'Embedded',title:'The firmware workbench',kicker:'District 04 · Embedded systems',code:'SENSE / EXECUTE / ACTUATE',desc:'Investigate embedded projects through a virtual electronics bench. Probe a signal, inspect the microcontroller, or explore the interfaces and runtime tasks.',items:[['firmware','Firmware & MCU','Bare-metal software and microcontroller projects','Target platform|Firmware design|Hardware testing'],['drivers','Drivers & interfaces','Peripheral drivers and communication protocols','Interfaces|Driver implementation|Validation'],['rtos','Real-time systems','Scheduling and timing work','Task design|Timing requirements|Test results'],['signal','Sensors & signal processing','Sensor acquisition and processing work','Sensor or input|Signal processing|Integration tests']]},
 home:{label:'Home',title:'My desk',kicker:'District 00 · About the engineer',code:'ABOUT / EXPERIENCE / CONTACT',desc:'Evan Balson · Software Engineer specialising in High-Performance Computing and Machine Learning',items:[]}
};
const doors={hpc:[620,249],ml:[919,280],home:[697,404],embedded:[236,412],arch:[1006,489]};
let currentRoom=null,selectedItem=null,mapFocus=null,transitioning=false,schedulerRun=0;
function htmlEl(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
const mlMascot = 'assets/characters/ml-mascot.webp';
const mlVideoFiles = new Map();
const archIconPaths={stock:'<path d="M5 19h3V9H5v10Zm5 0h3V5h-3v14Zm5 0h3v-8h-3v8Z"/>',fit:'<path d="M7 12h10M2 10h2v4H2zM4 7h3v10H4zM17 7h3v10h-3zM20 10h2v4h-2z"/>',bnb:'<path d="M4 11 12 5l8 6v8h-5v-5H9v5H4z"/>'};
function archIcon(id){let s=svgNode('svg',{viewBox:'0 0 24 24','aria-hidden':'true',class:'arch-icon-svg'});s.innerHTML=archIconPaths[id]||archIconPaths.stock;return s}
const archFiles=new Map(),archNotes=new Map();let archStage=null,archEpoch=0;
const archSource='https://evan-balson.github.io/';
function archButton(label,cls,fn){let b=htmlEl('button',cls,label);b.type='button';b.onclick=fn;return b}
function archGetNotes(id){if(!archNotes.has(id)){try{archNotes.set(id,localStorage.getItem('silicon-grove-arch-'+id)||'')}catch(e){archNotes.set(id,'')}}return archNotes.get(id)}
function archSaveNotes(id,value){archNotes.set(id,value);try{localStorage.setItem('silicon-grove-arch-'+id,value);return true}catch(e){return false}}
function arch26ThumbArt(id,index){let s=svgNode('svg',{viewBox:'0 0 220 90','aria-hidden':'true'});s.innerHTML='<rect width="220" height="90" fill="#182039"/><path d="M0 22H220M0 45H220M0 68H220M44 0V90M88 0V90M132 0V90M176 0V90" stroke="#6879a9" stroke-opacity=".15"/>';if(id==='stock'){if(index===0){for(let i=0;i<24;i++){let x=12+i*8.2,y=68-i*1.7+Math.sin(i*1.8)*10+Math.sin(i*.4)*9,c=i%3?'#48d6a4':'#f17d9b';s.append(svgNode('path',{d:`M${x} ${y-5}V${y+10}`,stroke:c,'stroke-width':1}));s.append(svgNode('rect',{x:x-2.5,y,width:5,height:6,fill:c}))}}else if(index===1){s.append(svgNode('path',{d:'M6 72L26 65 42 69 58 45 76 53 92 35 112 46 130 26 145 32 165 19 182 27 212 11',stroke:'#d384ff','stroke-width':2,fill:'none'}))}else{for(let j=0;j<3;j++)for(let i=0;i<2;i++)s.append(svgNode('rect',{x:9+i*70,y:9+j*25,width:62,height:20,rx:2,fill:'#28334c',stroke:'#6479ad','stroke-width':.6}));s.append(svgNode('circle',{cx:180,cy:43,r:23,fill:'none',stroke:'#ad8bf0','stroke-width':9,'stroke-dasharray':'95 49'}))}}else{for(let j=0;j<3;j++){s.append(svgNode('rect',{x:13+j*69,y:16,width:57,height:59,rx:4,fill:'#29304a',stroke:'#9f8bc3','stroke-width':.8}));s.append(svgNode('rect',{x:20+j*69,y:23,width:43,height:23,rx:2,fill:j%2?'#5a3b78':'#405e88'}));for(let k=0;k<3;k++)s.append(svgNode('path',{d:`M${20+j*69} ${53+k*7}h${30-k*5}`,stroke:'#b1b6d9','stroke-width':1.8,opacity:.65}))}}return s}

const bp33Images=new Map(),bp33Notes=new Map();
function bp33Get(id,key){if(key==='overview')return archGetNotes(id);let k=id+':'+key;if(!bp33Notes.has(k)){try{bp33Notes.set(k,localStorage.getItem('sg33-'+k)||'')}catch(e){bp33Notes.set(k,'')}}return bp33Notes.get(k)}
function bp33Save(id,key,value){if(key==='overview')return archSaveNotes(id,value);let k=id+':'+key;bp33Notes.set(k,value);try{localStorage.setItem('sg33-'+k,value);return true}catch(e){return false}}
function bp33Edit(id,key,onSave){let d=htmlEl('details','bp33-edit'),sum=htmlEl('summary','','Add or edit verified '+(key==='overview'?'write-up':key)),area=htmlEl('textarea');area.rows=5;area.value=bp33Get(id,key);area.placeholder='Paste your verified project notes here…';let input=htmlEl('input');input.type='file';input.accept='.txt,.md,text/plain,text/markdown';input.setAttribute('aria-label','Import '+key+' notes');input.onchange=async()=>{if(input.files?.[0])area.value=await input.files[0].text()};let status=htmlEl('p','bp33-caption');d.append(sum,area,input,archButton('Save locally','bp33-action',()=>{let ok=bp33Save(id,key,area.value);onSave(area.value);status.textContent=ok?'Saved in this browser.':'Saved for this session.';d.open=false}),status);return d}
function bp33Diagram(id){let box=htmlEl('section','bp33-diagram');box.append(htmlEl('h3','','System Architecture'));let art=htmlEl('div','bp33-diagram-art');art.style.cssText='flex:1;display:flex;align-items:center;min-width:0;min-height:0';let caption=htmlEl('p','bp33-caption');function refresh(){art.replaceChildren();let url=bp33Images.get(id);if(url){let im=htmlEl('img');im.src=url;im.alt='Imported architecture diagram for '+rooms.arch.items.find(x=>x[0]===id)[1];art.append(im);caption.textContent='Your locally imported project diagram.';return}let sv=svgNode('svg',{viewBox:'0 0 680 260','aria-label':'Illustrative architecture template, not verified project architecture'});let g=svgNode('g',{fill:'none',stroke:'#e8d8b4','stroke-width':1.8});g.innerHTML='<rect x="14" y="89" width="124" height="86" rx="7" fill="#10243a"/><rect x="216" y="89" width="132" height="86" rx="7" fill="#10243a"/><rect x="430" y="30" width="232" height="204" rx="9" stroke-dasharray="6 5" stroke="#c6ad78"/><rect x="448" y="55" width="196" height="46" rx="5" fill="#10243a"/><rect x="448" y="109" width="196" height="46" rx="5" fill="#10243a"/><rect x="448" y="163" width="196" height="46" rx="5" fill="#10243a"/><path d="M138 132H159M184 132H216M348 132H369M394 132H430"/><path d="M170 120 A12 12 0 1 0 170 144 M380 120 A12 12 0 1 0 380 144"/><circle cx="177" cy="132" r="7"/><circle cx="387" cy="132" r="7"/>';sv.append(g);for(let [x,y,t,size] of [[76,125,'Client / UI',15],[76,145,'To document',11],[282,125,'Application',15],[282,145,'To document',11],[546,83,'Business logic',15],[546,137,'Data & interfaces',15],[546,191,'Infrastructure',15],[546,21,'Component responsibilities',12]]){let tx=svgNode('text',{x,y,'text-anchor':'middle','font-size':size,fill:size===11?'#b7c4d1':'#f2e5ca','font-family':'system-ui, sans-serif'});tx.textContent=t;sv.append(tx)}art.append(sv);caption.textContent='Illustrative layout only — replace with the verified project architecture.'}let file=htmlEl('input');file.type='file';file.accept='image/png,image/jpeg,image/webp,image/svg+xml';file.hidden=true;file.onchange=()=>{let f=file.files?.[0];if(!f)return;let old=bp33Images.get(id);if(old)URL.revokeObjectURL(old);bp33Images.set(id,URL.createObjectURL(f));refresh()};let controls=htmlEl('div','bp33-actions');controls.append(archButton('Preview architecture diagram','bp33-action',()=>file.click()),file);box.append(art,caption,controls);refresh();return box}
function populateArchCase(layer,id){if(id==='stock'||id==='bnb'||id==='fit')return renderStudy(layer,id);const it=rooms.arch.items.find(x=>x[0]===id);if(!it)return;layer.replaceChildren();layer.setAttribute('aria-label',it[1]+' case study');const board=htmlEl('section','arch26-case bp33');let side=htmlEl('aside','bp33-side'),brand=htmlEl('div','bp33-brand');let tree=svgNode('svg',{viewBox:'0 0 80 80','aria-hidden':'true'});tree.innerHTML='<path d="M40 70V18M40 47 18 27M40 37 59 17M40 56 66 38M40 27 30 12M40 46 28 39M40 62 19 54M40 69H22M40 69H58" stroke-linecap="round"/>';for(let [x,y] of [[18,27],[59,17],[66,38],[30,12],[28,39],[19,54],[40,18],[12,19],[70,27],[15,42],[54,32],[48,10],[24,21],[62,49]])tree.append(svgNode('ellipse',{cx:x,cy:y,rx:3.3,ry:5,fill:'#e9bf6a',stroke:'none',transform:`rotate(${x%35-17} ${x} ${y})`}));brand.setAttribute('role','img');brand.setAttribute('aria-label','Silicon Grove');brand.append(tree,htmlEl('strong','','Silicon'),htmlEl('strong','','Grove'));side.append(brand,htmlEl('h3','','▱  Projects'),archButton('‹  Architecture Lab','bp33-back',archBack));for(let item of rooms.arch.items){let b=archButton('','bp33-project'+(item[0]===id?' active':''),()=>showArchProject(item[0]));b.dataset.project=item[0];b.setAttribute('aria-pressed',String(item[0]===id));b.append(archIcon(item[0]),htmlEl('span','',item[1]));side.append(b)}side.append(sg58ExitButton('bp33-map',exitRoom));let work=htmlEl('main','bp33-work'),head=htmlEl('header','bp33-header'),title=htmlEl('div'),h=htmlEl('h2','',it[1]);h.tabIndex=-1;title.append(h,htmlEl('p','','Software Architecture · Project Case Study'));head.append(archIcon(id),title);let tabs=htmlEl('nav','bp33-tabs');tabs.setAttribute('aria-label','Project sections');let body=htmlEl('div','bp33-body');let definitions=[['overview','Overview','▤'],['architecture','Architecture','▱'],['components','Components','◇'],['tech','Tech Stack','⚙'],['demo','Demo','▷']];let tabButtons=[];function switchTab(key){tabButtons.forEach((b,i)=>{let active=definitions[i][0]===key;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});body.replaceChildren();work.scrollTop=0; if(key==='overview'){let row=htmlEl('div','bp33-overview'),copy=htmlEl('article','bp33-copy'),notes=htmlEl('p');let refresh=(val)=>notes.textContent=val||'Project write-up awaiting the original portfolio content.';refresh(bp33Get(id,'overview'));let intro=htmlEl('section','bp34-panel'),features=htmlEl('section','bp34-panel');intro.append(htmlEl('h3','','Project Overview'),notes,bp33Edit(id,'overview',refresh));features.append(htmlEl('h3','','Engineering Focus'));let ul=htmlEl('ul');['System design and architectural decisions','Component responsibilities and interfaces','Implementation, testing and evidence'].forEach(t=>ul.append(htmlEl('li','',t)));features.append(ul);copy.append(intro,features);row.append(copy,bp33Diagram(id));body.append(row);let bottom=htmlEl('div','bp33-bottom');for(let [name,icon,desc,action] of [['Tech Stack','⚙',bp33Get(id,'tech')?'View documented stack':'Stack to be documented',()=>switchTab('tech')],['Project Highlights','◇','Design decisions, components and evidence',()=>switchTab('architecture')]]){let b=archButton('','bp33-tile',action);let ht=htmlEl('h4');ht.append(htmlEl('span','bp33-tab-icon',icon),htmlEl('span','',name));b.append(ht,htmlEl('p','',desc));bottom.append(b)}let sourceTile=htmlEl('section','bp33-tile');sourceTile.append(htmlEl('h4','','Project Source'),htmlEl('p','','Explore the original portfolio or view recorded demonstrations.'));let srcLink=htmlEl('a','bp34-link','Original portfolio ↗');srcLink.href=archSource;srcLink.target='_blank';srcLink.rel='noopener noreferrer';sourceTile.append(srcLink);bottom.append(sourceTile);body.append(bottom);let foot=htmlEl('p','bp33-foot');let link=htmlEl('a','','Original portfolio ↗');link.href=archSource;link.target='_blank';link.rel='noopener noreferrer';foot.append('Project source: ',link,' · Technical claims and metrics are pending verification.');body.append(foot)}else if(key==='demo'){let section=htmlEl('section','bp33-section');section.append(htmlEl('h3','','Project Demonstrations'));let video=htmlEl('div','bp33-video'),clip=0,labels=['Project walkthrough','Design & implementation','Results & evidence'],buttons=[];let input=htmlEl('input');input.type='file';input.accept='video/*';input.hidden=true;function refresh(){video.replaceChildren();buttons.forEach((b,i)=>{b.classList.toggle('active',i===clip);b.setAttribute('aria-pressed',String(i===clip));b.querySelector('small').textContent=archFiles.has(id+':'+i)?'Local recording':'Recording pending'});let url=archFiles.get(id+':'+clip);if(url){let v=htmlEl('video');v.src=url;v.controls=true;v.playsInline=true;v.preload='metadata';video.append(v)}else{let empty=htmlEl('div','bp33-empty');empty.append(htmlEl('b','','▷'),htmlEl('strong','',labels[clip]),htmlEl('span','','Recording not supplied'));video.append(empty)}}input.onchange=()=>{let f=input.files?.[0];if(!f)return;let k=id+':'+clip,old=archFiles.get(k);if(old)URL.revokeObjectURL(old);archFiles.set(k,URL.createObjectURL(f));input.value='';refresh()};let clips=htmlEl('div','bp33-clips');labels.forEach((t,i)=>{let b=archButton('','',()=>{clip=i;refresh()});b.append(htmlEl('strong','',t),htmlEl('small'));buttons.push(b);clips.append(b)});refresh();section.append(video,clips,archButton('Preview local recording','bp33-action',()=>input.click()),input,htmlEl('p','bp33-caption','Local video preview only. No upload or permanent storage.'));body.append(section)}else{let section=htmlEl('section','bp33-section'),label={architecture:'Architecture & Design Decisions',components:'Components & Interfaces',tech:'Technology Stack'}[key],notes=htmlEl('p','bp33-text');let refresh=val=>notes.textContent=val||'Verified '+label.toLowerCase()+' notes have not been supplied.';refresh(bp33Get(id,key));section.append(htmlEl('h3','',label),notes,bp33Edit(id,key,refresh));if(key==='architecture')section.append(bp33Diagram(id));body.append(section)}}for(let [key,label,icon] of definitions){let b=archButton('','',()=>switchTab(key));b.dataset.tab=key;b.append(htmlEl('span','bp33-tab-icon',icon),htmlEl('span','',label));tabButtons.push(b);tabs.append(b)}work.append(head,tabs,body);board.append(side,work);layer.append(board);switchTab('overview');repoFooter(layer,'arch.'+id,it[1]);}


const mlIconPaths={research:'<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 6 6M7 10h6M10 7v6"/>',education:'<path d="M2 9 12 4 22 9 12 14 2 9Zm4 2v6q6 5 12 0v-6M22 9v8"/>',innovation:'<path d="M9 18h6M10 21h4M9 15v-2a6 6 0 1 1 6 0v2M12 1v1M3 4l2 2M21 4l-2 2M2 10h2M20 10h2"/>',solutions:'<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8zM7 12l3.5 3.5L17 9"/>',speaker:'<path d="M3 12v0 M7 8v8 M11 4v16 M15 7v10 M19 9v6 M23 12v0"/>',decision:'<path d="M5 19 12 5 20 19 5 19M5 19l15 0"/><circle cx="12" cy="5" r="2.8" fill="#503066"/><circle cx="5" cy="19" r="2.8" fill="#503066"/><circle cx="20" cy="19" r="2.8" fill="#503066"/>',semantic:'<path d="M3 8 12 3 21 8 12 13 3 8Zm0 5 9 5 9-5M3 18l9 5 9-5"/>',data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',signal:'<path d="M2 12h3l3-7 4 14 4-11 3 4h3"/>',prediction:'<path d="M4 20V12h4v8M10 20V8h4v12M16 20V3h4v17"/>',control:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2.5" fill="#332943"/><circle cx="16" cy="12" r="2.5" fill="#332943"/><circle cx="8" cy="18" r="2.5" fill="#332943"/>'};
function mlIcon(id){let s=svgNode('svg',{viewBox:'0 0 24 24','aria-hidden':'true'});s.innerHTML=mlIconPaths[id]||mlIconPaths.semantic;return s}
function mlMascotEl(){let im=htmlEl('img','ml-mascot');im.src=mlMascot;im.alt='';return im}
function sg58HomeIcon(){
 const svg=svgNode('svg',{viewBox:'0 0 24 24','aria-hidden':'true',class:'sg58-home-icon'});
 svg.append(svgNode('path',{d:'M2.5 10.2 12 2.8l9.5 7.4h-3v10.3h-4.8v-6.2h-3.4v6.2H5.5V10.2Z M16.2 6.1V3.1h2.6v5'}));
 return svg
}
function sg58ExitButton(cls,action){
 let b=htmlEl('button',cls);b.type='button';b.setAttribute('aria-label','Exit to Home');b.title='Exit to Home';
 b.append(sg58HomeIcon(),htmlEl('span','sg58-exit-text','Exit to Home'));b.onclick=action;return b
}
function showMLProject(id,roomDetail=document.getElementById('room-detail')){let it=rooms.ml.items.find(x=>x[0]===id);if(!it)return;selectedItem=id;room.classList.add('ml-expanded');roomVisual.replaceChildren();let side=htmlEl('div','ml-side'),back=htmlEl('button','ml-back','← Back to neural network');back.type='button';back.onclick=()=>{renderMLNetwork();roomVisual.querySelector(`[data-item="${id}"]`)?.focus({preventScroll:true})};side.append(back,htmlEl('h3','','Projects'));for(let item of rooms.ml.items){let b=htmlEl('button','ml-sidebtn'+(item[0]===id?' selected':''));b.type='button';b.dataset.item=item[0];b.setAttribute('aria-pressed',String(item[0]===id));b.append(mlIcon(item[0]),htmlEl('span','',item[1]));b.onclick=()=>showMLProject(item[0]);side.append(b)}roomVisual.append(side);roomDetail.replaceChildren();let header=htmlEl('div','ml-detail-title'),ico=htmlEl('div','ml-icon'),titles=htmlEl('div');ico.append(mlIcon(id));titles.append(htmlEl('h2','',it[1]),htmlEl('p','',it[2]));header.append(ico,titles);roomDetail.append(header);let clipIndex=0,clipKey=()=>id+':'+clipIndex;let main=htmlEl('div','ml-detail-main'),demo=htmlEl('div','ml-demo'),slot=htmlEl('div','ml-video'),load=htmlEl('button','ml-load','Preview local demo video'),file=htmlEl('input');file.type='file';file.accept='video/*';file.hidden=true;load.type='button';load.onclick=()=>file.click();function showVideo(){slot.replaceChildren();if(mlVideoFiles.has(clipKey())){let v=htmlEl('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=mlVideoFiles.get(clipKey());slot.append(v)}else{let empty=htmlEl('div','ml-demo-empty');let cover=svgNode('svg',{viewBox:'0 0 400 225',class:'ml-demo-illustration','aria-hidden':'true'});let line=(d,color='#c391ff')=>cover.append(svgNode('path',{d,fill:'none',stroke:color,'stroke-width':1.6,'stroke-linecap':'round','stroke-dasharray':'4 5'}));if(id==='speaker'){for(let i=0;i<61;i++){let x=35+i*5.5,h=7+Math.abs(Math.sin(i*1.72)*Math.cos(i*.39))*53;cover.append(svgNode('line',{x1:x,x2:x,y1:80-h/2,y2:80+h/2,stroke:'#bc94ff','stroke-width':2.5,'stroke-linecap':'round'}))}for(let j=0;j<3;j++)for(let i=0;i<3;i++)cover.append(svgNode('rect',{x:28+((j*37+i*109)%250),y:157+j*15,width:52+(i%2)*30,height:5,rx:2,fill:['#b18aff','#82c6ed','#f3b786'][j]}))}else{let coords=[[70,60],[70,165],[330,60],[330,165]];for(let [x,y] of coords){line(`M${x} ${y} Q200 ${y} 200 112`);cover.append(svgNode('rect',{x:x-19,y:y-19,width:38,height:38,rx:7,fill:'#342c57',stroke:'#b5b0fa','stroke-width':1.5}));cover.append(svgNode('circle',{cx:x,cy:y,r:5,fill:'#c7a2ff'}))}cover.append(svgNode('circle',{cx:200,cy:112,r:47,fill:'#372054',stroke:'#d69bff','stroke-width':2}))}slot.append(cover);empty.append(htmlEl('span','ml-play','▷'),htmlEl('strong','','Demonstration video'),htmlEl('p','','Recording to be added'));slot.append(empty)}}file.onchange=()=>{let f=file.files?.[0];if(!f)return;if(mlVideoFiles.has(clipKey()))URL.revokeObjectURL(mlVideoFiles.get(clipKey()));mlVideoFiles.set(clipKey(),URL.createObjectURL(f));showVideo()};showVideo();demo.append(slot,load,file,htmlEl('div','ml-empty-note','Local preview only — recordings are not uploaded or saved.'));let copy=htmlEl('div','ml-detail-copy');copy.append(htmlEl('h3','','Overview'),htmlEl('p','',it[2]),htmlEl('h3','','Case-study sections'));let list=htmlEl('ul');it[3].split('|').forEach(x=>list.append(htmlEl('li','',x)));copy.append(list);main.append(demo,copy);roomDetail.append(main);let evidence=htmlEl('div','ml-evidence');evidence.append(htmlEl('h3','','Project demos'));let clips=htmlEl('div','ml-clips');let clipTitles={speaker:['Pipeline overview','Speaker segmentation','Diarization result'],decision:['Network overview','Decision walkthrough','Opportunity analysis'],semantic:['Controller overview','Task interaction','Software workflow']}[id];let clipButtons=clipTitles.map((name,i)=>{let b=htmlEl('button','ml-clip'+(i===0?' selected':''));b.type='button';b.append(htmlEl('span','ml-clip-art','▷'),htmlEl('span','',name),htmlEl('small','','Recording pending'));b.setAttribute('aria-pressed',String(i===0));b.onclick=()=>{clipIndex=i;clipButtons.forEach((x,j)=>{x.classList.toggle('selected',i===j);x.setAttribute('aria-pressed',String(i===j))});showVideo()};clips.append(b);return b});evidence.append(clips,htmlEl('p','ml-evidence-note','Demo slots for your own recordings. Technical write-ups and results will be added after review; source code remains private.'));roomDetail.append(evidence);if(!pauseMotion())roomDetail.animate?.([{opacity:0,transform:'translateX(-12px) scale(.99)'},{opacity:1,transform:'none'}],{duration:330,easing:'cubic-bezier(.2,.75,.25,1)'});roomDetail.querySelector('h2').tabIndex=-1;roomDetail.querySelector('h2').focus({preventScroll:true})}
function renderHpc(host,item,scroller=host,navigate=i=>showHpcProject(hpcCatalog[i][0])){
 const [id,name,sub,meta,...content]=item
 const box=htmlEl('article','researchCopy')
 const title=htmlEl('h2','',id==='dsp'?'Low-Latency Digital Signal Processing in C++':name)
 title.tabIndex=-1
 box.append(title)
 box.append(htmlEl('p','researchTopic',meta.topic))
 if(id==='leadership')box.append(htmlEl('p','researchMeta',sub))
 if(meta.tags.length){
  const tags=htmlEl('div','researchTags')
  meta.tags.forEach(t=>tags.append(htmlEl('span','',t)))
  box.append(tags)
 }
 for(const part of content){
  if(typeof part==='string'){box.append(htmlEl('p','',part));continue}
  const [heading,...lines]=part
  box.append(htmlEl('h3','',heading))
  if(heading==='Research focus'){
   const table=htmlEl('table','researchFocus')
   table.setAttribute('aria-label',heading)
   const head=htmlEl('thead'),tr=htmlEl('tr'),body=htmlEl('tbody')
   for(const name of ['Research area','Investigation']){
    const th=htmlEl('th','',name);th.scope='col';tr.append(th)
   }
   head.append(tr)
   for(const line of lines){
    const [area,question]=line.split('|'),row=htmlEl('tr'),th=htmlEl('th','',area)
    th.scope='row';row.append(th,htmlEl('td','',question));body.append(row)
   }
   table.append(head,body);box.append(table);continue
  }
  if(lines[0]==='gallery'){
   const grid=htmlEl('div','societyGrid')
   societyPhotos.forEach((photo,i)=>{
    const tile=htmlEl(photo?'img':'span','',photo?'':'Photo 0'+(i+1))
    if(photo){tile.src=photo.src;tile.alt=photo.alt}
    grid.append(tile)
   })
   box.append(grid);continue
  }
  if(lines[0].includes('|')){
   const list=htmlEl('ul','researchList')
   for(const line of lines){
    const [label,copy]=line.split('|'),li=htmlEl('li')
    li.append(htmlEl('b','',label),' — '+copy);list.append(li)
   }
   box.append(list);continue
  }
  for(const line of lines){
   const [label,copy]=line.split('|'),p=htmlEl('p')
   if(copy)p.append(htmlEl('b','',label+'. '),copy)
   else p.textContent=label
   box.append(p)
  }
 }
 const actions=htmlEl('div','researchActions')
 if(id==='leadership'){
  const visit=htmlEl('a','','Visit Society')
  visit.href=societyURL
  if(societyURL!=='#'){visit.target='_blank';visit.rel='noopener noreferrer'}
  else visit.title='Society link pending'
  actions.append(visit,btn('Explore Research','',()=>navigate(hpcCatalog.findIndex(x=>x[0]==='quant'))))
 }
 if(id==='dsp'){
  const pub=htmlEl('a','','View Publication')
  pub.href=projectResources['hpc.dsp'].publication
  actions.append(pub)
 }
 actions.append(btn('↑ Back to top','',()=>{scroller.scrollTop=0;title.focus({preventScroll:true});title.scrollIntoView({block:'nearest'})}))
 box.append(actions);host.append(box)
}
function showHpcProject(id,navigate){
 const item=hpcCatalog.find(it=>it[0]===id)
 if(!item)return
 selectedItem=id
 hpcReader.replaceChildren()
 renderHpc(hpcReader,item,hpcReader.closest('dialog')||hpcReader,typeof navigate==='function'?navigate:undefined)
 hpcReader.scrollTop=0
}
let hpcStage=null,hpcReader=null





const urls={GitHub:'https://github.com/Evan-Balson',LinkedIn:'https://uk.linkedin.com/in/evan-balson-b8912a190','University placement article':'https://blog.roehampton.ac.uk/2025/12/04/a-fun-look-into-my-placement-year-as-a-software-engineerevan-balson/','Python project':'https://github.com/Evan-Balson/Footballer-Skills--GUI-Using-Kivy','Original portfolio':'https://evan-balson.github.io/'};
 function btn(text,cls,fn){const b=htmlEl('button',cls,text);b.type='button';b.onclick=fn;return b}
 function link(name){const a=htmlEl('a','home31-link',name);a.href=urls[name];a.target='_blank';a.rel='noopener noreferrer';return a}
 function addContent(el,key){
 const copy=htmlEl('article','evanJournal')
 copy.innerHTML=sections[key].body
 el.append(copy)
 if(key==='contact'){const links=htmlEl('div','home31-links');links.append(link('LinkedIn'),link('GitHub'));el.append(links)}
}
const get=id=>document.getElementById(id),back=get('back'),catalog=get('catalog'),shelf=get('shelf')
let chosen
function overview(){
 room.classList.remove('read');catalog.hidden=false;back.hidden=true;roomDetail.replaceChildren();shelf.scrollTop=0;window.scrollTo(0,0);chosen?.focus({preventScroll:true})
}
function readItem(i){
 let k=currentRoom,it=rooms[k].items[i];if(!it)return
 chosen=get('list').children[i];catalog.hidden=true;room.classList.add('read');back.hidden=false;roomDetail.replaceChildren()
 let id=it[0]
 if(k==='home'){roomDetail.append(htmlEl('h2','',sections[id].title));addContent(roomDetail,id)}
 if(k==='hpc'){hpcReader=roomDetail;hpcStage=room;showHpcProject(id,true)}
 if(k==='ml')showMLProject(id)
 if(k==='arch')populateArchCase(roomDetail,id)
 if(k==='embedded'){roomDetail.append(htmlEl('h2','',it[1]),htmlEl('p','',it[2]),htmlEl('h3','','Project scope'));let ul=htmlEl('ul');for(let f of it[3].split('|'))ul.append(htmlEl('li','',f));roomDetail.append(ul);repoFooter(roomDetail,"embedded."+id,it[1])}
 shelf.scrollTop=0;window.scrollTo(0,0);back.focus({preventScroll:true})
}
function archBack(){overview()}
function showArchProject(id){readItem(rooms.arch.items.findIndex(a=>a[0]===id))}
function renderMLNetwork(){overview()}
function readerReturn(){}
async function presentDesktop(key,index){
 currentRoom=key
 if(key==='embedded'){room.classList.add('bench');get('view').append(exitPennant())}
 let [x,y,title,tone]=({home:[0,100,'Evan’s study','#efc288'],ml:[100,0,'ML / AI Lab','#ddafff'],hpc:[0,0,'HPC Lab','#8cd6ff'],embedded:[0,50,'Embedded workshop','#ffb877'],arch:[100,50,'Architecture Lab','#e8c388']})[key]
 room.style.setProperty('--pos',x+'% '+y+'%');room.style.setProperty('--tone',tone)
 get('heading').textContent=title;get('exit').onclick=exitRoom
 get('eyebrow').textContent=key==='home'?'About Evan':'Select a project'
 back.onclick=overview;back.textContent=key==='home'?'‹ Back to study':'‹ All projects'
 if(key==='home')rooms.home.items=['about','experience','skills','education','contact'].map(k=>[k,sections[k].title])
 let list=get('list');list.replaceChildren()
 rooms[key].items.forEach(([id,label],i)=>{let b=htmlEl('button');b.append(htmlEl('span','','0'+(i+1)),htmlEl('div','',label),htmlEl('span','','›'));if(key==='embedded')b.children[1].append(htmlEl('div','benchInfo',rooms[key].items[i][2]));b.onclick=()=>readItem(i);list.append(b)})
 if(key!=='embedded')return studio(key,index)
 if(index>=0)readItem(index)
 let im=new Image();im.src=getComputedStyle(get('view'),'::before').backgroundImage.slice(5,-2);if(im.decode)await im.decode().catch(()=>{})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')back.hidden?exitRoom():overview()})












// Use only direct repository URLs supplied for this project.
function projectRepo(host,key,title){
 const href=projectResources[key]?.code
 if(!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+(?:\/tree\/[\w.-]+(?:\/[\w.-]+)+)?\/?$/i.test(href||''))return
 const a=document.createElement('a')
 a.className='projectRepo'
 a.href=href;a.rel='noopener noreferrer';a.target='_blank'
 a.setAttribute('aria-label',title+' on GitHub (opens in new tab)')
 a.textContent='GitHub ↗'
 host.prepend(a)
}
function repoFooter(panel,key,title){
 const row=document.createElement('div')
 row.className='repoFooter'
 projectRepo(row,key,title)
 if(row.firstChild)panel.append(row)
}

const aiStudies={...architectureStudies,...machineLearningStudies};
async function studio(key,index){
 if(key==='home')return studyRoom(index)
 if(key==='hpc')return labRoom(index)
 const lab=key==='ml',items=rooms[key].items
 room.className='studio '+key
 room.replaceChildren()
 const bg=htmlEl('img','scene');bg.alt='';bg.src=images[key]
 const flag=exitPennant()
 const stage=htmlEl('main','stage'),reader=htmlEl('section','frame reader')
 reader.append(back,roomDetail);room.append(bg,flag,stage,reader)
 reader.hidden=!lab;back.hidden=lab;back.textContent=key==='arch'?'‹ All projects':'‹ Back to study'
 let refreshLinks=()=>{}
 const buttons=[]
 function close(){
  if(!lab&&!reader.hidden){reader.hidden=true;stage.hidden=false;chosen?.focus({preventScroll:true});if(mobile.matches)reveal(stage)}
  else exitRoom()
 }
 back.onclick=close
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopImmediatePropagation();close()}},true)
 function select(i,user=true){
  const id=items[i][0]
  chosen=buttons[i]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  if(!lab)stage.hidden=true
  reader.hidden=false;roomDetail.replaceChildren()
  if(key==='home'){roomDetail.append(htmlEl('h2','',sections[id].title));addContent(roomDetail,id)}
  if(key==='arch'){populateArchCase(roomDetail,id);const mark=buttons[i].querySelector('.projectMark'),icon=roomDetail.querySelector('.bp33-header svg');if(mark&&icon&&mark.cloneNode){const original=mark.cloneNode();original.className='caseMark';original.getContext('2d').drawImage(mark,0,0);icon.replaceWith(original)}}
  if(key==='ml'){
   renderStudy(roomDetail,id)
   refreshLinks()
   if(user&&mobile.matches)reader.focus({preventScroll:true})
  }
  reader.scrollTop=0
  if(user&&!lab)back.focus({preventScroll:true})
  if(user&&lab&&!mobile.matches)chosen.focus({preventScroll:true})
  if(user&&mobile.matches)reader.scrollIntoView({block:'start',behavior:pauseMotion()?'instant':'smooth'})
 }
 const mobile=matchMedia('(max-width:950px), (orientation:portrait), (max-height:570px)')
 items.forEach(([id,label],i)=>{const b=btn(label,'pick',()=>select(i));b.dataset.item=id;buttons.push(b)})
 if(key==='ml'){
  room.insertBefore(curvedDisplay(),stage)
  reader.tabIndex=-1
  const step=delta=>select((buttons.indexOf(chosen)+delta+buttons.length)%buttons.length)
  reader.prepend(phoneNav('Neural network',()=>{chosen.focus({preventScroll:true});reveal(stage)},()=>step(-1),()=>step(1)))
  stage.setAttribute('aria-label','Machine learning project network')
  stage.classList.add('frame')
  let ends=['Independent Research','University Education','Innovation','Practical Solutions'].map(s=>htmlEl('div','node',s))
  buttons.forEach((b,i)=>b.prepend(mlIcon(items[i][0])))
  ends.forEach((el,i)=>el.prepend(mlIcon(['research','education','innovation','solutions'][i])))
  const svg=svgNode('svg',{'aria-hidden':'true'});stage.append(svg,...ends,...buttons)
  function draw(){
   svg.replaceChildren()
   const vert=mobile.matches
   ends.forEach((end,j)=>buttons.forEach((b,i)=>{
    const [a,z]=j<2?[end,b]:[b,end]
    const pt=(el,out)=>[el.offsetLeft+el.offsetWidth*(vert?.5:out),el.offsetTop+el.offsetHeight*(vert?out:.5)]
    const [x,y]=pt(a,1),[u,v]=pt(z,0),m=(x+u)/2,n=(y+v)/2
    let d='M'+x+' '+y+' C'+[m,y,m,v]+','+u+','+v
    if(vert){
     const side=j%2,rail=side?stage.clientWidth-10-i*4:10+i*4
     const bx=b.offsetLeft+b.offsetWidth*side,by=b.offsetTop+b.offsetHeight*(j<2?.33:.67)
     const ex=end.offsetLeft+end.offsetWidth*.5,ey=end.offsetTop+(j<2?end.offsetHeight:0),dir=j<2?1:-1
     d='M'+[ex,ey]+' C'+[ex,ey+dir*22,rail,ey+dir*6,rail,ey+dir*32]+' L'+[rail,by-dir*14]+' Q'+[rail,by,bx,by]
    }
    svg.append(svgNode('path',{d,stroke:b.getAttribute('aria-pressed')==='true'?'#ffce83':'#ee91ff',fill:'none','stroke-width':1.6}))
    if(!pauseMotion()){const dot=svgNode('circle',{r:2.6,fill:'white'});dot.append(svgNode('animateMotion',{path:d,dur:'3s',begin:-(j*3+i)*.24+'s',repeatCount:'indefinite'}));svg.append(dot)}
   }))
  }
  refreshLinks=draw
  const resize=new ResizeObserver(draw)
  for(const element of [stage,...ends,...buttons])resize.observe(element)
  mobile.addEventListener('change',draw)
 }
 if(key==='arch'){await drawingBoards(stage,buttons);architecturePager(stage,buttons)}
 if(items[index]||lab)select(items[index]?index:0,false)
 await bg.decode().catch(()=>{})
}
async function labRoom(index){
 room.className='workshop'
 room.replaceChildren()
 const scene=htmlEl('main','labScene'),picker=htmlEl('section','labPicker'),display=htmlEl('section','labDisplay')
 const portrait=matchMedia('(max-aspect-ratio:6/5),(max-width:1000px),(max-height:590px)')
 const art=(name,cls=name)=>{let img=htmlEl('img',cls);img.src=images[name];img.alt='';return img}
 const hit=(label,cls,fn)=>{const b=btn('',cls,fn);b.setAttribute('aria-label',label);return b}
 // Rectify only the supplied artwork. Each measured edge maps to a
 // horizontal line. Live buttons and the reader stay in CSS coordinates.
 function flatBoard(key,left,width,topL,topR,bottomL,bottomR,cap,face){
  const canvas=htmlEl('canvas','brass')
  canvas.width=width;canvas.height=cap+face
  canvas.setAttribute('aria-hidden','true')
  const source=art(key)
  const ready=source.decode().then(()=>{
   const ctx=canvas.getContext('2d')
   for(let x=0;x<width;x++){
    const f=x/(width-1),top=topL+f*(topR-topL),bottom=bottomL+f*(bottomR-bottomL)
    const h=bottom-top,offset=cap*h/face
    ctx.drawImage(source,left+x,top-offset,1,h+offset,x,0,1,cap+face)
   }
  })
  pending.push(ready)
  return canvas
 }
 const pending=[]
 const selector=flatBoard('selector',304,409,284,324,811,782,42,497)
 const detail=flatBoard('board',1039,941,173,82,984,1055,69,885)
 const exit=exitPennant()
 const desk=art('desk')
 const archive=btn('Evan’s HPC portfolio  ›','archive',()=>portfolio(0))
 archive.prepend(art('desk','mobileDesk'))
 const data=hpcCatalog
 const icons=[
  'M3 3H10V10H3ZM26 3H33V10H26ZM3 26H10V33H3ZM26 26H33V33H26ZM10 10L15 15M26 10L21 15M10 26L15 21M26 26L21 21M13 18A5 5 0 1 0 23 18A5 5 0 1 0 13 18',
  'M4 4V31H33 M8 24L15 14L21 19L32 6',
  'M6 6H30V30H6Z M10 10H26V26H10Z M10 2V6M15 2V6M21 2V6M26 2V6 M10 30V34M15 30V34M21 30V34M26 30V34 M2 10H6M2 16H6M2 21H6M2 26H6M30 10H34M30 16H34M30 21H34M30 26H34',
  'M2 18H7L11 7L16 29L21 3L26 23L29 18H34'

 ]
 const panel=htmlEl('article','labCopy');panel.setAttribute('aria-live','polite')
 const rows=[],menu=htmlEl('nav','hpcMenu')
 let selected=0
 function choose(i,scroll=true){
  selected=i
  rows.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  panel.replaceChildren();renderHpc(panel,data[i],panel,choose);requestAnimationFrame(syncArrows)




  panel.scrollTop=0
  if(scroll&&portrait.matches){panel.focus({preventScroll:true});reveal(display)}
 }
 picker.append(selector,menu)
 data.forEach(([id,title,sub],i)=>{
  const b=hit(title,'labRow',()=>choose(i))
  const icon=svgNode('svg',{viewBox:'0 0 36 36','aria-hidden':'true'})
  icon.append(svgNode('path',{d:icons[i]}))
  const label=htmlEl('div')
  label.append(htmlEl('strong','',title),htmlEl('span','',sub))
  b.append(icon,label);rows.push(b);menu.append(b)
 })
 panel.tabIndex=0;panel.setAttribute('aria-label','Project details');display.append(detail,panel)
 panel.id='lab-reading-pane'
 const arrows=[-1,1].map(direction=>{
  const way=direction<0?'up':'down'
  const arrow=btn('','scrollArrow '+way,()=>panel.scrollBy({
   top:direction*Math.round(panel.clientHeight*.32),
   behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
  }))
  arrow.setAttribute('aria-label','Scroll project details '+way)
  arrow.setAttribute('aria-controls',panel.id)
  arrow.hidden=true
  display.append(arrow)
  return arrow
 })
 function syncArrows(){
  const end=panel.scrollHeight-panel.clientHeight
  for(const arrow of arrows)arrow.hidden=end<=1
  arrows[0].disabled=panel.scrollTop<=1
  arrows[1].disabled=panel.scrollTop>=end-1
 }
 panel.addEventListener('scroll',syncArrows,{passive:true})
 new ResizeObserver(syncArrows).observe(panel)

 const dialog=htmlEl('dialog','labDialog'),body=htmlEl('section'),close=btn('‹ Back to lab','',()=>dialog.close())
 dialog.append(close,body)
 dialog.onclose=()=>body.replaceChildren()
 function open(){if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
 function portfolio(i){
  const nav=htmlEl('nav')
  hpcCatalog.forEach((it,j)=>{const b=btn(it[1],i===j?'selected':'',()=>portfolio(j));nav.append(b)})
  body.replaceChildren(htmlEl('h2','','Evan’s HPC portfolio'),nav,roomDetail)
  hpcStage=room;hpcReader=roomDetail;showHpcProject(hpcCatalog[i][0],portfolio);open()
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopImmediatePropagation();if(!dialog.open)exitRoom()}},true)
 scene.append(art('hpc','clean'),desk,exit,picker,display,archive)
 room.append(scene,dialog)
 const advance=delta=>choose((selected+delta+rows.length)%rows.length)
 display.prepend(phoneNav('HPC projects',()=>{rows[selected].focus({preventScroll:true});reveal(picker)},()=>advance(-1),()=>advance(1)))
 choose(0,false)
 if(hpcCatalog[index])portfolio(index)
 await Promise.all(pending)
}
async function studyRoom(index){
 room.className='studyRoom';room.replaceChildren()
 const stage=htmlEl('main','studyScene')
 const make=(name)=>{
  const clip=htmlEl('section','crop '+name),art=htmlEl('div','surface')
  clip.append(art);stage.append(clip);return art
 }
 const windowView=make('vista'),deskView=make('journal'),wall=make('wall')
 const image=new Image();image.src=images.home
 stage.style.setProperty('--study','url("'+images.home+'")')
 const dialog=htmlEl('dialog','labDialog studyDialog')
 const bar=htmlEl('header','readerBar')
 const nav=htmlEl('nav','readerSections')
 nav.setAttribute('aria-label','Journal sections')
 dialog.setAttribute('aria-label','Evan Balson’s journal')
 const dismiss=()=>dialog.close()
 const close=btn('×','readerClose',dismiss)
 close.setAttribute('aria-label','Close journal')
 const previous=btn('← Back','readerBack',dismiss)
 bar.append(previous,close,nav)
 const keys=['about','experience','skills','education','contact']
 const tabs=keys.map(k=>btn(sections[k].title,'',()=>read(k)))
 nav.append(...tabs)
 function read(id){
  tabs.forEach((tab,i)=>tab.setAttribute('aria-current',String(keys[i]===id)))
  roomDetail.replaceChildren(htmlEl('h2','',sections[id].title));addContent(roomDetail,id)
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  roomDetail.scrollTop=0
 }
 function outside(e){
  if(e.target!==dialog)return false
  const r=dialog.getBoundingClientRect()
  return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
 }
 let onBackdrop=false
 dialog.onpointerdown=e=>{onBackdrop=outside(e)}
 dialog.onclick=e=>{if(onBackdrop&&outside(e))dismiss();onBackdrop=false}
 roomDetail.tabIndex=0
 dialog.append(bar,roomDetail)
 for(let n=0;n<4;n++){const ornament=htmlEl('i','flourish edge'+n);ornament.setAttribute('aria-hidden','true');dialog.append(ornament)}
 const exit=exitPennant()
 const name=btn('','nameplate',()=>read('experience'))
 name.innerHTML='<b>Evan Balson</b><span>Software Engineer specialising in<br>High-Performance Computing<br>and Machine Learning</span>'
 const book=btn('','pages',()=>read('about'))
 book.innerHTML='<b>About me</b><em>I wanted somewhere to bring all<br>these experiments together. That’s<br>how I ended up building a village.</em><strong>Click to read the full journal</strong>'
 const socials=htmlEl('div','socials')
 for(const key of ['GitHub','LinkedIn','Contact']){
  const a=key==='Contact'?btn('','',()=>read('contact')):link(key)
  a.textContent='';a.title=key;a.setAttribute('aria-label',key);socials.append(a)
 }
 deskView.append(exit,name,socials,book)
 const skills=btn('','abilities',()=>read('skills'))
 skills.innerHTML='<b>Skills</b><div>'+['C++','Python','React','TypeScript','PyTorch','Git / GitLab'].map(x=>'<span>'+x+'</span>').join('')+'</div><em>Click to see more</em>'
 const interests=btn('','interests',()=>read('education'))
 interests.innerHTML='<b>Interests</b><div>Parallel &amp; HPC Computing<br>Real-Time Signal Processing<br>Edge AI &amp; Embedded ML<br>Machine Learning Optimisation</div>'
 const board=htmlEl('section','inscriptions')
 for(const label of [skills,interests])label.innerHTML=label.innerHTML.replace('</b>','</b><span class="rule" aria-hidden="true"><i></i></span>')
 board.append(skills,interests);wall.append(board)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopImmediatePropagation();if(!dialog.open)exitRoom()}},true)
 room.append(stage,dialog)
 const links=htmlEl('nav','studyLinks')
 for(const key of ['experience','education','contact'])links.append(btn({experience:'Experience',education:'Education',contact:'Contact'}[key],'',()=>read(key)))
 stage.after(links)
 links.append(btn('Back to top','',()=>reveal(stage)))
 if(keys[index])read(keys[index])
 await image.decode().catch(()=>{})
}

function exitPennant(){
 const b=btn('','groveExit',exitRoom)
 b.setAttribute('aria-label','Exit to Home')
 b.style.backgroundImage='url("'+images.exit+'")'
 return b
}
// Reuse the chart, hanger, buildings and UML component marks from the supplied board reference.
async function drawingBoards(stage,buttons){
 const sheet=new Image();sheet.src=images.icons
 const board=new Image();board.src=images.easel
 await Promise.all([sheet.decode(),board.decode()])
 function symbol(x,y,w,h,cls){
  const c=htmlEl('canvas',cls);c.width=w;c.height=h;c.setAttribute('aria-hidden','true')
  const ctx=c.getContext('2d')
  ctx.drawImage(sheet,x,y,w,h,0,0,w,h)
  const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
  for(let p=0;p<a.length;p+=4){
   const v=Math.max(0,Math.min(1,(a[p+1]-75)/106))
   a[p+3]=Math.round(255*v)
  }
  ctx.putImageData(pixels,0,0)
  return c
 }
 const bounds=[[121,63,148,106],[572,54,137,114],[1013,58,194,111]]
 const summaries=['Thoughtful stock<br>portfolio management','Clothing rental and<br>outfit discovery','Image search and<br>accommodation booking']
 buttons.forEach((b,i)=>{
  const title=htmlEl('strong','',b.textContent),caption=htmlEl('span','')
  caption.innerHTML=summaries[i]
  b.style.backgroundImage='url("'+images.easel+'")'
  b.replaceChildren(symbol(...bounds[i],'projectMark'),symbol(300,56,75,53,'umlMark'),title,caption)
  stage.append(b)
 })
}
function curvedDisplay(){
 const glass=svgNode('svg',{viewBox:'0 0 1200 460',preserveAspectRatio:'none',class:'curvedGlass','aria-hidden':'true'})
 glass.innerHTML=`<defs>
 <linearGradient id="bronze" x2="0" y2="1"><stop stop-color="#fff5bf"/><stop offset=".04" stop-color="#a95725"/><stop offset=".16" stop-color="#ffc471"/><stop offset=".48" stop-color="#783518"/><stop offset=".83" stop-color="#f8a94b"/><stop offset=".95" stop-color="#ffd899"/><stop offset="1" stop-color="#64311e"/></linearGradient>
 <linearGradient id="stand"><stop stop-color="#512414"/><stop offset=".18" stop-color="#c27d39"/><stop offset=".31" stop-color="#ffe6a5"/><stop offset=".46" stop-color="#c47136"/><stop offset=".84" stop-color="#5d2d17"/><stop offset="1" stop-color="#df9a4f"/></linearGradient>
 <linearGradient id="plum" x2="0.23" y2="1"><stop stop-color="#522256" stop-opacity=".95"/><stop offset=".37" stop-color="#291432" stop-opacity=".94"/><stop offset=".77" stop-color="#200f2e" stop-opacity=".97"/><stop offset="1" stop-color="#541859" stop-opacity=".93"/></linearGradient>
 <linearGradient id="glint"><stop stop-color="#fff0ac"/><stop offset=".09" stop-color="#ffbd6d"/><stop offset=".2" stop-color="#91421d"/><stop offset=".42" stop-color="#f6bb73"/><stop offset=".5" stop-color="#fff8d3"/><stop offset=".64" stop-color="#c56f3b"/><stop offset=".85" stop-color="#ffdc8a"/><stop offset=".95" stop-color="#813c21"/><stop offset="1" stop-color="#ffdd83"/></linearGradient>
 <path id="curve" d="M62 11Q600 47 1138 11Q1188 8 1188 60V373Q1188 427 1135 423Q600 396 65 423Q12 427 12 373V60Q12 8 62 11Z"/>
 </defs>
 <g fill="url(#stand)" stroke="#66311a" stroke-width="3"><rect x="143" y="401" width="105" height="48" rx="9"/><rect x="952" y="401" width="105" height="48" rx="9"/></g>
 <use href="#curve" stroke="#411622" stroke-width="22" fill="none"/>
 <use href="#curve" stroke="url(#bronze)" stroke-width="17" fill="url(#plum)"/>
 <use href="#curve" stroke="url(#glint)" stroke-width="7" fill="none"/>
 <use href="#curve" stroke="#fff2ce" stroke-width="1" fill="none"/>
 <path d="M36 61 Q36 32 68 33 Q600 68 1132 33 L1123 39 Q590 75 78 45Z" fill="#ffdaf0" opacity=".09"/>
 <path d="M42 392 Q600 367 1158 392" stroke="#ff87ea" stroke-width="2" opacity=".22" fill="none"/>`
 return glass
}
function phoneNav(label,onBack,prev,next){
 const nav=htmlEl('nav','phoneNav')
 nav.setAttribute('aria-label',label)
 const left=btn('‹','',prev),right=btn('›','',next)
 left.setAttribute('aria-label','Previous project');right.setAttribute('aria-label','Next project')
 nav.append(left,btn(label,'',onBack),right)
 return nav
}
function reveal(el){
 el.scrollIntoView({block:'start',behavior:pauseMotion()?'instant':'smooth'})
}
function architecturePager(stage,buttons){
 let pos=0
 function jump(delta){
  pos=(pos+delta+buttons.length)%buttons.length
  const target=buttons[pos]
  stage.scrollTo({left:target.offsetLeft-(stage.clientWidth-target.offsetWidth)/2,behavior:pauseMotion()?'instant':'smooth'})
 }
 const pager=phoneNav('Open project',()=>buttons[pos].click(),()=>jump(-1),()=>jump(1))
 pager.classList.add('boardPager')
 const update=()=>{
  const center=stage.scrollLeft+stage.clientWidth/2
  if(!stage.clientWidth)return
  pos=buttons.reduce((best,b,i)=>Math.abs(b.offsetLeft+b.offsetWidth/2-center)<Math.abs(buttons[best].offsetLeft+buttons[best].offsetWidth/2-center)?i:best,0)
  pager.children[1].textContent='Open '+rooms.arch.items[pos][1]+'  ↗'
 }
 stage.addEventListener('scroll',update,{passive:true})
 new ResizeObserver(update).observe(stage)
 stage.after(pager)
 update()
}
function setupGallery(gallery){
 if(!gallery)return
 const shots=[...gallery.querySelectorAll('.galleryShot')]
 const [prev,caption,next]=gallery.querySelector('.galleryNav').children
 let index=0,start=null,swiped=false
 function step(by){
  const focused=document.activeElement===shots[index]
  index=(index+by+shots.length)%shots.length
  shots.forEach((s,i)=>s.hidden=i!==index)
  caption.replaceChildren(htmlEl('b','',(index+1)+' / '+shots.length),' '+shots[index].querySelector('img').alt)
  if(focused)shots[index].focus({preventScroll:true})
 }
 prev.onclick=()=>step(-1);next.onclick=()=>step(1)
 gallery.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();step(e.key==='ArrowRight'?1:-1)}
 }
 gallery.onpointerdown=e=>{
  swiped=false
  if(e.isPrimary&&e.target.closest('.galleryShot'))start=[e.clientX,e.clientY]
 }
 gallery.onpointercancel=()=>start=null
 gallery.onpointerup=e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;step(dx<0?1:-1)}
 }
 gallery.addEventListener('click',e=>{if(swiped&&e.detail){e.stopPropagation();e.preventDefault();swiped=false}},true)
}

function renderStudy(panel,id){
 selectedItem=id
 const article=htmlEl('article','speakerStudy')
 article.dataset.project=id
 article.onclick=e=>{const button=e.target.closest(".diagramOpen");if(button)openStudyDiagram(button)}
 article.innerHTML=aiStudies[id][panel===roomDetail?1:0]
 if(id==='fit'||id==='stock')setupGallery(article.querySelector('.uiGallery'))
 if(id==='speaker'||id==='decision'||id==='semantic'||id==='stock'||id==='bnb'||id==='fit'){
  const returnButton=btn('↑ Back to top','studyReturn',()=>{
   const scroller=panel===roomDetail?panel.parentElement:panel
   scroller.focus({preventScroll:true})
   if(scroller===panel && panel.scrollHeight<=panel.clientHeight)reveal(panel)
   else scroller.scrollTo({top:0,behavior:pauseMotion()?'instant':'smooth'})
  })
  returnButton.setAttribute('aria-label','Back to top')
  const actions=htmlEl('div','studyActions')
  const links=htmlEl('div','projectLinks')
  const key=(id==='stock'||id==='bnb'||id==='fit'?'arch.':'ml.')+id
  const title=article.querySelector('h2').textContent
  if(id!=='semantic')projectRepo(links,key,title)
  if((id==='speaker'||id==='decision')&&!links.children.length){
   const pending=htmlEl('button','projectRepo','GitHub ↗')
   pending.type='button';pending.disabled=true;pending.title='Repository URL pending'
   links.append(pending)
  }
  let publication=article.querySelector('.publicationLink')
  const url=projectResources[key]?.publication
  if(publication&&(url==='#'||url?.startsWith('https://'))){
   publication.remove()
   publication=htmlEl('a','publicationLink','View Publication')
   publication.href=url;if(url==='#')publication.onclick=e=>e.preventDefault();else{publication.target='_blank';publication.rel='noopener noreferrer'}
  }
  if(publication)links.append(publication)
  if(links.children.length)actions.append(links)
  actions.append(returnButton)
  article.append(actions)
 }
 panel.replaceChildren(article)
 panel.scrollTop=0
}

function openStudyDiagram(button){
 const image=button.querySelector('img').cloneNode()
 const modal=htmlEl('dialog','studyZoom')
 if(button.closest('[data-project=stock],[data-project=bnb],[data-project=fit]'))modal.classList.add('stockZoom')
 modal.setAttribute('aria-label',image.alt)
 const bar=htmlEl('div','zoomBar'),viewport=htmlEl('div','zoomArea')
 let size=1
 function zoom(step){
  size=Math.max(1,Math.min(4,size+step))
  image.style.width=size*100+'%'
  less.disabled=size===1;more.disabled=size===4
 }
 const less=btn('−','',()=>zoom(-.5)),more=btn('+','',()=>zoom(.5))
 less.setAttribute('aria-label','Zoom out');more.setAttribute('aria-label','Zoom in')
 const close=btn('×','',()=>modal.close())
 close.setAttribute('aria-label','Close diagram')
 bar.append(htmlEl('span','',image.alt),less,more,close)
 viewport.tabIndex=0;viewport.append(image);modal.append(bar,viewport)
 document.body.append(modal)
 const escape=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();modal.close()}}
 window.addEventListener('keydown',escape,true)
 modal.onclose=()=>{window.removeEventListener('keydown',escape,true);modal.remove();button.focus({preventScroll:true})}
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 modal.showModal()
 zoom(0)
}

// One mobile shell, with separate project data and artwork for each building.
const compact=matchMedia('(max-width:1000px), (orientation:portrait), (max-height:590px)')
async function present(key,index){
 currentRoom=key
 let phone,desktop
 async function layoutRoom(){
  if(compact.matches){
   room.style.display='none'
   if(!phone)phone=phoneRoom(key,index)
   phone.hidden=false
  }else{
   if(phone)phone.hidden=true
   room.style.removeProperty('display')
   if(!desktop)desktop=presentDesktop(key,index)
   await desktop
  }
 }
 compact.addEventListener('change',layoutRoom)
 await layoutRoom()
}
function phoneRoom(key,index){
 const page=htmlEl('main','pocket theme-'+key)
 const titles={hpc:'HPC Lab',ml:'AI / ML Observatory',arch:'Architecture Studio',home:'Evan’s Study',embedded:'Embedded Workshop'}
 const names={hpc:'HPC projects',ml:'AI / ML projects',arch:'Architecture projects',home:'About Evan',embedded:'Embedded projects'}
 const homeIds=['about','experience','skills','education','contact']
 const catalog=key==='home'?homeIds.map(id=>[id,sections[id].title]):rooms[key].items
 const short={
  home:['My engineering journal','Rohde & Schwarz · University of Roehampton','C++ · Python · React & TypeScript','Qualifications and results','Graduate opportunities'],
  arch:['Portfolio management','Clothing rental and outfit discovery','Image search and accommodation booking'],
  ml:['Who speaks when?','When should an AI assistant speak up?','Voice control for Windows'],
  embedded:['Bare-metal programming','Device communication','Task scheduling','Sensor data acquisition']
 }
 const cards=key==='hpc'?hpcCatalog.map(it=>it.slice(1,3)):catalog.map((it,i)=>[it[1],short[key][i]])
 let current=cards[index]?index:0
 const header=htmlEl('header','pocketHead'),title=htmlEl('strong','',titles[key])
 const leave=btn('‹ Back','',exitRoom)
 leave.setAttribute('aria-label','Back to the garden')
 header.append(leave,title,exitPennant())
 const hero=htmlEl('div','roomStrip')
 if(key==='embedded'){
  const source=getComputedStyle(get('view'),'::before').backgroundImage
  hero.style.backgroundImage=source
 }else hero.style.backgroundImage='url("'+images[key==='hpc'?'cluster':key]+'")'
 const heading=htmlEl('div','stripLabel',names[key])
 const track=htmlEl('div','pocketTrack')
 track.setAttribute('role','group');track.setAttribute('aria-label',names[key])
 const dots=htmlEl('div','steps'),controls=htmlEl('nav','stepper')
 const prev=btn('','slideArrow previous',()=>move(-1)),next=btn('','slideArrow next',()=>move(1))
 prev.setAttribute('aria-label','Previous item');next.setAttribute('aria-label','Next item')
 const detail=htmlEl('article','pocketDetail')
 detail.tabIndex=-1
 const announce=htmlEl('span','srStatus');announce.setAttribute('aria-live','polite')
 const count=cards.length
 const wrap=i=>(i+count)%count
 const buttons=cards.map(([name,sub],i)=>{
  const b=btn('','slide',()=>{
   if(i===current){detail.focus({preventScroll:true});reveal(detail)}
   else goTo(i)
  })
  b.setAttribute('aria-label',name)
  const icon=htmlEl('div','slideArt')
  icon.setAttribute('aria-hidden','true')
  cardArt(icon,key,i)
  const line=htmlEl('strong','')
  line.append(htmlEl('b','',String(i+1).padStart(2,'0')+'  /  '),document.createTextNode(name))
  const badge=htmlEl('em','activeLabel','Selected')
  badge.setAttribute('aria-hidden','true')
  b.append(icon,line,htmlEl('span','',sub),badge)
  track.append(b)
  const dot=btn('','',()=>goTo(i))
  dot.setAttribute('aria-label','Show '+name);dots.append(dot)
  return b
 })
 track.append(prev,next)
 controls.append(dots)
 if(key==='ml')track.prepend(filaments())
 page.append(header,hero,heading,track,controls,announce,detail)
 document.body.append(page)
 function move(delta){goTo(wrap(current+delta))}
 function goTo(i){
  current=i
  buttons.forEach((b,j)=>{
   const active=current===j
   b.dataset.place=active?'center':j===wrap(i-1)?'left':j===wrap(i+1)?'right':'off'
   b.tabIndex=active?0:-1
   b.setAttribute('aria-pressed',String(active))
   dots.children[j].setAttribute('aria-current',String(active))
  })
  announce.textContent=cards[i][0]+', '+(i+1)+' of '+count
  detail.replaceChildren()
  detail.setAttribute('aria-label',cards[i][0])
  const id=catalog[i][0]
  if(key==='hpc'){
   renderHpc(detail,catalog[i],detail,j=>{goTo(j);detail.scrollTop=0;reveal(detail)})






















  }else if(key==='ml'){
   renderStudy(detail,id)
  }else if(key==='arch'){
   populateArchCase(detail,id)
   if(id!=='stock'&&id!=='bnb'&&id!=='fit')detail.prepend(htmlEl('small','','Case study  /  0'+(i+1)))
  }else if(key==='home'){
   const menu=htmlEl('nav','journalMenu')
   const select=htmlEl('select')
   select.setAttribute('aria-label','Journal section')
   cards.forEach(([title],j)=>{
    const option=htmlEl('option','',title)
    option.value=String(j);option.selected=i===j;select.append(option)
   })
   function jump(j){
    goTo(j)
    if(detail.scrollHeight>detail.clientHeight)detail.scrollTop=0
    detail.scrollIntoView({block:'start',behavior:'instant'})
    detail.querySelector('select').focus({preventScroll:true})
   }
   select.onchange=()=>jump(Number(select.value))
   const before=btn('‹','',()=>jump(wrap(i-1))),after=btn('›','',()=>jump(wrap(i+1)))
   before.setAttribute('aria-label','Previous section');after.setAttribute('aria-label','Next section')
   menu.append(before,select,after)
   detail.append(menu)
   addContent(detail,id)
  }else{
   detail.append(htmlEl('small','','Embedded systems  /  0'+(i+1)),htmlEl('h2','',cards[i][0]),section('01  /  Overview',catalog[i][2]))
   const scope=section('02  /  Project scope'),list=htmlEl('ul')
   catalog[i][3].split('|').forEach(v=>list.append(htmlEl('li','',v)))
   scope.append(list);detail.append(scope)
  }
  decorateBoard(detail,key,id)
 }
 function section(name,copy){
  let a=htmlEl('section','pocketBlock')
  a.append(htmlEl('h3','',name))
  if(copy)a.append(htmlEl('p','',copy))
  return a
 }
 let start=null,blockClick=false
 track.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return
  start=[e.clientX,e.clientY];blockClick=false
 })
 track.addEventListener('pointercancel',()=>start=null)
 track.addEventListener('pointerup',e=>{
  if(!start||!e.isPrimary)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null
  if(Math.abs(dx)>30&&Math.abs(dx)>1.25*Math.abs(dy)){
   blockClick=true;move(dx<0?1:-1)
  }
 })
 track.addEventListener('click',e=>{if(blockClick&&e.detail){e.stopPropagation();e.preventDefault();blockClick=false}},true)
 track.addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return
  e.preventDefault();move(e.key==='ArrowRight'?1:-1);buttons[current].focus({preventScroll:true})
 })
 goTo(current)
 return page
}
function cardArt(holder,key,i){
 if(key==='hpc'||key==='ml'||key==='embedded'){
  const n=key==='hpc'?i:key==='ml'?5+i:[8,2,4,1][i]
  const tile=htmlEl('div','deviceTile')
  tile.style.backgroundImage='url("'+images.devices+'")'
  tile.style.backgroundPosition=(n%3)*50+'% '+Math.floor(n/3)*50+'%'
  holder.append(tile);return
 }
 if(key==='arch'){
  const source=new Image();source.src=images.icons
  source.decode().then(()=>{
   const [x,y,w,h]=[[121,63,148,106],[572,54,137,114],[1013,58,194,111]][i]
   const c=htmlEl('canvas');c.width=w;c.height=h
   const ctx=c.getContext('2d');ctx.drawImage(source,x,y,w,h,0,0,w,h)
   const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
   for(let j=0;j<a.length;j+=4)a[j+3]=255*(a[j+1]-75)/106
   ctx.putImageData(pixels,0,0);holder.append(c)
  })
  return
 }
 if(!i){
  const book=htmlEl('img');book.src=images.book;book.alt='';holder.append(book);return
 }
 const glyph=svgNode('svg',{viewBox:'0 0 48 48'})
 glyph.append(svgNode('path',{d:[
 '','M16 13 4 24l12 11M32 13l12 11-12 11M28 6 20 42',
 'M4 14h40v26H4zM16 14V8h16v6M4 21l20 6 20-6M22 25h4v5h-4z',
 'M10 4h19l10 10v30H10zM29 4v11h10M17 22h15M17 29h15M17 36h9',
 'M4 10h40v28H4zM4 10l20 17 20-17M4 38l14-16M44 38 30 22',
 'M24 3l5 15 16 6-16 5-5 16-5-16-16-5 16-6Z'
 ][[0,2,1,3,4][i]]}));holder.append(glyph)
}
function filaments(){
 const svg=svgNode('svg',{viewBox:'0 0 400 100',preserveAspectRatio:'none',class:'filaments','aria-hidden':'true'})
 for(let j=0;j<6;j++){
  const start=12+j*15,end=90-j*15
  const d='M-4 '+start+'C95 '+start+' 105 '+(j%2?95:5)+' 200 50S305 '+end+' 404 '+end
  const path=svgNode('path',{d,stroke:['#d18bff','#8aeaff','#ff91e6'][j%3],fill:'none','stroke-width':j%2?1.25:.8})
  if(!pauseMotion()){
   path.setAttribute('stroke-dasharray','45 5 160 4')
   path.append(svgNode('animate',{attributeName:'stroke-dashoffset',from:'0',to:j%2?'214':'-214',dur:(9+j)+'s',repeatCount:'indefinite'}))
  }
  svg.append(path)
 }
 return svg
}
function decorateBoard(detail,key,id){
 const footer=htmlEl('footer','roomFoot')
 const art=htmlEl('div','roomProp')
 art.setAttribute('aria-hidden','true')
 if(key==='ml'){
  art.style.backgroundImage='url("'+images.ml+'")'
  footer.append(filaments())
 }else art.style.backgroundImage='url("'+images.footers+'")'
 const actions=htmlEl('div','actionStack')
 function links(){
  actions.replaceChildren()
  const resources={...projectResources[key+'.'+id]}
  if(key==='hpc')delete resources.publication
  if((key==='hpc'||key==='embedded')&&!detail.querySelector('.repoFooter'))repoFooter(detail,key+'.'+id,detail.querySelector('h2').textContent)
  delete resources.code
  if(detail.querySelector(".studyActions .publicationLink"))delete resources.publication
  const files=key==='ml'?mlVideoFiles:key==='arch'?archFiles:null
  const local=files&&Array.from(files.keys()).find(k=>k.startsWith(id+':'))
  if(local&&!resources.demo)resources.demo=files.get(local)
  const labels={article:'See Article',publication:'See Publication',demo:'See Demo',code:'See Code'}
  for(const [type,label] of Object.entries(labels)){
   const href=resources[type]
   if(!href)continue
   if(type==='demo'&&href.startsWith('blob:')){
    actions.append(btn(label,'',()=>{
     const modal=htmlEl('dialog','labDialog'),video=htmlEl('video')
     video.src=href;video.controls=true;video.playsInline=true
     modal.append(btn('Close','',()=>modal.close()),video)
     modal.onclose=()=>{video.pause();modal.remove()}
     document.body.append(modal);modal.showModal()
    }))
   }else if(/^https:\/\//.test(href)){
    const a=htmlEl('a','',label+' ↗')
    a.href=href;a.target='_blank';a.rel='noopener noreferrer'
    actions.append(a)
   }
  }
  footer.classList.toggle('hasLinks',!!actions.children.length)
 }
 links()
 detail.onchange=e=>{if(e.target.type==='file')links()}
 footer.append(art,actions)
 detail.append(footer)
 for(let n=0;n<4;n++){
  const corner=htmlEl('i','corner corner'+n);corner.setAttribute('aria-hidden','true');detail.append(corner)
 }
}


