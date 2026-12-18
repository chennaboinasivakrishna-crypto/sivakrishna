"use strict";
const gallery=document.querySelector("[data-work-gallery]");
const viewer=document.querySelector("#work-viewer");
if(gallery&&viewer){
 const cards=[...gallery.querySelectorAll(".work-card")];
 const filters=[...gallery.querySelectorAll("[data-category-filter]")];
 const more=gallery.querySelector(".work-more"),status=gallery.querySelector(".work-result"),toolbar=gallery.querySelector(".work-toolbar");
 const slot=viewer.querySelector(".work-view-media"),title=viewer.querySelector("#work-view-title"),close=viewer.querySelector(".work-close");
 const batchSize=8;let category="all",visibleLimit=batchSize,active=null;
 function render(){
  const matching=cards.filter(c=>category==="all"||c.dataset.category===category);
  const shown=new Set(matching.slice(0,visibleLimit));cards.forEach(c=>c.hidden=!shown.has(c));
  const count=shown.size;
  status.textContent="Showing "+count+" of "+matching.length;
  more.hidden=count===matching.length;
  more.textContent="Show more work ("+(matching.length-count)+") ↓";
  filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.categoryFilter===category)));
 }
 toolbar.hidden=false;render();
 filters.forEach(b=>b.addEventListener("click",()=>{category=b.dataset.categoryFilter;visibleLimit=batchSize;render();}));
 more.addEventListener("click",()=>{const oldLimit=visibleLimit;visibleLimit+=batchSize;render();if(more.hidden){const matching=cards.filter(c=>category==="all"||c.dataset.category===category);matching[oldLimit]?.querySelector("a").focus({preventScroll:true});}});
 cards.forEach(c=>{
  const link=c.querySelector(".work-media");
  link.addEventListener("click",e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof viewer.showModal!=="function")return;
   e.preventDefault();active=link;
   const isVideo=c.dataset.category==="videos",media=document.createElement(isVideo?"video":"img");
   if(isVideo){media.controls=true;media.preload="metadata";media.playsInline=true;media.poster=link.dataset.poster;media.setAttribute("aria-label",c.dataset.title);}else{media.alt=c.dataset.title;}
   media.src=link.href;
   title.textContent=c.dataset.title;slot.replaceChildren(media);viewer.showModal();
  });
 });
 close.addEventListener("click",()=>viewer.close());
 viewer.addEventListener("click",e=>{if(e.target===viewer)viewer.close();});
 viewer.addEventListener("close",()=>{slot.querySelector("video")?.pause();slot.replaceChildren();active?.focus();});
}
