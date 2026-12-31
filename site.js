/* ==========================================================
   SITE.JS — shared across all pages
   ========================================================== */
(function(){
  'use strict';
  var pr = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* === Scroll-driven animation fallback (IntersectionObserver) === */
  if (!CSS.supports('animation-timeline','view()') && !pr) {
    var sdEls = document.querySelectorAll('.sd-fade-up,.sd-slide-left,.sd-slide-right,.sd-scale-in,.spectrum-stripe,.reg-divider');
    if ('IntersectionObserver' in window) {
      var sdIO = new IntersectionObserver(function(en, obs){
        en.forEach(function(e){
          if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
        });
      }, {threshold:0.12, rootMargin:'0px 0px -30px 0px'});
      sdEls.forEach(function(el){ sdIO.observe(el); });
    } else {
      sdEls.forEach(function(el){ el.classList.add('is-visible'); });
    }
  }

  /* === FAQ accordion === */
  var items = document.querySelectorAll('#faq-accordion .accordion-item');
  items.forEach(function(item, idx){
    var btn = item.querySelector('.accordion-trigger');
    var panel = item.querySelector('.accordion-panel');
    if (!btn || !panel) return;

    /* Wire up aria-controls ↔ id */
    var panelId = 'faq-panel-' + idx;
    var triggerId = 'faq-trigger-' + idx;
    panel.id = panelId;
    btn.id = triggerId;
    btn.setAttribute('aria-controls', panelId);
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', triggerId);

    /* Set initial aria-hidden state */
    var isInitiallyOpen = item.classList.contains('is-open');
    panel.setAttribute('aria-hidden', isInitiallyOpen ? 'false' : 'true');

    btn.addEventListener('click', function(){
      var isO = item.classList.contains('is-open');
      items.forEach(function(o){
        o.classList.remove('is-open');
        var ob = o.querySelector('.accordion-trigger');
        var op = o.querySelector('.accordion-panel');
        if (ob) ob.setAttribute('aria-expanded','false');
        if (op) op.setAttribute('aria-hidden','true');
      });
      if (!isO) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded','true');
        panel.setAttribute('aria-hidden','false');
      }
    });
  });

})();

/* === Header dropdowns === */
(function(){
  var items = document.querySelectorAll('.nav-item.has-dropdown');
  function close(it){ it.classList.remove('is-open'); var b=it.querySelector('.nav-toggle'); if(b) b.setAttribute('aria-expanded','false'); }
  items.forEach(function(it){
    var b = it.querySelector('.nav-toggle');
    b.addEventListener('click', function(){
      var open = !it.classList.contains('is-open');
      items.forEach(close);
      if (open) { it.classList.add('is-open'); b.setAttribute('aria-expanded','true'); }
    });
    it.addEventListener('mouseenter', function(){ b.setAttribute('aria-expanded','true'); });
    it.addEventListener('mouseleave', function(){ if(!it.classList.contains('is-open')) b.setAttribute('aria-expanded','false'); });
  });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ items.forEach(close); if(document.activeElement && document.activeElement.blur && document.activeElement.closest('.nav-dropdown')) document.activeElement.closest('.nav-item').querySelector('.nav-toggle').focus(); } });
  document.addEventListener('click', function(e){ if(!e.target.closest('.nav-item')) items.forEach(close); });
})();

/* === Mobile menu (1080px and under) === */
(function(){
  var btn = document.querySelector('.menu-btn'), panel = document.getElementById('mobile-menu');
  if (!btn || !panel) return;
  var root = document.documentElement;
  function isOpen(){ return btn.getAttribute('aria-expanded') === 'true'; }
  function setOpen(open, returnFocus){
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.hidden = !open;
    root.classList.toggle('menu-open', open);
    if (open) panel.style.setProperty('--mm-top', Math.round(btn.closest('.site-header').getBoundingClientRect().bottom) + 'px');
    if (open) { var f = panel.querySelector('.mm-toggle'); if (f) f.focus(); }
    else if (returnFocus) { btn.focus(); }
  }
  btn.addEventListener('click', function(){ setOpen(!isOpen(), true); });

  /* Accordion: one section open at a time */
  var toggles = panel.querySelectorAll('.mm-toggle');
  toggles.forEach(function(t){
    t.addEventListener('click', function(){
      var open = t.getAttribute('aria-expanded') !== 'true';
      toggles.forEach(function(o){ o.setAttribute('aria-expanded', 'false'); document.getElementById(o.getAttribute('aria-controls')).hidden = true; });
      t.setAttribute('aria-expanded', String(open));
      document.getElementById(t.getAttribute('aria-controls')).hidden = !open;
    });
  });

  panel.addEventListener('click', function(e){ if (e.target.closest('a')) setOpen(false, false); });

  /* Escape closes; Tab stays inside the menu button and panel while open */
  document.addEventListener('keydown', function(e){
    if (!isOpen()) return;
    if (e.key === 'Escape') { setOpen(false, true); return; }
    if (e.key !== 'Tab') return;
    var f = [btn].concat([].slice.call(panel.querySelectorAll('button, a[href]')).filter(function(el){ return el.offsetParent !== null; }));
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  window.matchMedia('(min-width: 1081px)').addEventListener('change', function(m){ if (m.matches && isOpen()) setOpen(false, false); });
})();

/* === HubSpot form fallback ===
   Lead-form pages carry a hidden <p data-hs-fallback="#form-target">. If HubSpot's script is
   blocked (often by an ad blocker) or the form has not rendered after 8 seconds, show it. */
(function(){
  'use strict';
  document.querySelectorAll('[data-hs-fallback]').forEach(function(fb){
    var target = document.querySelector(fb.getAttribute('data-hs-fallback'));
    if (!target) return;
    function rendered(){ return !!target.querySelector('form, iframe'); }
    function check(){ if (!rendered()) fb.hidden = false; }
    if ('MutationObserver' in window) {
      new MutationObserver(function(){ if (rendered()) fb.hidden = true; }).observe(target, { childList: true, subtree: true });
    }
    if (!window.hbspt) check(); else setTimeout(check, 8000);
  });
})();
