(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'), hover=matchMedia('(hover:hover)'),tracks=new Map();
 const root=()=>document.querySelector('#main.senson-p0-content');
 function mount(){
  const main=root();if(!main)return;
  const candidates=[...main.querySelectorAll('[data-senson-auto-track]')];
  for(const el of candidates){if(tracks.has(el))continue;const state={until:0,visible:false};tracks.set(el,state);
   observer.observe(el);
   for(const name of ['pointerdown','touchstart','wheel','keydown'])el.addEventListener(name,()=>state.until=Date.now()+8000,{passive:true});
  }
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{const s=tracks.get(e.target);if(s)s.visible=e.isIntersecting}),{threshold:.25});
 function tick(){
  if(reduce.matches||document.hidden||document.querySelector('dialog[open]'))return;
  mount();
  for(const [el,state] of tracks){
   if(!el.isConnected){observer.unobserve(el);tracks.delete(el);continue}
   const limit=el.scrollWidth-el.clientWidth;if(limit<5||!state.visible||Date.now()<state.until||(hover.matches&&el.matches(':hover'))||el.contains(document.activeElement))continue;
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
