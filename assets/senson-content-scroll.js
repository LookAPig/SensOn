(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),tracks=new Map();
 const root=()=>document.querySelector('#main.senson-p0-content');
 function syncArrows(el,state){
  if(!state.nav)return;
  const end=el.scrollWidth-el.clientWidth, left=el.scrollLeft;
  if(state.prev)state.prev.disabled=left<=4||end<5;
  if(state.next)state.next.disabled=left>=end-4||end<5;
 }
 function mount(){
  const main=root();if(!main)return;
  for(const el of main.querySelectorAll('[data-senson-auto-track]')){
   if(tracks.has(el)){syncArrows(el,tracks.get(el));continue}
   const nav=el.parentElement?.querySelector('[data-is-slider]'),state={until:0,visible:false,nav,prev:nav?.querySelector('[data-is-slide="-1"]'),next:nav?.querySelector('[data-is-slide="1"]')};
   tracks.set(el,state);observer.observe(el);
   const delay=()=>state.until=Date.now()+2500;
   for(const name of ['pointerdown','touchstart','wheel','keydown'])el.addEventListener(name,delay,{passive:true});
   nav?.addEventListener('pointerdown',delay,{passive:true});
   el.addEventListener('scroll',()=>syncArrows(el,state),{passive:true});
   syncArrows(el,state);
  }
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{const s=tracks.get(e.target);if(s)s.visible=e.isIntersecting}),{threshold:.25});
 function tick(){
  mount();
  for(const [el,state] of tracks){
   if(!el.isConnected){observer.unobserve(el);tracks.delete(el);continue}
   syncArrows(el,state);
   if(reduce.matches||document.hidden||document.querySelector('dialog[open]'))continue;
   const limit=el.scrollWidth-el.clientWidth;
   if(limit<5||!state.visible||Date.now()<state.until||(document.activeElement?.matches(':focus-visible')&&el.contains(document.activeElement)))continue;
   if([...el.querySelectorAll('video')].some(v=>!v.paused&&!v.ended))continue;
   const card=[...el.children].find(c=>!c.hidden&&c.getBoundingClientRect().width>0);
   if(!card)continue;
   const gap=parseFloat(getComputedStyle(el).columnGap)||0,step=card.getBoundingClientRect().width+gap;
   el.scrollTo({left:el.scrollLeft>=limit-4?0:Math.min(limit,el.scrollLeft+step),behavior:'smooth'});
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 document.addEventListener('shopify:section:load',mount);window.addEventListener('resize',mount,{passive:true});
 setInterval(tick,5000);
})();
