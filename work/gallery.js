"use strict";
const gallery=document.querySelector("[data-work-gallery]");
const viewer=document.querySelector("#work-viewer");
if(gallery&&viewer){
 const cards=[...gallery.querySelectorAll(".work-card")];
 const slot=viewer.querySelector(".work-view-media"),title=viewer.querySelector("#work-view-title"),close=viewer.querySelector(".work-close");
 let active=null;
 const compact=window.matchMedia("(max-width: 680px)");
 gallery.querySelectorAll("[data-work-group]").forEach(group=>{
  const grid=group.querySelector("[data-limit]"),button=group.querySelector(".work-expand");
  if(!grid||!button)return;
  const items=[...grid.querySelectorAll(".work-card")],limit=Number(grid.dataset.limit);
  if(items.length<=limit)return;
  const heading=group.querySelector("h3")?.textContent?.trim()||"Designs";
  const hint=document.createElement("p");
  hint.className="work-swipe-hint";
  hint.textContent="Swipe to explore all "+items.length+" →";
  hint.hidden=true;
  grid.before(hint);
  let expanded=false,gridView=false;
  function render(){
   const mobile=compact.matches;
   button.hidden=false;
   grid.classList.toggle("mobile-grid-view",mobile&&gridView);
   hint.hidden=!mobile||gridView;
   if(mobile){
    items.forEach(c=>c.hidden=false);
    button.removeAttribute("aria-expanded");
    button.setAttribute("aria-pressed",String(gridView));
    button.textContent=gridView?"Swipe view ↔":"View all "+items.length+" ↗";
    button.setAttribute("aria-label",gridView?"Switch "+heading+" to swipe view":"View all "+items.length+" "+heading+" in a grid");
    if(!gridView){
     grid.tabIndex=0;
     grid.setAttribute("role","region");
     grid.setAttribute("aria-label",heading+" — horizontal gallery");
    }else{
     grid.removeAttribute("tabindex");grid.removeAttribute("role");grid.removeAttribute("aria-label");
    }
   }else{
    items.forEach((c,i)=>c.hidden=!expanded&&i>=limit);
    button.removeAttribute("aria-pressed");button.removeAttribute("aria-label");
    button.setAttribute("aria-expanded",String(expanded));
    button.textContent=expanded?"Show fewer ↑":"View all "+items.length+" ↗";
    grid.removeAttribute("tabindex");grid.removeAttribute("role");grid.removeAttribute("aria-label");
   }
  }
  render();
  button.addEventListener("click",()=>{
   if(compact.matches){gridView=!gridView;grid.scrollLeft=0;}else{expanded=!expanded;}
   render();
  });
  compact.addEventListener("change",()=>{grid.scrollLeft=0;render();});
 });
 cards.forEach(c=>{
  const link=c.querySelector(".work-media");
  link.addEventListener("click",e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof viewer.showModal!=="function")return;
   e.preventDefault();active=link;
   const isVideo=c.dataset.category==="videos",media=document.createElement(isVideo?"video":"img");
   if(isVideo){media.controls=true;media.preload="metadata";media.playsInline=true;media.poster=link.dataset.poster;media.setAttribute("aria-label",c.dataset.title);}else{media.alt=c.dataset.title;}
   media.src=link.href;
   title.textContent=c.dataset.title;slot.replaceChildren(media);viewer.showModal();
   if(isVideo){const playback=media.play();if(playback&&typeof playback.catch==="function")playback.catch(()=>{});}
  });
 });
 close.addEventListener("click",()=>viewer.close());
 viewer.addEventListener("click",e=>{if(e.target===viewer)viewer.close();});
 viewer.addEventListener("close",()=>{slot.querySelector("video")?.pause();slot.replaceChildren();active?.focus();});
}
