
   document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.getElementById('heroMenu');
  const actions=document.getElementById('heroActions');
  const replay=document.getElementById('replayIntro');
  const mobileHero=document.querySelector('.hero-mobile');
  const mobileToggle=document.getElementById('mobileMenuToggle');
  const mobileMenu=document.getElementById('mobileMenu');
  const mobileClose=mobileMenu.querySelector('.mobile-menu-close');
  const mobileBackdrop=mobileHero.querySelector('.mobile-menu-backdrop');

  const setMobileMenuOpen=open=>{
    mobileHero.classList.toggle('mobile-menu-open',open);
    document.body.classList.toggle('mobile-menu-open',open);
    mobileToggle.setAttribute('aria-expanded',String(open));
    mobileMenu.setAttribute('aria-hidden',String(!open));
    mobileMenu.inert=!open;
    if(open) mobileClose.focus();
    else mobileToggle.focus();
  };

  mobileToggle.addEventListener('click',()=>setMobileMenuOpen(true));
  mobileClose.addEventListener('click',()=>setMobileMenuOpen(false));
  mobileBackdrop.addEventListener('click',()=>setMobileMenuOpen(false));
  mobileMenu.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click',()=>setMobileMenuOpen(false));
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && mobileHero.classList.contains('mobile-menu-open')){
      setMobileMenuOpen(false);
    }
  });

  window.setTimeout(()=>{
    menu.classList.add('reveal');
    actions.classList.add('reveal');
    replay.classList.add('visible');
  },19000);

  replay.addEventListener('click',()=>{
    replay.classList.remove('visible');
    menu.classList.remove('reveal');
    actions.classList.remove('reveal');
    const current=document.querySelector('.narrative');
    const fresh=current.cloneNode(true);
    current.replaceWith(fresh);
    window.setTimeout(()=>{
      menu.classList.add('reveal');
      actions.classList.add('reveal');
      replay.classList.add('visible');
    },19000);
  });

  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click',event=>{
      const selector=link.getAttribute('href');
      const target=document.querySelector(selector);
      if(target){
        event.preventDefault();
        const header=document.querySelector('header');
        const offset=header ? Math.ceil(header.getBoundingClientRect().height) + 12 : 84;
        const top=Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
        window.scrollTo({top,behavior:'auto'});
        if(history && history.replaceState){ history.replaceState(null,'',selector); }
      }
    });
  });

  const top=document.getElementById('backTop');
  window.addEventListener('scroll',()=>top.classList.toggle('visible',window.scrollY>500),{passive:true});
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
});
  