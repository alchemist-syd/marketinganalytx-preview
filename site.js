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
  items.forEach(function(item){
    var btn = item.querySelector('.accordion-trigger');
    if (!btn) return;
    btn.addEventListener('click', function(){
      var isO = item.classList.contains('is-open');
      items.forEach(function(o){
        o.classList.remove('is-open');
        var ob = o.querySelector('.accordion-trigger');
        if (ob) ob.setAttribute('aria-expanded','false');
      });
      if (!isO) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded','true');
      }
    });
  });

})();
