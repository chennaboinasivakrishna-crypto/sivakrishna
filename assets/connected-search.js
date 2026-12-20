// Original spider-inspired web art, drawn only at layout changes.
function paint(canvas,draw){const box=canvas.getBoundingClientRect();if(!box.width||!box.height)return;const d=Math.min(devicePixelRatio||1,2);canvas.width=box.width*d;canvas.height=box.height*d;const ctx=canvas.getContext('2d');if(!ctx||!draw)return;ctx.scale(d,d);draw(ctx,box.width,box.height)}
function web(ctx,w,h){const cx=w*.83,cy=h*.27,R=Math.max(w,h)*1.07,N=13;const angles=Array.from({length:N},(_,i)=>i*2*Math.PI/N+.09);const point=(a,r)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];ctx.lineWidth=.8;
for(let i=0;i<N;i++){ctx.strokeStyle=i%3===0?'rgba(142,175,221,.34)':'rgba(140,162,191,.19)';const [x,y]=point(angles[i],R);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y);ctx.stroke()}
for(let r=R*.095;r<R;r+=R*.11){ctx.beginPath();for(let i=0;i<N;i++){let a=angles[i],b=angles[(i+1)%N];if(i===N-1)b+=Math.PI*2;const [x,y]=point(a,r),[nx,ny]=point(b,r),[mx,my]=point((a+b)/2,r*.88);if(i===0)ctx.moveTo(x,y);ctx.quadraticCurveTo(mx,my,nx,ny)}ctx.closePath();ctx.strokeStyle='rgba(146,169,202,.18)';ctx.stroke()}
for(let i=0;i<5;i++){const [x,y]=point(angles[i*2],R*(.2+i*.07));ctx.beginPath();ctx.arc(x,y,2.4,0,Math.PI*2);ctx.fillStyle=i%2?'#6c9cdb':'#d55160';ctx.fill()}}
function spider(ctx,w,h){ctx.translate(w/2,h*.49);ctx.scale(w/76,w/76);ctx.lineCap='round';ctx.lineJoin='round';ctx.shadowBlur=8;ctx.shadowColor='#ef535966';for(let side of [-1,1]){for(let i=0;i<4;i++){let y=-9+i*6;let bend=[-28,-16,11,29][i];ctx.beginPath();ctx.moveTo(side*7,y);ctx.lineTo(side*(18+i%2*3),y-6);ctx.lineTo(side*(30-i%2*4),bend);ctx.lineTo(side*(35-i%2*5),bend+8);ctx.strokeStyle='#b63c4c';ctx.lineWidth=3.4;ctx.stroke();ctx.strokeStyle='#ef8891';ctx.lineWidth=.75;ctx.stroke()}}ctx.shadowBlur=0;let body=ctx.createLinearGradient(-10,-20,10,20);body.addColorStop(0,'#e76c74');body.addColorStop(.55,'#9d263a');body.addColorStop(1,'#301526');ctx.fillStyle=body;ctx.strokeStyle='#f19aa0';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,-8,9,13,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(0,8,7,7,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#a3c4ff';ctx.beginPath();ctx.arc(-3,10,1.2,0,Math.PI*2);ctx.arc(3,10,1.2,0,Math.PI*2);ctx.fill()}
function network(ctx,w,h){let center=w/2,top=20,end=h-7;for(let x of [w/6,w/2,w*5/6]){ctx.beginPath();ctx.moveTo(center,top);ctx.bezierCurveTo(center,h*.57,x,h*.42,x,end);ctx.strokeStyle=x===center?'#bd5b70':'#557cac';ctx.lineWidth=1.4;ctx.stroke();ctx.beginPath();ctx.arc(x,end,3,0,Math.PI*2);ctx.fillStyle=x===center?'#f05a5f':'#81adf5';ctx.fill()} }
function drawAll(){document.querySelectorAll('canvas[data-art]').forEach(c=>paint(c,{web,spider,network}[c.dataset.art]))}drawAll();let redraw;window.addEventListener('resize',()=>{clearTimeout(redraw);redraw=setTimeout(drawAll,100)});document.fonts?.ready.then(drawAll);
const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('#site-nav');menu.hidden=false;menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const more=document.querySelector('.about-more'),full=document.querySelector('#about-full-copy');more.hidden=false;more.addEventListener('click',()=>{let open=full.classList.toggle('expanded');more.setAttribute('aria-expanded',open);more.textContent=open?'Read less −':'Read more +'});
for(const group of document.querySelectorAll('.work-group')){const rail=group.querySelector('.work-grid,.reel-grid');let head=group.querySelector('.work-group-head'),existing=head.querySelector('.work-expand');if(existing)existing.remove();const controls=document.createElement('div');controls.className='rail-controls';const prev=document.createElement('button'),next=document.createElement('button');prev.className=next.className='rail-arrow';prev.type=next.type='button';prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label','Previous '+head.querySelector('h3').textContent);next.setAttribute('aria-label','Next '+head.querySelector('h3').textContent);controls.append(prev,next);head.append(controls);const update=()=>{prev.disabled=rail.scrollLeft<3;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3};const advance=(d)=>{let card=rail.querySelector('.work-card');rail.scrollBy({left:d*(card.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap||'0')),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};prev.onclick=()=>advance(-1);next.onclick=()=>advance(1);rail.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();rail.tabIndex=0;rail.setAttribute('aria-label',head.querySelector('h3').textContent+' gallery, swipe or scroll horizontally')}
const dialog=document.querySelector('#work-viewer'),mediaArea=dialog.querySelector('.work-view-media'),title=dialog.querySelector('h2');let lastButton;
document.querySelectorAll('.work-media').forEach(a=>a.addEventListener('click',e=>{if(typeof dialog.showModal!=='function')return;e.preventDefault();lastButton=a;const card=a.closest('.work-card');title.textContent=card.dataset.title;mediaArea.replaceChildren();let item;if(card.dataset.category==='videos'){item=document.createElement('video');item.controls=true;item.playsInline=true;item.preload='metadata';item.poster=a.querySelector('img').src;item.src=a.dataset.video||a.href;}else{item=document.createElement('img');item.src=a.querySelector('img').src;item.alt=a.querySelector('img').alt;}mediaArea.append(item);dialog.showModal();dialog.querySelector('button').focus()}));
dialog.querySelector('.work-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{mediaArea.replaceChildren();lastButton?.focus()});

/* Scroll-linked, non-blocking visual indicator. Only the mobile rail is animated;
   navigation works normally even when reduced motion is enabled. */
(() => {
 const main=document.querySelector('main'), rail=document.querySelector('.journey-rail'), traveller=rail?.querySelector('.journey-spider');
 const sections=[...document.querySelectorAll('.journey-section')], media=matchMedia('(max-width:650px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!main||!rail||!traveller||!sections.length) return;
 let layout=null,queued=false;
 function calculate(){
  if(!media.matches){layout=null;return;}
  const m=main.getBoundingClientRect();
  const junctions=sections.map(section=>{const node=section.querySelector('.journey-junction'); const b=node?.getBoundingClientRect(); return {section,y:b?b.top+b.height/2-m.top:section.getBoundingClientRect().top-m.top+40};});
  const start=junctions[0].y,end=junctions[junctions.length-1].y;
  layout={start,end,junctions};
  rail.style.setProperty('--journey-start',start+'px');
  rail.style.setProperty('--journey-height',Math.max(0,end-start)+'px');
  update();
 }
 function update(){
  queued=false;
  if(!layout||!media.matches||reduced.matches){traveller.classList.remove('is-moving');return;}
  const {start,end,junctions}=layout;
  const position=innerHeight*.43-main.getBoundingClientRect().top;
  const progress=Math.max(0,Math.min(end-start,position-start));
  traveller.style.top=progress+'px';
  rail.style.setProperty('--journey-progress',progress+'px');
  traveller.classList.toggle('is-moving',position>=start && position<=end);
  let current=junctions[0].section;
  for(const item of junctions)if(item.y<=position)current=item.section;
  for(const item of junctions)item.section.classList.toggle('is-current',item.section===current&&position>=start&&position<=end);
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update);}};
 const reflow=()=>requestAnimationFrame(calculate);
 if('ResizeObserver' in window){new ResizeObserver(reflow).observe(main);}
 window.addEventListener('scroll',schedule,{passive:true}); window.addEventListener('resize',reflow,{passive:true});
 media.addEventListener?.('change',reflow);reduced.addEventListener?.('change',reflow);document.fonts?.ready.then(reflow);
 reflow();
})();


(() => {const detail=document.querySelector('details.search-example');if(!detail)return;detail.open=false;})();
/* This form creates a draft only. No backend, no automatic send,
   no persistent storage and no personal information sent by form submission. */
(() => {
 const form=document.querySelector('#project-brief-form'), result=document.querySelector('#lead-result');
 if(!form||!result)return;
 const submit=form.querySelector('button[type="submit"]');
 const draft=result.querySelector('#lead-draft'), wa=result.querySelector('#lead-whatsapp'), mail=result.querySelector('#lead-email'), status=result.querySelector('#lead-status');
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const value=name=>String(new FormData(form).get(name)||'').trim();
  const msg=['Hello Siva Krishna,','I’d like to discuss a digital marketing project.',value('name')?'Name: '+value('name'):'',value('website')?'Website / business: '+value('website'):'','Service: '+value('service'),'Goal: '+value('goal')].filter(Boolean).join('\n');
  draft.value=msg;
  wa.href='https://wa.me/918008591938?text='+encodeURIComponent(msg);
  mail.href='mailto:chennaboinasivakrishna@gmail.com?subject='+encodeURIComponent('Digital marketing project enquiry')+'&body='+encodeURIComponent(msg);
  result.hidden=false;
  status.textContent='Draft ready. Choose a contact method to review and send it yourself.';
  draft.focus({preventScroll:true});
  result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'});
 });
 if(submit)submit.disabled=false;
 form.addEventListener('input',()=>{if(!result.hidden){result.hidden=true;draft.value='';wa.removeAttribute('href');mail.removeAttribute('href');status.textContent='';}});
 for(const link of document.querySelectorAll('[data-brief-service]'))link.addEventListener('click',()=>{
  const service=form.querySelector('select[name=service]');service.value=link.dataset.briefService;
  if(!result.hidden){result.hidden=true;draft.value='';wa.removeAttribute('href');mail.removeAttribute('href');status.textContent='';}
 });
 result.querySelector('#lead-copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(draft.value);status.textContent='Enquiry draft copied. Nothing has been sent.'}
  catch(_){draft.focus();draft.select();status.textContent='Draft selected. Copy the selected text manually.'}
 });
})();

(() => {const area=document.querySelector('.web-flow');if(!area)return;if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){area.classList.add('flow-visible');observer.disconnect();}},{threshold:.22});observer.observe(area);}else area.classList.add('flow-visible');})();
// The educational diagram is local and does not run a real crawler.
(() => {
 const demo=document.querySelector('.crawl-demo');
 if(!demo)return;
 const buttons=Array.from(demo.querySelectorAll('.crawl-nav button'));
 const panels=Array.from(demo.querySelectorAll('.crawl-step'));
 const status=demo.querySelector('.crawl-status');
 function choose(i){
  if(i<0||i>=buttons.length)return;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  panels.forEach((p,j)=>p.hidden=i!==j);
  demo.style.setProperty('--crawl-index',String(i));
  status.textContent=buttons[i].textContent+' · '+(i+1)+' of '+buttons.length;
 }
 buttons.forEach((button,i)=>button.addEventListener('click',()=>choose(i)));
 choose(0);
})();
(() => {
 const detail=document.querySelector('#project-brief');
 if(!detail) return;
 document.querySelectorAll('a[href="#project-brief"]').forEach(a=>a.addEventListener('click',()=>detail.open=true));
})();
(() => {
 const detail=document.querySelector('#about-approach');
 if(!detail)return;
 const wide=matchMedia('(min-width:651px)');
 const layout=()=>detail.open=wide.matches;layout();wide.addEventListener?.('change',layout);
})();
