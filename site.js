/* Marketing Analytx — site behaviour: mobile nav, scroll reveal, animations. */
(function(){
  var hdr=document.querySelector('.hdr'),tog=document.querySelector('.navtoggle');
  if(tog&&hdr){tog.addEventListener('click',function(){var o=hdr.classList.toggle('open');tog.setAttribute('aria-expanded',o?'true':'false')})}
  var els=document.querySelectorAll('[data-reveal]');
  if(els.length){
    if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion:reduce)').matches){
      for(var i=0;i<els.length;i++)els[i].classList.add('in');
    }else{
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting)return;
          var d=parseInt(e.target.getAttribute('data-reveal')||'0',10)||0;
          setTimeout(function(){e.target.classList.add('in')},d);
          io.unobserve(e.target);
        })
      },{rootMargin:'0px 0px -12% 0px',threshold:.08});
      for(var j=0;j<els.length;j++)io.observe(els[j]);
    }
  }

  /* ═══ 1. SCROLL PROGRESS BAR ═══ */
  var progressBar=document.querySelector('.ma-scroll-progress');
  function updateProgress(){
    if(!progressBar)return;
    var scrollTop=window.scrollY||document.documentElement.scrollTop;
    var docHeight=document.documentElement.scrollHeight-window.innerHeight;
    var pct=docHeight>0?Math.min(100,Math.max(0,(scrollTop/docHeight)*100)):0;
    progressBar.style.width=pct.toFixed(1)+'%';
  }

  /* ═══ 2. PARTICLE STREAM SPINE ═══ */
  var spineWrap=document.getElementById('spineWrap');
  var spineBeam=document.getElementById('spineBeam');
  var spineParticle=document.getElementById('spineParticle');
  var spineNodes=document.querySelectorAll('[data-spine-node]');
  var spineCards=document.querySelectorAll('[data-spine-card]');
  var orbitContainer=document.getElementById('spineOrbit');
  if(orbitContainer){
    for(var k=0;k<20;k++){
      var dot=document.createElement('div');
      dot.className='spine-orbit-dot';
      dot.style.top=(5+k*4.5)+'%';
      dot.style.left='50%';
      var dur=2.5+Math.random()*3;
      dot.style.animation=(k%2===0?'orbitCW':'orbitCCW')+' '+dur.toFixed(1)+'s linear infinite';
      dot.style.animationDelay=(-Math.random()*dur).toFixed(1)+'s';
      var sz=(3+Math.random()*3)+'px';
      dot.style.width=sz;dot.style.height=sz;
      orbitContainer.appendChild(dot);
    }
  }
  function updateSpine(){
    if(!spineWrap)return;
    var rect=spineWrap.getBoundingClientRect();
    var viewMid=window.innerHeight*0.58;
    var progress=(viewMid-rect.top)/Math.max(1,rect.height);
    progress=Math.max(0,Math.min(1,progress));
    var pct=(progress*100).toFixed(1)+'%';
    if(spineBeam)spineBeam.style.height=pct;
    if(spineParticle)spineParticle.style.top=pct;
    var activeIdx=-1;
    spineNodes.forEach(function(node,idx){
      var nRect=node.getBoundingClientRect();
      if(nRect.top<=viewMid){node.classList.add('is-active');activeIdx=idx}
      else{node.classList.remove('is-active')}
    });
    spineCards.forEach(function(card,idx){
      card.classList.remove('is-future','is-focused','is-past');
      if(idx===activeIdx)card.classList.add('is-focused');
      else if(idx<activeIdx)card.classList.add('is-past');
      else card.classList.add('is-future');
    });
  }

  /* ═══ 3. TEAL GLOW CARD EFFECTS ═══ */
  document.querySelectorAll('.glow-card').forEach(function(card){
    if(!card.querySelector('.reticule')){
      ['tl','tr','bl','br'].forEach(function(pos){
        var span=document.createElement('span');
        span.className='reticule reticule--'+pos;
        span.setAttribute('aria-hidden','true');
        span.textContent='+';
        card.appendChild(span);
      });
    }
    card.addEventListener('mousemove',function(e){
      var rect=card.getBoundingClientRect();
      card.style.setProperty('--mx',(e.clientX-rect.left)+'px');
      card.style.setProperty('--my',(e.clientY-rect.top)+'px');
    });
  });

  /* ═══ SCROLL HANDLER ═══ */
  window.addEventListener('scroll',function(){
    updateProgress();
    updateSpine();
  },{passive:true});
  updateProgress();
  updateSpine();

  /* ═══ 4. FLIP CARDS: TAP-TO-FLIP ON TOUCH ═══ */
  if(!window.matchMedia('(hover:hover)').matches){
    document.querySelectorAll('.flip-card').forEach(function(card){
      card.addEventListener('click',function(e){
        if(!card.classList.contains('is-flipped')){
          e.preventDefault();
          document.querySelectorAll('.flip-card.is-flipped').forEach(function(c){c.classList.remove('is-flipped')});
          card.classList.add('is-flipped');
        }
      });
    });
  }

  /* ═══ 5. FAQ ACCORDION ═══ */
  var faqItems=document.querySelectorAll('.faq-item');
  faqItems.forEach(function(item){
    var trigger=item.querySelector('.faq-item__trigger');
    if(!trigger)return;
    trigger.addEventListener('click',function(){
      var isOpen=item.classList.contains('is-open');
      faqItems.forEach(function(i){
        i.classList.remove('is-open');
        var t=i.querySelector('.faq-item__trigger');
        if(t)t.setAttribute('aria-expanded','false');
      });
      if(!isOpen){
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded','true');
      }
    });
  });

  /* ═══ 6. TYPEWRITER QUOTE ANIMATION ═══ */
  var reducedMotion=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!reducedMotion){
    document.querySelectorAll('.voice').forEach(function(el){
      var text=el.textContent.trim();
      if(!text)return;
      el.setAttribute('aria-label',text);
      /* Wrap every character in a span, all invisible. Layout is locked from the start. */
      el.textContent='';
      var chars=[];
      for(var c=0;c<text.length;c++){
        var span=document.createElement('span');
        span.textContent=text[c];
        span.style.visibility='hidden';
        el.appendChild(span);
        chars.push(span);
      }
      var cursor=document.createElement('span');
      cursor.className='tw-cursor';
      cursor.setAttribute('aria-hidden','true');
      el.appendChild(cursor);
      var started=false;
      function getDelay(ch){
        if(ch==='.'||ch===','||ch==='—')return 160+Math.random()*80;
        if(ch===' ')return 65+Math.random()*45;
        if(ch==='’'||ch==='“'||ch==='”')return 55+Math.random()*25;
        return 38+Math.random()*44;
      }
      function revealNext(i){
        if(i<chars.length){
          chars[i].style.visibility='visible';
          setTimeout(function(){revealNext(i+1)},getDelay(text.charAt(i)));
        }else{
          setTimeout(function(){cursor.classList.add('is-done')},1400);
        }
      }
      function start(){
        if(started)return;started=true;
        setTimeout(function(){revealNext(0)},220);
      }
      if('IntersectionObserver'in window){
        var io=new IntersectionObserver(function(entries){
          if(entries[0].isIntersecting){start();io.disconnect()}
        },{threshold:0.3});
        io.observe(el.closest('.voicepanel')||el.closest('section')||el);
      }else{start()}
    });
  }

  /* ═══ 7. STEPPER TABS (Sprints & Governance) ═══ */
  var cadenceTabs=document.getElementById('cadenceTabs');
  if(cadenceTabs){
    cadenceTabs.addEventListener('click',function(e){
      var btn=e.target.closest('[data-cadence-tab]');
      if(!btn)return;
      var key=btn.getAttribute('data-cadence-tab');
      cadenceTabs.querySelectorAll('[data-cadence-tab]').forEach(function(b){
        b.classList.remove('btn--primary');b.classList.add('btn--outline');b.setAttribute('aria-selected','false');
      });
      btn.classList.remove('btn--outline');btn.classList.add('btn--primary');btn.setAttribute('aria-selected','true');
      document.querySelectorAll('[data-cadence-panel]').forEach(function(p){
        p.style.display=p.getAttribute('data-cadence-panel')===key?'block':'none';
      });
    });
  }

  /* ═══ 6. STAGE SELECTOR (Who We Work With) ═══ */
  document.querySelectorAll('[data-stage-btn]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var stage=btn.getAttribute('data-stage-btn');
      btn.closest('div').querySelectorAll('[data-stage-btn]').forEach(function(b){
        b.classList.remove('btn--primary');b.classList.add('btn--outline');
      });
      btn.classList.remove('btn--outline');btn.classList.add('btn--primary');
      document.querySelectorAll('[data-stage-card]').forEach(function(card){
        if(stage==='all'){card.style.opacity='1';card.style.pointerEvents='auto';return}
        var match=card.getAttribute('data-stage-card')===stage;
        card.style.opacity=match?'1':'0.3';
        card.style.pointerEvents=match?'auto':'none';
      });
    });
  });

})();
