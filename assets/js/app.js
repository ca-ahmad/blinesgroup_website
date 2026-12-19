(function(){
  var DEFAULT_LANG='en', LANG=DEFAULT_LANG;
  try{var s=localStorage.getItem('blSiteLang'); if(s==='en'||s==='ar') LANG=s;}catch(e){}
  /* ?lang=ar / ?lang=en in the URL wins (used by search engines and shared links) */
  var qm=location.search.match(/[?&]lang=(en|ar)\b/);
  if(qm){ LANG=qm[1]; try{localStorage.setItem('blSiteLang',LANG);}catch(e){} }

  var TXT={
    en:{other:'العربية',eName:'Please enter your name.',eEmail:'Please enter a valid email address.',eMsg:'Please describe the service you need.',
        subject:'Service request from the website - ',lName:'Name: ',lEmail:'Email: ',lNeed:'Requested service:',
        sending:'Sending…',failed:'Could not send right now — opening your email instead…'},
    ar:{other:'English',eName:'الرجاء إدخال اسمك.',eEmail:'الرجاء إدخال بريد إلكتروني صحيح.',eMsg:'الرجاء ذكر الخدمة التي تحتاجها.',
        subject:'طلب خدمة من الموقع - ',lName:'الاسم: ',lEmail:'البريد الإلكتروني: ',lNeed:'الخدمة المطلوبة:',
        sending:'جارٍ الإرسال…',failed:'تعذّر الإرسال الآن — جارٍ فتح بريدك بدلاً من ذلك…'}
  };
  function t(k){return (TXT[LANG]||TXT.en)[k];}

  function applyLang(){
    document.documentElement.setAttribute('lang',LANG);
    document.documentElement.setAttribute('dir',LANG==='ar'?'rtl':'ltr');
    document.querySelectorAll('[data-'+LANG+']').forEach(function(el){ el.innerHTML=el.getAttribute('data-'+LANG); });
    document.querySelectorAll('[data-'+LANG+'-ph]').forEach(function(el){ el.setAttribute('placeholder',el.getAttribute('data-'+LANG+'-ph')); });
    document.querySelectorAll('[data-'+LANG+'-content]').forEach(function(el){ el.setAttribute('content',el.getAttribute('data-'+LANG+'-content')); });
    var lab=document.querySelector('#langToggle .lt-label'); if(lab) lab.textContent=t('other');
    setLangUrl();
  }
  /* keep the address bar + canonical in step with the language shown:
     English = plain URL, Arabic = ?lang=ar (matches the hreflang links in <head>) */
  function setLangUrl(){
    var params=location.search.replace(/^\?/,'').split('&').filter(function(x){ return x && !/^lang=/.test(x); });
    if(LANG==='ar') params.push('lang=ar');
    var qs=params.length?'?'+params.join('&'):'';
    if(document.querySelector('meta[name="robots"][content^="index"]')){
      var canon=document.querySelector('link[rel="canonical"]');
      if(!canon){ canon=document.createElement('link'); canon.rel='canonical'; document.head.appendChild(canon); }
      canon.href=location.origin+location.pathname.replace(/index\.html$/,'')+(LANG==='ar'?'?lang=ar':'');
    }
    if(qs!==location.search){ try{ history.replaceState(null,'',location.pathname+qs+location.hash); }catch(e){} }
  }
  var lt=document.getElementById('langToggle');
  if(lt) lt.addEventListener('click',function(){ LANG=(LANG==='en'?'ar':'en'); try{localStorage.setItem('blSiteLang',LANG);}catch(e){} applyLang(); });

  /* nav shadow */
  var nav=document.getElementById('nav');
  if(nav) window.addEventListener('scroll',function(){ nav.classList.toggle('scrolled', window.scrollY>10); });

  /* mobile menu */
  var burger=document.getElementById('burger'), nm=document.getElementById('navMobile'), ov=document.getElementById('navOverlay');
  function closeM(){ if(!burger)return; burger.classList.remove('open'); nm.classList.remove('open'); ov.classList.remove('open'); }
  if(burger){ burger.addEventListener('click',function(){ var o=nm.classList.toggle('open'); burger.classList.toggle('open',o); ov.classList.toggle('open',o); });
    ov.addEventListener('click',closeM); nm.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',closeM); }); }

  /* slow smooth scroll for in-page anchors */
  function ease(t){ return t<.5 ? 2*t*t : -1+(4-2*t)*t; }
  function smoothTo(el){
    var start=window.pageYOffset, end=el.getBoundingClientRect().top+start-70, dist=end-start, dur=1050, t0=null;
    function step(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/dur,1); window.scrollTo(0,start+dist*ease(p)); if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){ var id=a.getAttribute('href'); if(id.length>1){ var el=document.querySelector(id); if(el){ e.preventDefault(); smoothTo(el); closeM(); try{ if(history.replaceState) history.replaceState(null,'',id); }catch(_e){} } } });
  });

  /* active link on scroll (index) */
  var ids=['home','about','services'], secs=ids.map(function(id){return document.getElementById(id);}).filter(Boolean);
  if(secs.length){
    window.addEventListener('scroll',function(){
      var y=window.scrollY+120, cur=ids[0];
      secs.forEach(function(sec){ if(sec && sec.offsetTop<=y) cur=sec.id; });
      document.querySelectorAll('.nav-links a').forEach(function(a){ var h=a.getAttribute('href'); a.classList.toggle('active', h==='#'+cur); });
    });
  }

  /* reveal */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:.15});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  } else { document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); }); }

  /* count-up */
  function countUp(el){ if(!el)return; var target=+el.getAttribute('data-count'), suf=el.getAttribute('data-suffix')||'', dur=1600, t0=null;
    function step(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/dur,1); el.textContent=Math.floor(p*target)+suf; if(p<1)requestAnimationFrame(step); } requestAnimationFrame(step); }
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting){ countUp(e.target.querySelector('[data-count]')); io2.unobserve(e.target);} }); },{threshold:.4});
    document.querySelectorAll('.stat').forEach(function(s){ io2.observe(s); });
  }

  /* contact form -> real email delivery via FormSubmit, then thank-you page */
  var FORM_ENDPOINT='https://formsubmit.co/ajax/info@blinesgroup.com';
  var form=document.getElementById('blForm'), msg=document.getElementById('blFormMsg');
  if(form){
    var rules={ name:function(v){return v.length>=2||t('eName');}, email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||t('eEmail');}, message:function(v){return v.length>=5||t('eMsg');} };
    function validate(){ var ok=true; Object.keys(rules).forEach(function(k){ var el=form.elements[k], res=rules[k]((el.value||'').trim()), f=el.closest('.field'), er=f.querySelector('.err'); if(res!==true){ok=false; f.classList.add('invalid'); er.textContent=res;} else {f.classList.remove('invalid'); er.textContent='';} }); return ok; }
    form.addEventListener('input',function(e){ var f=e.target.closest('.field'); if(f&&f.classList.contains('invalid')){f.classList.remove('invalid'); f.querySelector('.err').textContent='';} });
    function mailtoFallback(name,email,need){
      var url='mailto:info@blinesgroup.com?subject='+encodeURIComponent(t('subject')+name)+'&body='+encodeURIComponent(t('lName')+name+'\n'+t('lEmail')+email+'\n\n'+t('lNeed')+'\n'+need);
      try{ var a=document.createElement('a'); a.href=url; document.body.appendChild(a); a.click(); document.body.removeChild(a); }catch(err){ window.location.href=url; }
      setTimeout(function(){ window.location.href='thank-you.html'; }, 800);
    }
    form.addEventListener('submit',function(e){
      e.preventDefault(); if(form.elements.bl_website.value) return; if(!validate()) return;
      var name=form.elements.name.value.trim(), email=form.elements.email.value.trim(), need=form.elements.message.value.trim();
      var btn=form.querySelector('button[type=submit]');
      if(btn) btn.disabled=true;
      if(msg){ msg.textContent=t('sending'); msg.className='form-msg sending'; }
      var payload={ name:name, email:email, message:need, _subject:t('subject')+name, _template:'table', _captcha:'false' };
      if(window.fetch){
        fetch(FORM_ENDPOINT,{ method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify(payload) })
          .then(function(r){ if(!r.ok) throw new Error('bad status'); return r.json(); })
          .then(function(){ window.location.href='thank-you.html'; })
          .catch(function(){ if(btn) btn.disabled=false; if(msg){ msg.textContent=t('failed'); msg.className='form-msg err-msg'; } mailtoFallback(name,email,need); });
      } else {
        mailtoFallback(name,email,need);
      }
    });
  }

  applyLang();
})();

if(location.hash){var _t=document.querySelector(location.hash); if(_t){setTimeout(function(){window.scrollTo(0,_t.offsetTop-70);},60);}}

/* ---- work category filter (in-place, no navigation) ---- */
(function(){
  var btns=document.querySelectorAll('.wf-btn'); if(!btns.length) return;
  var items=[].slice.call(document.querySelectorAll('#workCards .work-item'));
  var empty=document.getElementById('workEmpty');
  function apply(cat){
    var shown=0;
    items.forEach(function(it){ var m=(cat==='all'||it.getAttribute('data-cat')===cat); it.style.display=m?'':'none'; if(m) shown++; });
    if(empty) empty.style.display=shown?'none':'';
  }
  btns.forEach(function(b){ b.addEventListener('click',function(){
    btns.forEach(function(x){x.classList.remove('active');}); b.classList.add('active'); apply(b.getAttribute('data-cat'));
  }); });
})();

/* ---- service popup ---- */
(function(){
  var modal=document.getElementById('svcModal'); if(!modal) return;
  var title=document.getElementById('svcTitle'), body=document.getElementById('svcBody'), ic=document.getElementById('svcIc'),
      contact=document.getElementById('svcContact'), wa=document.getElementById('svcWa'), lastBtn=null, current=null;
  var WA='962790185291';
  function isAr(){ return document.documentElement.lang==='ar'; }
  function links(){
    if(!current) return;
    var h=current.querySelector('h3'), name=h.getAttribute(isAr()?'data-ar':'data-en'), tmp=document.createElement('div');
    tmp.innerHTML=name; name=tmp.textContent;
    contact.href='contact.html?service='+encodeURIComponent(name);
    var msg=isAr()?('مرحباً، أرغب بطلب خدمة: '+name):('Hello, I would like to request: '+name);
    wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  }
  function open(card,btn){
    current=card; lastBtn=btn;
    var h=card.querySelector('h3');
    title.setAttribute('data-en',h.getAttribute('data-en')); title.setAttribute('data-ar',h.getAttribute('data-ar')); title.innerHTML=h.innerHTML;
    ic.innerHTML=card.querySelector('.ic').innerHTML;
    body.innerHTML=card.querySelector('.svc-data').innerHTML;
    body.querySelectorAll('li').forEach(function(li,i){ li.style.animationDelay=(0.08+i*0.06)+'s'; });
    links();
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
    setTimeout(function(){ modal.querySelector('.svc-x').focus(); },50);
  }
  function close(){
    modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open');
    if(lastBtn) lastBtn.focus();
  }
  document.querySelectorAll('.svc-card').forEach(function(card){
    var b=card.querySelector('.svc-more'); if(b) b.addEventListener('click',function(){ open(card,b); });
  });
  modal.querySelectorAll('[data-close]').forEach(function(el){ el.addEventListener('click',close); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && modal.classList.contains('open')) close(); });
  var lt=document.getElementById('langToggle'); if(lt) lt.addEventListener('click',function(){ setTimeout(links,0); });
})();

/* ---- contact form: prefill requested service from ?service= ---- */
(function(){
  var f=document.getElementById('f-msg'); if(!f || !window.URLSearchParams) return;
  var sv=new URLSearchParams(location.search).get('service'); if(!sv) return;
  var ar=document.documentElement.lang==='ar';
  f.value=(ar?'أرغب بطلب خدمة: ':'I would like to request: ')+sv+'\n';
})();

/* ---- analytics events (GA4) for the daily visitor report ---- */
(function(){
  function track(name,params){ try{ if(typeof window.gtag==='function') window.gtag('event',name,params||{}); }catch(e){} }
  function page(){ return (location.pathname.split('/').pop()||'index.html'); }
  // which service a visitor opened in the "What we offer" popup
  document.querySelectorAll('.svc-card .svc-more').forEach(function(b){
    b.addEventListener('click',function(){
      var h=b.closest('.svc-card').querySelector('h3'), t=document.createElement('div');
      t.innerHTML=h.getAttribute('data-en')||h.innerHTML;
      track('service_view',{service_name:t.textContent.trim(),site_lang:document.documentElement.lang});
    });
  });
  // WhatsApp clicks, with where on the site they happened
  document.addEventListener('click',function(e){
    var a=e.target.closest && e.target.closest('a[href*="wa.me"]'); if(!a) return;
    var where=a.id==='svcWa'?'service_popup':(a.closest('footer')?'footer':'page');
    track('whatsapp_click',{link_location:where,page_name:page()});
  });
  // interest in a product ("Learn more" on the products page)
  document.querySelectorAll('.prod-more').forEach(function(b){
    b.addEventListener('click',function(){
      var c=b.closest('article,.prod-card,section'), h=c&&c.querySelector('h2,h3');
      track('product_interest',{product_name:h?(h.getAttribute('data-en')||h.textContent).trim():'General Accounting'});
    });
  });
  // the contact form leads to thank-you.html: count it as a lead
  if(page()==='thank-you.html') track('generate_lead',{form:'contact'});
})();
