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
  const controls=document.createElement("div");
  controls.className="work-swipe-controls";
  controls.hidden=true;
  const hint=document.createElement("span");
  hint.textContent="Swipe to explore";
  const arrows=document.createElement("div");
  arrows.className="work-swipe-arrows";
  const prev=document.createElement("button"), next=document.createElement("button");
  [prev,next].forEach((arrow,i)=>{
   arrow.type="button";arrow.className="work-swipe-arrow";
   arrow.textContent=i?"→":"←";
   arrow.setAttribute("aria-label",(i?"Next ":"Previous ")+heading);
   arrow.setAttribute("aria-controls",grid.id);
   arrows.append(arrow);
  });
  controls.append(hint,arrows);grid.before(controls);
  function updateArrows(){
   prev.disabled=grid.scrollLeft<=2;
   next.disabled=grid.scrollLeft+grid.clientWidth>=grid.scrollWidth-2;
  }
  function slide(direction){
   const step=items[0].getBoundingClientRect().width+12;
   grid.scrollBy({left:direction*step,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  }
  prev.addEventListener("click",()=>slide(-1));
  next.addEventListener("click",()=>slide(1));
  grid.addEventListener("scroll",updateArrows,{passive:true});
  let expanded=false,gridView=false;
  function render(){
   const mobile=compact.matches;
   button.hidden=false;
   grid.classList.toggle("mobile-grid-view",mobile&&gridView);
   controls.hidden=!mobile||gridView;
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
     requestAnimationFrame(updateArrows);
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

/* Run the archive light sweep once when the card is clearly in view. */
const archiveCards=document.querySelectorAll("#work .work-archive-card");
if(archiveCards.length&&"IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const archiveObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting&&entry.intersectionRatio>=0.35){
    entry.target.classList.add("archive-sweep");
    observer.unobserve(entry.target);
   }
  });
 },{threshold:0.35});
 archiveCards.forEach(card=>archiveObserver.observe(card));
}
