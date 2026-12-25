(function(){
  if(window.SensOnMyList)return;
  const text=(k,f)=>window.SensOnText?.[k]||f;
  const C='senson-character-list-v1',S='senson-interactive-story-list-v1',M='senson-story-list-details-v1';
  const read=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key));return v&&typeof v===typeof fallback&&Array.isArray(v)===Array.isArray(fallback)?v:fallback}catch{return fallback}};
  let memory={};
  const get=(k,d)=>Object.prototype.hasOwnProperty.call(memory,k)?memory[k]:read(k,d);
  const write=(k,v)=>{memory[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  let dialog,tab='characters',trigger;
  const root=()=>document.querySelector('[data-senson-list-root]')?.dataset.sensonListRoot||'/pages/interactive-stories';
  const safeUrl=url=>{if(!url)return '';try{const u=new URL(window.SensOnPreviewRoute?window.SensOnPreviewRoute(url):url,location.origin);return /^https?:$/.test(u.protocol)&&(u.origin===location.origin||u.hostname==='app.senson.ai')?u.href:''}catch{return ''}};
  const storyCard=key=>[...document.querySelectorAll('[data-is-card]')].find(el=>el.dataset.key===key);
  const storyInfo=key=>{const c=storyCard(key);return c?{name:c.dataset.name,cover:c.dataset.cover}:get(M,{})[key]||{name:key.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}};
  function sync(){
    const chars=get(C,[]),stories=get(S,[]);
    document.querySelectorAll('[data-senson-character-save]').forEach(b=>{const yes=chars.some(x=>x.handle===b.dataset.sensonCharacterSave);b.setAttribute('aria-pressed',String(yes));b.setAttribute('aria-label',(yes?text('remove','Remove'):text('save','Save'))+' '+(b.dataset.name||'character'));b.textContent=yes?'♥':'♡'});
    document.querySelectorAll('[data-is-save]').forEach(b=>b.setAttribute('aria-pressed',String(stories.includes(b.dataset.isSave))));
    if(dialog?.open)draw();
  }
  function draw(){
    const list=dialog.querySelector('[data-list-items]');list.replaceChildren();
    dialog.querySelectorAll('[data-list-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.listTab===tab)));
    const items=tab==='characters'?get(C,[]).map(x=>({id:x.handle,name:x.name,url:x.url,cover:x.cover})):get(S,[]).map(key=>({id:key,...storyInfo(key)}));
    if(!items.length){const p=document.createElement('p');p.className='senson-list-empty';p.textContent=tab==='characters'?text('empty_characters','No characters saved yet.'):text('empty_stories','No stories saved yet.');list.append(p);return}
    for(const item of items){
      if(!item.id)continue;
      const row=document.createElement('div');row.className='senson-list-row';
      const url=tab==='characters'?item.url:root()+'?saved_story='+encodeURIComponent(item.id)+'#explore-stories';
      const href=safeUrl(url||'');const name=document.createElement(href?'a':'span');name.className='senson-list-name';name.textContent=item.name||item.id;if(href)name.href=href;
      if(tab==='stories'&&storyCard(item.id))name.addEventListener('click',e=>{e.preventDefault();const card=storyCard(item.id);dialog.close();const button=card?.querySelector('[data-is-preview]');if(button)button.click()});
      if(item.cover){const img=document.createElement('img');img.alt='';img.loading='lazy';img.src=item.cover;row.append(img)}
      const remove=document.createElement('button');remove.type='button';remove.textContent=text('remove','Remove');remove.setAttribute('aria-label',text('remove','Remove')+' '+(item.name||item.id));remove.addEventListener('click',()=>{if(tab==='characters')write(C,get(C,[]).filter(x=>x.handle!==item.id));else write(S,get(S,[]).filter(x=>x!==item.id));sync()});
      row.append(name,remove);list.append(row)
    }
  }
  function open(which,button){
    if(!dialog){dialog=document.createElement('dialog');dialog.className='senson-my-list';dialog.setAttribute('aria-label',text('my_list','My list'));dialog.innerHTML='<button type="button" class="senson-list-close" aria-label="Close">×</button><h2>My list</h2><div class="senson-list-tabs" role="group" aria-label="Saved content"><button type="button" data-list-tab="characters">Characters</button><button type="button" data-list-tab="stories">Stories</button></div><p class="senson-list-note">Saved on this browser.</p><div data-list-items></div>';dialog.querySelector('h2').textContent=text('my_list','My list');dialog.querySelector('[data-list-tab="characters"]').textContent=text('characters','Characters');dialog.querySelector('[data-list-tab="stories"]').textContent=text('stories','Stories');dialog.querySelector('.senson-list-note').textContent=text('saved_browser','Saved on this browser.');dialog.querySelector('.senson-list-close').setAttribute('aria-label',text('close','Close'));dialog.querySelector('.senson-list-tabs').setAttribute('aria-label',text('saved_content','Saved content'));document.body.append(dialog);dialog.querySelector('.senson-list-close').addEventListener('click',()=>dialog.close());dialog.querySelectorAll('[data-list-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.listTab;draw()}));dialog.addEventListener('close',()=>{if(trigger?.isConnected)trigger.focus()})}
    trigger=button;tab=which==='stories'?'stories':'characters';draw();if(!dialog.open)dialog.showModal()
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-senson-list')){open(b.dataset.sensonList,b);return}
    if(b.hasAttribute('data-senson-character-save')){
      const id=b.dataset.sensonCharacterSave;if(!id)return;
      const old=get(C,[]),exists=old.some(x=>x.handle===id);
      write(C,exists?old.filter(x=>x.handle!==id):[...old,{handle:id,name:b.dataset.name,url:b.dataset.url,cover:b.dataset.cover}]);sync();return
    }
    if(b.hasAttribute('data-is-save')){
      const key=b.dataset.isSave;if(!key)return;
      const old=get(S,[]),exists=old.includes(key);
      const details=get(M,{});if(!exists){details[key]=storyInfo(key);write(M,details)}
      write(S,exists?old.filter(x=>x!==key):[...old,key]);sync();
    }
  });
  window.addEventListener('storage',e=>{if([C,S,M].includes(e.key)){delete memory[e.key];sync()}});
  window.SensOnMyList={sync};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});else sync();
  document.addEventListener('shopify:section:load',sync);
})();
