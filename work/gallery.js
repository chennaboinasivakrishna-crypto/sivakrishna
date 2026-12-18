"use strict";
const gallery=document.querySelector("[data-work-gallery]");
const viewer=document.querySelector("#work-viewer");
if(gallery&&viewer){
 const cards=[...gallery.querySelectorAll(".work-card")];
 const slot=viewer.querySelector(".work-view-media"),title=viewer.querySelector("#work-view-title"),close=viewer.querySelector(".work-close");
 let active=null;
 gallery.querySelectorAll("[data-work-group]").forEach(group=>{
  const grid=group.querySelector("[data-limit]"),button=group.querySelector(".work-expand"),items=[...grid.querySelectorAll(".work-card")],limit=Number(grid.dataset.limit);
  if(items.length<=limit)return;
  let expanded=false;
  function render(){items.forEach((c,i)=>c.hidden=!expanded&&i>=limit);button.setAttribute("aria-expanded",String(expanded));button.textContent=expanded?"Show fewer ↑":"View all "+items.length+" ↗";}
  button.hidden=false;render();
  button.addEventListener("click",()=>{expanded=!expanded;render();});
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
