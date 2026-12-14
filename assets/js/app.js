(function(){
  var DEFAULT_LANG='en', LANG=DEFAULT_LANG;
  try{var s=localStorage.getItem('blSiteLang'); if(s==='en'||s==='ar') LANG=s;}catch(e){}

  var TXT={
    en:{other:'العربية',eName:'Please enter your name.',eEmail:'Please enter a valid email address.',eMsg:'Please describe the service you need.',
        subject:'Service request from the website - ',lName:'Name: ',lEmail:'Email: ',lNeed:'Requested service:'},
    ar:{other:'English',eName:'الرجاء إدخال اسمك.',eEmail:'الرجاء إدخال بريد إلكتروني صحيح.',eMsg:'الرجاء ذكر الخدمة التي تحتاجها.',
        subject:'طلب خدمة من الموقع - ',lName:'الاسم: ',lEmail:'البريد الإلكتروني: ',lNeed:'الخدمة المطلوبة:'}
  };
  function t(k){return (TXT[LANG]||TXT.en)[k];}

  function applyLang(){
    document.documentElement.setAttribute('lang',LANG);
    document.documentElement.setAttribute('dir',LANG==='ar'?'rtl':'ltr');
    document.querySelectorAll('[data-'+LANG+']').forEach(function(el){ el.innerHTML=el.getAttribute('data-'+LANG); });
    document.querySelectorAll('[data-'+LANG+'-ph]').forEach(function(el){ el.setAttribute('placeholder',el.getAttribute('data-'+LANG+'-ph')); });
    var lab=document.querySelector('#langToggle .lt-label'); if(lab) lab.textContent=t('other');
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

  /* contact form -> email + thank-you page */
  var form=document.getElementById('blForm'), msg=document.getElementById('blFormMsg');
  if(form){
    var rules={ name:function(v){return v.length>=2||t('eName');}, email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||t('eEmail');}, message:function(v){return v.length>=5||t('eMsg');} };
    function validate(){ var ok=true; Object.keys(rules).forEach(function(k){ var el=form.elements[k], res=rules[k]((el.value||'').trim()), f=el.closest('.field'), er=f.querySelector('.err'); if(res!==true){ok=false; f.classList.add('invalid'); er.textContent=res;} else {f.classList.remove('invalid'); er.textContent='';} }); return ok; }
    form.addEventListener('input',function(e){ var f=e.target.closest('.field'); if(f&&f.classList.contains('invalid')){f.classList.remove('invalid'); f.querySelector('.err').textContent='';} });
    form.addEventListener('submit',function(e){
      e.preventDefault(); if(form.elements.bl_website.value) return; if(!validate()) return;
      var name=form.elements.name.value.trim(), email=form.elements.email.value.trim(), need=form.elements.message.value.trim();
      var url='mailto:info@blinesgroup.com?subject='+encodeURIComponent(t('subject')+name)+'&body='+encodeURIComponent(t('lName')+name+'\n'+t('lEmail')+email+'\n\n'+t('lNeed')+'\n'+need);
      try{ var a=document.createElement('a'); a.href=url; document.body.appendChild(a); a.click(); document.body.removeChild(a); }catch(err){ window.location.href=url; }
      setTimeout(function(){ window.location.href='thank-you.html'; }, 600);
    });
  }

  applyLang();
})();

if(location.hash){var _t=document.querySelector(location.hash); if(_t){setTimeout(function(){window.scrollTo(0,_t.offsetTop-70);},60);}}

/* ---- work page lock ---- */
(function(){
  var DEFAULT_LANG='en', LANG=DEFAULT_LANG;
  try{var s=localStorage.getItem('blSiteLang'); if(s==='en'||s==='ar') LANG=s;}catch(e){}

  var TXT={
    en:{other:'العربية',eName:'Please enter your name.',eEmail:'Please enter a valid email address.',eMsg:'Please describe the service you need.',
        subject:'Service request from the website - ',lName:'Name: ',lEmail:'Email: ',lNeed:'Requested service:'},
    ar:{other:'English',eName:'الرجاء إدخال اسمك.',eEmail:'الرجاء إدخال بريد إلكتروني صحيح.',eMsg:'الرجاء ذكر الخدمة التي تحتاجها.',
        subject:'طلب خدمة من الموقع - ',lName:'الاسم: ',lEmail:'البريد الإلكتروني: ',lNeed:'الخدمة المطلوبة:'}
  };
  function t(k){return (TXT[LANG]||TXT.en)[k];}

  function applyLang(){
    document.documentElement.setAttribute('lang',LANG);
    document.documentElement.setAttribute('dir',LANG==='ar'?'rtl':'ltr');
    document.querySelectorAll('[data-'+LANG+']').forEach(function(el){ el.innerHTML=el.getAttribute('data-'+LANG); });
    document.querySelectorAll('[data-'+LANG+'-ph]').forEach(function(el){ el.setAttribute('placeholder',el.getAttribute('data-'+LANG+'-ph')); });
    var lab=document.querySelector('#langToggle .lt-label'); if(lab) lab.textContent=t('other');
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

  /* contact form -> email + thank-you page */
  var form=document.getElementById('blForm'), msg=document.getElementById('blFormMsg');
  if(form){
    var rules={ name:function(v){return v.length>=2||t('eName');}, email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||t('eEmail');}, message:function(v){return v.length>=5||t('eMsg');} };
    function validate(){ var ok=true; Object.keys(rules).forEach(function(k){ var el=form.elements[k], res=rules[k]((el.value||'').trim()), f=el.closest('.field'), er=f.querySelector('.err'); if(res!==true){ok=false; f.classList.add('invalid'); er.textContent=res;} else {f.classList.remove('invalid'); er.textContent='';} }); return ok; }
    form.addEventListener('input',function(e){ var f=e.target.closest('.field'); if(f&&f.classList.contains('invalid')){f.classList.remove('invalid'); f.querySelector('.err').textContent='';} });
    form.addEventListener('submit',function(e){
      e.preventDefault(); if(form.elements.bl_website.value) return; if(!validate()) return;
      var name=form.elements.name.value.trim(), email=form.elements.email.value.trim(), need=form.elements.message.value.trim();
      var url='mailto:info@blinesgroup.com?subject='+encodeURIComponent(t('subject')+name)+'&body='+encodeURIComponent(t('lName')+name+'\n'+t('lEmail')+email+'\n\n'+t('lNeed')+'\n'+need);
      try{ var a=document.createElement('a'); a.href=url; document.body.appendChild(a); a.click(); document.body.removeChild(a); }catch(err){ window.location.href=url; }
      setTimeout(function(){ window.location.href='thank-you.html'; }, 600);
    });
  }

  applyLang();
})();

(function(){
  var PASS='blines2026'; /* change this password */
  var gate=document.getElementById('lockGate'), grid=document.getElementById('workGrid'),
      inp=document.getElementById('lockInput'), btn=document.getElementById('lockBtn'), err=document.getElementById('lockErr');
  if(!gate) return;
  function tryOpen(){
    if(inp.value===PASS){ gate.style.display='none'; grid.classList.add('show');
      try{sessionStorage.setItem('blWorkOk','1');}catch(e){}
      grid.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');}); }
    else { err.textContent=(document.documentElement.lang==='ar'?'رمز المرور غير صحيح':'Incorrect password'); inp.value=''; }
  }
  btn.addEventListener('click',tryOpen);
  inp.addEventListener('keydown',function(e){ if(e.key==='Enter') tryOpen(); });
  try{ if(sessionStorage.getItem('blWorkOk')==='1'){ gate.style.display='none'; grid.classList.add('show'); grid.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');}); } }catch(e){}
})();
