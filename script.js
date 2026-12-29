'use strict';
const profile='https://www.instagram.com/pochette.ae/';
const products=[
{id:'DhiQ5gZjs42',name:'Hermès Kelly Hobo',brand:'Hermès',tags:['Hermès','Shoulder bags'],note:'Pochette’s December edit introducing the returning Kelly Hobo silhouette.',type:'p'},
{id:'Dg2vxP3xiyc',name:'Birkin 25 Noir',brand:'Hermès',tags:['Hermès'],note:'The account describes a classic Birkin 25 in Noir with gold hardware.',type:'reel'},
{id:'DgQ-AUQjuAq',name:'Pink shoulder bag',brand:'Shoulder bags',tags:['Shoulder bags'],note:'A soft pink shoulder bag styled in Pochette’s November post. Ask for the exact model, details and availability.',type:'p'},
{id:'Dfbgl0jji_L',name:'Chanel Cruise 2026/27',brand:'Chanel',tags:['Chanel','Shoulder bags','Seasonal edits'],note:'A black chain-handled bag from the cruise collection featured on the account.',type:'p'},
{id:'DdcFL8Skd2p',name:'Burgundy quilted flap',brand:'Chanel',tags:['Chanel','Shoulder bags'],note:'A burgundy quilted flap bag with chain detail, shown in the account’s September post.',type:'p'},
{id:'DdZbOB1ESZE',name:'Chanel Fall/Winter edit',brand:'Chanel',tags:['Chanel','Shoulder bags','Seasonal edits'],note:'The Fall/Winter 26K edit features a blue shoulder bag.',type:'p'},
{id:'DaiVVKpCPaw',name:'Soft leather bag edit',brand:'Seasonal edits',tags:['Chanel','Shoulder bags','Seasonal edits'],note:'Pochette’s July post showcases a selection of colours and styling inspiration. Enquire about a particular colourway.',type:'p'},
{id:'DadO0lGCLgp',name:'Slouchy Maxi Flap mini',brand:'Chanel',tags:['Chanel','Shoulder bags','Seasonal edits'],note:'Pochette’s Chanel 26B post presents the Slouchy Maxi Flap in mini size and several colours.',type:'p'},
{id:'DZ14I3-Dl9Z',name:'New Hermès leather edit',brand:'Hermès',tags:['Hermès','Seasonal edits'],note:'The account introduces a tan leather Hermès design. Ask for the exact item and sourcing details.',type:'p'},
{id:'DY7G1XFDgSD',name:'Printed accessories edit',brand:'Seasonal edits',tags:['Seasonal edits','Shoulder bags'],note:'A seasonal print shown across different handbag and accessory styles on Pochette’s account.',type:'p'}];
const instagram=[
{id:'Dg2vxP3xiyc',type:'reel',name:'Birkin 25 Noir'},
{id:'DaNcfXwozLO',type:'reel',name:'Cartier preview'},
{id:'DZyV4Pfo95e',type:'reel',name:'Hermès Maison London'},
{id:'DhiQ5gZjs42',type:'p',name:'The Kelly Hobo'},
{id:'DgQ-AUQjuAq',type:'p',name:'Pink shoulder bag'},
{id:'DdcFL8Skd2p',type:'p',name:'Burgundy flap'}];
const byId=id=>products.find(p=>p.id===id);
const pic=id=>'assets/'+id+'.webp';
const productPic=id=>'assets/clean-'+id+'.webp';
const priceText='Price on enquiry';
const url=p=>profile+p.type+'/'+p.id+'/';
const mark=text=>text.replace(/(\S+)$/,'<em>$1</em>');
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem('pochette-saved')||'[]').filter(id=>byId(id)))}catch{}
let filter='All';
const categories=['All','Hermès','Chanel','Shoulder bags','Seasonal edits'];
const $=s=>document.querySelector(s);
function productCard(p){return `<article class="product reveal"><button class="product-image" data-product="${p.id}" aria-label="View ${p.name}"><img src="${productPic(p.id)}" alt="${p.name} — studio product visualization" loading="lazy"><span class="photo-action">View details</span></button><button class="heart ${saved.has(p.id)?'active':''}" data-save="${p.id}" aria-label="Save ${p.name}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id)?'♥':'♡'}</button><div class="product-info"><span class="product-brand">${p.brand}</span><h3>${mark(p.name)}</h3><button class="enquiry-link" data-product="${p.id}">Price on enquiry</button></div></article>`}
function renderRows(){ $('#featuredGrid').innerHTML=products.slice(0,4).map(productCard).join('');$('#picksGrid').innerHTML=[products[4],products[7],products[8],products[9]].map(productCard).join(''); }
function renderCatalogue(){const q=$('#search').value.trim().toLowerCase();const matches=products.filter(p=>(filter==='All'||p.tags.includes(filter))&&(!q||[p.name,p.brand,...p.tags,p.note].join(' ').toLowerCase().includes(q)));$('#filters').innerHTML=categories.map(c=>`<button class="filter ${c===filter?'active':''}" data-filter="${c}" aria-pressed="${c===filter}">${c}</button>`).join('');$('#resultCount').textContent=matches.length+' '+(matches.length===1?'piece':'pieces')+' in the edit';$('#catalogue').innerHTML=matches.length?matches.map(productCard).join(''):'<p class="empty">No matching pieces. Try another search or enquire about a specific bag.</p>';observe();}
function updateSaved(){try{localStorage.setItem('pochette-saved',JSON.stringify([...saved]))}catch{}$('#savedCount').textContent=saved.size;document.querySelectorAll('[data-save]').forEach(b=>{const active=saved.has(b.dataset.save);b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);b.textContent=active?'♥':'♡'});renderSaved()}
function renderSaved(){let item=[...saved].map(byId).filter(Boolean);$('#savedItems').innerHTML=item.length?item.map(p=>`<div class="saved-item"><img src="${productPic(p.id)}" alt="${p.name}"><span>${p.name}</span><button data-remove="${p.id}">Remove</button></div>`).join(''):'<p>No saved pieces yet. Tap a heart to save a favourite.</p>';$('#enquireSaved').disabled=!item.length}
function showProduct(id){const p=byId(id);if(!p)return;$('#detail').innerHTML=`<div class="detail-grid"><img src="${productPic(id)}" alt="${p.name}"><div class="detail-copy"><span class="product-brand">${p.brand}</span><h2>${mark(p.name)}</h2><p>${p.note}</p><p>Price and availability are confirmed directly with Pochette. The image is a studio visualization based on the original Instagram post. Check the original post and confirm exact product details with Pochette.</p><div class="dialog-actions"><button class="btn primary" data-enquire="${p.id}">Enquire about this piece</button><button class="btn outline" data-save="${id}" aria-label="Save ${p.name}" aria-pressed="${saved.has(id)}">${saved.has(id)?'♥':'♡'}</button></div><a class="detail-source" href="${url(p)}" target="_blank" rel="noopener">View original Instagram ${p.type==='reel'?'reel':'post'}</a></div></div>`;$('#productDialog').showModal()}
function openEnquire(value=''){document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#interest').value=value;$('#notes').value='';$('#enquiryResult').hidden=true;$('#enquiryForm').hidden=false;$('#copyStatus').textContent='';$('#enquiryDialog').showModal()}
let observer;
function observe(){if(!observer)return;document.querySelectorAll('.reveal:not(.shown)').forEach(el=>observer.observe(el))}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver'in window&&!motion.matches){document.body.classList.add('motion-enabled');observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}},{rootMargin:'0px 0px 85px 0px',threshold:.06})}
renderRows();renderCatalogue();updateSaved();
const reelRow=$('#reels');reelRow.innerHTML=instagram.map(p=>`<article class="reel-card reveal"><a class="reel-img" href="${url(p)}" target="_blank" rel="noopener" aria-label="Open ${p.name} on Instagram"><img src="${pic(p.id)}" alt="${p.name}" loading="lazy"><span class="reel-icon">${p.type==='reel'?'▶':'↗'}</span></a><div class="reel-meta"><span>${p.type==='reel'?'Reel':'Post'}</span><a href="${url(p)}" target="_blank" rel="noopener">Open on Instagram</a></div></article>`).join('');
function updateReels(){$('#prev').disabled=reelRow.scrollLeft<3;$('#next').disabled=reelRow.scrollLeft+reelRow.clientWidth>=reelRow.scrollWidth-3}
$('#prev').onclick=()=>reelRow.scrollBy({left:-reelRow.clientWidth*.8,behavior:'smooth'});$('#next').onclick=()=>reelRow.scrollBy({left:reelRow.clientWidth*.8,behavior:'smooth'});reelRow.addEventListener('scroll',updateReels,{passive:true});addEventListener('resize',updateReels);updateReels();
const rows=[products.slice(0,5),products.slice(5),[products[4],products[1],products[6],products[2],products[8]]];
const gallery=$('#marquee');
gallery.innerHTML=rows.map(row=>{
  const sequence=Array.from({length:8},()=>row).flat();
  return `<div class="marquee-row">${sequence.map((p,i)=>`<button class="mini-product" type="button" data-product="${p.id}" aria-label="View ${p.name}, ${priceText}" ${i>=row.length?'aria-hidden="true" tabindex="-1"':''}><span class="mini-face"><span class="mini-image"><img src="${productPic(p.id)}" alt="" loading="lazy"></span><span class="mini-details"><span class="mini-name">${p.name}</span><span class="mini-price">${priceText}</span><span class="mini-reveal">View product details</span></span></span></button>`).join('')}</div>`;
}).join('');
let hoveredCard=null, resumeTimer;
function popCard(card){
  if(!card)return;
  clearTimeout(resumeTimer);
  gallery.querySelectorAll('.marquee-row.raised').forEach(row=>row.classList.remove('raised'));
  if(hoveredCard&&hoveredCard!==card){hoveredCard.classList.remove('is-popped');hoveredCard.closest('.marquee-row').classList.remove('raised');}
  hoveredCard=card;
  gallery.classList.add('inspecting');
  const rect=card.getBoundingClientRect(), bounds=gallery.getBoundingClientRect();
  const extra=rect.width*.20;
  const shift=Math.max(0,bounds.left+8-(rect.left-extra))-Math.max(0,(rect.right+extra)-(bounds.right-8));
  card.style.setProperty('--pop-shift',shift+'px');
  card.closest('.marquee-row').classList.add('raised');
  card.classList.add('is-popped');
}
function settleCard(card){
  if(!card||hoveredCard!==card)return;
  card.classList.remove('is-popped');
  hoveredCard=null;
  resumeTimer=setTimeout(()=>{card.closest('.marquee-row').classList.remove('raised');if(!hoveredCard)gallery.classList.remove('inspecting')},840);
}
gallery.querySelectorAll('.mini-product').forEach(card=>{
  card.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')popCard(card)});
  card.addEventListener('pointerleave',()=>{if(!card.matches(':focus-visible'))settleCard(card)});
  card.addEventListener('focus',()=>popCard(card));
  card.addEventListener('blur',()=>{if(!card.matches(':hover'))settleCard(card)});
});
$('#pause').onclick=()=>{const paused=$('#marquee').classList.toggle('paused');$('#pause').setAttribute('aria-pressed',paused);$('#pause').textContent=paused?'Resume gallery':'Pause gallery'};
document.addEventListener('click',e=>{
 let target=e.target.closest('button,a');if(!target)return;
 if(target.hasAttribute('data-save')){const id=target.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);updateSaved();return}
 if(target.hasAttribute('data-remove')){saved.delete(target.dataset.remove);updateSaved();return}
 if(target.hasAttribute('data-product')){showProduct(target.dataset.product);return}
 if(target.hasAttribute('data-category')){filter=target.dataset.category;$('#search').value='';renderCatalogue()}
 if(target.hasAttribute('data-filter')){filter=target.dataset.filter;renderCatalogue()}
 if(target.hasAttribute('data-enquire')){openEnquire(byId(target.dataset.enquire)?.name||'');return}
 if(target.hasAttribute('data-close'))target.closest('dialog').close();
});
$('#search').addEventListener('input',renderCatalogue);
$('#searchButton').onclick=()=>{document.querySelector('#shop').scrollIntoView({behavior:motion.matches?'auto':'smooth'});$('#search').focus({preventScroll:true})};
$('#savedButton').onclick=()=>{renderSaved();$('#savedDialog').showModal()};
$('#enquireSaved').onclick=()=>openEnquire([...saved].map(id=>byId(id).name).join(', '));
$('#enquiryForm').addEventListener('submit',e=>{e.preventDefault();let interest=$('#interest').value.trim(),notes=$('#notes').value.trim();$('#message').value='Hi Pochette! I’m interested in '+interest+'.'+(notes?' My preferences: '+notes+'.':'')+' Could you please confirm sourcing options, availability, price and shipping? Thank you!';$('#enquiryForm').hidden=true;$('#enquiryResult').hidden=false});
$('#copyMessage').onclick=async()=>{const msg=$('#message');try{await navigator.clipboard.writeText(msg.value);$('#copyStatus').textContent='Copied — open Instagram to send your enquiry.'}catch{msg.focus();msg.select();$('#copyStatus').textContent='Select and copy the prepared message.'}};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();$('#newsletterStatus').textContent='Thanks for your interest! Mailing-list sign-up is not connected in this preview.'});
$('#menu').onclick=()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',open)};
$('#nav').addEventListener('click',e=>{if(e.target.closest('a')){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}});
const measure=()=>document.documentElement.style.setProperty('--header-height',($('.announcement').offsetHeight+$('.header').offsetHeight)+'px');measure();addEventListener('resize',measure,{passive:true});
$('#year').textContent=new Date().getFullYear();observe();


// The opening wordmark runs while the visible campaign and catalogue are prepared.
(function finishIntro(){
 const root=document.documentElement;
 if(!root.classList.contains('intro-on'))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const minimum=reduce?350:2200;
 const pause=ms=>new Promise(resolve=>setTimeout(resolve,Math.max(0,ms)));
 const allImages=new Set([...document.querySelectorAll('main img, .brand img, .footer-wordmark img')].map(img=>img.getAttribute('src')).filter(Boolean));
 const readyImages=[...allImages].map(src=>new Promise(resolve=>{
   const img=new Image();
   img.onload=()=>{if(img.decode){img.decode().catch(()=>{}).finally(resolve)}else resolve()};
   img.onerror=resolve;img.src=src;
   if(img.complete){if(img.decode)img.decode().catch(()=>{}).finally(resolve);else resolve()}
 }));
 const pageReady=Promise.allSettled([...readyImages,document.fonts?.ready||Promise.resolve()]);
 // A slow or failed image must never trap a visitor on the loading screen.
 Promise.all([Promise.race([pageReady,pause(8500)]),pause(minimum-(Date.now()-(window.pochetteIntroStart||Date.now())))])
   .then(()=>{root.classList.add('intro-exit');setTimeout(()=>{root.classList.remove('intro-on','intro-exit');document.getElementById('siteIntro')?.setAttribute('hidden','')},reduce?180:660)});
})();
