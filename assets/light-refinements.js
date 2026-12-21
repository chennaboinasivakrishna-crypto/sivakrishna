/* Homepage-only controls: native scrolling and explicit, user-reviewed enquiry drafts. */
(() => {
  const reel=document.querySelector('#homepage-reels');
  if(reel){
    const nav=document.createElement('div');nav.className='reel-nav';nav.hidden=true;
    nav.innerHTML='<span>Swipe or tap to explore</span><div class="reel-arrows"><button class="reel-arrow" type="button" aria-label="Previous video" aria-controls="homepage-reels">‹</button><button class="reel-arrow" type="button" aria-label="Next video" aria-controls="homepage-reels">›</button></div>';
    reel.before(nav);
    const [previous,next]=nav.querySelectorAll('button');
    const refresh=()=>{const max=reel.scrollWidth-reel.clientWidth;nav.hidden=max<3;previous.disabled=reel.scrollLeft<3;next.disabled=reel.scrollLeft>=max-3;const hint=document.querySelector('#work .reel-swipe-hint');if(hint)hint.hidden=!nav.hidden;};
    const move=(direction)=>{const first=reel.firstElementChild;if(!first)return;const step=first.getBoundingClientRect().width+(parseFloat(getComputedStyle(reel).columnGap)||0);reel.scrollBy({left:direction*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
    previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    reel.addEventListener('scroll',refresh,{passive:true});window.addEventListener('resize',refresh);if('ResizeObserver' in window)new ResizeObserver(refresh).observe(reel);refresh();
  }
  const form=document.querySelector('.brief-form');
  if(form){
    const feedback=form.querySelector('.brief-feedback');
    form.addEventListener('submit',event=>{
      event.preventDefault();if(!form.reportValidity())return;
      const v=new FormData(form);const goal=String(v.get('goal')||'').trim();
      if(!goal){feedback.textContent='Please describe your goal.';form.elements.goal.focus();return;}
      const parts=['Hello Siva Krishna, I would like to discuss a project.'];
      for(const [key,label] of [['name','Name'],['website','Website'],['service','Service']]){const value=String(v.get(key)||'').trim();if(value)parts.push(label+': '+value);}
      parts.push('Goal: '+goal);const message=parts.join('\n');
      const channel=event.submitter?.value||'whatsapp';
      if(channel==='email'){window.location.href='mailto:chennaboinasivakrishna@gmail.com?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent(message);}
      else{window.open('https://wa.me/918008591938?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');}
      feedback.textContent='Review the draft in the selected app before sending. If it does not open, use the direct contact links above.';
    });
    form.querySelectorAll('button[type=submit]').forEach(b=>b.disabled=false);
  }
})();