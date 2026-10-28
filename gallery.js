(()=>{
 const cards=[...document.querySelectorAll('.gallery-grid article[data-occasion]')];
 const say=(sv,en)=>document.documentElement.lang==='en'?en:sv;
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  let count=0;for(const c of cards){c.hidden=b.dataset.filter!=='all'&&c.dataset.occasion!==b.dataset.filter;if(!c.hidden)count++;}
  document.querySelector('#gallery-status').textContent=say(count+' exempel',count+' examples');
 }));
 const initialCategory=new URLSearchParams(location.search).get('category');
 if(initialCategory){const button=[...document.querySelectorAll('[data-filter]')].find(b=>b.dataset.filter===initialCategory);button?.click();}
 const dialog=document.createElement('dialog');dialog.className='sa-lightbox';
 dialog.innerHTML='<div class="sa-lightbox-inner"><button type="button" class="sa-lightbox-close" aria-label="Stäng / Close">×</button><button type="button" class="sa-lightbox-prev" aria-label="Föregående / Previous">‹</button><img alt=""><button type="button" class="sa-lightbox-next" aria-label="Nästa / Next">›</button><p class="sa-lightbox-caption"></p></div>';
 document.body.append(dialog);let active=0,focusBefore=null;
 const visible=()=>cards.filter(c=>!c.hidden);
 document.querySelectorAll('[data-theme-value]').forEach(b=>b.addEventListener('click',()=>{if(dialog.open)dialog.close()}));
 function show(i){const items=visible();if(!items.length)return;active=(i+items.length)%items.length;const card=items[active],img=card.querySelector('.glass-circle img');const full=dialog.querySelector('img');full.src=img.currentSrc||img.src;full.alt=img.alt;dialog.querySelector('.sa-lightbox-caption').textContent=card.querySelector('h2')?.textContent||'';}
 function open(card){focusBefore=document.activeElement;show(visible().indexOf(card));dialog.showModal();dialog.querySelector('.sa-lightbox-close').focus();}
 for(const card of cards){const frame=card.querySelector('.glass-circle');frame.addEventListener('click',()=>open(card));frame.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(card);}});}
 dialog.querySelector('.sa-lightbox-close').onclick=()=>dialog.close();dialog.querySelector('.sa-lightbox-prev').onclick=()=>show(active-1);dialog.querySelector('.sa-lightbox-next').onclick=()=>show(active+1);
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>focusBefore?.focus());
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(active-1)}if(e.key==='ArrowRight'){e.preventDefault();show(active+1)}});
})();
