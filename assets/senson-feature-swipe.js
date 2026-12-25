if(!customElements.get('senson-story-feature-carousel'))customElements.define('senson-story-feature-carousel',class extends HTMLElement{
 connectedCallback(){
  if(this.abort)return;this.abort=new AbortController();const opt={signal:this.abort.signal};
  this.slides=[...this.querySelectorAll('[data-is-feature-slide]')];this.index=0;
  const next=dir=>{if(!this.slides.length)return;this.index=(this.index+dir+this.slides.length)%this.slides.length;this.slides.forEach((slide,i)=>slide.hidden=i!==this.index)};
  this.querySelector('[data-carousel-prev]')?.addEventListener('click',()=>next(-1),opt);
  this.querySelector('[data-carousel-next]')?.addEventListener('click',()=>next(1),opt);
  const stage=this.querySelector('.is-feature-stage');let x=0,y=0;
  stage?.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true,...opt});
  stage?.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)next(dx<0?1:-1)},{passive:true,...opt});
  stage?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();next(e.key==='ArrowLeft'?-1:1)}},opt)
 }
 disconnectedCallback(){this.abort?.abort();this.abort=null}
});
