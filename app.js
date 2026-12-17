/* RAJSTHAN SELF DRIVE CAR RENTAL Jaipur — shared script for every page */
{
document.documentElement.classList.add('html-js');
const B=document.body.dataset.base||'', PAGE=document.body.dataset.page||'';
const OWNER='919079190974', OWNER_TXT='90791 90974', BRAND='RAJSTHAN SELF DRIVE CAR RENTAL';
/* SMS gateway: put your own backend URL here (e.g. a small server using MSG91 / Fast2SMS).
   The page POSTs {to, message, owner, ownerMessage}; your server sends the SMS. Never put an SMS API key in this file. */
const SMS_ENDPOINT='';
/* RATE LIST (from the RAJSTHAN poster). Every self-drive car has one 12 hrs price and one 24 hrs price:
   pl.h = 12 hrs price, pl.d = 24 hrs price.  hr = price per hour (Willy Jeep, with driver only). */
const PLEN={d:'24 hrs',h:'12 hrs'};
/* plan: 'h' (12 hrs) or 'd' (24 hrs) · hours: booking length · dr: with driver */
const quote=(c,plan,hours,dr)=>{
 if(c.hr){const n=Math.max(1,Math.ceil(hours-1e-6));return{m:'hr',price:c.hr,n,rent:c.hr*n,total:c.hr*n,name:'Per hour · with driver',unit:'hour',dr:true}}
 const m=plan==='h'?'h':'d',price=c.pl[m],unit=m==='d'?24:12,n=Math.max(1,Math.ceil(hours/unit-1e-6));
 return{m,price,n,rent:price*n,total:price*n,name:`${PLEN[m]} plan`,unit:PLEN[m],dr:!!dr}};
const CARS=[
 {id:'maruti-swift',n:'Maruti Swift',cat:'Hatchback',seats:5,bags:2,fuel:'Petrol',tr:'Manual',pl:{h:1700,d:2800},tag:'Budget pick',d:'Maruti Suzuki Swift — peppy, easy to park and light on fuel. The smart pick for Jaipur city drives, airport and station runs, and quick outstation trips.',f:['Air conditioning','Power steering','Power windows','Music system','Dual airbags','ABS with EBD']},
 {id:'maruti-baleno',n:'Maruti Baleno',cat:'Hatchback',seats:5,bags:3,fuel:'Petrol',tr:'Manual',pl:{h:1800,d:2800},tag:'Premium hatchback',d:'Maruti Suzuki Baleno — a roomy premium hatchback with a big boot and a smooth, easy drive. Perfect for city travel, family outings and weekend trips.',f:['Air conditioning','Power steering','Power windows','Touchscreen music system','Airbags','ABS with EBD']},
 {id:'maruti-fronx',n:'Maruti Fronx CNG',cat:'SUV',seats:5,bags:2,fuel:'CNG + Petrol',tr:'Manual',pl:{h:1800,d:3000},tag:'CNG · low running cost',d:'Maruti Suzuki Fronx CNG — a stylish compact SUV that runs on CNG and petrol, so it is easy on your pocket. Great for Jaipur city drives, family outings and outstation trips.',f:['CNG + Petrol','Air conditioning','Power steering','Touchscreen music system','Airbags','ABS with EBD']},
 {id:'mahindra-thar',n:'Mahindra Thar',cat:'Off-road',seats:4,bags:1,fuel:'Diesel',tr:'Manual',pl:{h:3000,d:5000},tag:'Adventure',d:'Mahindra Thar — the icon of adventure. Perfect for Nahargarh drives, desert roads, weekend trips and photo stops around the Pink City.',f:['Rugged off-road build','High ground clearance','Air conditioning','Music system','Dual airbags','ABS with EBD']},
 {id:'mahindra-thar-roxx',n:'Mahindra Thar Roxx',cat:'Off-road',seats:5,bags:2,fuel:'Diesel',tr:'Manual',pl:{h:4500,d:7000},tag:'5-door Thar',d:'Mahindra Thar Roxx — the 5-door Thar with more space and comfort, and the same go-anywhere attitude. Great for family adventures and long road trips.',f:['5 doors · 5 seats','High ground clearance','Air conditioning','Touchscreen infotainment','Airbags','ABS with EBD']},
 {id:'mahindra-scorpio-classic',n:'Mahindra Scorpio Classic',cat:'SUV',seats:7,bags:2,fuel:'Diesel',tr:'Manual',pl:{h:4000,d:6000},tag:'7 seater',d:'Mahindra Scorpio Classic — the tough, trusted 7-seater. Big, comfortable and made for family trips, weddings and long Rajasthan highways.',f:['7 seats','Air conditioning','Power steering','Music system','Dual airbags','ABS with EBD']},
 {id:'mahindra-scorpio-n',n:'Mahindra Scorpio N',cat:'SUV',seats:7,bags:2,fuel:'Diesel',tr:'Manual',pl:{h:4500,d:7000},tag:'Bold & premium',d:'Mahindra Scorpio N — big, bold and powerful, with seven seats and a premium cabin. Made for highways, weddings and family road trips.',f:['7 seats','Air conditioning','Touchscreen infotainment','Airbags','ABS with EBD','Rear AC vents']},
 {id:'willy-jeep',n:'Willy Jeep',cat:'With driver',seats:4,bags:1,fuel:'Diesel',tr:'Manual',hr:1000,tag:'With driver only',d:'Classic open Willy Jeep, driven by our own driver — an old-school royal ride for Jaipur sightseeing, photo shoots, wedding entries and fun outings.',f:['Driver included','Classic open-top jeep','Great for photo shoots','Wedding & baraat entries','Jaipur sightseeing','Billed per hour']},
];
const CATS=['All','Hatchback','SUV','Off-road','With driver'];
const minD=c=>c.hr?c.hr:c.pl.d, priceTxt=c=>c.hr?`${inr(c.hr)}/hour`:`${inr(c.pl.d)}/24 hrs`;
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const byId=id=>CARS.find(c=>c.id===id);
const WM={
 'maruti-swift':['Suzuki SWIFT HYBRID MZ 2WD (5AA-ZCEDS-VBZB-ZN).jpg'],
 'maruti-baleno':['2022 Maruti Suzuki Baleno Alpha (India) front view.jpg','2022 Maruti Suzuki Baleno Alpha (India) rear view.jpg'],
 'mahindra-thar':['Mahindra Thar Photoshoot At Perupalem Beach (West Godavari District,AP,India ) Djdavid.jpg','Mahindra Thar SUV in "Red Rage" color at Ashiana Brahmanda, East Singbhum India (Ank Kumar, Infosys limited) 03.jpg'],
 'mahindra-thar-roxx':['Mahindra Thar Photoshoot At Perupalem Beach (West Godavari District,AP,India ) Djdavid.jpg'],
 'mahindra-scorpio-n':['2024 Mahindra Scorpio Z8L front.jpg','2024 Mahindra Scorpio Z8L rear.jpg']
};
const wmName=f=>encodeURIComponent(f.replace(/ /g,'_'));
const wmURL=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+wmName(f)+'?width=960';
const wmPage=f=>'https://commons.wikimedia.org/wiki/File:'+wmName(f);
/* ---------- real photos ----------
   Order for every picture: 1) your own file in images/ (cars: images/<car-id>.jpg, places: images/places/<place-id>.jpg)
   2) the lead photo of the matching Wikipedia article (free licence, credited on credits.html)  3) extra Wikimedia Commons photos.
   If none can load (e.g. offline), a plain coloured box with the name is shown. */
const WIKI={'maruti-swift':'Suzuki Swift','maruti-baleno':'Suzuki Baleno (2015)','maruti-fronx':'Suzuki Fronx','mahindra-thar':'Mahindra Thar','mahindra-thar-roxx':'Mahindra Thar Roxx','mahindra-scorpio-classic':'Mahindra Scorpio','mahindra-scorpio-n':'Mahindra Scorpio N','willy-jeep':'Willys MB'};
const PLACES={jaipur:'Jaipur','amer':'Amer Fort','old-city':'Hawa Mahal','nahargarh':'Nahargarh Fort','khatu-shyam':'Khatu Shyam Temple','pushkar':'Pushkar Lake','ranthambore':'Ranthambore National Park','salasar':'Salasar Balaji Temple','agra':'Taj Mahal','delhi':'India Gate','chittorgarh':'Chittor Fort','jodhpur':'Mehrangarh','udaipur':'Lake Pichola','mount-abu':'Nakki Lake','jaisalmer':'Jaisalmer Fort','city-palace':'City Palace, Jaipur','desert':'Thar Desert'};
const keyTitle=k=>{const [t,id]=k.split(':');return t==='car'?WIKI[id]:PLACES[id]};
function probe(u){return new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth>40);im.onerror=()=>r(false);im.src=u})}
async function wikiLoad(){
 const titles=[...new Set([...Object.values(WIKI),...Object.values(PLACES)])];
 const cache=store.get('rajsthan-self-drive-car-rental_wiki_v1',null);
 if(cache&&Date.now()-cache.t<3*864e5&&titles.every(t=>t in cache.m))return cache.m;
 const m={};let ok=false;
 for(let i=0;i<titles.length;i+=45){const part=titles.slice(i,i+45);
  try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=1100&pilimit=50&titles='+encodeURIComponent(part.join('|')));
   const j=await r.json(),q=j.query||{},fwd={},byT={};ok=true;
   (q.normalized||[]).forEach(n=>fwd[n.from]=n.to);(q.redirects||[]).forEach(n=>fwd[n.from]=n.to);
   Object.values(q.pages||{}).forEach(p=>{if(p.thumbnail)byT[p.title]={s:p.thumbnail.source,f:p.pageimage}});
   part.forEach(t=>{let x=t,g=0;while(fwd[x]&&g++<4)x=fwd[x];m[t]=byT[x]||null});
  }catch(e){}
 }
 if(ok)store.set('rajsthan-self-drive-car-rental_wiki_v1',{t:Date.now(),m});
 return m;
}
let WP=null;const RES={};
function resolve(k){
 if(RES[k])return RES[k];
 return RES[k]=(async()=>{
  const [t,id]=k.split(':');
  const local=`${B}images/${t==='car'?'':'places/'}${id}.jpg`;
  if(await probe(local))return{s:local};
  WP=WP||wikiLoad();const m=await WP,w=m[keyTitle(k)];
  if(w&&await probe(w.s))return w;
  if(t==='car')for(const f of (WM[id]||[])){const u=wmURL(f);if(await probe(u))return{s:u,f}}
  return null})();
}
const ph=(k,label,cls)=>`<div class="pimg ${cls||''}" data-photo="${k}" data-alt="${esc(label)}"><span>${esc(label)}</span></div>`;
function fill(root){(root||document).querySelectorAll('[data-photo]:not([data-f])').forEach(el=>{el.dataset.f=1;resolve(el.dataset.photo).then(r=>{if(!r)return;
 const im=new Image();im.alt=el.dataset.alt||'';im.decoding='async';im.onload=()=>{el.classList.add('has');im.classList.add('on')};im.src=r.s;el.appendChild(im)})})}
const fileLink=f=>'https://en.wikipedia.org/wiki/File:'+wmName(f);


/* ---------- car photo set (lead photo + more photos from the car's Wikipedia article) ---------- */
async function carPhotos(c){
 const out=[],seen=new Set(),add=p=>{const k=p.f?wmName(p.f).toLowerCase():p.s;if(seen.has(k))return;seen.add(k);out.push(p)};
 const r=await resolve('car:'+c.id);if(r)add(r);
 try{
  const u='https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&generator=images&gimlimit=80&prop=imageinfo&iiprop=url%7Csize%7Cmime&iiurlwidth=1200&titles='+encodeURIComponent(WIKI[c.id]);
  const j=await (await fetch(u)).json();
  Object.values((j.query||{}).pages||{}).filter(p=>p.imageinfo&&/jpe?g|png|webp/.test(p.imageinfo[0].mime||'')&&p.imageinfo[0].width>=640&&!/logo|icon|emblem|badge|map|flag|chart|diagram|crash|ncap|engine|wordmark|commons|wiki|signature|graph/i.test(p.title))
  .map(p=>{const f=p.title.replace(/^File:/,''),y=+((f.match(/(?:19|20)\d\d/)||[0])[0]);let sc=0;if(/india/i.test(f))sc+=3;if(y>=2020)sc+=2;else if(y>=2016)sc+=1;else if(y&&y<2012)sc-=3;if(/interior|dashboard|cabin|seats?\b|boot|trunk/i.test(f))sc-=1;if(/rear/i.test(f))sc-=.5;return{s:p.imageinfo[0].thumburl||p.imageinfo[0].url,f,sc}})
  .sort((a,b)=>b.sc-a.sc).forEach(p=>{if(out.length<5)add(p)});
 }catch(e){}
 for(const f of (WM[c.id]||[])){if(out.length>=5)break;const u=wmURL(f);if(seen.has(wmName(f).toLowerCase()))continue;if(await probe(u))add({s:u,f})}
 return out;
}
/* ---------- full-screen photo viewer ---------- */
function lightbox(list,start,alt){
 let lb=$('#lb');
 if(!lb){document.body.insertAdjacentHTML('beforeend',`<div id="lb" class="lb" role="dialog" aria-modal="true" aria-label="Car photos"><button class="lbx" aria-label="Close">×</button><button class="lbp" aria-label="Previous photo">‹</button><div class="lbs"></div><button class="lbn" aria-label="Next photo">›</button><div class="lbc"></div></div>`);lb=$('#lb');
  const s=lb.querySelector('.lbs'),upd=()=>{const i=Math.round(s.scrollLeft/s.clientWidth);lb.querySelector('.lbc').textContent=`${i+1} / ${s.children.length}`};
  const close=()=>{lb.classList.remove('on');document.body.style.overflow=''};
  s.addEventListener('scroll',upd,{passive:true});lb._upd=upd;
  lb.querySelector('.lbx').addEventListener('click',close);
  lb.querySelector('.lbp').addEventListener('click',()=>s.scrollBy({left:-s.clientWidth,behavior:'smooth'}));
  lb.querySelector('.lbn').addEventListener('click',()=>s.scrollBy({left:s.clientWidth,behavior:'smooth'}));
  lb.addEventListener('click',e=>{if(e.target.classList.contains('lbslide'))close()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')s.scrollBy({left:-s.clientWidth,behavior:'smooth'});if(e.key==='ArrowRight')s.scrollBy({left:s.clientWidth,behavior:'smooth'})});
 }
 const s=lb.querySelector('.lbs');s.innerHTML=list.map((p,i)=>`<div class="lbslide"><img src="${p.s}" alt="${esc(alt)} photo ${i+1}"></div>`).join('');
 lb.classList.toggle('one',list.length<2);lb.classList.add('on');document.body.style.overflow='hidden';
 requestAnimationFrame(()=>{s.scrollLeft=s.clientWidth*start;lb._upd();lb.querySelector('.lbx').focus()});
}

/* ---------- helpers ---------- */
const pad=n=>String(n).padStart(2,'0');
const dLocal=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dtLocal=d=>`${dLocal(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const fmt=d=>d.toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
let wish=store.get('rajsthan-self-drive-car-rental_wish',[]), bookings=store.get('rajsthan-self-drive-car-rental_bookings',[]);
function toast(t){const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)}
function badge(){const n=wish.length+bookings.length;$$('.wCount').forEach(e=>{e.textContent=n;e.classList.toggle('on',n>0)})}
const I={seat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',fuel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 22h12M15 10h2a2 2 0 0 1 2 2v6a2 2 0 0 0 4 0V9l-3-3"/><path d="M6 6h6v4H6z"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v10M18 7v5H6M12 12v5"/></svg>',heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5L20 7"/></svg>'};
const url=c=>`${B}cars/${c.id}.html`;
const WA_ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5l-.8-.3zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2z"/></svg>';
/* one-tap WhatsApp booking message for a car (customer → owner) */
function waCar(c,o){o=o||{};const L=[`🚗 *Car Booking — ${BRAND}*`,``,`Hello! I want to book this car:`,``,`🚘 Car: ${c.n} (${c.seats} seater${c.hr?', with driver':''})`,`💰 Rent: ${o.plan||(c.hr?inr(c.hr)+' per hour (with driver)':inr(c.pl.h)+' / 12 hrs · '+inr(c.pl.d)+' / 24 hrs')}`];
 if(o.from&&o.to)L.push(`📅 Dates: ${o.from} to ${o.to}${o.days?` (${o.days})`:''}`);else L.push(`📅 Dates: please share availability`);
 if(o.dr!==undefined)L.push(`🧑‍✈️ ${o.dr?'With driver':'Self-drive'}`);if(o.total)L.push(`💵 Estimated rent: ${inr(o.total)}`);
 L.push(``,`Please confirm. Thank you!`);return `https://wa.me/${OWNER}?text=${encodeURIComponent(L.join('\n'))}`}
function card(c){return `<article class="card rv">
 <div class="ph"><a href="${url(c)}" class="pl" aria-label="${c.n} details">${ph('car:'+c.id,c.n)}</a>
 <span class="tag">${c.tag}</span><span class="seatb">${I.seat}${c.seats} Seater</span>
 <button class="heart ${wish.includes(c.id)?'on':''}" data-w="${c.id}" aria-label="Save ${c.n}">${I.heart}</button></div>
 <div class="cb"><div><h3><a href="${url(c)}">${c.n}</a></h3><div class="cat">${c.seats} Seater · ${c.cat} · ${c.fuel}</div></div>
 <div class="specs"><span>${I.seat}${c.seats} seats</span><span>${I.fuel}${c.fuel}</span><span>${I.gear}${c.tr}</span></div>
 ${c.hr?`<div class="pr"><b>${inr(c.hr)}</b><small>/hour</small></div><div class="p12"><b>With driver only</b></div>`
 :`<div class="pr"><b>${inr(c.pl.d)}</b><small>/24 hrs</small></div><div class="p12">12 hrs: <b>${inr(c.pl.h)}</b></div>`}
 <div class="acts"><a class="btn bl" href="${url(c)}">Details</a><a class="btn bo" href="${B}booking.html#${c.id}">Book now</a><a class="btn bg wab" href="${waCar(c)}" aria-label="Book ${c.n} on WhatsApp" title="Book on WhatsApp">${WA_ICON}</a></div></div></article>`}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
function reveal(){$$('.rv:not(.in)').forEach(el=>io.observe(el))}

/* ---------- shared UI ---------- */
document.addEventListener('click',e=>{
 const w=e.target.closest('[data-w]');if(w){e.preventDefault();const id=w.dataset.w;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];store.set('rajsthan-self-drive-car-rental_wish',wish);$$(`[data-w="${id}"]`).forEach(b=>b.classList.toggle('on',wish.includes(id)));toast(wish.includes(id)?'Saved to your list ♥':'Removed from saved');badge();if(PAGE==='saved')savedPage()}
 if(e.target.closest('[data-menu]')){$('#drawer').classList.add('on');document.body.style.overflow='hidden'}
 if(e.target.closest('[data-close]')){$('#drawer').classList.remove('on');document.body.style.overflow=''}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#drawer')){$('#drawer').classList.remove('on');document.body.style.overflow=''}});
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
const mqIn=$('#mqIn');if(mqIn){const m=['Self drive · Outstation · Local','Well maintained cars','Open 24 hours','Clean & fuel efficient','Thar · Thar Roxx · Scorpio N','Self drive & taxi available','Willy Jeep with driver','Easy booking'];mqIn.innerHTML=[...m,...m].map(t=>`<span>${t}</span>`).join('')}
$$('[data-cars]').forEach(el=>{el.innerHTML=el.dataset.cars.split(',').map(id=>byId(id)).filter(Boolean).map(card).join('')});
badge();

/* ---------- auto slider ---------- */
$$('.slider').forEach(sl=>{
 const tr=sl.querySelector('.slides'),n=tr.children.length,dots=sl.querySelector('.sdots');let i=0,hold=false;
 dots.innerHTML=Array.from({length:n},(_,j)=>`<button aria-label="Slide ${j+1}" class="${j?'':'on'}" data-s="${j}"></button>`).join('');
 const go=j=>{i=(j+n)%n;tr.scrollTo({left:tr.clientWidth*i,behavior:'smooth'})};
 const syncS=()=>{i=Math.round(tr.scrollLeft/tr.clientWidth);dots.querySelectorAll('button').forEach((d,j)=>d.classList.toggle('on',j===i));[...tr.children].forEach((s,j)=>s.classList.toggle('cur',j===i))};
 tr.addEventListener('scroll',syncS,{passive:true});syncS();
 dots.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(+b.dataset.s)});
 sl.querySelector('.sprev').addEventListener('click',()=>go(i-1));sl.querySelector('.snext').addEventListener('click',()=>go(i+1));
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
 ['mouseenter','touchstart','focusin'].forEach(ev=>sl.addEventListener(ev,()=>hold=true,{passive:true}));
 ['mouseleave','touchend','focusout'].forEach(ev=>sl.addEventListener(ev,()=>{setTimeout(()=>hold=false,2500)},{passive:true}));
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!hold&&!document.hidden)go(i+1)},4500);
});

/* ---------- home ---------- */
if(PAGE==='home'){
 const words=['Drive your own adventure.','12 hrs plans from ₹'+Math.min(...CARS.filter(c=>!c.hr).map(c=>c.pl.h)).toLocaleString('en-IN')+'.','Thar, Thar Roxx & Scorpio N.','Self drive & taxi available.','Open 24 hours in Sodala.'];
 let wi=0,ci=0,del=false;const t=$('#typed');
 (function type(){const w=words[wi];ci+=del?-1:1;t.textContent=w.slice(0,ci);let d=del?35:70;if(!del&&ci===w.length){del=true;d=1700}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(type,d)})();
 const now=new Date(),a=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),b=new Date(now.getFullYear(),now.getMonth(),now.getDate()+2);
 $('#fFrom').value=dLocal(a);$('#fFrom').min=dLocal(now);$('#fTo').value=dLocal(b);$('#fTo').min=dLocal(a);
 /* fix: return date can never be before the pick-up date */
 $('#fFrom').addEventListener('change',()=>{const f=$('#fFrom').value;if(!f)return;const n=new Date(f+'T00:00');n.setDate(n.getDate()+1);$('#fTo').min=f;if(!$('#fTo').value||$('#fTo').value<=f)$('#fTo').value=dLocal(n)});
 $('#finder').addEventListener('submit',e=>{e.preventDefault();if($('#fTo').value<$('#fFrom').value){toast('Return date must be after pick-up date');$('#fTo').focus();return}store.set('rajsthan-self-drive-car-rental_pre',{from:$('#fFrom').value,to:$('#fTo').value});const c=$('#fType').value;location.href=`cars.html${c==='All'?'':'#'+slug(c)}`});
}

/* ---------- cars list ---------- */
if(PAGE==='cars'){
 let cat='All',q='',sort='pop',seat=0,auto=false,lim=12;
 const fromHash=()=>{const h=location.hash.slice(1).toLowerCase();cat=CATS.find(c=>slug(c)===h)||'All'};
 const chips=()=>{$('#chips').innerHTML=CATS.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c==='All'?'All cars':c}</button>`).join('')};
 const render=()=>{let L=CARS.filter(c=>(cat==='All'||c.cat===cat)&&(c.n+' '+c.cat+' '+c.fuel).toLowerCase().includes(q)&&c.seats>=seat&&(!auto||!c.hr));
  if(sort==='lo')L.sort((a,b)=>minD(a)-minD(b));if(sort==='hi')L.sort((a,b)=>minD(b)-minD(a));if(sort==='seat')L.sort((a,b)=>b.seats-a.seats);
  $('#count').textContent=`${L.length} car${L.length===1?'':'s'} available`;
  $('#grid').innerHTML=L.length?L.slice(0,lim).map(card).join(''):`<div class="empty">No cars match your filters. <button class="btn bl" id="reset" style="margin-top:12px">Clear filters</button></div>`;
  $('#more').hidden=L.length<=lim;$('#more').textContent=`Show more cars (${Math.max(0,L.length-lim)} more)`;fill();reveal()};
 const re=()=>{lim=12;render()};
 fromHash();chips();render();
 window.addEventListener('hashchange',()=>{fromHash();chips();re()});
 $('#more').addEventListener('click',()=>{lim+=12;render()});
 $('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;chips();re()});
 $('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();re()});
 $('#sort').addEventListener('change',e=>{sort=e.target.value;re()});
 $('#seat').addEventListener('change',e=>{seat=+e.target.value;re()});
 $('#auto').addEventListener('change',e=>{auto=e.target.checked;re()});
 document.addEventListener('click',e=>{if(e.target.closest('#reset')){cat='All';q='';seat=0;auto=false;$('#q').value='';$('#seat').value='0';$('#auto').checked=false;chips();re()}});
}

/* ---------- car detail ---------- */
if(PAGE==='car'){
 const c=byId(document.body.dataset.car),gal=$('#gal');
 gal.innerHTML=`<div>${ph('car:'+c.id,c.n)}</div>`;
 let cur=[];
 const draw=list=>{cur=list;gal.innerHTML=list.map((p,i)=>`<div class="pimg has zoomable" data-i="${i}"><img class="on" src="${p.s}" alt="${esc(c.n)} photo ${i+1}"></div>`).join('');
  $('#galDots').innerHTML=list.length>1?list.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''):'';
  $('#thumbs').style.gridTemplateColumns=`repeat(${Math.max(list.length,3)},1fr)`;
  $('#thumbs').innerHTML=list.length>1?list.map((p,i)=>`<button class="${i?'':'on'}" data-t="${i}" aria-label="Photo ${i+1}"><img src="${p.s}" alt=""></button>`).join(''):'';
  $('#gcount').textContent=`1 / ${list.length}`;$('#gcount').hidden=false;gal.scrollLeft=0};
 carPhotos(c).then(list=>{if(list.length)draw(list)});
 gal.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d&&cur.length)lightbox(cur,+d.dataset.i,c.n)});
 const sync=()=>{const i=Math.round(gal.scrollLeft/gal.clientWidth);$$('#thumbs button').forEach((b,j)=>b.classList.toggle('on',j===i));$$('#galDots i').forEach((b,j)=>b.classList.toggle('on',j===i));if(cur.length)$('#gcount').textContent=`${i+1} / ${cur.length}`};
 gal.addEventListener('scroll',sync,{passive:true});
 $('#thumbs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)gal.scrollTo({left:gal.clientWidth*+b.dataset.t,behavior:'smooth'})});
 $('#prev').addEventListener('click',()=>gal.scrollBy({left:-gal.clientWidth,behavior:'smooth'}));
 $('#next').addEventListener('click',()=>gal.scrollBy({left:gal.clientWidth,behavior:'smooth'}));
 const now=new Date(),pre=store.get('rajsthan-self-drive-car-rental_pre',{}),a=pre.from||dLocal(new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)),b=pre.to||dLocal(new Date(now.getFullYear(),now.getMonth(),now.getDate()+2));
 $('#cFrom').min=dLocal(now);$('#cFrom').value=a<dLocal(now)?dLocal(now):a;
 const cTo=$('#cTo');if(cTo){cTo.value=b>$('#cFrom').value?b:dLocal(new Date(new Date($('#cFrom').value+'T00:00').getTime()+864e5));cTo.min=$('#cFrom').value}
 /* keep return date after pick-up date */
 $('#cFrom').addEventListener('change',()=>{const f=$('#cFrom').value;if(!f)return;if(cTo){cTo.min=f;if(cTo.value<=f){const n=new Date(f+'T00:00');n.setDate(n.getDate()+1);cTo.value=dLocal(n)}}calc()});
 let plan=c.hr?'hr':(pre.plan==='h'?'h':'d');
 const cards=()=>{if(c.hr)return;$('#pcards').innerHTML=['h','d'].map(m=>`<label class="pcard ${plan===m?'on':''}"><input type="radio" name="plan" value="${m}" ${plan===m?'checked':''}><b>${PLEN[m]}</b><span class="pp">${inr(c.pl[m])}</span><small>${m==='h'?'Half day':'Full day'}</small></label>`).join('');$('#cToWrap').hidden=plan==='h'};
 const calc=()=>{const dd=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short'});let q,dr;
  if(c.hr){const h=+$('#cHrs').value||2;q=quote(c,'hr',h,true);dr=true;
   $('#cBill').innerHTML=`<div><span>${inr(q.price)} × ${q.n} hours (driver included)</span><span>${inr(q.rent)}</span></div><div class="t"><span>Estimated rent</span><span>${inr(q.total)}</span></div><div><span class="small">Final price confirmed by us on call / WhatsApp</span><span></span></div>`;
   const wl=$('#waCar');if(wl)wl.href=waCar(c,{from:dd($('#cFrom').value),to:`${q.n} hours`,dr:true,total:q.total,plan:`${inr(q.price)} per hour × ${q.n} hours (with driver)`});return}
  const m=plan,days=Math.max(1,Math.round((new Date(cTo.value)-new Date($('#cFrom').value))/86400000)||1),hours=m==='d'?days*24:12;dr=$('#cd1').checked;q=quote(c,m,hours,dr);
  $('#cBill').innerHTML=`<div><span>${q.name}</span><span></span></div><div><span>${inr(q.price)} × ${q.n} × ${q.unit}</span><span>${inr(q.rent)}</span></div>${dr?`<div><span>Driver</span><span>on call</span></div>`:''}<div class="t"><span>Estimated rent</span><span>${inr(q.total)}</span></div><div><span class="small">Final price, fuel &amp; deposit confirmed by us on call</span><span></span></div>`;
  store.set('rajsthan-self-drive-car-rental_pre',{from:$('#cFrom').value,to:cTo.value,dr,plan:m});
  const wl=$('#waCar');if(wl)wl.href=waCar(c,{from:dd($('#cFrom').value),to:m==='d'?dd(cTo.value):'12 hours',days:m==='d'?`${q.n} × 24 hrs`:'',dr,total:q.total,plan:`${q.name} — ${inr(q.price)}`})};
 if(!c.hr){$('#pcards').addEventListener('change',e=>{if(e.target.name==='plan'){plan=e.target.value;cards();calc()}});['cTo','cd0','cd1'].forEach(i=>$('#'+i).addEventListener('input',calc))}
 else $('#cHrs').addEventListener('input',calc);
 cards();calc();
 const sim=CARS.filter(x=>x.id!==c.id).sort((a,b)=>((a.cat!==c.cat)-(b.cat!==c.cat))||Math.abs(minD(a)-minD(c))-Math.abs(minD(b)-minD(c))).slice(0,4);
 $('#similar').innerHTML=sim.map(card).join('');
}

/* ---------- booking ---------- */
function bookingPage(){
 const now=new Date(),pre=store.get('rajsthan-self-drive-car-rental_pre',{});
 const a=pre.from?new Date(pre.from+'T10:00'):new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,10),b=pre.to?new Date(pre.to+'T10:00'):new Date(a.getTime()+86400000);
 const sel=byId(location.hash.slice(1))?location.hash.slice(1):'maruti-swift';
 $('#bCar').innerHTML=CATS.slice(1).map(g=>`<optgroup label="${g}">${CARS.filter(c=>c.cat===g).map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${c.n} — ${c.hr?inr(c.hr)+'/hour with driver':inr(c.pl.h)+' / 12 hrs · '+inr(c.pl.d)+' / 24 hrs'}</option>`).join('')}</optgroup>`).join('');
 let auto=true;
 const hrs=()=>{const f=new Date($('#bFrom').value),t=new Date($('#bTo').value);return Math.max(1,(t-f)/36e5||24)};
 const plans=()=>{const c=byId($('#bCar').value);
  if(c.hr){$('#bPlan').innerHTML=`<option value="hr">Per hour · with driver — ${inr(c.hr)}/hour</option>`;$('#d1').checked=true;$('#d0').disabled=true;
   /* the jeep is hired by the hour: start with a 3-hour slot instead of a full day */
   if(hrs()>12){const f=new Date($('#bFrom').value);if(!isNaN(f))$('#bTo').value=dtLocal(new Date(f.getTime()+3*36e5))}return}
  if($('#d0').disabled){$('#d0').disabled=false;$('#d0').checked=true}const v=auto?(hrs()<=12?'h':'d'):($('#bPlan').value==='h'?'h':'d');
  $('#bPlan').innerHTML=['h','d'].map(m=>`<option value="${m}" ${v===m?'selected':''}>${PLEN[m]} plan — ${inr(c.pl[m])}</option>`).join('')};
 const a2=a<now?new Date(now.getTime()+36e5):a,b2=b>a2?b:new Date(a2.getTime()+864e5);
 $('#bFrom').value=dtLocal(a2);$('#bTo').value=dtLocal(b2);$('#bFrom').min=dtLocal(now);$('#bTo').min=dtLocal(a2);
 plans();
 /* fix: return must stay after pick-up (old saved dates in the past are moved forward too) */
 $('#bFrom').addEventListener('change',()=>{const f=new Date($('#bFrom').value);if(isNaN(f))return;$('#bTo').min=dtLocal(f);if(!(new Date($('#bTo').value)>f))$('#bTo').value=dtLocal(new Date(f.getTime()+864e5));plans();bill()});
 $('#bTo').addEventListener('change',()=>{plans();bill()});
 if(pre.dr)$('#d1').checked=true;
 const calc=()=>{const c=byId($('#bCar').value),f=new Date($('#bFrom').value),t=new Date($('#bTo').value),hours=hrs(),dr=c.hr?true:$('#d1').checked,q=quote(c,$('#bPlan').value,hours,dr);return{c,f,t,dr,q,days:q.n,rent:q.rent,total:q.total}};
 let shown='';
 const bill=()=>{const x=calc();if(shown!==x.c.id){shown=x.c.id;$('#sumImg').innerHTML=ph('car:'+x.c.id,x.c.n);fill($('#sumImg'))}$('#sumName').textContent=x.c.n;$('#sumMeta').textContent=`${x.c.seats} Seater · ${x.c.cat} · ${x.c.fuel} · ${x.c.tr}`;
  $('#bill').innerHTML=`<div><span>${x.q.name}</span><span></span></div><div><span>${inr(x.q.price)} × ${x.q.n} × ${x.q.unit}</span><span>${inr(x.rent)}</span></div>${x.dr&&!x.c.hr?`<div><span>Driver</span><span>on call</span></div>`:''}<div class="t"><span>Estimated rent</span><span>${inr(x.total)}</span></div><div><span class="small">Final price confirmed by us on call</span><span></span></div>`;
  $$('.stp')[1].classList.toggle('on',!!$('#bName').value&&$('#bMob').value.length===10)};
 ['bName','bMob','d0','d1'].forEach(i=>$('#'+i).addEventListener('input',bill));
 $('#bPlan').addEventListener('change',()=>{auto=false;bill()});
 $('#bCar').addEventListener('change',()=>{history.replaceState(null,'','#'+$('#bCar').value);plans();bill()});
 $('#bMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 bill();
 $('#bf').addEventListener('submit',e=>{e.preventDefault();
  const n=$('#bName').value.trim(),m=$('#bMob').value.trim(),x=calc();
  if(n.length<2){toast('Please enter your full name');$('#bName').focus();return}
  if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');$('#bMob').focus();return}
  if(!(x.t>x.f)){toast('Return time must be after pick-up');$('#bTo').focus();return}
  const id='SCR'+String(Date.now()).slice(-6),loc=$('#bLoc').value,note=$('#bNote').value.trim();
  bookings.unshift({id,n,m,car:x.c.id,cn:x.c.n,plan:x.q.name,from:x.f.getTime(),to:x.t.getTime(),days:x.days,loc,dr:x.dr,total:x.total,at:Date.now()});store.set('rajsthan-self-drive-car-rental_bookings',bookings);badge();
  const msg=[`🚗 *New Car Booking — ${BRAND}*`,``,`Hello! I want to book a car. My details:`,``,`🆔 Booking ID: ${id}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,`🚘 Car: ${x.c.n} (${x.c.seats} seater)`,`📅 Pick-up: ${fmt(x.f)}`,`📅 Return: ${fmt(x.t)}`,`📍 Pick-up location: ${loc}`,`🧑‍✈️ Type: ${x.dr?'With driver':'Self-drive'}`,`📋 Plan: ${x.q.name} — ${inr(x.q.price)} × ${x.q.n}`,`💰 Estimated rent: ${inr(x.total)}`,...(note?[`📝 Note: ${note}`]:[]),``,`Please confirm my booking. Thank you!`].join('\n');
  const waLink=`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`;
  let waOpened=false;try{waOpened=!!window.open(waLink,'_blank')}catch(err){}
  const cmsg=`Hi ${n}, thank you for choosing ${BRAND}! Booking ${id}: ${x.c.n} (${x.q.name}), ${fmt(x.f)} to ${fmt(x.t)}. Estimated rent ${inr(x.total)}. We will call you to confirm. Help 24/7: ${OWNER_TXT}`;
  let smsNote='Automatic SMS to the customer starts once your SMS gateway is connected.';
  if(SMS_ENDPOINT){smsNote='Sending confirmation SMS to +91 '+esc(m)+'…';fetch(SMS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({to:'91'+m,message:cmsg,owner:OWNER,ownerMessage:msg})}).then(r=>toast(r.ok?'Confirmation SMS sent to +91 '+m:'SMS could not be sent')).catch(()=>toast('SMS could not be sent'))}
  $$('.stp').forEach(s=>s.classList.add('on'));
  $('#bookMain').innerHTML=`<div class="panel" style="text-align:center;max-width:620px;margin:0 auto"><div class="tick">${I.check}</div><h2 style="font-size:32px">Thank you, ${esc(n)}!</h2><p class="lead" style="margin:10px auto 0">Your booking <b>${id}</b> ${waOpened?'is opening in WhatsApp — just tap <b>Send</b> there.':'is ready. Tap the green button to send it on WhatsApp.'} We’ll call you to confirm.</p>
   <div style="border-radius:18px;overflow:hidden;margin:20px 0;aspect-ratio:17/10;position:relative">${ph('car:'+x.c.id,x.c.n)}</div>
   <div class="bill" style="text-align:left"><div><span>Car</span><span>${esc(x.c.n)}</span></div><div><span>Pick-up</span><span>${fmt(x.f)}</span></div><div><span>Return</span><span>${fmt(x.t)}</span></div><div><span>Location</span><span>${esc(loc)}</span></div><div><span>Type</span><span>${x.dr?'With driver':'Self-drive'}</span></div><div><span>Plan</span><span>${x.q.name}</span></div><div><span>Mobile</span><span>+91 ${esc(m)}</span></div><div class="t"><span>Estimated rent</span><span>${inr(x.total)}</span></div></div>
   <div class="col"><a class="btn bg" href="${waLink}">${waOpened?'Open WhatsApp again':'Send booking on WhatsApp'}</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send booking by SMS</a><a class="btn bl" href="tel:+${OWNER}">Call ${OWNER_TXT}</a><a class="btn bl" href="saved.html">View my bookings</a></div>
   <p class="small">${smsNote}</p></div>`;
  fill($('#bookMain'));scrollTo({top:0,behavior:'smooth'});
 });
}
if(PAGE==='booking')bookingPage();

/* ---------- saved & bookings ---------- */
function savedPage(){
 const W=CARS.filter(c=>wish.includes(c.id));
 $('#bkList').innerHTML=bookings.length?bookings.map(b=>{const c=byId(b.car)||CARS[0];return`<div class="li"><a class="mini" href="cars/${c.id}.html">${ph('car:'+c.id,c.n)}</a><div style="flex:1"><b>${esc(b.cn)}</b><small>${esc(b.id)} · ${fmt(new Date(b.from))} → ${fmt(new Date(b.to))}</small><br><small>${b.dr?'With driver':'Self-drive'} · ${esc(b.loc||'')}</small></div><b style="white-space:nowrap;color:var(--blue2)">${inr(b.total)}</b></div>`}).join('')+`<button class="btn bl" id="clr">Clear booking history</button>`:`<div class="panel" style="text-align:center"><p class="lead" style="margin:0 auto 14px">No bookings yet.</p><a class="btn bo" href="cars.html">Browse cars</a></div>`;
 $('#wGrid').innerHTML=W.length?W.map(card).join(''):`<div class="empty">Tap the ♥ on any car to save it here.<br><a class="btn bl" style="margin-top:12px" href="cars.html">Explore the fleet</a></div>`;
 fill();reveal();
 const cl=$('#clr');if(cl)cl.addEventListener('click',()=>{bookings=[];store.set('rajsthan-self-drive-car-rental_bookings',[]);badge();savedPage()});
}
if(PAGE==='saved')savedPage();

/* ---------- contact ---------- */
if(PAGE==='contact'){
 $('#cMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 $('#cf').addEventListener('submit',e=>{e.preventDefault();const n=$('#cName').value.trim(),m=$('#cMob').value.trim(),s=$('#cSub').value,t=$('#cMsg').value.trim();
  if(n.length<2){toast('Please enter your name');return}if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');return}
  const msg=[`💬 *New Enquiry — ${BRAND}*`,``,`📌 Subject: ${s}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,...(t?[`📝 ${t}`]:[]),``,`Please call me back. Thank you!`].join('\n');let op=false;try{op=!!window.open(`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`,'_blank')}catch(err){}
  $('#cOut').innerHTML=`<div class="panel" style="margin-top:14px;text-align:center"><div class="tick" style="width:64px;height:64px">${I.check}</div><b>Message ready, ${esc(n)}!</b><p class="small">${op?'WhatsApp is opening — just tap Send.':'Tap below to send it to us.'}</p><div class="col"><a class="btn bg" href="https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send by SMS</a></div></div>`});
}

/* ---------- photo credits ---------- */
if(PAGE==='credits'){
 const rows=[...CARS.map(c=>['car:'+c.id,c.n,`cars/${c.id}.html`]),...Object.keys(PLACES).map(k=>['place:'+k,PLACES[k],'destinations.html'])];
 Promise.all(rows.map(r=>resolve(r[0]))).then(rs=>{const out=rows.map((r,i)=>[r,rs[i]]).filter(x=>x[1]&&x[1].f);
  $('#credits').innerHTML=out.length?out.map(([r,p])=>`<tr><td><a href="${r[2]}">${esc(r[1])}</a></td><td style="overflow-wrap:anywhere"><a href="${fileLink(p.f)}">${esc(p.f)}</a></td></tr>`).join(''):'<tr><td colspan="2">Photo sources appear here on the live website.</td></tr>'});
}

/* ---------- counters ---------- */
const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,to=+el.dataset.count;let i=0;const st=()=>{i++;el.textContent=(to%1?(to*i/30).toFixed(1):Math.round(to*i/30))+(el.dataset.suf||'');if(i<30)requestAnimationFrame(st)};st();co.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));
fill();reveal();

/* ---------- installable web app (PWA) — ---------- */
(()=>{
 if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register(B+'sw.js').catch(()=>{}));
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ua=navigator.userAgent,isIOS=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const isSafari=isIOS&&!/crios|fxios|edgios|opios/i.test(ua),isAndroid=/android/i.test(ua);
 let deferred=null;
 const SNOOZE_KEY='rajsthan-self-drive-car-rental_app_popup', snoozed=()=>Date.now()<store.get(SNOOZE_KEY,0);
 const ICON=`${B}icons/icon-192.png`;
 const shareIc='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
 const steps=()=>isIOS
  ?(isSafari?`<ol class="apSteps"><li>Tap the <b>Share</b> button ${shareIc} at the bottom of Safari</li><li>Scroll down and tap <b>Add to Home Screen</b> ➕</li><li>Tap <b>Add</b> — the RAJSTHAN Cars app is now on your phone</li></ol>`
    :`<ol class="apSteps"><li>Copy this page link and open it in <b>Safari</b></li><li>Tap <b>Share</b> ${shareIc} → <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol>`)
  :`<ol class="apSteps"><li>Tap the browser menu <b>⋮</b> (top right)</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b></li><li>Tap <b>Install</b> — the RAJSTHAN Cars app is now on your ${isAndroid?'phone':'computer'}</li></ol>`;
 function close(snoozeDays){const el=$('#appPop');if(!el)return;el.classList.remove('on');document.body.classList.remove('apOpen');setTimeout(()=>el.remove(),300);if(snoozeDays)store.set(SNOOZE_KEY,Date.now()+snoozeDays*864e5)}
 function popup(view){
  let el=$('#appPop');if(el)el.remove();
  const main=`<ul class="apPts"><li><span>⚡</span>Book a car in seconds</li><li><span>🚗</span>See all cars &amp; the rate list</li><li><span>📋</span>Your bookings in one place</li><li><span>📶</span>Works on slow internet</li></ul>
   <button class="btn bo apGo" data-ap-go>📲 Download App — Free</button><button class="apLater" data-ap-later>Maybe later</button>`;
  const how=`<h4 class="apHow">Install in 3 easy steps</h4>${steps()}<button class="btn bo apGo" data-ap-later>Got it</button>`;
  document.body.insertAdjacentHTML('beforeend',`<div id="appPop" class="ap" role="dialog" aria-modal="true" aria-labelledby="apT"><div class="apBg" data-ap-later></div>
   <div class="apCard"><button class="apX" aria-label="Close" data-ap-later>×</button>
    <div class="apTop"><img src="${ICON}" alt="RAJSTHAN Cars app" width="84" height="84"><b id="apT">Download the RAJSTHAN Cars App</b><small>Free · No Play Store needed · Less than 1 MB</small><div class="apStars">★★★★★ <span>Loved by customers on Google</span></div></div>
    <div class="apBody">${view==='how'?how:main}</div></div></div>`);
  el=$('#appPop');document.body.classList.add('apOpen');requestAnimationFrame(()=>el.classList.add('on'));
  el.querySelectorAll('[data-ap-later]').forEach(b=>b.onclick=()=>close(1));
  const go=el.querySelector('[data-ap-go]');
  if(go)go.onclick=async()=>{
   if(deferred){deferred.prompt();const r=await deferred.userChoice.catch(()=>({}));deferred=null;if(r.outcome==='accepted')close(3650);else close(1);return}
   popup('how')};
  setTimeout(()=>{const f=el.querySelector('.apGo');if(f)f.focus()},350);
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#appPop'))close(1)});
 /* Chrome / Edge / Samsung Internet give a one-tap install prompt (needs HTTPS) */
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
 addEventListener('appinstalled',()=>{deferred=null;close(3650);const bar=$('#appBar');if(bar)bar.remove();store.set(SNOOZE_KEY,Date.now()+3650*864e5);toast('App installed! Find "RAJSTHAN Cars" on your home screen 🎉')});
 /* show the popup on screen by itself: once a day, until the app is installed */
 if(standalone)$$('.instLink').forEach(a=>a.remove());
 else if(!snoozed()&&PAGE!=='booking'){
  /* SEO-safe (Google "intrusive interstitials" rule): the first page a visitor lands on (e.g. from Google)
     only gets a small banner that does not cover the content. The big popup comes from the 2nd page they open. */
  let pv=0;try{pv=+(sessionStorage.getItem('rajsthan-self-drive-car-rental_pv')||0)+1;sessionStorage.setItem('rajsthan-self-drive-car-rental_pv',pv)}catch(e){pv=2}
  if(pv>=2)setTimeout(()=>{if(!$('#appPop')&&!$('#drawer.on'))popup('main')},2500);
  else setTimeout(()=>{if($('#appBar')||$('#appPop'))return;
   document.body.insertAdjacentHTML('beforeend',`<div id="appBar" class="abar" role="region" aria-label="Get our app"><img src="${ICON}" alt="" width="40" height="40"><div><b>RAJSTHAN Cars App</b><small>Free · book in seconds</small></div><button class="btn bo" data-install>Download</button><button class="abX" aria-label="Close">×</button></div>`);
   const bar=$('#appBar');requestAnimationFrame(()=>bar.classList.add('on'));
   bar.querySelector('.abX').onclick=()=>{bar.remove();store.set(SNOOZE_KEY,Date.now()+864e5)};
  },2500);
 }
 /* "Download App" links in the menu, header and footer */
 document.addEventListener('click',e=>{const a=e.target.closest('[data-install]');if(!a)return;e.preventDefault();
  const d=$('#drawer');if(d&&d.classList.contains('on')){d.classList.remove('on');document.body.style.overflow=''}
  const bar=$('#appBar');if(bar)bar.remove();popup('main')});
})();
}
