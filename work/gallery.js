"use strict";
const tiles=[...document.querySelectorAll(".tile")],viewer=document.querySelector("#viewer"),slot=document.querySelector("#view-media");
let active=null;
for(const tile of tiles){
 const button=tile.querySelector(".media"),title=tile.querySelector("h3").textContent;
 button.addEventListener("click",()=>{
  active=button;
  const isVideo=tile.dataset.kind==="videos",media=document.createElement(isVideo?"video":"img");
  if(isVideo){media.controls=true;media.preload="metadata";media.playsInline=true;media.poster=tile.dataset.poster;media.setAttribute("aria-label",title);}else{media.alt=title;}
  media.src=tile.dataset.uploaded;
  slot.replaceChildren(media);
  document.querySelector("#view-title").textContent=title;
  viewer.showModal();
 });
}
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===button)));
 document.querySelectorAll(".collection").forEach(s=>s.hidden=button.dataset.filter!=="all"&&s.dataset.kind!==button.dataset.filter);
}));
document.querySelector(".close").addEventListener("click",()=>viewer.close());
viewer.addEventListener("click",e=>{if(e.target===viewer)viewer.close();});
viewer.addEventListener("close",()=>{slot.querySelector("video")?.pause();slot.replaceChildren();active?.focus();});
