(function(){
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
  var menu=document.querySelector('.menu'), nav=document.querySelector('.nav');
  if(menu&&nav){
    var setNav=function(open){
      nav.classList.toggle('open',open);
      menu.setAttribute('aria-expanded',open?'true':'false');
      document.body.style.overflow=open?'hidden':'';
    };
    menu.addEventListener('click',function(){setNav(!nav.classList.contains('open'));});
    nav.addEventListener('click',function(e){if(e.target.closest('a'))setNav(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')setNav(false);});
    window.addEventListener('resize',function(){if(window.innerWidth>760)setNav(false);});
  }
  var items=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.06});
    items.forEach(function(el){io.observe(el);});
  } else { items.forEach(function(el){el.classList.add('in');}); }

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(pointer: fine)').matches;
  if(!reduce && fine){
    var c=document.createElement('div');
    c.className='cursor';
    c.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l3.6-.9L20 6.7a1.7 1.7 0 0 0 0-2.4l-1.3-1.3a1.7 1.7 0 0 0-2.4 0L2.9 17.4 3 21z" fill="#191512" stroke="#f4ece0" stroke-width="1"/><path d="M15.5 4.5l4 4" stroke="#f4ece0" stroke-width="1"/></svg>';
    document.body.appendChild(c);
    var x=0,y=0,tx=0,ty=0;
    window.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;c.classList.add('on');});
    document.addEventListener('mouseleave',function(){c.classList.remove('on');});
    (function loop(){x+=(tx-x)*.35;y+=(ty-y)*.35;c.style.transform='translate('+x+'px,'+y+'px)';requestAnimationFrame(loop);})();
  }

  var chips=document.querySelectorAll('[data-filter]');
  if(chips.length){
    var cards=document.querySelectorAll('[data-kind]');
    chips.forEach(function(chip){
      chip.addEventListener('click',function(){
        chips.forEach(function(c){c.setAttribute('aria-pressed','false');});
        chip.setAttribute('aria-pressed','true');
        var f=chip.getAttribute('data-filter'), shown=0;
        cards.forEach(function(card){
          var keep=(f==='all'||card.getAttribute('data-kind')===f);
          card.hidden=!keep; if(keep) shown++;
        });
        var out=document.querySelector('[data-count]');
        if(out) out.textContent=shown;
      });
    });
  }

  var form=document.querySelector('[data-validate]');
  if(form){
    var fields=form.querySelectorAll('input,textarea,select');
    function check(el){
      var wrap=el.closest('.field'), err=wrap.querySelector('.err'), msg='';
      var v=(el.value||'').trim();
      if(el.hasAttribute('required')&&!v){msg=el.getAttribute('data-msg')||'This is needed.';}
      else if(el.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){msg='That email does not look right.';}
      else if(el.hasAttribute('minlength')&&v&&v.length<parseInt(el.getAttribute('minlength'),10)){msg='A little more detail, please.';}
      wrap.setAttribute('data-invalid',msg?'true':'false');
      if(err) err.textContent=msg;
      return !msg;
    }
    fields.forEach(function(el){
      el.addEventListener('blur',function(){check(el);});
      el.addEventListener('input',function(){ if(el.closest('.field').getAttribute('data-invalid')==='true') check(el); });
    });
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=true, first=null;
      fields.forEach(function(el){ var good=check(el); if(!good&&!first) first=el; ok=ok&&good; });
      if(!ok){ if(first) first.focus(); return; }
      var note=form.querySelector('.sent');
      if(note){ note.hidden=false; note.focus(); }
      form.querySelectorAll('input,textarea,select').forEach(function(el){el.value='';});
      var btn=form.querySelector('button[type=submit]'); if(btn){btn.textContent='Enquiry sent';btn.disabled=true;}
    });
  }
})();
