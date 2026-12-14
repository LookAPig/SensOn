if (!customElements.get('senson-region')) {
      customElements.define('senson-region', class extends HTMLElement {
        connectedCallback() {
          if (this.ownerDocument.readyState === 'loading') {
            this.ownerDocument.addEventListener('DOMContentLoaded', () => this.initializeRegion(), { once: true });
          } else {
            setTimeout(() => this.initializeRegion(), 0);
          }
        }
        initializeRegion() {
          if (this.initialized) return;
          const form = this.querySelector('form');
          const country = this.querySelector('[data-region-country]');
          const language = this.querySelector('[data-region-language]');

          const trigger = this.querySelector('.senson-region__trigger');
          if (!form || !country || !language || !trigger) return;
          this.initialized = true;
          const pickers = [];
          const closePickers = () => pickers.forEach(p => p.close());
          const syncPickers = () => pickers.forEach(p => p.sync());
          [country, language].forEach(select => {
            const wrap = select.parentElement;
            const label = form.querySelector('label[for="' + select.id + '"]');
            const button = document.createElement('button');
            button.type = 'button'; button.className = 'senson-region__choice';
            button.id = select.id + '-choice'; button.setAttribute('role','combobox');
            button.setAttribute('aria-label',label?.textContent || select.name);
            button.setAttribute('aria-haspopup','listbox'); button.setAttribute('aria-expanded','false');
            const value = document.createElement('span'); value.className = 'senson-region__choice-value'; value.textContent = label?.textContent || select.name; button.append(value);
            const list = document.createElement('div'); list.className = 'senson-region__options'; list.id = select.id + '-options'; list.setAttribute('role','listbox'); list.setAttribute('aria-label',label?.textContent || select.name); list.hidden = true;
            button.setAttribute('aria-controls',list.id);
            if(label) label.htmlFor = button.id;
            select.setAttribute('aria-hidden','true'); select.tabIndex = -1;
            const options = Array.from(select.options); let active = select.selectedIndex; let search = ''; let searchTime = 0;
            const close = () => { list.hidden = true; button.setAttribute('aria-expanded','false'); button.removeAttribute('aria-activedescendant'); };
            const sync = () => { Array.from(list.children).forEach((row,i) => row.setAttribute('aria-selected',String(i === select.selectedIndex))); };
            const highlight = () => { Array.from(list.children).forEach((row,i) => row.classList.toggle('is-active',i === active)); const row = list.children[active]; if(row){button.setAttribute('aria-activedescendant',row.id);list.scrollTop = Math.max(0,row.offsetTop - list.clientHeight / 2 + row.offsetHeight / 2);} };
            const open = () => { closePickers(); active = select.selectedIndex; list.hidden = false; button.setAttribute('aria-expanded','true'); const panelRect = this.querySelector('.senson-region-panel').getBoundingClientRect(); const width = list.getBoundingClientRect().width; list.classList.toggle('opens-left',panelRect.right + width > innerWidth - 12 && panelRect.left >= width + 12); const limit = matchMedia('(max-width:699px)').matches ? 216 : 224; const available = this.classList.contains('senson-region--above') ? panelRect.bottom - 12 : innerHeight - panelRect.top - 12; list.style.maxHeight = Math.max(36,Math.min(limit,available)) + 'px'; highlight(); };
            const choose = i => { if(i === select.selectedIndex){close();button.focus({preventScroll:true});return;} select.selectedIndex = i; select.dispatchEvent(new Event('change',{bubbles:true})); sync(); close(); submitSelection(); };
            options.forEach((option,i) => { const row = document.createElement('button'); row.type = 'button'; row.className = 'senson-region__option'; row.id = list.id + '-' + i; row.tabIndex = -1; row.setAttribute('role','option'); row.setAttribute('aria-selected',String(option.selected)); const text = document.createElement('span'); text.className = 'senson-region__option-label'; text.textContent = option.textContent; row.append(text); const check = document.createElementNS('http://www.w3.org/2000/svg','svg'); check.setAttribute('class','senson-region__option-check'); check.setAttribute('viewBox','0 0 12 12'); check.setAttribute('aria-hidden','true'); check.innerHTML = '<path d="m2 6 2.5 2.5L10 3" fill="none" stroke="currentColor" stroke-width="1.4"/>'; row.append(check); row.addEventListener('click',event => {event.preventDefault();event.stopPropagation();choose(i);}); list.append(row); });
            list.addEventListener('mousedown',event => event.preventDefault());
            wrap.addEventListener('pointerenter',() => {if(matchMedia('(hover:hover) and (pointer:fine)').matches)open();});
            button.addEventListener('click',event => {event.preventDefault();event.stopPropagation();if(matchMedia('(hover:hover) and (pointer:fine)').matches)open();else list.hidden ? open() : close();});
            button.addEventListener('keydown',event => { const key = event.key; if(key === 'Tab'){close();return;} if(key === 'Escape' && !list.hidden){event.preventDefault();event.stopPropagation();close();return;} if(['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(key)){event.preventDefault();event.stopPropagation();if(list.hidden){open();return;}if(key === 'Enter' || key === ' '){choose(active);return;}active = key === 'Home' ? 0 : key === 'End' ? options.length - 1 : (active + (key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;highlight();}else if(key.length === 1 && !event.ctrlKey && !event.metaKey){event.preventDefault();const now = Date.now();search = now - searchTime > 700 ? key : search + key;searchTime = now;const i = options.findIndex(option => option.textContent.toLocaleLowerCase().startsWith(search.toLocaleLowerCase()));if(i >= 0){if(list.hidden)open();active = i;highlight();}} });
            select.addEventListener('change',sync); wrap.append(button,list); wrap.classList.add('is-enhanced'); pickers.push({close,sync}); sync();
          });

          country.addEventListener('change', () => {
            const preferred = {JP:'ja',KR:'ko',ES:'es',MX:'es',CL:'es'}[country.value] || 'en';
            language.value = Array.from(language.options).some(option => option.value === preferred) ? preferred : 'en';
            language.dispatchEvent(new Event('change',{bubbles:true}));
          });
          const panel = this.querySelector('.senson-region-panel');
          let leaveTimer;
          const close = () => { closePickers(); this.removeAttribute('data-region-open'); trigger.setAttribute('aria-expanded','false'); };
          const open = () => {
            clearTimeout(leaveTimer);
            if (!this.hasAttribute('data-region-open')) { form.reset(); syncPickers(); }
            this.setAttribute('data-region-open',''); trigger.setAttribute('aria-expanded','true');
            if (matchMedia('(max-width:699px)').matches && !this.classList.contains('senson-region--above')) {
              const rect = trigger.getBoundingClientRect();
              const viewportWidth = document.documentElement.clientWidth;
              const submenuWidth = Math.min(148,viewportWidth - 168);
              const left = Math.max(12,Math.min(rect.left,viewportWidth - panel.offsetWidth - submenuWidth - 12));
              const top = Math.max(8,Math.min(rect.bottom + 8,innerHeight - panel.offsetHeight - 12));
              this.style.setProperty('--senson-panel-left',left+'px');
              this.style.setProperty('--senson-panel-top',top+'px');
            }
          };
          this.addEventListener('pointerenter',() => { if(matchMedia('(min-width:700px) and (hover:hover) and (pointer:fine)').matches) open(); });
          this.addEventListener('pointerleave',() => { if(matchMedia('(min-width:700px) and (hover:hover) and (pointer:fine)').matches) leaveTimer=setTimeout(close,140); });
          trigger.addEventListener('click',(event) => { event.preventDefault(); event.stopPropagation(); if(matchMedia('(min-width:700px) and (hover:hover) and (pointer:fine)').matches) open(); else this.hasAttribute('data-region-open') ? close() : open(); });

          this.addEventListener('keydown',(event) => { if(event.key==='Escape'){close();trigger.focus({preventScroll:true});} });
          this.addEventListener('focusout',(event) => { if(event.relatedTarget && !this.contains(event.relatedTarget))close(); });
          document.addEventListener('pointerdown',(event) => { if(!this.contains(event.target))close(); });
          addEventListener('resize',close);
          let submitting = false;
          const submitSelection = () => {
            if (submitting || !form.reportValidity()) return;
            submitting = true;
            form.setAttribute('aria-busy','true');
            this.querySelectorAll('.senson-region__choice').forEach(button => button.disabled = true);
            form.submit();
          };
          form.addEventListener('submit',event => {event.preventDefault();event.stopPropagation();submitSelection();});
        }
      });
    }