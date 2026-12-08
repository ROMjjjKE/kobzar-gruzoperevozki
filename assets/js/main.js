
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';}
  function close(){if(!d)return;d.classList.remove('is-open');if(b)b.setAttribute('aria-expanded','false');lock(false);}
  if(b&&d){b.addEventListener('click',function(){var open=d.classList.toggle('is-open');b.setAttribute('aria-expanded',open?'true':'false');lock(open);});
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('a'))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}

  var box=document.getElementById('route');
  if(box){
    var CAP=6*2*1.8;
    var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
    var DAY=['вс','пн','вт','ср','чт','пт','сб'];
    function val(k){var el=box.querySelector('[data-q="'+k+'"] [aria-pressed="true"]');return el?el.getAttribute('data-v'):null;}
    function nextRun(wd){
      var now=new Date(), t=new Date(now.getFullYear(),now.getMonth(),now.getDate(),18,0,0);
      var add=(wd-now.getDay()+7)%7;
      if(add===0 && now.getTime()>t.getTime()) add=7;
      var res=new Date(now.getFullYear(),now.getMonth(),now.getDate()+add,18,0,0);
      return res;
    }
    function fmt(dt){
      var now=new Date(), a=new Date(now.getFullYear(),now.getMonth(),now.getDate());
      var b2=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate());
      var days=Math.round((b2-a)/86400000);
      var when=days===0?'сегодня':days===1?'завтра':days===2?'послезавтра':(days>=3&&days<=4)?'через '+days+' дня':'через '+days+' дней';
      return DAY[dt.getDay()]+', '+dt.getDate()+' '+MON[dt.getMonth()]+' · '+when;
    }
    function calc(){
      var dir=val('dir')||'gm', vol=parseFloat(val('vol')||'0.3');
      var wd=dir==='gm'?4:5;
      var dt=nextRun(wd);
      box.querySelector('#rt-date').textContent=fmt(dt);
      box.querySelector('#rt-dir').textContent=dir==='gm'?'Гомель → Минск':'Минск → Гомель';
      var pct=Math.min(100,Math.round(vol/CAP*1000)/10);
      box.querySelector('#rt-pct').textContent=String(pct).replace('.',',')+' %';
      box.querySelector('#rt-fill').style.width=pct+'%';
      box.querySelector('#rt-vol').textContent=vol<1?Math.round(vol*1000)+' л':String(vol).replace('.',',')+' м³';
      var note='Место в кузове есть, груз поедет в ближайший рейс.';
      if(pct>70)note='Кузов почти занят — позвоните, подтвердим место на этот рейс.';
      if(pct>=100)note='Такой объём целиком в сборный рейс не встанет: предложим отдельную машину.';
      box.querySelector('#rt-note').textContent=note;
    }
    box.addEventListener('click',function(e){
      var t=e.target.closest('[data-v]'); if(!t)return;
      var g=t.closest('[data-q]'); if(!g)return;
      g.querySelectorAll('[data-v]').forEach(function(x){x.setAttribute('aria-pressed','false');});
      t.setAttribute('aria-pressed','true'); calc();
    });
    calc();
  }
})();
