
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
 left:'M19 12H4m6-6-6 6 6 6',chevronLeft:'M15 5 8 12l7 7',chevronRight:'M9 5l7 7-7 7',
 out:'M5 19 19 5M6 5h13v13',arrow:'M3 12h18m-7-7 7 7-7 7', close:'M5 5l14 14M19 5 5 19',
 heart:'M12 21C9 18 2 14 2 8a5.3 5.3 0 0 1 10-2 5.3 5.3 0 0 1 10 2c0 6-7 10-10 13Z',
 stars:'M10 2Q11 11 19 12Q11 13 10 22Q9 13 1 12Q9 11 10 2M19 0Q19 5 24 5Q19 6 19 11Q18 6 14 5Q18 5 19 0M20 16Q20 19 23 19Q20 19 20 23Q19 19 16 19Q19 19 20 16',
 snow:'M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3M2 6l20 12M2 10l4-2-1-4m14 16-1-4 4-2M2 18 22 6M5 20l1-4-4-2M19 4l-1 4 4 2',
 gift:'M3 8h18v5H3zM5 13v8h14v-8M12 8v13M12 8C0 8 6-5 12 8c12 0 6-13 0 0Z',
 voice:'M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4',stop:'M6 6h12v12H6z',
 chat:'M21 11a9 9 0 0 1-12 8.5L3 21l1.5-5A9 9 0 1 1 21 11ZM8 11h.1M12 11h.1M16 11h.1',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 5h4M11 19h2',
 discord:'M8 5 7 3 3 5Q0 11 1.6 17L7 20l2-3m7-12 1-2 4 2q3 6 1.4 12L17 20l-2-3M6 6q6-2 12 0M6 16q6 3 12 0M9 12a1 1.5 0 1 1-2 0 1 1.5 0 1 1 2 0M17 12a1 1.5 0 1 1-2 0 1 1.5 0 1 1 2 0'
};
const payload=null;
const mediaFiles={"marcus.mp4":"https://cdn.shopify.com/videos/c/o/v/44abe005896e474ba05bfa39978cc98f.mp4","vincent.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-vincent.webp?v=1798435946","sutton.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-sutton.webp?v=1798435946","st-dr.elena.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-st-dr.elena.webp?v=1798435946","st-carmen.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-st-carmen.webp?v=1798435946","dr.elena.mp4":"https://cdn.shopify.com/videos/c/o/v/7b0e8701618a4da08efa17bf9294b513.mp4","st-marcus.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-st-marcus.webp?v=1798435946","st-asher.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-st-asher.webp?v=1798435946","seraphine.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-seraphine.webp?v=1798435946","carmen.mp4":"https://cdn.shopify.com/videos/c/o/v/8193f32021194fe3808b319b5638c41d.mp4","st-bowen.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-st-bowen.webp?v=1798435946","seraphine.mp3":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-seraphine.mp3?v=1798435946","morpheus.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-morpheus.webp?v=1798435946","marco.mp3":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-marco.mp3?v=1798435946","marco.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-marco.webp?v=1798435946","elias.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-elias.webp?v=1798435945","elena.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-elena.webp?v=1798435945","dr.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-dr.webp?v=1798435945","bowen.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-bowen.webp?v=1798435945","bowen.mp4":"https://cdn.shopify.com/videos/c/o/v/5a3d35d8f9d942be9d9630f1ff551d6e.mp4","carmen.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-carmen.webp?v=1798435945","bowen.mp3":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-bowen.mp3?v=1798435945","carmen.mp3":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-carmen.mp3?v=1798435945","asher.mp4":"https://cdn.shopify.com/videos/c/o/v/72ce215f65e94569ad73f9e897cd3247.mp4","asher.webp":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-asher.webp?v=1798435944","asher.mp3":"https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-asher.mp3?v=1798435945","9.mp4":"https://cdn.shopify.com/videos/c/o/v/bb9587c980024c79af44a9018b42a4d6.mp4","8.mp4":"https://cdn.shopify.com/videos/c/o/v/8501d684f8684d26bb781a0d4ded6e52.mp4","17.mp4":"https://cdn.shopify.com/videos/c/o/v/cefffe8007a64a8c8fae2767dcba80ec.mp4","16.mp4":"https://cdn.shopify.com/videos/c/o/v/b4aaca2cfb534349b3c646785094de33.mp4","13.mp4":"https://cdn.shopify.com/videos/c/o/v/c56abd98840d40378e08631cb5a97469.mp4","15.mp4":"https://cdn.shopify.com/videos/c/o/v/721fd3c2d3b848feb342ba7beadab545.mp4","14.mp4":"https://cdn.shopify.com/videos/c/o/v/c91d662397554e42963f4f4cabcd944d.mp4","12.mp4":"https://cdn.shopify.com/videos/c/o/v/6089a1913a2a4bee9d52a4c219179757.mp4","11.mp4":"https://cdn.shopify.com/videos/c/o/v/e89849de07d04473af1720f7697c0de1.mp4","10.mp4":"https://cdn.shopify.com/videos/c/o/v/3a162fecb0a440e1be6f683cd2a2cabf.mp4"};
function mediaURL(name){return mediaFiles[name] || ''}
const gallery=null;const artwork=k=>gallery?gallery[k]:mediaURL(k+'.webp');

const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" class="'+k+'"><path d="'+paths[k]+'"/></svg>';
$$('[data-icon]').forEach(e=>e.outerHTML=svg(e.dataset.icon));
const people=[
 ['Asher','Your boss',"Still working? Go on, look out the window. Yeah… that’s me.",'The office is empty. Across the street, your boss is holding two paper cups in the snow.','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-asher.webp?v=1798435944','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-asher.mp3?v=1798435945'],
 ['Carmen','Best friend',"I made you hot chocolate. Okay, don’t be mad… I drank yours too.",'Your best friend has a streak of paint on her cheek. This year, the gift under the tree is addressed to “my favorite person.”','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-carmen.webp?v=1798435945','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-carmen.mp3?v=1798435945'],
 ['Bowen','Rebel',"You’re still wearing my jacket. So… does that mean I get a second date?",'He said he’d never go ice skating. Now he’s on your doorstep with two pairs of skates.','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-bowen.webp?v=1798435945','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-bowen.mp3?v=1798435945'],
 ['Marco Voss','Slow burn',"Hey. You said you wanted snow. Come here a second. Look outside.",'An unexpected snowfall cancels your last train home. The man at the station café has saved you a seat.','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-marco.webp?v=1798435946','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-marco.mp3?v=1798435946'],
 ['Seraphine Cade','Dark fantasy',"Every winter, I wish for you. And this time… you came.",'A door opens in the frozen garden. On the other side, Seraphine knows your name and remembers a winter you’ve forgotten.','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-seraphine.webp?v=1798435946','https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-seraphine.mp3?v=1798435946']
].map(([name,tag,line,story,image,sound],id)=>({name,tag,line,story,image,sound,id}));
const roleLinks={
  "Asher": "https://app.senson.ai/role/186?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-asher",
  "Carmen": "https://app.senson.ai/role/118?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-carmen",
  "Bowen": "https://app.senson.ai/role/168?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-bowen",
  "Marco Voss": "https://app.senson.ai/role/1013?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-marco",
  "Elias Thorne": "https://app.senson.ai/role/340?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-Elias",
  "Dr. Evelyn Reed": "https://app.senson.ai/role/320?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-evelyn",
  "Vincent": "https://app.senson.ai/role/223?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-vincent",
  "Sutton": "https://app.senson.ai/role/337?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-sutton",
  "Morpheus": "https://app.senson.ai/role/155?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-morpheus",
  "Seraphine Cade": "https://app.senson.ai/role/401?utm_source=instagram&utm_medium=linktree&utm_campaign=lk-serephine",
  "Dr. Elena Voss": "https://app.senson.ai/role/416"
};
const additional=[
 ['Elias Thorne','Rival CEO','Two bids. One penthouse. Your rival slides a dinner reservation across the table.','elias',13],
 ['Dr. Evelyn Reed','Night shift','She has ten minutes before her next shift. Both coffees on the counter have your name on them.','dr',8],
 ['Vincent','Best friend’s brother','The party ended an hour ago. He’s still parked outside, waiting to drive you home.','vincent',9],
 ['Morpheus','Dream walker','He knows how your dream ends. Tonight, he wants you to change it.','morpheus',15],
 ['Sutton','The neighbor','A blackout, a knock at the door and your neighbor with a blanket big enough for two.','sutton',16]
];
const cast=[...people.map((p,i)=>({...p,clip:[10,12,11,14,17][i]})),...additional.map(([name,tag,story,key,clip],i)=>({id:i+5,name,tag,story,image:artwork(key),clip}))];
const short=p=>p.name.replace(/^Dr\. /,'').split(' ')[0];
const incoming=new URLSearchParams(location.search);
function campaignParam(key,def=''){
 const val=incoming.get('utm_'+key);
 return val&&/^[a-zA-Z0-9_.-]{1,72}$/.test(val)?val:def
}
const track=(url,src)=>{
 const u=new URL(url);
 const content=[src.toLowerCase().replace(/[^a-z0-9]+/g,'_'),campaignParam('content')].filter(Boolean).join('__');
 Object.entries({utm_source:campaignParam('source','instagram'),utm_medium:campaignParam('medium','bio'),utm_campaign:campaignParam('campaign','christmas_playground'),utm_content:content}).forEach(([k,v])=>{if(!u.searchParams.has(k))u.searchParams.set(k,v)});return u.href
};
const web=src=>track('https://app.senson.ai/',src);
const linkFor=(p,src)=>track(roleLinks[p.name]||'https://app.senson.ai/',src+'_'+p.name);
function cta(p,src){
 const direct=roleLinks[p.name];
 return '<a class="pill solid" href="'+linkFor(p,src)+'" target="_blank" rel="noopener">'+(direct?'Chat with '+short(p):'Open SensOn Web')+' '+svg('out')+'</a>'+(direct?'':'<div class="lookup">Search for <button data-act="copyName" title="Copy character name" data-name="'+p.name+'">'+p.name+' <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg></button></div>')
}
async function copyName(b){
 const name=b.dataset.name;
 try{await navigator.clipboard.writeText(name)}catch{
 const a=document.createElement('textarea');a.value=name;a.readOnly=true;dialog.append(a);a.select();a.setSelectionRange(0,name.length);
 let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();
 if(!ok){b.outerHTML='<span style="user-select:all">'+name+'</span>';return}
 }
 const old=b.innerHTML;b.textContent='Copied!';setTimeout(()=>b.innerHTML=old,1500)
}


const dialog=$('dialog'),content=$('#content'),rail=$('#rail'), player=new Audio();
player.preload="none";
function note(s){clearTimeout(toast);$('#note').textContent=s;toast=setTimeout(()=>$('#note').textContent='',2400)}
const reducedMotion=matchMedia("(prefers-reduced-motion:reduce)");let timer,toast;
const iconPlay='<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor"><path d="M6 4L19 12 6 20Z"/></svg>';
const iconPause='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16M16 4v16" stroke-width="4"/></svg>';
let motion=null,scrollRaf=0,waitForCard=0,queued=null,manual=null,suppress=null,requestNo=0;
const touchRail=matchMedia('(hover:none), (pointer:coarse), (max-width:850px)');
const listCards=()=>Array.from(rail.children).filter(e=>!e.hidden);
rail.innerHTML=Array.from({length:30},(_,i)=>i).map(i=>{
 const id=i%10, duplicate=i<10||i>=20;
 const p=cast[id];return '<article class="card" data-id="'+id+'"'+(duplicate?' aria-hidden="true"':'')+'><button '+(duplicate?'tabindex="-1" ':'')+'class="face" data-act="profile" data-i="'+id+'"><img loading="lazy" decoding="async" src="'+p.image+'" alt=""><video muted playsinline webkit-playsinline loop preload="none" aria-hidden="true"></video><span class="caption"><strong>'+p.name+'</strong><span>'+p.tag+'</span></span></button><button type="button" '+(duplicate?'tabindex="-1" ':'')+'class="previewKey" aria-label="Play '+p.name+' preview">'+iconPlay+'</button></article>'
}).join('');
function cancelWait(){
 clearTimeout(waitForCard);waitForCard=0;queued=null
}
function indicator(v,playing){
 const card=v.closest('.card');
 const b=card?card.querySelector('.previewKey'):v.parentElement?.querySelector('.motionBtn');
 if(!b)return;
 b.innerHTML=playing?iconPause:iconPlay;
 b.setAttribute('aria-label',(playing?'Pause ':'Play ')+(card?cast[+card.dataset.id].name+' preview':'character clip'));
 b.classList.toggle('live',playing)
}
function stopMotion(){
 cancelWait();manual=null;requestNo++;
 if(motion){
  const old=motion;motion=null;
  old.onplaying=old.onpause=old.onerror=null;
  old.pause();old.classList.remove('running','starting');indicator(old,false);
  old.removeAttribute('src');old.load()
 }
}
function playMotion(v,id,byHand=false){
 if(!v||document.hidden)return;
 if(v===motion&&!v.paused)return;
 stopMotion();motion=v;
 const card=v.closest('.card'),token=requestNo;
 if(byHand)manual=card;
 v.muted=true;v.defaultMuted=true;v.playsInline=true;v.loop=true;
 v.classList.add('starting');
 const failure=err=>{
  if(motion!==v||token!==requestNo)return;
  if(card){suppress=card;card.classList.add('needsTap')}
  stopMotion();
  if(byHand){
   if(card)note('Couldn’t play this clip. Tap to retry.');
   else if($('.error'))$('.error').textContent='Couldn’t play this clip. Tap play to retry.'
  }
 };
 v.onerror=failure;
 v.onplaying=()=>{
  if(motion!==v||token!==requestNo)return;
  v.classList.remove('starting');v.classList.add('running');indicator(v,true);
  if(card)card.classList.remove('needsTap');
  else if($('.error'))$('.error').textContent=''
 };
 v.onpause=()=>{if(motion===v&&!v.ended){if(card)suppress=card;stopMotion()}};
 try{
  v.src=mediaURL(cast[id].clip+'.mp4');
  const task=v.play();if(task)task.catch(failure)
 }catch(e){failure(e)}
}
function visibleCards(){
 const bounds=rail.getBoundingClientRect(),left=Math.max(0,bounds.left),right=Math.min(innerWidth,bounds.right);
 const center=(left+right)/2;
 return listCards().map(c=>{
  const r=c.getBoundingClientRect(), w=Math.min(right,r.right)-Math.max(left,r.left),h=Math.min(innerHeight,r.bottom)-Math.max(0,r.top);
  return {c,visible:r.width>0&&r.height>0&&h>=r.height*.55&&w>=r.width*.68,dist:Math.abs((r.left+r.right)/2-center)}
 }).filter(x=>x.visible).sort((a,b)=>a.dist-b.dist).map(x=>x.c)
}
function updateRail(){
 scrollRaf=0;
 $('.prev').disabled=false;$('.next').disabled=false;
 if(dialog.open||document.hidden){cancelWait();return}
 const shown=visibleCards(),candidate=shown[0]||null;
 if(manual&&shown.includes(manual))return;
 const active=motion?.closest('.card');
 if(active&&(!shown.includes(active)||(touchRail.matches&&active!==candidate)))stopMotion();
 if(suppress&&suppress!==candidate)suppress=null;
 if(!candidate||!touchRail.matches||reducedMotion.matches||suppress===candidate||candidate.contains(motion)){cancelWait();return}
 if(queued===candidate)return;
 cancelWait();queued=candidate;
 waitForCard=setTimeout(()=>{
  queued=null;
  if(!dialog.open&&!document.hidden&&touchRail.matches&&!reducedMotion.matches&&visibleCards()[0]===candidate&&!manual&&suppress!==candidate){
   playMotion(candidate.querySelector('video'),+candidate.dataset.id)
  }
 },2000)
}
function queueRail(){
 if(!scrollRaf)scrollRaf=requestAnimationFrame(updateRail)
}
// Repeat the same ten cards on each side; recycle the scroll offset without a visible seam.
const railWrap=rail.parentElement, autoButton=$('.railAuto');
let cycle=0,railPointer=false,railAutoPaused=false,railVisible=true,railResumeAt=0,autoLast=0,autoCarry=0,autoFrame=0;
function railCycle(){const a=rail.children[0],b=rail.children[10];return a&&b?b.offsetLeft-a.offsetLeft:0}
function syncRail(){
 const next=railCycle();if(!next)return;
 const ratio=cycle?rail.scrollLeft/cycle:1;
 cycle=next;rail.scrollLeft=ratio*cycle;
}
function wrapRail(){
 if(!cycle)return;
 const x=rail.scrollLeft;
 if(x<cycle*.25){rail.scrollLeft=x+cycle}
 else if(x>cycle*1.75){rail.scrollLeft=x-cycle}
}
function delayRail(ms=2500){railResumeAt=performance.now()+ms;autoCarry=0}
function scrolling(){
 wrapRail();
 if(manual&&touchRail.matches&&!visibleCards().includes(manual)){suppress=null;manual=null}
 queueRail()
}
function movePage(by){
 const cards=listCards(),a=cards[0],b=cards[1];if(!b)return;
 const step=b.getBoundingClientRect().left-a.getBoundingClientRect().left;
 delayRail();
 // Move one visible card per click; both directions remain available.
 rail.scrollBy({left:by*step,behavior:reducedMotion.matches?'instant':'smooth'})
}
function updateAutoButton(){
 const paused=railAutoPaused||reducedMotion.matches;
 autoButton.innerHTML=paused?iconPlay:iconPause;
 autoButton.setAttribute('aria-label',paused?'Start automatic scrolling':'Pause automatic scrolling');
 autoButton.setAttribute('aria-pressed',String(paused));
 autoButton.hidden=reducedMotion.matches
}
function autoRail(t){
 autoFrame=requestAnimationFrame(autoRail);
 const dt=Math.min(60,autoLast?t-autoLast:0);autoLast=t;
 const focused=(railWrap.contains(document.activeElement)||document.activeElement===autoButton)&&document.activeElement.matches(':focus-visible');
 if(reducedMotion.matches||railAutoPaused||railPointer||focused||dialog.open||document.hidden||!railVisible||manual||t<railResumeAt){autoCarry=0;return}
 autoCarry+=dt*.022;
 const shift=Math.floor(autoCarry);if(!shift)return;
 autoCarry-=shift;rail.scrollLeft+=shift;wrapRail()
}
autoButton.addEventListener('click',()=>{railAutoPaused=!railAutoPaused;delayRail(railAutoPaused?0:450);updateAutoButton();if(!railAutoPaused)autoButton.blur()});
rail.addEventListener('pointerdown',()=>{railPointer=true;delayRail()},{passive:true});
window.addEventListener('pointerup',()=>{if(railPointer){railPointer=false;delayRail()}},{passive:true});
window.addEventListener('pointercancel',()=>{if(railPointer){railPointer=false;delayRail()}},{passive:true});
// Mouse dragging complements native touch and trackpad scrolling.
let railDrag=null,blockRailClick=false;
rail.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button!==0)return;
 railDrag={id:e.pointerId,x:e.clientX,last:e.clientX,active:false};
});
rail.addEventListener('pointermove',e=>{
 if(!railDrag||e.pointerId!==railDrag.id)return;
 if(!railDrag.active&&Math.abs(e.clientX-railDrag.x)>7){
  railDrag.active=true;rail.setPointerCapture(e.pointerId);rail.classList.add('railDragging');
 }
 if(railDrag.active){e.preventDefault();rail.scrollLeft-=e.clientX-railDrag.last;wrapRail()}
 railDrag.last=e.clientX;
});
function finishRailDrag(){
 if(!railDrag)return;
 if(railDrag.active){blockRailClick=true;setTimeout(()=>{blockRailClick=false},0)}
 rail.classList.remove('railDragging');railDrag=null;
}
rail.addEventListener('pointerup',finishRailDrag);
rail.addEventListener('pointercancel',finishRailDrag);
rail.addEventListener('lostpointercapture',finishRailDrag);
window.addEventListener('pointerup',finishRailDrag);
rail.addEventListener('click',e=>{if(blockRailClick){e.stopImmediatePropagation();e.preventDefault()}},true);
rail.addEventListener('dragstart',e=>e.preventDefault());
rail.addEventListener('wheel',()=>delayRail(),{passive:true});
railWrap.addEventListener('focusout',()=>delayRail());
if('IntersectionObserver' in window)new IntersectionObserver(e=>{railVisible=e[0]?.isIntersecting??true},{threshold:.15}).observe(rail);
if('ResizeObserver' in window)new ResizeObserver(syncRail).observe(rail);
reducedMotion.addEventListener?.('change',updateAutoButton);
updateAutoButton();syncRail();delayRail(1200);autoFrame=requestAnimationFrame(autoRail);
for(const card of rail.children){
 const video=card.querySelector('video'),id=+card.dataset.id,key=card.querySelector('.previewKey');
 key.onclick=()=>{
  if(motion===video&&video.classList.contains('running')){suppress=card;stopMotion()}
  else {suppress=null;playMotion(video,id,true)}
 };
 const preview=()=>{if(!dialog.open&&!touchRail.matches&&!reducedMotion.matches&&suppress!==card)playMotion(video,id)};
 card.onpointerenter=preview;
 card.onpointerleave=()=>{if(!touchRail.matches){suppress=null;if(card.contains(motion))stopMotion()}};
 card.onfocusin=e=>{if(e.target===card.querySelector('.face'))preview()};
 card.onfocusout=e=>{if(!touchRail.matches&&!card.contains(e.relatedTarget)&&card.contains(motion))stopMotion()}
}
rail.addEventListener('scroll',scrolling,{passive:true});window.addEventListener('scroll',scrolling,{passive:true});window.addEventListener('resize',scrolling);
window.addEventListener('pageshow',queueRail);
window.addEventListener('pagehide',stopMotion);
queueRail();

function panel(html){stopMotion();cleanFilm();
 clearTimeout(timer);silence();content.innerHTML='<div class="panel">'+html+'<div class="error" role="status"></div></div>';
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true});queueRail()
}
dialog.onclose=()=>{clearTimeout(timer);silence();stopMotion();queueRail()};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};

function silence(){
 player.onerror=player.onended=player.onpause=player.onplaying=null;
 player.pause();if(player.hasAttribute('src')){player.removeAttribute('src');player.load()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMotion();player.pause()}else queueRail()});
function profile(i){
 const p=cast[i],filmIndex=films.findIndex(f=>f.p.name===p.name);
 const hasStory=filmIndex>=0,hasVoice=Boolean(p.sound);
 panel(`<div class="characterProfile">
 <div class="portrait clip profileMedia"><img src="${p.image}" alt="${p.name}"><video muted playsinline webkit-playsinline loop preload="none"></video><button class="circle motionBtn" aria-label="Play character clip">${iconPlay}</button></div>
 <div class="profileInfo">
 <div class="profileIdentity"><div class="small">${p.tag}</div><h2 id="title">${p.name}</h2></div><p class="profileDescription">${p.story}</p>
 ${hasStory||hasVoice?`<div class="profileActions ${hasStory&&hasVoice?'twoActions':'oneAction'}">
 ${hasStory?`<button class="storyFromCast" data-act="openFilm" data-i="${filmIndex}" aria-label="Watch ${films[filmIndex].title}">${iconPlay}<span class="profileActionName"><span class="storyDesktop">${films[filmIndex].title}</span><span class="storyMobile">Watch Story</span></span><time>0:10</time></button>`:''}
 ${hasVoice?`<button class="voicePreview" aria-label="Hear ${short(p)}">${svg('voice')}<span class="profileActionName">Hear ${short(p)}</span><small>Voice preview</small></button>`:''}
 </div>`:''}
 <div class="profilePrimary">${cta(p,'profile')}</div></div></div>`);
 const listen=$('.voicePreview');
 if(listen)listen.onclick=()=>{
  if(!player.paused){player.pause();return}
  const label=listen.querySelector('span');
  player.onerror=()=>label.textContent='Retry voice';
  player.onplaying=()=>{label.textContent='Pause voice';listen.setAttribute('aria-label','Pause voice')};
  player.onpause=player.onended=()=>{label.textContent='Hear '+short(p);listen.setAttribute('aria-label','Hear '+short(p))};
  if(!player.hasAttribute('src')||player.error)player.src=p.sound;
  player.play().catch(()=>{if(listen.isConnected)label.textContent='Retry voice'})
 };
 const v=$('.clip video'),b=$('.motionBtn');
 b.onclick=()=>{if(v===motion&&!v.paused)stopMotion();else playMotion(v,i,true)};
 if(!reducedMotion.matches){v.preload="auto";v.autoplay=true;v.setAttribute("autoplay","");playMotion(v,i)}
}
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-act]');if(!b)return;
 const i=+b.dataset.i;
 switch(b.dataset.act){
 case 'swipeOpen':startOrResume();break;
 case 'passCard':vote(false);break;
 case 'takeCard':vote(true);break;
 case 'undoVote':if(historyVotes.length&&!inFlight){historyVotes.pop();if(deck[historyVotes.length]===matched)matched=-1;showSwipe()}break;
 case 'browseStories':storyMenu();break;
 case 'openFilm':filmPlayer(i);break;
 case 'prev':movePage(-1);break;
 case 'next':movePage(1);break;

 case 'restartSwipe':beginDeck();break;
 case 'continueSwipe':showSwipe();break;
 case 'copyName':copyName(b);break;
 case 'profile':profile(i);break;
 case 'close':dialog.close();break;
 }
});
const iconBack='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/></svg>';
const speaker=off=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z'+(off?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8M18 5q7 7 0 14')+'"/></svg>';
const modalGame=html=>panel('<div class="miniGame">'+html+'</div>');
let historyVotes=[],deck=[],inFlight=false,originGame='',filmNode=null,filmUrl=null;
function cleanFilm(){
 if(filmNode){const v=filmNode;filmNode=null;v.pause();v.removeAttribute('src');v.load()}
 if(filmUrl){URL.revokeObjectURL(filmUrl);filmUrl=null}
}
dialog.addEventListener('close',()=>{cleanFilm();originGame='';inFlight=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&filmNode)filmNode.pause()});
const hints=[
 ['The boss','Two coffees','Last one in the office'],
 ['Childhood crush','Paint-stained hands','One secret gift'],
 ['Leather jacket','Bad reputation','Soft spot for you'],
 ['Last train','Strong hands','One spare seat'],
 ['Crimson eyes','Ancient promise','A price for every wish'],
 ['Rival CEO','Locked elevator','One floor to confess'],
 ['Night shift','Brilliant mind','Never takes a break'],
 ['Off limits','Your best friend’s brother','Midnight drives'],
 ['Dream walker','Silver mist','Knows all your secrets'],
 ['Next door','One blanket','A power cut']
];
const charm=[
 'Your boss brought two coffees. It’s almost midnight.',
 'Your best friend wrote a confession on a gift tag.',
 'He hates skating. He booked the whole rink.',
 'A stranger saves you the last seat in the café.',
 'She remembers a winter you’ve forgotten.',
 'Your biggest rival just asked you to dinner.',
 'She traded shifts to spend Christmas Eve with you.',
 'He keeps taking the long way home.',
 'You wake up with his name on your lips.',
 'Your neighbor knocks as the lights go out.'
];
function shuffled(a){
 const b=a.slice();for(let j=b.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[b[i],b[j]]=[b[j],b[i]]}return b
}
let secrets=[];
function beginDeck(){
 runStarted=true;matched=-1;matchShown=false;
 deck=shuffled(cast.map(p=>p.id));
 secrets=[deck[2],deck[6]];historyVotes=[];showSwipe()
}

function showSwipe(){
 inFlight=false;
 const n=historyVotes.length;
 if(n===deck.length){swipeResult();return}
 const id=deck[n],p=cast[id],secret=secrets.includes(id);
 modalGame(`<div class="intro"><h2 id="title">Smash or Pass</h2><p>Swipe right to pick, left to pass. Finish all 10 to reveal your picks.</p></div>
 <div class="swipeStage"><div class="swipeSheet ${secret?'veiled':''}" aria-label="${secret?'Mystery date':p.name}" role="group">
 ${secret?`<div class="hiddenFace"><div class="small">${svg('stars')} Mystery 0${1+secrets.indexOf(id)}</div><div class="runes">?</div><strong>${hints[id][0]}</strong><span>${hints[id][1]}<br>${hints[id][2]}</span></div>`:`<img draggable="false" src="${p.image}" alt=""><div class="identity"><strong>${p.name}</strong><span>${charm[id]}</span></div>`}
 <span class="voteStamp" aria-hidden="true">SMASH</span><span class="voteStamp reject" aria-hidden="true">PASS</span></div>
 <div class="statusRow" aria-live="polite"><div class="pips">${deck.map((d,j)=>'<i class="'+(j<n?(historyVotes[j]?'yes':'no'):j===n?'now':'')+'"></i>').join('')}</div><span>${n+1} / ${deck.length}</span></div>

 <div class="swipeControls">
 <button class="swipeAction undoVote" aria-label="Undo last swipe" title="Undo" data-act="undoVote" ${n?'':'disabled'}>${iconBack}</button>
 <button class="swipeAction swipePass" aria-label="Pass" title="Pass" data-act="passCard">${svg('close')}</button>
 <button class="swipeAction swipeTake" aria-label="Smash" title="Smash" data-act="takeCard">${svg('heart')}</button>
 ${!secret&&roleLinks[p.name]?`<a class="swipeAction swipeChat" aria-label="Chat with ${p.name}" title="Chat with ${p.name}" href="${linkFor(p,'swipe_direct')}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5L21 3l-7.5 18-3.1-7.4L3 10.5zM10.4 13.6L21 3"/></svg></a>`:`<button class="swipeAction swipeChat" aria-label="Chat unavailable until revealed" title="Reveal first" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5L21 3l-7.5 18-3.1-7.4L3 10.5zM10.4 13.6L21 3"/></svg></button>`}
 </div></div>`);
 const sheet=$('.swipeSheet');
 let drag=null;
 function move(dx){
  sheet.style.transform='translateX('+dx+'px) rotate('+Math.max(-15,Math.min(15,dx/10))+'deg)';
  sheet.querySelector('.voteStamp').style.opacity=Math.max(0,dx/64);
  sheet.querySelector('.reject').style.opacity=Math.max(0,-dx/64)
 }
 sheet.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||inFlight)return;
  drag=[e.clientX,e.clientY,e.pointerId];sheet.setPointerCapture(e.pointerId);sheet.style.transition='none'
 };
 sheet.onpointermove=e=>{if(drag&&drag[2]===e.pointerId&&!inFlight)move(e.clientX-drag[0])};
 function reset(){drag=null;sheet.style.transition='transform .18s ease-out';move(0)}
 sheet.onpointercancel=()=>{if(!inFlight)reset()};
 sheet.onlostpointercapture=()=>{if(drag&&!inFlight)reset()};
 sheet.onpointerup=e=>{
  if(!drag||drag[2]!==e.pointerId||inFlight)return;
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=null;
  if(Math.abs(dx)>sheet.clientWidth*.19&&Math.abs(dx)>Math.abs(dy))vote(dx>0);else reset()
 }
}
function vote(yes){
 const sheet=$('.swipeSheet');
 if(!sheet||inFlight||!dialog.open)return;
 inFlight=true;silence();
 sheet.style.transition='transform .235s ease-in, opacity .24s ease-in';
 sheet.querySelector(yes?'.voteStamp':'.reject').style.opacity=1;
 sheet.style.transform='translateX('+(yes?115:-115)+'%) rotate('+(yes?18:-18)+'deg)';sheet.style.opacity=.1;
 timer=setTimeout(()=>{if(!sheet.isConnected||!dialog.open)return;acceptVote(yes)},reducedMotion.matches?0:245)
}
dialog.addEventListener('keydown',e=>{
 if(!$('.swipeSheet')||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();vote(e.key==='ArrowRight')}
});
const tastes=[[0,1],[2,1],[3,0],[1,2],[4,0],[0,3],[1,0],[3,2],[4,1],[2,1]];
const types=[
 ['The slow burn','A lingering look across the room is all it takes.'],
 ['Quiet devotion','You notice who remembers the little things.'],
 ['A familiar spark','It starts with someone you already trust.'],
 ['A taste for trouble','You like a little friction before the first kiss.'],
 ['Otherworldly romance','A stranger from another lifetime might be your type.']
];
function scores(ids){
 const points=types.map(()=>0);
 ids.forEach(id=>{const [x,y]=tastes[id];points[x]+=2;points[y]++});
 const weight=id=>points[tastes[id][0]]*2+points[tastes[id][1]];
 return {order:ids.slice().sort((i,j)=>weight(j)-weight(i)),type:types[points.indexOf(Math.max(...points))]}
}
let matched=-1,matchShown=false,runStarted=false;
const openers = {
 0:'“I brought two coffees. Still working?”',
 1:'“Did you read the note on your gift?”',
 2:'“You can keep the jacket. When do I get to see you again?”',
 3:'“We missed the last train. Coffee?”',
 4:'“Do you remember what you wished for?”',
 5:'“One dinner. We can leave work out of it.”',
 6:'“I swapped shifts. Are you still awake?”',
 7:'“Want to take the long way home?”',
 8:'“Did you dream of me again?”',
 9:'“My lights are out too. Want some company?”'
};
function startOrResume(){
 if(!runStarted)beginDeck();
 else if(historyVotes.length===deck.length)swipeResult();
 else showSwipe()
}
function acceptVote(yes){
 const id=deck[historyVotes.length];
 historyVotes.push(yes);
 if(yes && !matchShown && historyVotes.length<deck.length && !secrets.includes(id) && roleLinks[cast[id].name]){
  matchShown=true;matched=id;showMatch(id);return
 }
 showSwipe()
}
function showMatch(id){
 const p=cast[id];
 inFlight=false;
 panel(`<div class="connection">
 <div class="pairSky" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✦</i><i>✧</i></div>
 <div class="pairLabel">SensOn AI · ${historyVotes.length} / 10</div>
 <h2 id="title">It’s a <em>Match!</em></h2>
 <a class="portraitRing" target="_blank" rel="noopener" aria-label="Chat with ${p.name}" href="${linkFor(p,'swipe_match')}"><img alt="${p.name}" src="${p.image}"><b>${svg('heart')}</b></a>
 <strong>${p.name}</strong><p>${openers[id]}</p>
 <a target="_blank" rel="noopener" class="pill solid" href="${linkFor(p,'swipe_match')}">${svg('chat')} Chat with ${short(p)}</a>
 <button data-act="continueSwipe" class="continueSwipe">Keep swiping</button></div>`)
}
function pickRow(id,index){
 const p=cast[id],linked=!!roleLinks[p.name],mystery=secrets.indexOf(id);
 const badge=[id===matched?'Matched':index===0?'Top pick':'',mystery>=0?'Mystery 0'+(mystery+1):''].filter(Boolean).join(' · ')||p.tag;
 return `<div class="pickRow">
 <a class="pickLink" target="_blank" rel="noopener" href="${linkFor(p,index===0?'swipe_top':'swipe_pick')}">
 <img loading="lazy" decoding="async" src="${p.image}" alt=""><span class="pickInfo"><small>${badge}</small><strong>${p.name}</strong><b>${linked?'Chat with '+short(p):'Open SensOn'} ${svg('out')}</b></span></a>
 ${linked?'':`<div class="pickTools"><span>Find by name on SensOn</span><button data-act="copyName" data-name="${p.name}">Copy name</button></div>`}</div>`
}
function swipeResult(){
 if(historyVotes.length!==deck.length||!deck.length)return;
 const ids=deck.filter((id,j)=>historyVotes[j]),{order,type}=scores(ids);
 const title=ids.length===0?'Still looking?':ids.length===1?'Your pick':type[0];
 const desc=ids.length===0?'Meet more AI characters on SensOn and see who catches your eye.':ids.length===1?'Tap the card to open SensOn.':type[1];
 modalGame(`<div class="resultHead"><div class="small">${ids.length} of 10 picked</div><h2 id="title">${title}</h2><p>${desc}</p></div>
 ${ids.length?`<div class="pickList">${order.map(pickRow).join('')}</div>`:''}
 ${ids.length?'<button class="pill resultStory" data-act="browseStories">Choose Your Story</button>':`<a class="pill solid" href="${web('swipe_no_picks')}" target="_blank" rel="noopener">Explore more characters ${svg('out')}</a>`}
 <div class="resultFoot"><button class="linkbtn" data-act="undoVote">Undo last swipe</button><button class="linkbtn" data-act="restartSwipe">Play again</button></div>`)
}
const films=[
 ['asher','After Hours','Office romance',cast[0],'He came back for more than coffee. What do you say?',[[1.4,2.45,'Still working?'],[2.57,3.74,'On Christmas Eve?'],[6.96,9.89,'You know I didn’t come back just for the coffee.']]],
 ['carmen','The Crooked Bow','Friends to lovers',cast[1],'She finally said it. How long have you felt the same way?',[[1.05,2.91,'Okay, promise you won’t laugh.'],[7.64,10.03,'I’m tired of pretending we’re just friends.']]],
 ['bowen','On Thin Ice','Bad boy romance',cast[2],'His arms are still around you. Do you pull away?',[[1.32,2.34,'Come on, sweetheart.'],[2.54,3.36,'Scared?'],[4.22,5.88,'Whoa… I’ve got you.'],[7.69,9.98,'What if I don’t want to let go?']]],
 ['marcus','The Last Train','Chance encounter',cast[3],'The last train is gone. Will you go with him?',[[1.27,2.62,'Last train’s cancelled.'],[4.09,5.73,'Looks like we’re stuck here tonight.'],[7.26,9.99,'Unless… you’d rather come with me?']]],
 ['dr.elena','The Last Memory','Sci-fi romance',{name:'Dr. Elena Voss',tag:'The scientist',image:'https://cdn.shopify.com/s/files/1/0775/2446/7967/files/senson-links-v15-elena.webp?v=1798435945'},'She erased your memories. Why do you still remember your first kiss?',[[1.06,2.85,'You said you didn’t remember me.'],[4.73,6.08,'Then tell me something…'],[7.43,10.02,'How do you still remember our first kiss?']]]
].map(([key,title,genre,p,hook,cues])=>({key,title,slug:title.toLowerCase().split(' ').join('-'),genre,p,hook,cues,poster:artwork('st-'+key)}));
const seen=new Set();
let activeStory=0;
const titleLines=[['After','Hours','#ffb3bf'],['The Crooked','Bow','#ffd29c'],['On Thin','Ice','#bfdeff'],['The Last','Train','#ffd3aa'],['The Last','Memory','#d5c4ff']];
function storyMenu(){
 panel(`<div class="miniGame storyMenu" aria-roledescription="carousel" aria-label="Short films">
 <h2 id="title">Choose Your Story</h2><button class="storyAuto" aria-label="Pause automatic story rotation" aria-pressed="false"></button>
 <div class="storyStage">${films.map((f,i)=>{
 const [one,two,tint]=titleLines[i];
 return `<button class="posterBtn" style="--tint:${tint}" data-num="${i}">
 <img src="${f.poster}" alt="" draggable="false">
 <span class="credit"><small>${f.genre}</small><strong>${one}<em>${two}</em></strong><b>${f.p.name}</b></span></button>`
 }).join('')}<button class="storyEdge goBack" aria-label="Previous story">${svg('chevronLeft')}</button><button class="storyEdge goNext" aria-label="Next story">${svg('chevronRight')}</button></div>
 <button class="pill solid watchNow"></button><span class="srOnly" role="status" aria-live="polite"></span></div>`)
 const menu=$('.storyMenu'),stage=$('.storyStage'),posters=$$('.posterBtn'),watch=$('.watchNow'),total=films.length;
 function show(i,announce=true){
  stage.scrollLeft=0;menu.scrollTop=0;
  activeStory=(i+total)%total;
  const f=films[activeStory],label=seen.has(activeStory)?'Replay':'Watch now';
  menu.style.setProperty('--wash','url("'+f.poster+'")');
  posters.forEach((btn,n)=>{
   const rel=(n-activeStory+total+2)%total-2;
   btn.dataset.rel=rel;
   btn.style.setProperty('--rel',rel);
   btn.setAttribute('aria-label',(rel?'Select ':'Play ')+films[n].title+' with '+films[n].p.name);
   btn.setAttribute('aria-hidden',String(Math.abs(rel)>1));
   btn.tabIndex=rel===0?0:-1
  });
  watch.innerHTML=iconPlay+label+'<span>0:10</span>';
  watch.setAttribute('aria-label',label+' · '+f.title);
  if(announce)menu.querySelector('[role=status]').textContent=f.title+' with '+f.p.name+', '+(activeStory+1)+' of '+total
 }
 show(activeStory);
 stage.onscroll=()=>{if(stage.scrollLeft)stage.scrollLeft=0};
 let autoStoryTimer=0,storyPaused=false;
 const storyAuto=menu.querySelector('.storyAuto');
 function updateStoryAuto(){
  storyAuto.innerHTML=storyPaused?iconPlay:iconPause;
  storyAuto.setAttribute('aria-label',storyPaused?'Start automatic story rotation':'Pause automatic story rotation');
  storyAuto.setAttribute('aria-pressed',String(storyPaused))
 }
 function scheduleStory(ms=4500){
  clearTimeout(autoStoryTimer);
  if(!menu.isConnected||!dialog.open||storyPaused||reducedMotion.matches)return;
  autoStoryTimer=setTimeout(()=>{
   if(!menu.isConnected||!dialog.open)return;
   if(!document.hidden&&!gesture&&!watch.matches(':hover')&&!(stage.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')))show(activeStory+1,false);
   scheduleStory()
  },ms)
 }
 updateStoryAuto();
 storyAuto.onclick=()=>{storyPaused=!storyPaused;updateStoryAuto();scheduleStory()};
 const step=d=>{show(activeStory+d);scheduleStory(6500)};
 watch.onclick=()=>{clearTimeout(autoStoryTimer);filmPlayer(activeStory)};
 watch.addEventListener("pointerdown",()=>scheduleStory(6500),{passive:true})
 menu.querySelector('.goBack').onclick=()=>step(-1);
 menu.querySelector('.goNext').onclick=()=>step(1);
 const arrows=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey)return;
  e.preventDefault();step(e.key==='ArrowRight'?1:-1);
  if(stage.contains(document.activeElement))posters[activeStory].focus({preventScroll:true})
 };
 menu.onkeydown=arrows;
 menu.querySelector('.watchNow').focus({preventScroll:true});
 let gesture=null,block=false;
 stage.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('.storyEdge'))return;
  scheduleStory(6500);block=false;
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,from:performance.now()}
 };
 stage.onpointermove=e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!block){
   if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
   if(Math.abs(dy)>Math.abs(dx)){gesture=null;block=true;return}
   stage.setPointerCapture(e.pointerId);stage.classList.add('dragging');block=true
  }
  gesture.dx=dx;
  const distance=Math.max(-1,Math.min(1,dx/posters[0].offsetWidth));
  posters.forEach(b=>{
   const x=Number(b.dataset.rel)+distance,abs=Math.abs(x);
   b.style.transform='translateX('+(x*80)+'%) scale('+(1-Math.min(abs,1.5)*.15)+')';
   b.style.opacity=String(Math.max(0,1-abs*.18-Math.max(0,abs-1)*.7));
   b.style.zIndex=abs<.5?'3':abs<1.5?'2':'1'
  })
 };
 function finish(e){
  if(!gesture||gesture.id!==e.pointerId)return;
  const {dx,from}=gesture;gesture=null;
  stage.classList.remove('dragging');
  posters.forEach(b=>{b.style.transform='';b.style.opacity='';b.style.zIndex=''});
  if(block&&e.type==='pointerup'&&(Math.abs(dx)>posters[0].offsetWidth*.18||(Math.abs(dx)>19&&performance.now()-from<240)))step(dx<0?1:-1)
 }
 stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=finish;
 stage.onclick=e=>{
  if(block&&e.detail!==0){block=false;return}
  const b=e.target.closest('.posterBtn');if(!b)return;
  const i=Number(b.dataset.num);if(i===activeStory){clearTimeout(autoStoryTimer);filmPlayer(i)}else{show(i);scheduleStory(6500)}
 };
 let wheelTime=0;
 stage.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<3)return;
  e.preventDefault();
  const now=performance.now();if(now-wheelTime>190)step(Math.sign(e.deltaX));wheelTime=now
 },{passive:false});
 scheduleStory()
}
function clock(t){return '0:'+String(Math.max(0,Math.floor(t))).padStart(2,'0')}
let subsOn=true;
function filmPlayer(i,fromLink=false){
 activeStory=i;
 const f=films[i];
 panel(`<div class="miniGame screening"><div class="cinema">
 <video playsinline webkit-playsinline preload="auto" poster="${f.poster}" aria-label="${f.title} with ${f.p.name}"></video>
 <button class="filmHome circle" aria-label="Back to stories" data-act="browseStories">${svg('left')}</button>
 <div class="sceneName"><b>${f.genre}</b><h2 id="title">${f.title}</h2></div>
 <button type="button" class="filmStart" hidden>Play</button>
 <div class="filmHelp" hidden><a class="nativeFilm" target="_blank" rel="noopener">Open video in browser</a></div>
 <button class="soundHint" hidden>Tap for sound</button>
 <div class="filmCaption"></div>
 <div class="filmBar"><button class="playFilm" aria-label="Play film">${iconPlay}</button><div class="timeline"><i></i></div><span class="filmTime">0:10</span><button class="cc" aria-label="English captions" aria-pressed="${subsOn}">CC</button><button class="muteFilm" aria-label="Mute film">${speaker(false)}</button></div>
 </div></div>`);
 const v=filmNode=$('.cinema video'),btn=$('.playFilm'),mute=$('.muteFilm'),cap=$('.filmCaption'),time=$('.filmTime'),bar=$('.timeline i'),cc=$('.cc');
 function tick(){
  if(v!==filmNode)return;
  const t=v.currentTime,d=v.duration||10.04;
  bar.style.width=(100*t/d)+'%';time.textContent=clock(Math.round(d-t));
  const cue=f.cues.find(c=>t>=c[0]&&t<c[1]);
  const str=subsOn&&cue?cue[2]:'';
  if(cap.textContent!==str)cap.textContent=str;
 }
 const action=$('.filmStart'),message=$('.filmHelp'),link=$('.nativeFilm');
 const src=mediaURL(f.key+'.mp4');
 link.href=src;
 let currentAttempt=0;
 function showPause(text='Play',extra=false){
  if(v!==filmNode)return;
  action.hidden=false;action.innerHTML=iconPlay+'<span>'+text+'</span>';
  message.hidden=!extra;
  btn.innerHTML=iconPlay;btn.setAttribute('aria-label','Play film')
 }
 function updateSound(){
  mute.innerHTML=speaker(v.muted);mute.setAttribute('aria-label',v.muted?'Unmute film':'Mute film');
  $('.soundHint').hidden=!v.muted
 }
 function run(allowMuted=true){
  if(v!==filmNode)return;
  const attempt=++currentAttempt;
  action.hidden=true;message.hidden=true;
  if(!v.hasAttribute('src')||v.error){v.src=src;v.load()}
  const failed=e=>{
   if(v!==filmNode||currentAttempt!==attempt||document.hidden)return;
   if(e?.name==='NotAllowedError'&&allowMuted&&!v.muted){
    v.muted=true;updateSound();run(false);return
   }
   showPause(v.error?'Retry':'Tap to play',true)
  };
  try{const result=v.play();if(result)result.catch(failed)}catch(e){failed(e)}
  setTimeout(()=>{if(v===filmNode&&attempt===currentAttempt&&!v.ended&&v.currentTime===0&&!document.hidden)showPause('Tap to play',true)},4800)
 }
 v.playsInline=true;
 v.onplaying=()=>{
  if(v!==filmNode)return;
  action.hidden=true;message.hidden=true;
  btn.innerHTML=iconPause;btn.setAttribute('aria-label','Pause film');updateSound()
 };
 v.onpause=()=>{if(!v.ended&&!v.error)showPause()};
 btn.onclick=v.onclick=()=>{if(v.paused||v.error)run();else{currentAttempt++;v.pause()}};
 action.onclick=()=>{if(!v.paused&&!v.error&&v.currentTime===0){v.removeAttribute('src');v.load()}run()};
 mute.onclick=$('.soundHint').onclick=()=>{v.muted=!v.muted;updateSound();if(v.paused)run(false)};
 cc.onclick=()=>{subsOn=!subsOn;cc.setAttribute('aria-pressed',subsOn);tick()};
 v.ontimeupdate=tick;
 v.onerror=()=>{if(v===filmNode&&v.error)showPause('Retry',true)};
 v.onended=()=>{if(v===filmNode&&dialog.open){seen.add(i);ending(i)}};
 if(fromLink)showPause('Play story');else run()
}
function ending(i){
 const {p,hook,title}=films[i];
 panel(`<div class="finale storyReveal">
 <div class="revealHead">${svg('stars')}${title}</div>
 <div class="storyArt"><img src="${p.image}" alt="${p.name}"></div>
 <h2 id="title">${p.name}</h2>
 <p>${hook}</p>
 ${cta(p,'story_end')}
 <div class="resultFoot"><button class="linkbtn" data-act="openFilm" data-i="${i}">${iconBack} Replay</button><button class="linkbtn" data-act="browseStories">Other stories ${svg('arrow')}</button></div></div>`)
}
function openNewRoute(){
 const r=location.hash;
 if(r==='#smash')return beginDeck();
 if(r==='#stories')return storyMenu();
 const slug=new URLSearchParams(r?r.slice(1):location.search).get('story');
 const i=films.findIndex(f=>f.slug===slug);
 if(i>=0)return filmPlayer(i,true);
 if(slug)return storyMenu();
 if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',openNewRoute);openNewRoute()

