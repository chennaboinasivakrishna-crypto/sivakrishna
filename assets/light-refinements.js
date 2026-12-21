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
/* Progressive mobile-only compact views; restore all content at desktop widths. */
(() => {
  const mobile = window.matchMedia('(max-width: 680px)');
  const skills = Array.from(document.querySelectorAll('#skills .skill-card')).map(card => ({
    full: card.querySelector('.skill-full'),
    short: card.querySelector('.skill-short'),
    button: card.querySelector('.skill-read-more'),
    heading: card.querySelector('h3')?.textContent || 'this service',
    expanded: false
  })).filter(item => item.full && item.short && item.button);
  const source = document.querySelector('#seo-resources');
  const links = source ? Array.from(source.querySelectorAll('.resources-grid .resource-link')) : [];
  const descriptions = links.map(link => link.querySelector('.resource-detail')).filter(Boolean);
  const sourceButton = source?.querySelector('.source-read-more');
  const approach = source?.querySelector('.link-approach');
  const policy = source?.querySelector('.resource-foot');
  const sourceLimit = 3;
  let sourcesExpanded = false;
  const updateSkill = item => {
    const compact = mobile.matches;
    item.full.hidden = compact && !item.expanded;
    item.short.hidden = !compact || item.expanded;
    item.button.hidden = !compact;
    item.button.setAttribute('aria-expanded', String(!compact || item.expanded));
    item.button.setAttribute('aria-label', (item.expanded ? 'Read less about ' : 'Read more about ') + item.heading);
    item.button.innerHTML = item.expanded ? 'Read less <span aria-hidden="true">−</span>' : 'Read more <span aria-hidden="true">+</span>';
  };
  const updateSources = () => {
    if (!sourceButton || links.length <= sourceLimit) return;
    const compact = mobile.matches;
    const minimized = compact && !sourcesExpanded;
    links.forEach((link, index) => {link.hidden = minimized && index >= sourceLimit;});
    descriptions.forEach(description => {description.hidden = minimized;});
    if (approach) approach.hidden = minimized;
    if (policy) policy.hidden = minimized;
    sourceButton.hidden = !compact;
    sourceButton.setAttribute('aria-expanded', String(!minimized));
    sourceButton.innerHTML = sourcesExpanded ? 'Show fewer sources <span aria-hidden="true">−</span>' : 'Show '+(links.length-sourceLimit)+' more sources <span aria-hidden="true">+</span>';
  };
  const keepVisible = button => {
    const rect = button.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) button.scrollIntoView({block:'nearest',behavior:'auto'});
  };
  skills.forEach(item => item.button.addEventListener('click', () => {
    item.expanded = !item.expanded;
    updateSkill(item);
    if (!item.expanded) keepVisible(item.button);
  }));
  sourceButton?.addEventListener('click', () => {
    sourcesExpanded = !sourcesExpanded;
    updateSources();
    if (!sourcesExpanded) keepVisible(sourceButton);
  });
  const sync = () => {skills.forEach(updateSkill);updateSources();};
  if (mobile.addEventListener) mobile.addEventListener('change',sync);
  else if (mobile.addListener) mobile.addListener(sync);
  sync();
})();
