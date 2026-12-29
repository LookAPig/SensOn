if(!customElements.get('senson-story-feature-carousel'))customElements.define('senson-story-feature-carousel',class extends HTMLElement{
 connectedCallback(){
  if(this.abort)return;this.abort=new AbortController();const opt={signal:this.abort.signal};
  this.slides=[...this.querySelectorAll('[data-is-feature-slide]')];this.index=0;
  const stage=this.querySelector('.is-feature-stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),hover=matchMedia('(hover:hover)');
  let x=0,y=0,visible=false,until=0;
  const next=dir=>{if(this.slides.length<2)return;this.index=(this.index+dir+this.slides.length)%this.slides.length;this.slides.forEach((slide,i)=>slide.hidden=i!==this.index)};
  const manual=dir=>{until=Date.now()+8000;next(dir)};
  this.querySelector('[data-carousel-prev]')?.addEventListener('click',()=>manual(-1),opt);
  this.querySelector('[data-carousel-next]')?.addEventListener('click',()=>manual(1),opt);
  stage?.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY;until=Date.now()+8000},{passive:true,...opt});
  stage?.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)manual(dx<0?1:-1)},{passive:true,...opt});
  stage?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();manual(e.key==='ArrowLeft'?-1:1)}},opt);
  this.observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false},{threshold:.3});this.observer.observe(this);
  this.timer=setInterval(()=>{if(this.slides.length<2||!visible||reduce.matches||document.hidden||Date.now()<until||(hover.matches&&this.matches(':hover'))||this.contains(document.activeElement)||document.querySelector('dialog[open]'))return;next(1)},5000);
 }
 disconnectedCallback(){clearInterval(this.timer);this.observer?.disconnect();this.abort?.abort();this.abort=null}
});
