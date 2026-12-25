if (!customElements.get('interactive-story-library')) {
customElements.define('interactive-story-library', class extends HTMLElement {
 connectedCallback(){
  if(this.abort) return; this.abort=new AbortController(); const opt={signal:this.abort.signal};
  this.cards=[...this.querySelectorAll('[data-is-card]')];this.byKey=new Map(this.cards.map(c=>[c.dataset.key,c]));
  this.q=s=>this.querySelector(s);this.d=this.q('[data-is-dialog]');this.audio=this.q('[data-is-player]');this.page=1;this.mood='all';this.pageSize=Number(this.dataset.pageSize)||12;this.storeKey='senson-interactive-story-list-v1';this.saved=new Set();
  try{this.saved=new Set(JSON.parse(localStorage.getItem(this.storeKey)||'[]'))}catch{}
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.matches('[data-is-preview]')&&(this.contains(b)||b.closest('[data-is-feature],.is-promo'))){this.openPreview(b.dataset.isPreview);return}
   if(b.matches('[data-is-save]')&&(this.contains(b)||b.closest('[data-is-feature]'))){this.toggleSaved(b.dataset.isSave);return}
   if(b.matches('[data-is-list]')&&b.closest('[data-is-feature]')){this.openList();return}
   if(b.matches('[data-is-feature-index]')){const f=b.closest('[data-is-feature]');if(!f)return;f.querySelectorAll('[data-is-feature-slide]').forEach((s,i)=>s.hidden=i!==Number(b.dataset.isFeatureIndex));f.querySelectorAll('[data-is-feature-index]').forEach(s=>s.setAttribute('aria-pressed',String(s===b)));return}
   if(b.matches('[data-is-character]')&&b.closest('.is-characters')){this.openCharacter(b.dataset.isCharacter);return} if(!this.contains(b))return;
   if(b.matches('[data-is-character]'))this.openCharacter(b.dataset.isCharacter);
   if(b.matches('[data-is-open-character]')&&this.current)this.openCharacter(this.current.dataset.key);
   if(b.matches('[data-is-filter]')){this.mood=b.dataset.isFilter;this.page=1;this.querySelectorAll('[data-is-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));this.render();return}
   if(b.matches('[data-is-page]')){this.page=Number(b.dataset.isPage);this.render();this.q('#explore-stories').scrollIntoView({block:'start'});}
   if(b.matches('[data-is-close]'))this.d.close();
   if(b.matches('[data-is-toggle]'))this.playing?this.pause():this.play();
   if(b.matches('[data-is-remove]')){this.toggleSaved(b.dataset.isRemove);this.renderList()}
  },opt);
  this.d.addEventListener('close',()=>{this.stop();const trigger=this.trigger;if(trigger?.isConnected)trigger.focus()},opt);
  this.q('[data-is-progress]').addEventListener('input',e=>{const pos=Number(e.target.value)/1000*this.duration;this.elapsed=pos;if(this.hasAudio&&Number.isFinite(this.audio.duration))this.audio.currentTime=pos;this.last=performance.now();this.update()},opt);
  this.audio.addEventListener('loadedmetadata',()=>{if(this.hasAudio&&Number.isFinite(this.audio.duration)){this.duration=this.audio.duration;this.update()}},opt);
  this.audio.addEventListener('ended',()=>{this.elapsed=this.duration;this.pause();this.update()},opt);
  this.audio.addEventListener('error',()=>{if(!this.hasAudio)return;this.hasAudio=false;this.pause();this.q('[data-is-status]').textContent=this.lines.length?'Text preview · Audio unavailable':'Audio preview unavailable';this.q('[data-is-controls]').hidden=!this.lines.length},opt);
  this.render();this.syncSaved();
 }
 disconnectedCallback(){this.stop();this.abort?.abort();this.abort=null}
 syncSaved(){document.querySelectorAll('[data-is-save]').forEach(b=>{if(this.byKey.has(b.dataset.isSave))b.setAttribute('aria-pressed',String(this.saved.has(b.dataset.isSave)))})}
 toggleSaved(key){if(!this.byKey.has(key))return;this.saved.has(key)?this.saved.delete(key):this.saved.add(key);try{localStorage.setItem(this.storeKey,JSON.stringify([...this.saved]))}catch{}this.syncSaved()}
 render(){if(!this.q('[data-is-pages]'))return;const matching=this.cards.filter(c=>this.mood==='all'||this.mood===c.dataset.mood);const pages=Math.max(1,Math.ceil(matching.length/this.pageSize));this.page=Math.min(this.page,pages);this.cards.forEach(c=>c.hidden=true);matching.slice((this.page-1)*this.pageSize,this.page*this.pageSize).forEach(c=>c.hidden=false);
 const nav=this.q('[data-is-pages]');nav.hidden=pages<=1;nav.replaceChildren();const pageBtn=(label,p,disabled=false,current=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.isPage=p;b.disabled=disabled;if(current)b.setAttribute('aria-current','page');nav.append(b)};pageBtn('‹',this.page-1,this.page===1);for(let i=1;i<=pages;i++)pageBtn(i,i,false,i===this.page);pageBtn('›',this.page+1,this.page===pages);this.q('[data-is-empty]').hidden=matching.length>0;this.q('[data-is-announcer]').textContent=matching.length+' stories';}
 open(mode,title,meta,cover){this.stop();if(!this.d.open)this.trigger=document.activeElement;this.q('[data-is-preview-panel]').hidden=mode!=='preview';this.q('[data-is-list-panel]').hidden=mode!=='list';this.q('[data-is-profile-panel]').hidden=mode!=='profile';this.q('[data-is-title]').textContent=title;this.q('[data-is-meta]').textContent=meta;const img=this.q('[data-is-cover]');img.hidden=!cover;if(cover)img.src=cover;else img.removeAttribute('src');if(!this.d.open)this.d.showModal();}
 openPreview(key){const c=this.byKey.get(key);if(!c)return;const d=c.dataset;this.open('preview',d.name,d.genre,matchMedia('(max-width:749px)').matches&&d.mobileCover?d.mobileCover:d.cover);this.current=c;this.lines=(d.excerpt||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);this.duration=Math.max(1,Number(d.duration)||30);this.hasAudio=!!d.audio;this.elapsed=0;this.audio.removeAttribute('src');if(this.hasAudio)this.audio.src=d.audio;
 const playable=this.hasAudio||this.lines.length>0;this.q('[data-is-controls]').hidden=!playable;this.q('[data-is-details]').hidden=!this.lines.length;this.q('[data-is-details]').open=false;this.q('[data-is-transcript]').textContent=this.lines.join('\n');this.q('[data-is-status]').textContent=this.hasAudio?'Audio preview':this.lines.length?'Timed text preview':'Story introduction';this.q('[data-is-line]').textContent=this.lines[0]||c.querySelector('[data-is-summary]')?.textContent||'';
 const character=this.q('[data-is-open-character]');character.hidden=!d.character;this.q('[data-is-character-name]').textContent=d.character?'Meet '+d.character:'';const avatar=this.q('[data-is-avatar]');avatar.hidden=!d.avatar;if(d.avatar)avatar.src=d.avatar;const a=this.q('[data-is-continue]');a.href=d.storyLink||d.continue||'https://app.senson.ai/';a.textContent=d.storyLink?'Explore the story':d.continue?'Continue the story':'Open SensOn';this.update(); }
 play(){if(this.playing||this.duration<=0)return;if(this.elapsed>=this.duration)this.elapsed=0;this.playing=true;this.last=performance.now();if(this.hasAudio){this.audio.currentTime=Math.min(this.elapsed,this.audio.duration||0);this.audio.play().catch(()=>{this.pause();this.q('[data-is-status]').textContent='Tap play to start the audio preview.'})}this.tick()}
 tick(){if(!this.playing)return;const now=performance.now();this.elapsed=this.hasAudio?this.audio.currentTime:Math.min(this.duration,this.elapsed+(now-this.last)/1000);this.last=now;this.update();if(this.elapsed>=this.duration){this.pause();return}this.raf=requestAnimationFrame(()=>this.tick())}
 pause(){this.playing=false;cancelAnimationFrame(this.raf);this.audio?.pause();this.update()}
 stop(){this.playing=false;cancelAnimationFrame(this.raf);this.audio?.pause();}
 update(){const b=this.q('[data-is-toggle]');if(!b)return;b.querySelector('[data-is-play-icon]')?.toggleAttribute('hidden',this.playing);b.querySelector('[data-is-pause-icon]')?.toggleAttribute('hidden',!this.playing);b.setAttribute('aria-pressed',String(this.playing));b.setAttribute('aria-label',this.playing?'Pause':'Play');const dur=this.duration||1,elapsed=this.elapsed||0;this.q('[data-is-progress]').value=Math.round(elapsed/dur*1000);this.q('[data-is-progress]').style.setProperty('--is-progress',Math.min(100,100*elapsed/dur)+'%');const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');this.q('[data-is-time]').textContent=fmt(elapsed)+' / '+fmt(dur);if(this.lines?.length)this.q('[data-is-line]').textContent=this.lines[Math.min(this.lines.length-1,Math.floor(elapsed/dur*this.lines.length))]}
 row(container,name,key,remove){const div=document.createElement('div');div.className='is-list-row';const btn=document.createElement('button');btn.type='button';btn.dataset.isPreview=key;btn.textContent=name;div.append(btn);if(remove){const b=document.createElement('button');b.type='button';b.dataset.isRemove=key;b.textContent='Remove';div.append(b)}container.append(div)}
 openList(){this.open('list','My list','','');this.renderList()}
 renderList(){const list=this.q('[data-is-saved-list]');list.replaceChildren();let n=0;for(const key of this.saved){const c=this.byKey.get(key);if(c){this.row(list,c.dataset.name,key,true);n++}}if(!n)list.textContent='Use the heart on any story to save it here.'}
 openCharacter(key){const c=this.byKey.get(key);if(!c)return;const d=c.dataset;if(d.profile){location.href=d.profile;return}this.open('profile',d.character,'Meet the character',d.avatar);this.q('[data-is-profile-summary]').textContent='Discover stories featuring '+d.character+'.';const list=this.q('[data-is-profile-stories]');list.replaceChildren();this.cards.filter(x=>x.dataset.character===d.character).forEach(x=>this.row(list,x.dataset.name,x.dataset.key,false));}
});
}

