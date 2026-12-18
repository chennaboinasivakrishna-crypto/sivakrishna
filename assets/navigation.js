"use strict";
const siteHeader=document.querySelector(".header");
const menuButton=siteHeader?.querySelector(".nav-toggle");
const siteNav=siteHeader?.querySelector("#site-nav");
if(siteHeader&&menuButton&&siteNav){
 const mobile=window.matchMedia("(max-width: 680px)");
 const setOpen=open=>{menuButton.setAttribute("aria-expanded",String(open));};
 menuButton.hidden=false;
 siteHeader.classList.add("nav-enhanced");
 menuButton.addEventListener("click",()=>setOpen(menuButton.getAttribute("aria-expanded")!=="true"));
 siteNav.addEventListener("click",event=>{if(event.target.closest("a"))setOpen(false);});
 siteHeader.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&mobile.matches&&menuButton.getAttribute("aria-expanded")==="true"){
   setOpen(false); menuButton.focus();
  }
 });
 const reset=()=>setOpen(false);
 if(mobile.addEventListener)mobile.addEventListener("change",reset);
 else mobile.addListener(reset);
}
