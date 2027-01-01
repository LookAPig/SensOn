if (!customElements.get('interactive-story-library')) {
customElements.define('interactive-story-library', class extends HTMLElement {
 text(key,fallback){return window.SensOnText?.[key]||fallback}
 connectedCallback(){
  if(this.abort) return; this.abort=new AbortController(); const opt={signal:this.abort.signal};
  this.cards=[...this.querySelectorAll('[data-is-card]')];this.byKey=new Map(this.cards.map(c=>[c.dataset.key,c]));
  this.q=s=>this.querySelector(s);this.d=this.q('[data-is-dialog]');this.video=this.q('[data-is-player]');this.page=1;this.mood='all';this.pageSize=Number(this.dataset.pageSize)||12;this.storeKey='senson-interactive-story-list-v1';this.saved=new Set();
  try{this.saved=new Set(JSON.parse(localStorage.getItem(this.storeKey)||'[]'))}catch{}
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.matches('[data-is-preview]')&&(this.contains(b)||b.closest('[data-is-feature],.is-promo'))){this.openPreview(b.dataset.isPreview);return}
   if(b.matches('[data-is-character]')&&b.closest('.is-characters')){this.openCharacter(b.dataset.isCharacter);return} if(!this.contains(b))return;
   if(b.matches('[data-is-character]'))this.openCharacter(b.dataset.isCharacter);
   if(b.matches('[data-is-open-character]')&&this.current)this.openCharacter(this.current.dataset.key);
   if(b.matches('[data-is-filter]')){this.mood=b.dataset.isFilter;this.page=1;this.querySelectorAll('[data-is-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));this.render();return}
   if(b.matches("[data-is-slide]")){const grid=this.q(".grid");if(grid){const card=grid.querySelector("[data-is-card]:not([hidden])");const step=card?card.getBoundingClientRect().width+24:grid.clientWidth;grid.scrollBy({left:Number(b.dataset.isSlide)*step,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}return}
   if(b.matches('[data-is-page]')){this.page=Number(b.dataset.isPage);this.render();this.q('#explore-stories').scrollIntoView({block:'start'});}
   if(b.matches('[data-is-close]'))this.d.close();
   if(b.matches('[data-is-episode]')){this.selectEpisode(Number(b.dataset.isEpisode));return}
   if(b.matches('[data-is-next]')){this.selectEpisode(this.episodeIndex+1);return}
   if(b.matches('[data-is-remove]')){this.toggleSaved(b.dataset.isRemove);this.renderList()}
  },opt);
  this.d.addEventListener('close',()=>{this.stop();const trigger=this.trigger;if(trigger?.isConnected)trigger.focus()},opt);
  this.video.addEventListener('error',()=>{if(!this.video.getAttribute('src'))return;this.video.hidden=true;this.q('[data-is-video-notice]').hidden=false;this.q('[data-is-video-notice]').classList.remove('is-demo-play');this.q('[data-is-video-notice]').textContent=this.text('video_unavailable','Video unavailable');this.q('[data-is-video-poster]').hidden=false;this.q('[data-is-status]').textContent=this.text('video_unavailable','Video unavailable');this.q('[data-is-line]').hidden=false;this.q('[data-is-line]').textContent=this.current?.querySelector('[data-is-summary]')?.textContent||this.text('video_unavailable','Video unavailable')},opt);
  this.video.addEventListener('play',()=>document.querySelectorAll('video').forEach(v=>{if(v!==this.video)v.pause()}),opt);
  this.render();this.syncSaved();
  const savedKey=new URLSearchParams(location.search).get("saved_story");if(savedKey&&this.byKey.has(savedKey)&&this.q("#explore-stories"))this.openPreview(savedKey);
 }
 disconnectedCallback(){this.stop();this.abort?.abort();this.abort=null}
 syncSaved(){document.querySelectorAll('[data-is-save]').forEach(b=>{if(this.byKey.has(b.dataset.isSave))b.setAttribute('aria-pressed',String(this.saved.has(b.dataset.isSave)))})}
 toggleSaved(key){if(!this.byKey.has(key))return;this.saved.has(key)?this.saved.delete(key):this.saved.add(key);try{localStorage.setItem(this.storeKey,JSON.stringify([...this.saved]))}catch{}this.syncSaved()}
 render(){if(!this.q('[data-is-pages]'))return;const matching=this.cards.filter(c=>this.mood==='all'||this.mood===c.dataset.mood);const pages=Math.max(1,Math.ceil(matching.length/this.pageSize));this.page=Math.min(this.page,pages);this.cards.forEach(c=>c.hidden=true);matching.slice((this.page-1)*this.pageSize,this.page*this.pageSize).forEach(c=>c.hidden=false);
 const slider=this.q("[data-is-slider]");if(slider)slider.hidden=Math.min(this.pageSize,matching.length-(this.page-1)*this.pageSize)<=3;const grid=this.q(".grid");if(grid)grid.scrollLeft=0;
 const nav=this.q('[data-is-pages]');nav.hidden=pages<=1;nav.replaceChildren();const pageBtn=(label,p,disabled=false,current=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.isPage=p;b.disabled=disabled;if(current)b.setAttribute('aria-current','page');nav.append(b)};pageBtn('‹',this.page-1,this.page===1);for(let i=1;i<=pages;i++)pageBtn(i,i,false,i===this.page);pageBtn('›',this.page+1,this.page===pages);this.q('[data-is-empty]').hidden=matching.length>0;this.q('[data-is-announcer]').textContent=this.text('stories_count','__COUNT__ stories').replace('__COUNT__',matching.length);}
 open(mode,title,meta,cover){this.stop();this.video.hidden=true;this.d.classList.toggle('short-drama-dialog',mode==='preview');if(!this.d.open)this.trigger=document.activeElement;this.q('[data-is-preview-panel]').hidden=mode!=='preview';this.q('[data-is-list-panel]').hidden=mode!=='list';this.q('[data-is-profile-panel]').hidden=mode!=='profile';this.q('[data-is-title]').textContent=title;this.q('[data-is-meta]').textContent=meta;const img=this.q('[data-is-cover]');img.hidden=!cover;if(cover)img.src=cover;else img.removeAttribute('src');if(!this.d.open)this.d.showModal();}
 openPreview(key){
  const c=this.byKey.get(key);if(!c)return;const d=c.dataset;
  this.open('preview',d.name,d.genre,matchMedia('(max-width:749px)').matches&&d.mobileCover?d.mobileCover:d.cover);
  this.current=c;
  const episodeName=n=>this.text('episode_generic','Episode __NUMBER__').replace('__NUMBER__',String(n));
  this.episodes=[{title:d.ep1Title||episodeName(1),excerpt:d.excerpt,video:d.video,duration:d.duration,cover:d.ep1Cover,summary:d.ep1Summary,locked:false}];
  if(d.key!=='opening-line'){
   this.episodes.push({title:d.ep2Title||episodeName(2),excerpt:d.ep2Excerpt,video:d.ep2Video,duration:d.ep2Duration,cover:d.ep2Cover,summary:d.ep2Summary,locked:false},{title:d.ep3Title||episodeName(3),excerpt:d.ep3Excerpt,video:d.ep3Video,duration:d.ep3Duration,cover:d.ep3Cover,summary:d.ep3Summary,locked:!d.ep3Video,link:d.ep3Link});
  }
  const list=this.q('[data-is-episode-list]');list.hidden=this.episodes.length<2;list.replaceChildren();
  if(this.episodes.length>1)this.episodes.forEach((ep,i)=>{
   const btn=document.createElement('button');btn.type='button';btn.dataset.isEpisode=String(i);btn.setAttribute('aria-pressed','false');
   const number=document.createElement('span');number.className='is-episode-number';number.textContent=String(i+1).padStart(2,'0');
   const title=document.createElement('span');title.className='is-episode-title';title.textContent=ep.title;
   const state=document.createElement('span');state.className='is-episode-state';state.textContent=ep.locked?'🔒 '+this.text('episode_locked','Locked'):this.text('free_preview','Free preview');
   btn.append(number,title,state);list.append(btn);
  });
  const continuation=!!d.ep3Video&&!!d.ep3Link&&this.episodes.length===3;list.classList.toggle('has-continuation',continuation);if(continuation){const a=document.createElement('a');a.href=d.ep3Link;a.className='is-episode-continuation';const number=document.createElement('span');number.className='is-episode-number';number.textContent='04';const title=document.createElement('span');title.className='is-episode-title';title.textContent=this.text('continuation_title','The Story Continues');const sub=document.createElement('span');sub.className='is-episode-subtitle';sub.textContent=this.text('continuation_summary','Unlock the full story on SensOn.');const state=document.createElement('span');state.className='is-episode-state';state.textContent='🔒 '+this.text('episode_locked','Locked');a.append(number,title,sub,state);list.append(a)}
  const character=this.q('[data-is-open-character]');character.hidden=!d.character;
  this.q('[data-is-character-name]').textContent=d.character?this.text('meet','Meet __NAME__').replace('__NAME__',d.character):'';
  const avatar=this.q('[data-is-avatar]');avatar.hidden=!d.avatar;if(d.avatar)avatar.src=d.avatar;else avatar.removeAttribute('src');
  this.selectEpisode(0);
 }
 selectEpisode(i){
  const ep=this.episodes?.[i];if(!ep||!this.current)return;
  this.stop();const d=this.current.dataset;
  this.episodeIndex=i;this.episodeLocked=!!ep.locked;
  const episodeLabel=document.documentElement.lang.startsWith("en")?"Ep. "+(i+1):this.text("episode_generic","Episode __NUMBER__").replace("__NUMBER__",String(i+1));this.q("[data-is-title]").textContent=d.key==="opening-line"?d.name:d.name+" · "+episodeLabel;
  this.querySelectorAll('[data-is-episode]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.isEpisode)===i)));
  this.video.pause();this.video.removeAttribute('src');
  this.lines=ep.locked?[]:(ep.excerpt||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const playable=!ep.locked&&!!ep.video;
  this.video.hidden=!playable;const cover=ep.cover||d.mobileCover||d.cover;const poster=this.q('[data-is-video-poster]');poster.hidden=playable||!cover;if(cover)poster.src=cover;else poster.removeAttribute('src');const notice=this.q('[data-is-video-notice]');notice.hidden=playable;notice.textContent=ep.locked?'🔒 '+this.text('episode_locked','Locked'):'';notice.classList.toggle('is-demo-play',!ep.locked&&!playable);
  if(playable){this.video.poster=cover;this.video.src=ep.video}
  this.video.load();
  this.q('[data-is-details]').hidden=ep.locked||!this.lines.length;this.q('[data-is-details]').open=false;
  this.q('[data-is-transcript]').textContent=this.lines.join('\n');
  this.q('[data-is-status]').textContent=ep.locked?this.text('episode_locked','Locked'):this.text('video_preview','Free video preview');
  this.q('[data-is-line]').hidden=playable&&!ep.summary;
  this.q('[data-is-line]').textContent=ep.locked?this.text('register_continue','Create an account to continue this story in SensOn.'):ep.summary||this.current.querySelector('[data-is-summary]')?.textContent||this.lines[0]||'';
  const a=this.q('[data-is-continue]');
  const next=this.q("[data-is-next]");next.hidden=ep.locked||!this.episodes[i+1];next.textContent=this.episodes[i+1]?.locked?next.dataset.unlockLabel:next.dataset.nextLabel;a.classList.toggle("button--outline",!next.hidden);
  a.href=ep.locked?(ep.link||d.continue||'https://app.senson.ai/?utm_source=Shopify&utm_medium=web&utm_campaign=web_introduction'):(d.storyLink||d.continue||'https://app.senson.ai/?utm_source=Shopify&utm_medium=web&utm_campaign=web_introduction');
  a.textContent=ep.locked?this.text('unlock_episode_three','Unlock Episode 3'):d.storyLink?this.text('explore_story','Explore the story'):d.continue?this.text('continue_story','Continue the story'):this.text('open_senson','Open SensOn');
  if(!next.hidden){a.textContent=this.text('open_senson','Open SensOn');a.href='https://app.senson.ai/?utm_source=Shopify&utm_medium=web&utm_campaign=web_introduction'}
  const finale=!ep.locked&&!!ep.video&&i===this.episodes.length-1&&!!ep.link;if(finale){a.href=ep.link;a.textContent=this.text('continue_story','Continue the story')}
  const finaleMessage=this.q('[data-is-finale]');if(finaleMessage)finaleMessage.hidden=!finale;
 }
 stop(){this.video?.pause();}
 row(container,name,key,remove){const div=document.createElement('div');div.className='is-list-row';const btn=document.createElement('button');btn.type='button';btn.dataset.isPreview=key;btn.textContent=name;div.append(btn);if(remove){const b=document.createElement('button');b.type='button';b.dataset.isRemove=key;b.textContent=this.text('remove','Remove');div.append(b)}container.append(div)}
 openList(){this.open('list','My list','','');this.renderList()}
 renderList(){const list=this.q('[data-is-saved-list]');list.replaceChildren();let n=0;for(const key of this.saved){const c=this.byKey.get(key);if(c){this.row(list,c.dataset.name,key,true);n++}}if(!n)list.textContent='Use the heart on any story to save it here.'}
 openCharacter(key){const c=this.byKey.get(key);if(!c)return;const d=c.dataset;if(d.profile){location.href=window.SensOnPreviewRoute?window.SensOnPreviewRoute(d.profile):d.profile;return}this.open('profile',d.character,this.text('meet_character','Meet the character'),d.avatar);this.q('[data-is-profile-summary]').textContent=this.text('discover_stories','Discover stories featuring __NAME__.').replace('__NAME__',d.character);const list=this.q('[data-is-profile-stories]');list.replaceChildren();this.cards.filter(x=>x.dataset.character===d.character).forEach(x=>this.row(list,x.dataset.name,x.dataset.key,false));}
});
}
