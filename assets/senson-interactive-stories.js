if (!customElements.get('interactive-story-library')) {
customElements.define('interactive-story-library', class extends HTMLElement {
 text(key,fallback){return window.SensOnText?.[key]||fallback}
 connectedCallback(){
  if(this.abort) return; this.abort=new AbortController(); const opt={signal:this.abort.signal};
  this.cards=[...this.querySelectorAll('[data-is-card]')];this.byKey=new Map(this.cards.map(c=>[c.dataset.key,c]));
  this.q=s=>this.querySelector(s);this.d=this.q('[data-is-dialog]');this.audio=this.q('[data-is-player]');this.page=1;this.mood='all';this.pageSize=Number(this.dataset.pageSize)||12;this.storeKey='senson-interactive-story-list-v1';this.saved=new Set();
  try{this.saved=new Set(JSON.parse(localStorage.getItem(this.storeKey)||'[]'))}catch{}
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.matches('[data-is-preview]')&&(this.contains(b)||b.closest('[data-is-feature],.is-promo'))){this.openPreview(b.dataset.isPreview);return}
   if(b.matches('[data-is-character]')&&b.closest('.is-characters')){this.openCharacter(b.dataset.isCharacter);return} if(!this.contains(b))return;
   if(b.matches('[data-is-character]'))this.openCharacter(b.dataset.isCharacter);
   if(b.matches('[data-is-open-character]')&&this.current)this.openCharacter(this.current.dataset.key);
   if(b.matches('[data-is-filter]')){this.mood=b.dataset.isFilter;this.page=1;this.querySelectorAll('[data-is-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));this.render();return}
   if(b.matches('[data-is-page]')){this.page=Number(b.dataset.isPage);this.render();this.q('#explore-stories').scrollIntoView({block:'start'});}
   if(b.matches('[data-is-close]'))this.d.close();
   if(b.matches('[data-is-episode]')){this.selectEpisode(Number(b.dataset.isEpisode));return}
   if(b.matches('[data-is-toggle]'))this.playing?this.pause():this.play();
   if(b.matches('[data-is-remove]')){this.toggleSaved(b.dataset.isRemove);this.renderList()}
  },opt);
  this.d.addEventListener('close',()=>{this.stop();const trigger=this.trigger;if(trigger?.isConnected)trigger.focus()},opt);
  this.q('[data-is-progress]').addEventListener('input',e=>{const pos=Number(e.target.value)/1000*this.duration;this.elapsed=pos;if(this.hasAudio&&Number.isFinite(this.audio.duration))this.audio.currentTime=pos;this.last=performance.now();this.update()},opt);
  this.audio.addEventListener('loadedmetadata',()=>{if(this.hasAudio&&Number.isFinite(this.audio.duration)){this.duration=this.audio.duration;this.update()}},opt);
  this.audio.addEventListener('ended',()=>{this.elapsed=this.duration;this.pause();this.update()},opt);
  this.audio.addEventListener('error',()=>{if(!this.hasAudio)return;this.hasAudio=false;this.pause();this.q('[data-is-status]').textContent=this.lines.length?this.text('text_audio_unavailable','Text preview · Audio unavailable'):this.text('audio_unavailable','Audio preview unavailable');this.q('[data-is-controls]').hidden=!this.lines.length},opt);
  this.render();this.syncSaved();
  const savedKey=new URLSearchParams(location.search).get("saved_story");if(savedKey&&this.byKey.has(savedKey)&&this.q("#explore-stories"))this.openPreview(savedKey);
 }
 disconnectedCallback(){this.stop();this.abort?.abort();this.abort=null}
 syncSaved(){document.querySelectorAll('[data-is-save]').forEach(b=>{if(this.byKey.has(b.dataset.isSave))b.setAttribute('aria-pressed',String(this.saved.has(b.dataset.isSave)))})}
 toggleSaved(key){if(!this.byKey.has(key))return;this.saved.has(key)?this.saved.delete(key):this.saved.add(key);try{localStorage.setItem(this.storeKey,JSON.stringify([...this.saved]))}catch{}this.syncSaved()}
 render(){if(!this.q('[data-is-pages]'))return;const matching=this.cards.filter(c=>this.mood==='all'||this.mood===c.dataset.mood);const pages=Math.max(1,Math.ceil(matching.length/this.pageSize));this.page=Math.min(this.page,pages);this.cards.forEach(c=>c.hidden=true);matching.slice((this.page-1)*this.pageSize,this.page*this.pageSize).forEach(c=>c.hidden=false);
 const nav=this.q('[data-is-pages]');nav.hidden=pages<=1;nav.replaceChildren();const pageBtn=(label,p,disabled=false,current=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.isPage=p;b.disabled=disabled;if(current)b.setAttribute('aria-current','page');nav.append(b)};pageBtn('‹',this.page-1,this.page===1);for(let i=1;i<=pages;i++)pageBtn(i,i,false,i===this.page);pageBtn('›',this.page+1,this.page===pages);this.q('[data-is-empty]').hidden=matching.length>0;this.q('[data-is-announcer]').textContent=this.text('stories_count','__COUNT__ stories').replace('__COUNT__',matching.length);}
 open(mode,title,meta,cover){this.stop();if(!this.d.open)this.trigger=document.activeElement;this.q('[data-is-preview-panel]').hidden=mode!=='preview';this.q('[data-is-list-panel]').hidden=mode!=='list';this.q('[data-is-profile-panel]').hidden=mode!=='profile';this.q('[data-is-title]').textContent=title;this.q('[data-is-meta]').textContent=meta;const img=this.q('[data-is-cover]');img.hidden=!cover;if(cover)img.src=cover;else img.removeAttribute('src');if(!this.d.open)this.d.showModal();}
 openPreview(key){
  const c=this.byKey.get(key);if(!c)return;const d=c.dataset;
  this.open('preview',d.name,d.genre,matchMedia('(max-width:749px)').matches&&d.mobileCover?d.mobileCover:d.cover);
  this.current=c;
  const episodeName=n=>this.text('episode_generic','Episode __NUMBER__').replace('__NUMBER__',String(n));
  this.episodes=[{title:d.ep1Title||episodeName(1),excerpt:d.excerpt,audio:d.audio,duration:d.duration,locked:false}];
  if(d.key!=='opening-line'){
   this.episodes.push({title:d.ep2Title||episodeName(2),excerpt:d.ep2Excerpt,audio:d.ep2Audio,duration:d.ep2Duration,locked:false},{title:d.ep3Title||episodeName(3),locked:true,link:d.ep3Link});
  }
  const list=this.q('[data-is-episode-list]');list.hidden=this.episodes.length<2;list.replaceChildren();
  if(this.episodes.length>1)this.episodes.forEach((ep,i)=>{
   const btn=document.createElement('button');btn.type='button';btn.dataset.isEpisode=String(i);btn.setAttribute('aria-pressed','false');
   const number=document.createElement('span');number.className='is-episode-number';number.textContent=String(i+1).padStart(2,'0');
   const title=document.createElement('span');title.className='is-episode-title';title.textContent=ep.title;
   const state=document.createElement('span');state.className='is-episode-state';state.textContent=ep.locked?'🔒 '+this.text('episode_locked','Locked'):(ep.excerpt||ep.audio)?this.text('free_preview','Free preview'):this.text('unavailable','Preview unavailable');
   btn.append(number,title,state);list.append(btn);
  });
  const character=this.q('[data-is-open-character]');character.hidden=!d.character;
  this.q('[data-is-character-name]').textContent=d.character?this.text('meet','Meet __NAME__').replace('__NAME__',d.character):'';
  const avatar=this.q('[data-is-avatar]');avatar.hidden=!d.avatar;if(d.avatar)avatar.src=d.avatar;else avatar.removeAttribute('src');
  this.selectEpisode(0);
 }
 selectEpisode(i){
  const ep=this.episodes?.[i];if(!ep||!this.current)return;
  this.stop();const d=this.current.dataset;
  this.episodeIndex=i;this.episodeLocked=!!ep.locked;
  this.querySelectorAll('[data-is-episode]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.isEpisode)===i)));
  this.hasAudio=false;this.audio.removeAttribute('src');this.lines=ep.locked?[]:(ep.excerpt||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  this.duration=Math.max(1,Number(ep.duration)||30);this.elapsed=0;
  if(!ep.locked&&ep.audio){this.hasAudio=true;this.audio.src=ep.audio;}this.audio.load();
  const playable=!ep.locked&&(this.hasAudio||this.lines.length>0);
  this.q('[data-is-controls]').hidden=!playable;this.q('[data-is-details]').hidden=ep.locked||!this.lines.length;this.q('[data-is-details]').open=false;
  this.q('[data-is-transcript]').textContent=this.lines.join('\n');
  this.q('[data-is-status]').textContent=ep.locked?this.text('episode_locked','Locked'):this.hasAudio?this.text('audio_preview','Audio preview'):this.lines.length?this.text('text_preview','Timed text preview'):this.text('unavailable','Preview unavailable');
  this.q('[data-is-line]').textContent=ep.locked?this.text('register_continue','Create an account to continue this story in SensOn.'):this.lines[0]||(this.hasAudio?this.current.querySelector('[data-is-summary]')?.textContent||this.text('audio_preview','Audio preview'):this.text('unavailable','Preview unavailable'));
  const a=this.q('[data-is-continue]');
  a.href=ep.locked?(ep.link||d.continue||'https://app.senson.ai/'):(d.storyLink||d.continue||'https://app.senson.ai/');
  a.textContent=ep.locked?this.text('unlock_episode_three','Unlock Episode 3'):d.storyLink?this.text('explore_story','Explore the story'):d.continue?this.text('continue_story','Continue the story'):this.text('open_senson','Open SensOn');
  this.update();
 }
 play(){if(this.episodeLocked||this.playing||this.duration<=0)return;if(this.elapsed>=this.duration)this.elapsed=0;this.playing=true;this.last=performance.now();if(this.hasAudio){this.audio.currentTime=Math.min(this.elapsed,this.audio.duration||0);this.audio.play().catch(()=>{this.pause();this.q('[data-is-status]').textContent=this.text('tap_play','Tap play to start the audio preview.')})}this.tick()}
 tick(){if(!this.playing)return;const now=performance.now();this.elapsed=this.hasAudio?this.audio.currentTime:Math.min(this.duration,this.elapsed+(now-this.last)/1000);this.last=now;this.update();if(this.elapsed>=this.duration){this.pause();return}this.raf=requestAnimationFrame(()=>this.tick())}
 pause(){this.playing=false;cancelAnimationFrame(this.raf);this.audio?.pause();this.update()}
 stop(){this.playing=false;cancelAnimationFrame(this.raf);this.audio?.pause();}
 update(){const b=this.q('[data-is-toggle]');if(!b)return;b.querySelector('[data-is-play-icon]')?.toggleAttribute('hidden',this.playing);b.querySelector('[data-is-pause-icon]')?.toggleAttribute('hidden',!this.playing);b.setAttribute('aria-pressed',String(this.playing));b.setAttribute('aria-label',this.playing?this.text('pause','Pause'):this.text('play','Play'));const dur=this.duration||1,elapsed=this.elapsed||0;this.q('[data-is-progress]').value=Math.round(elapsed/dur*1000);this.q('[data-is-progress]').style.setProperty('--is-progress',Math.min(100,100*elapsed/dur)+'%');const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');this.q('[data-is-time]').textContent=fmt(elapsed)+' / '+fmt(dur);if(this.lines?.length)this.q('[data-is-line]').textContent=this.lines[Math.min(this.lines.length-1,Math.floor(elapsed/dur*this.lines.length))]}
 row(container,name,key,remove){const div=document.createElement('div');div.className='is-list-row';const btn=document.createElement('button');btn.type='button';btn.dataset.isPreview=key;btn.textContent=name;div.append(btn);if(remove){const b=document.createElement('button');b.type='button';b.dataset.isRemove=key;b.textContent=this.text('remove','Remove');div.append(b)}container.append(div)}
 openList(){this.open('list','My list','','');this.renderList()}
 renderList(){const list=this.q('[data-is-saved-list]');list.replaceChildren();let n=0;for(const key of this.saved){const c=this.byKey.get(key);if(c){this.row(list,c.dataset.name,key,true);n++}}if(!n)list.textContent='Use the heart on any story to save it here.'}
 openCharacter(key){const c=this.byKey.get(key);if(!c)return;const d=c.dataset;if(d.profile){location.href=window.SensOnPreviewRoute?window.SensOnPreviewRoute(d.profile):d.profile;return}this.open('profile',d.character,this.text('meet_character','Meet the character'),d.avatar);this.q('[data-is-profile-summary]').textContent=this.text('discover_stories','Discover stories featuring __NAME__.').replace('__NAME__',d.character);const list=this.q('[data-is-profile-stories]');list.replaceChildren();this.cards.filter(x=>x.dataset.character===d.character).forEach(x=>this.row(list,x.dataset.name,x.dataset.key,false));}
});
}
