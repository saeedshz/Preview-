(()=>{
 const form=document.querySelector('#order-form'),status=document.querySelector('#service-status'),result=document.querySelector('#order-result');
 const fields=document.querySelector('#order-fields'),review=document.querySelector('#order-review'),submit=document.querySelector('#submit-order');
 const say=(sv,en)=>document.documentElement.lang==='en'?en:sv;
 const inspirations=(new URLSearchParams(location.search).get('inspiration')||'').split(',').filter(x=>["wedding", "birthday", "graduation", "kids", "gallery05", "gallery06", "gallery07", "gallery08", "gallery09", "gallery10", "gallery11", "gallery12", "gallery13", "gallery14", "gallery15", "gallery16", "gallery17", "gallery18", "gallery19", "gallery20"].includes(x)).slice(0,3);
 const names={"wedding": ["Tårta med rosa rosor", "Cake with pink roses"], "birthday": ["Tårta med gulddetaljer", "Cake with gold details"], "graduation": ["Studenttårta med examenshatt", "Graduation cake with a cap"], "kids": ["Regnbågstårta med leksaksbuss", "Rainbow cake with a toy bus"], "gallery05": ["Tårta med luftballong", "Hot-air balloon cake"], "gallery06": ["Arsam – tårta med leksaksbilar", "Arsam toy-car cake"], "gallery07": ["Chokladtårta med bär och drip", "Chocolate drip cake with berries"], "gallery08": ["Tårta med bär och chokladdekor", "Cake with berry and chocolate decoration"], "gallery09": ["Trevåningstårta med citroner och rosor", "Three-tier cake with lemons and roses"], "gallery10": ["Blå studenttårta", "Blue graduation cake"], "gallery11": ["Tårta med vinröda rosor", "Cake with burgundy roses"], "gallery12": ["Hana – sjöjungfrutårta", "Hana mermaid cake"], "gallery13": ["Rosa macarons med gulddetaljer", "Pink macarons with gold details"], "gallery14": ["Tvåvåningstårta med banddekor", "Two-tier ribbon cake"], "gallery15": ["Tårta med gula och blå blommor", "Cake with yellow and blue flowers"], "gallery16": ["Tårta med vita blommor och initialer", "Cake with white flowers and initials"], "gallery17": ["Tvåvåningstårta i rosa och blått", "Pink and blue two-tier cake"], "gallery18": ["Lilly – rosa regnbågstårta", "Lilly pink rainbow cake"], "gallery19": ["Vit våningstårta med guldkors", "White tiered cake with a gold cross"], "gallery20": ["Blå figurtårta", "Blue character cake"]};
 document.querySelector('#chosen-designs').textContent=inspirations.length?say('Din inspiration: ','Your inspiration: ')+inspirations.map(x=>names[x][document.documentElement.lang==='en'?1:0]).join(', '):'';
 const date=form.elements.date;date.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
 let ready=false,busy=false,done=false,key=crypto.randomUUID(),payload;
 fetch('/api/orders').then(r=>r.json()).then(j=>{ready=j.available===true;submit.disabled=!ready;status.textContent=ready?say('Du kan skicka en förfrågan här.','You can send an enquiry here.'):say('Formuläret är inte öppet för inskick ännu. Kontakta order@sacake.se.','The form is not open for submissions yet. Contact order@sacake.se.');}).catch(()=>{status.textContent=say('Formuläret kunde inte ansluta. Kontakta order@sacake.se.','The form could not connect. Contact order@sacake.se.');});
 document.querySelector('#review-order').onclick=()=>{
  if(!form.reportValidity())return;
  const file=form.elements.reference.files[0];
  if(file&&(file.size>2*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type))){result.textContent=say('Välj en JPEG-, PNG- eller WebP-bild på högst 2 MB.','Choose a JPEG, PNG or WebP image up to 2 MB.');result.focus();return;}
  const values=Object.fromEntries(new FormData(form));delete values.reference;payload={...values,guests:Number(values.guests),privacy:values.privacy==='on',inspirations,lang:document.documentElement.lang};
  const summary=document.querySelector('#order-summary');summary.replaceChildren();
  for(const name of ['name','email','phone','occasion','date','guests','details']){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=form.elements[name].closest('label').querySelector('span')?.textContent||name;dd.textContent=String(values[name]);summary.append(dt,dd);}
  if(file){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=say('Referensbild','Reference image');dd.textContent=file.name;summary.append(dt,dd);}
  fields.hidden=true;review.hidden=false;review.querySelector('h2').tabIndex=-1;review.querySelector('h2').focus();
 };
 document.querySelector('#edit-order').onclick=()=>{fields.hidden=false;review.hidden=true;form.elements.name.focus();};
 form.onsubmit=async e=>{
  e.preventDefault();if(busy||done||!ready||!payload)return;busy=true;submit.disabled=true;document.querySelector('#edit-order').disabled=true;
  result.textContent=say('Skickar…','Sending…');
  try{
   const file=form.elements.reference.files[0];
   if(file){const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file);});payload.reference={name:file.name,type:file.type,base64};}
   const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify(payload)});const data=await response.json();
   if(!response.ok)throw new Error(data.code||'send_failed');done=true;
   result.textContent=say('Din förfrågan är registrerad. Referens: ','Your enquiry has been recorded. Reference: ')+data.id+(data.notification==='sent'?say('. E-posttjänsten har tagit emot vår avisering.','. Our email service has accepted the notification.'):say('. Aviseringen väntar på leverans.','. The notification is awaiting delivery.'));
  }catch(e){result.textContent=say('Vi kunde inte bekräfta inskicket. Försök igen med samma formulär eller kontakta order@sacake.se.','We could not confirm submission. Retry using this form or contact order@sacake.se.');submit.disabled=false;document.querySelector('#edit-order').disabled=false;}finally{busy=false;result.focus();}
 };
})();
