/* ==========================================================
   HOMEPAGE.JS — only loaded by index.html
   ========================================================== */
(function(){
  'use strict';
  var pr = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* === Hero entrance animation === */
  if (!pr) {
    document.documentElement.classList.add('js-animate');
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      document.documentElement.classList.add('hero-loaded');
    })});
  }

  /* === Pause control: hero video plus ambient motion (marquees, glow, hint pulse) ===
     One button pauses everything that moves on its own (WCAG 2.2.2). Motion runs by default. */
  var motionPaused = false, motionHooks = [];
  var hv = document.querySelector('.hero-video-bg video'), ht = document.getElementById('hero-video-toggle');

  /* Hero video loads only on screens wider than 720px, without reduced motion or data saver.
     Phones keep the poster image and never download the 2-3 MB video. */
  var vidOn = false, setBtn = function(){};
  var wideMq = window.matchMedia('(min-width: 721px)');
  var attachVideo = function(){
    if (vidOn || !hv || pr || !wideMq.matches || (navigator.connection && navigator.connection.saveData)) return;
    hv.querySelectorAll('source[data-src]').forEach(function(s){ s.src = s.getAttribute('data-src'); });
    hv.preload = 'metadata';
    hv.load();
    vidOn = true;
    if (!motionPaused) { var pv = hv.play(); if (pv && pv.catch) pv.catch(function(){}); }
    setBtn();
  };
  attachVideo();
  if (wideMq.addEventListener) wideMq.addEventListener('change', attachVideo);

  if (ht) {
    var pauseSvg = ht.innerHTML;
    var playSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>';
    setBtn = function(){
      var what = vidOn ? 'video and animations' : 'animations';
      var lbl = (motionPaused ? 'Play ' : 'Pause ') + what;
      ht.setAttribute('aria-label', lbl);
      ht.setAttribute('title', lbl);
      ht.innerHTML = motionPaused ? playSvg : pauseSvg;
    };
    ht.addEventListener('click', function(){
      motionPaused = !motionPaused;
      document.documentElement.classList.toggle('motion-paused', motionPaused);
      if (hv && vidOn) {
        if (motionPaused) { hv.pause(); }
        else { var p0 = hv.play(); if (p0 && p0.catch) p0.catch(function(){}); }
      }
      motionHooks.forEach(function(fn){ fn(motionPaused); });
      setBtn();
    });
    setBtn();
  }

  /* === Flip cards ===
     The card's own title is its accessible name; the scope (back face) is its
     description, so screen readers can reach it without flipping. */
  document.querySelectorAll('.flip-card').forEach(function(c, n){
    var front = c.querySelector('.flip-face:not(.flip-face-back)');
    var back = c.querySelector('.flip-face-back');
    var title = c.querySelector('.service-title');
    var spec = c.querySelector('.flip-back-spec');

    if (title) {
      title.id = 'fc-title-' + n;
      c.setAttribute('aria-labelledby', title.id);
    }
    if (spec) {
      spec.id = 'fc-spec-' + n;
      c.setAttribute('aria-describedby', spec.id);
    }
    c.removeAttribute('aria-label');
    c.removeAttribute('aria-pressed');
    c.setAttribute('aria-expanded', 'false');

    /* Back face hidden from screen readers until flipped */
    if (back) back.setAttribute('aria-hidden', 'true');

    var tog = function(){
      var f = c.classList.toggle('is-flipped');
      c.setAttribute('aria-expanded', String(f));
      if (front) front.setAttribute('aria-hidden', f ? 'true' : 'false');
      if (back) back.setAttribute('aria-hidden', f ? 'false' : 'true');
    };
    c.addEventListener('click', tog);
    c.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); }
    });
  });

  /* === Equal flip-card heights === */
  var svcWrap = document.querySelector('.service-groups');
  if (svcWrap) {
    var eqCards = function(){
      svcWrap.style.setProperty('--card-h', '0px');
      var mx = 0;
      svcWrap.querySelectorAll('.flip-card-inner').forEach(function(i){ mx = Math.max(mx, i.offsetHeight); });
      svcWrap.style.setProperty('--card-h', mx + 'px');
    };
    var eqT;
    eqCards();
    window.addEventListener('resize', function(){ clearTimeout(eqT); eqT = setTimeout(eqCards, 120); });
    window.addEventListener('load', eqCards);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(eqCards);
  }

  /* === Flip card hint pulse === */
  if (!pr && 'IntersectionObserver' in window) {
    var flipHints = document.querySelectorAll('.flip-face:not(.flip-face-back) .flip-hint');
    if (flipHints.length) {
      var hintIO = new IntersectionObserver(function(en){
        en.forEach(function(e){
          if (e.isIntersecting) {
            e.target.classList.add('hint-pulse');
            hintIO.unobserve(e.target);
          }
        });
      }, {threshold:0.5});
      flipHints.forEach(function(h){ hintIO.observe(h); });
    }
  }

  /* === Impact carousel === */
  var caseData = [
    { tag: 'Analytical instrumentation', title: 'Nanoparticle counting startup', outcome: 'Identified 40+ qualified accounts and built a 6-month pipeline within 90 days of US launch', desc: 'Developing the US market for a nanoparticle counting platform — key account identification, competitive strategy, go-to-market planning, and digital marketing.' },
    { tag: 'Analytical instrumentation', title: 'Nanoparticle sizing startup', outcome: 'Positioned against 3 incumbent competitors and secured first US beta installations at 2 pharma accounts', desc: 'Sales, marketing, and strategic development for a nanoparticle sizing instrument entering the US market. Competitive positioning, key account mapping, and demand generation.' },
    { tag: 'Medical devices & SaaS', title: 'Medical device SaaS company', outcome: 'Delivered full product documentation suite and investor-ready growth narrative for Series A fundraising', desc: 'Product management, marketing, and sales development consulting. Full documentation set for product development, validation, regulatory, and support. Growth strategy and VC fundraising advisory.' },
    { tag: 'Stability & rheology', title: 'Stability analysis company', outcome: 'Launched LinkedIn presence from zero to consistent engagement and coordinated 3 conference booth activations in one season', desc: 'Social media management and conference planning for a manufacturer of stability analysis instrumentation for emulsions, dispersions, and concentrated systems.' },
    { tag: 'SaaS · Particle characterization', title: 'Particle Analytx', outcome: 'Built vendor-neutral analysis platform adopted across 4 instrument types, eliminating single-vendor dependency for regulated labs', desc: 'Instrument-agnostic image analysis platform with ML classification models. Reconciles cross-instrument data into a common framework, eliminating vendor lock-in in regulated environments.' }
  ];
  var cStage = document.getElementById('cases-stage');
  var cDots = document.getElementById('carousel-dots');
  var cNext = document.getElementById('case-next');
  var cPrev = document.getElementById('case-prev');
  var cIdx = 0;
  var cPanels = [];
  var cDotEls = [];
  var arrowSvg = '<svg class="arrow-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';
  if (cStage && cNext && cPrev) {
    var total = caseData.length;

    /* ARIA: make the stage a labelled carousel region */
    cStage.setAttribute('role', 'region');
    cStage.setAttribute('aria-roledescription', 'carousel');
    cStage.setAttribute('aria-label', 'Case studies');

    /* Live region for screen reader announcements */
    var liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    cStage.parentNode.insertBefore(liveRegion, cStage.nextSibling);

    caseData.forEach(function(c, i) {
      var n = i + 1;
      var el = document.createElement('article');
      el.className = 'case-panel carousel-hidden';
      el.setAttribute('role', 'group');
      el.setAttribute('aria-roledescription', 'slide');
      el.setAttribute('aria-label', 'Slide ' + n + ' of ' + total + ': ' + c.title);
      el.innerHTML = '<div class="case-top"><span class="mono case-counter">' + (n < 10 ? '0' : '') + n + ' / ' + (total < 10 ? '0' : '') + total + '</span><span class="mono tag-badge">' + c.tag + '</span></div><div class="case-bottom"><h3 class="case-title">' + c.title + '</h3><p class="case-desc body-sm">' + c.desc + '</p>' + (c.outcome ? '<p class="case-outcome"><span class="mono case-outcome-label">Outcome</span>' + c.outcome + '</p>' : '') + '<a href="https://bookings.cloud.microsoft/bookwithme/user/b769dde00a7c4ff5a83d43aaf8f538e4@marketinganalytx.com?anonymous&ismsaljsauthenabled&ep=plink" class="text-link case-link"><span>Ask about this work</span>' + arrowSvg + '</a></div>';
      cStage.appendChild(el);
      cPanels.push(el);
    });
    for (var j = 0; j < total; j++) {
      var dot = document.createElement('div');
      dot.className = 'carousel-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Go to slide ' + (j + 1));
      dot.setAttribute('tabindex', '0');
      (function(idx){
        dot.addEventListener('click', function(){ cIdx = idx; updateCarousel(); });
        dot.addEventListener('keydown', function(e){
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cIdx = idx; updateCarousel(); }
        });
      })(j);
      cDots.appendChild(dot);
      cDotEls.push(dot);
    }
    cDots.setAttribute('role', 'tablist');
    cDots.setAttribute('aria-label', 'Case study slides');

    function updateCarousel() {
      var li = (cIdx - 1 + total) % total;
      var ri = (cIdx + 1) % total;
      cPanels.forEach(function(p, i) {
        var isActive = (i === cIdx);
        if (i === li) { p.className = 'case-panel carousel-left'; }
        else if (isActive) { p.className = 'case-panel carousel-active'; }
        else if (i === ri) { p.className = 'case-panel carousel-right'; }
        else { p.className = 'case-panel carousel-hidden'; }
        p.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        p.inert = !isActive;
      });
      cDotEls.forEach(function(d, i) {
        var active = (i === cIdx);
        d.className = 'carousel-dot' + (active ? ' is-active' : '');
        d.setAttribute('aria-selected', active ? 'true' : 'false');
        d.setAttribute('tabindex', active ? '0' : '-1');
      });
      /* Announce to screen readers */
      liveRegion.textContent = caseData[cIdx].title + ', slide ' + (cIdx + 1) + ' of ' + total;
    }
    updateCarousel();
    cNext.addEventListener('click', function(){ cIdx = (cIdx + 1) % total; updateCarousel(); });
    cPrev.addEventListener('click', function(){ cIdx = (cIdx - 1 + total) % total; updateCarousel(); });
    document.addEventListener('keydown', function(e){
      if (!e.target.closest || !e.target.closest('.carousel-nav, #cases-stage')) return;
      if (e.key === 'ArrowRight') { cIdx = (cIdx + 1) % total; updateCarousel(); }
      if (e.key === 'ArrowLeft') { cIdx = (cIdx - 1 + total) % total; updateCarousel(); }
    });

    /* Touch swipe support */
    var touchStartX = 0;
    var touchStartY = 0;
    cStage.addEventListener('touchstart', function(e){
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, {passive: true});
    cStage.addEventListener('touchend', function(e){
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      /* Only trigger if horizontal swipe is dominant and > 40px */
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) { cIdx = (cIdx + 1) % total; }
        else { cIdx = (cIdx - 1 + total) % total; }
        updateCarousel();
      }
    }, {passive: true});
  }

  /* === Marquee scroll-velocity === */
  if (!pr) {
    var lY = window.scrollY, vel = 0;
    var rows = document.querySelectorAll('.marquee-row');
    var marqueeRunning = true;
    var um = function(){
      if (!marqueeRunning) return;
      var cY = window.scrollY;
      vel = vel * 0.85 + Math.abs(cY - lY) * 0.15;
      lY = cY;
      var r = Math.min(3.5, 1 + vel * 0.06);
      rows.forEach(function(rw){ rw.getAnimations().forEach(function(a){ a.playbackRate = r; }); });
      requestAnimationFrame(um);
    };
    document.addEventListener('visibilitychange', function(){
      if (!document.hidden) { marqueeRunning = true; requestAnimationFrame(um); }
      else { marqueeRunning = false; }
    });
    requestAnimationFrame(um);
  }

  /* === Stat counter animation === */
  if (!pr && 'IntersectionObserver' in window) {
    var ctr = document.querySelectorAll('[data-count-to]');
    var cio = new IntersectionObserver(function(en){
      en.forEach(function(ent){
        var el = ent.target, tgt = parseInt(el.dataset.countTo, 10), sfx = el.dataset.countSuffix || '';
        if (ent.isIntersecting) {
          var st = performance.now();
          var an = function(now){
            var p = Math.min((now - st) / 1200, 1);
            el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * tgt) + sfx;
            if (p < 1) requestAnimationFrame(an);
          };
          requestAnimationFrame(an);
        } else { el.textContent = '0' + sfx; }
      });
    }, {threshold:0.4});
    ctr.forEach(function(c){ cio.observe(c); });
  }

  /* === Sigmoid wave parallax === */
  if (!pr) {
    var wvs = document.querySelectorAll('.sigmoid-wave');
    var fct = [0.08, -0.05, 0.065];
    window.addEventListener('scroll', function(){
      var y = window.scrollY;
      wvs.forEach(function(w,i){ w.style.transform = 'translateX(' + (y * fct[i]) + 'px)'; });
    }, {passive:true});
  }

  /* === Orbital ellipse rotation === */
  if (!pr) {
    var orb = document.getElementById('orbital-svg');
    if (orb) {
      var ells = orb.querySelectorAll('ellipse');
      var ba = [0, 36, 72, 108, 144];
      window.addEventListener('scroll', function(){
        var y = window.scrollY;
        ells.forEach(function(el,i){
          el.setAttribute('transform', 'rotate(' + (ba[i] + y * 0.02) + ' 350 350)');
        });
      }, {passive:true});
    }
  }

  /* === Timeline shimmer — scroll-driven === */
  if (!pr) {
    var shimmer = document.getElementById('timeline-shimmer');
    var axisEl = shimmer ? shimmer.parentElement : null;
    if (shimmer && axisEl) {
      window.addEventListener('scroll', function(){
        var rect = axisEl.getBoundingClientRect();
        var h = window.innerHeight;
        var start = h * 0.7;
        var end = -rect.height;
        var progress = (start - rect.top) / (start - end);
        progress = Math.max(0, Math.min(1, progress));
        var axisW = axisEl.offsetWidth;
        shimmer.style.left = (progress * (axisW + 120) - 120) + 'px';
      }, {passive: true});
    }
  }

  /* === Typewriter quote === */
  if (!pr) {
    var twQ = document.getElementById('typewriter-quote');
    if (twQ && 'IntersectionObserver' in window) {
      var twText = twQ.textContent;
      twQ.innerHTML = '';
      for (var i = 0; i < twText.length; i++) {
        var sp = document.createElement('span');
        sp.className = 'tw-char';
        sp.textContent = twText[i];
        twQ.appendChild(sp);
      }
      var twChars = twQ.querySelectorAll('.tw-char');
      var twStarted = false;
      var twTarget = twQ.closest('.sf-callout') || twQ;
      var twIO = new IntersectionObserver(function(en){
        en.forEach(function(e){
          if (e.isIntersecting && !twStarted) {
            twStarted = true;
            setTimeout(function(){
              var totalChars = twChars.length;
              twChars.forEach(function(c, idx){
                setTimeout(function(){
                  c.style.visibility = 'visible';
                  if (idx === totalChars - 1) twQ.classList.add('tw-done');
                }, idx * 28);
              });
            }, 0);
          }
        });
      }, {threshold:0.4});
      twIO.observe(twTarget);
    }
  }

  /* === Ambient glow canvas === */
  if (!pr) {
    var cv = document.getElementById('bokeh-canvas');
    if (cv) {
      var cx = cv.getContext('2d');
      if (cx) {
        var w = 0, h = 0, dp = Math.min(window.devicePixelRatio || 1, 2);
        var rs = function(){
          w = window.innerWidth; h = window.innerHeight;
          dp = Math.min(window.devicePixelRatio || 1, 2);
          cv.width = Math.round(w * dp); cv.height = Math.round(h * dp);
          cx.setTransform(dp, 0, 0, dp, 0, 0);
        };
        rs();
        window.addEventListener('resize', rs);

        var glows = [
          {x:0.12, y:0.15, r:260, pf:0.08, ph:0,   c:'22,104,114'},
          {x:0.88, y:0.1,  r:200, pf:0.12, ph:1.5, c:'201,148,30'},
          {x:0.5,  y:0.45, r:320, pf:0.06, ph:3,   c:'36,158,174'},
          {x:0.2,  y:0.7,  r:240, pf:0.1,  ph:4.5, c:'201,148,30'},
          {x:0.78, y:0.85, r:280, pf:0.09, ph:2,   c:'126,32,64'}
        ];
        var sY = window.scrollY, glowT = 0;

        /* Dark sections, measured once and again only when the page layout changes (not every frame) */
        var dks = document.querySelectorAll('.hero-section,.section-how-it-works,.section-next-step');
        var dkRanges = [];
        var measure = function(){
          var y = window.scrollY;
          dkRanges = [].map.call(dks, function(s){ var r = s.getBoundingClientRect(); return [r.top + y, r.bottom + y]; });
        };
        var gvt = function(){
          var vm = sY + h / 2;
          for (var i = 0; i < dkRanges.length; i++) { if (vm >= dkRanges[i][0] && vm <= dkRanges[i][1]) return 'd'; }
          return 'l';
        };

        var df = function(){
          drawQueued = false;
          cx.clearRect(0, 0, w, h);
          var st = gvt();
          var alpha = st === 'd' ? 0.22 : 0.15;  /* glow strength: over dark sections : over light sections */
          glows.forEach(function(g){
            var ox = Math.sin(glowT + g.ph) * 25;
            var oy = Math.cos(glowT * 0.7 + g.ph) * 18;
            var py = g.y * h * 2.5 - sY * g.pf;
            py = ((py % (h + g.r * 2)) + h + g.r * 2) % (h + g.r * 2) - g.r;
            var gd = cx.createRadialGradient(g.x * w + ox, py + oy, 0, g.x * w + ox, py + oy, g.r);
            gd.addColorStop(0, 'rgba(' + g.c + ',' + alpha + ')');
            gd.addColorStop(0.5, 'rgba(' + g.c + ',' + (alpha * 0.4) + ')');
            gd.addColorStop(1, 'transparent');
            cx.fillStyle = gd;
            cx.fillRect(0, 0, w, h);
          });
        };
        /* At most one draw per frame, however many scroll events arrive */
        var drawQueued = false;
        var queueDraw = function(){ if (!drawQueued && !document.hidden) { drawQueued = true; requestAnimationFrame(df); } };
        window.addEventListener('scroll', function(){ sY = window.scrollY; queueDraw(); }, {passive:true});
        window.addEventListener('resize', function(){ measure(); queueDraw(); });
        window.addEventListener('load', function(){ measure(); queueDraw(); });
        if ('ResizeObserver' in window) { new ResizeObserver(function(){ measure(); queueDraw(); }).observe(document.body); }

        /* Drift ticks about 10 times a second (it moves ~25px over a minute, so 60fps adds nothing).
           One timer only; it stops while the tab is hidden or the visitor has paused motion (issue 4 control).
           Scrolling still repositions the glow while paused, since the visitor is causing that movement. */
        var DRIFT_PER_MS = 0.00012, TICK_MS = 100, driftTimer = null, lastTick = 0;
        var tick = function(){
          var now = performance.now();
          glowT += (now - lastTick) * DRIFT_PER_MS;
          lastTick = now;
          queueDraw();
          driftTimer = setTimeout(tick, TICK_MS);
        };
        var startDrift = function(){ if (driftTimer || document.hidden || motionPaused) return; lastTick = performance.now(); driftTimer = setTimeout(tick, TICK_MS); };
        var stopDrift = function(){ clearTimeout(driftTimer); driftTimer = null; };
        document.addEventListener('visibilitychange', function(){ if (document.hidden) stopDrift(); else { startDrift(); queueDraw(); } });
        motionHooks.push(function(paused){ if (paused) stopDrift(); else startDrift(); });

        measure();
        queueDraw();
        startDrift();
      }
    }
  }

  // Latest from Insight: arrow buttons scroll the feed one card at a time (native swipe and scroll work without JS)
  (function initInsightFeed(){
    var feed = document.getElementById('insight-feed');
    var buttons = document.getElementById('insight-feed-buttons');
    if (!feed || !buttons) return;
    var prev = document.getElementById('insight-prev');
    var next = document.getElementById('insight-next');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    function step(){
      var item = feed.querySelector('.insight-feed-item');
      var gap = parseFloat(getComputedStyle(feed).columnGap) || 0;
      return item ? item.getBoundingClientRect().width + gap : feed.clientWidth;
    }
    function update(){
      prev.disabled = feed.scrollLeft <= 2;
      next.disabled = feed.scrollLeft + feed.clientWidth >= feed.scrollWidth - 2;
      buttons.hidden = feed.scrollWidth <= feed.clientWidth + 2;
    }
    function go(dir){ feed.scrollBy({ left: dir * step(), behavior: reduce.matches ? 'auto' : 'smooth' }); }
    prev.addEventListener('click', function(){ go(-1); });
    next.addEventListener('click', function(){ go(1); });
    feed.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

})();
