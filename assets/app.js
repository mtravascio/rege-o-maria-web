
(function(){
  var KEY='rom_progress_'+(document.body.dataset.lang||'it');
  function get(){try{return JSON.parse(localStorage.getItem(KEY))||{done:[],last:null}}catch(e){return {done:[],last:null}}}
  function set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
  function bar(pct){document.querySelectorAll('.bar i').forEach(function(el){el.style.width=pct+'%'})}
  function render(){
    var p=get(), n=p.done.length;
    bar(Math.round(n/33*100));
    document.querySelectorAll('[data-count]').forEach(function(el){el.textContent=n+' / 33'});
    document.querySelectorAll('.card').forEach(function(c){
      if(p.done.indexOf(parseInt(c.dataset.id,10))>-1)c.classList.add('done');
    });
    document.querySelectorAll('[data-resume]').forEach(function(a){
      if(p.last){a.href='percorso/'+p.last.slug+'/';a.querySelector('[data-resume-txt]').textContent='Riprendi dalla lezione '+p.last.n+': '+p.last.title;}
      else{a.style.display='none'}
    });
    document.querySelectorAll('[data-next]').forEach(function(el){
      if(!p.last)return; el.textContent='Lezione '+p.last.n;
    });
  }
  function reset(){if(confirm('Azzerare i progressi salvati in questo browser?')){set({done:[],last:null});render();}}

  document.addEventListener('click',function(ev){
    var t=ev.target;
    var r=t.closest('[data-reset]'); if(r){ev.preventDefault();reset();return}
    var d=t.closest('[data-done]');
    if(d){
      ev.preventDefault();
      var id=parseInt(d.dataset.done,10), p=get(), i=p.done.indexOf(id);
      if(i>-1){p.done.splice(i,1);d.setAttribute('aria-pressed','false');d.querySelector('[data-done-txt]').textContent=d.dataset.doneOff||'Segna come fatta';d.classList.remove('primary');}
      else{p.done.push(id);d.setAttribute('aria-pressed','true');d.querySelector('[data-done-txt]').textContent=d.dataset.doneOn||'Lezione fatta ✓';d.classList.add('primary');}
      if(d.dataset.slug)p.last={n:id,title:d.dataset.title,slug:d.dataset.slug};
      set(p);render();return;
    }
    var v=t.closest('.video');
    if(v&&!v.dataset.loaded){
      var id2=v.dataset.yt, f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+id2+'?autoplay=1&rel=0'+(v.dataset.params||'');
      f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture';
      f.allowFullscreen=true;f.title=v.dataset.title||'Video';
      v.innerHTML='';v.appendChild(f);v.dataset.loaded='1';return;
    }
    var tab=t.closest('[data-tab]');
    if(tab){
      var name=tab.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach(function(b){b.setAttribute('aria-selected',String(b===tab))});
      document.querySelectorAll('[data-pane]').forEach(function(pn){pn.hidden=(pn.dataset.pane!==name)});
      return;
    }
  });

  // quiz
  document.querySelectorAll('[data-quiz]').forEach(function(qz){
    var btn=qz.querySelector('[data-check]');
    if(!btn)return;
    btn.addEventListener('click',function(){
      var qs=qz.querySelectorAll('.q'), right=0, answered=0;
      qs.forEach(function(q){
        var sol=parseInt(q.dataset.sol,10), pick=q.querySelector('input:checked');
        q.querySelectorAll('label').forEach(function(l){l.classList.remove('ok','ko')});
        if(!pick)return;
        answered++;
        var chosen=parseInt(pick.value,10);
        var lab=pick.closest('label');
        if(chosen===sol){right++;lab.classList.add('ok')}else{lab.classList.add('ko');
          var good=q.querySelector('input[value="'+sol+'"]'); if(good)good.closest('label').classList.add('ok');}
      });
      var sc=qz.querySelector('.score');
      sc.textContent = answered===0 ? 'Scegli almeno una risposta.' :
        'Risposte corrette: '+right+' su '+answered+(answered<qs.length?' ('+(qs.length-answered)+' senza risposta)':'')+'.';
      sc.style.display='block';
    });
  });

  // indice della lezione
  var art=document.querySelector('.testo'), toc=document.querySelector('[data-toc]');
  if(art&&toc){
    var hs=art.querySelectorAll('h2');
    if(hs.length<2){var tb=document.querySelector('[data-tocbox]'); if(tb)tb.style.display='none'}
    hs.forEach(function(h,i){
      if(!h.id)h.id='s'+i;
      var li=document.createElement('li'),a=document.createElement('a');
      a.href='#'+h.id;a.textContent=h.textContent;li.appendChild(a);toc.appendChild(li);
    });
  }
  // filtro tappe
  var chips=document.querySelectorAll('[data-filter]');
  chips.forEach(function(ch){
    ch.addEventListener('click',function(){
      chips.forEach(function(c){c.setAttribute('aria-pressed',String(c===ch))});
      var f=ch.dataset.filter;
      document.querySelectorAll('[data-group]').forEach(function(g){
        g.hidden = (f!=='all' && g.dataset.group!==f);
      });
    });
  });
  render();
})();
