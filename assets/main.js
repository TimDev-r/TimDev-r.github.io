(function(){
  'use strict';
  var year=document.getElementById('year');
  if(year) year.textContent=String(new Date().getFullYear());
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click',function(){
      var target=document.querySelector(link.getAttribute('href'));
      if(target) target.setAttribute('tabindex','-1');
    });
  });
  document.querySelectorAll('[data-viz-tab]').forEach(function(button){
    button.addEventListener('click',function(){
      var selected=button.getAttribute('data-viz-tab');
      document.querySelectorAll('[data-viz-tab]').forEach(function(tab){
        var active=tab===button;
        tab.classList.toggle('is-active',active);
        tab.setAttribute('aria-selected',String(active));
      });
      document.querySelectorAll('.viz-panel').forEach(function(panel){
        panel.hidden=panel.id!==(selected==='depth'?'depth-panel':'stereo-panel');
        panel.classList.toggle('is-active',!panel.hidden);
      });
    });
  });
  var ragCases={
    '2026':{effective:'In force from 1 Jul 2026',amount:'€4,476',citation:'IT-KV 2026 · § 15 · p. 26 ↗'},
    '2025':{effective:'In force from 1 Jul 2025',amount:'€4,350',citation:'IT-KV 2025 · § 15 · p. 26 ↗'}
  };
  document.querySelectorAll('[data-rag-year]').forEach(function(button){
    button.addEventListener('click',function(){
      var selected=button.getAttribute('data-rag-year'), result=ragCases[selected];
      document.querySelectorAll('[data-rag-year]').forEach(function(tab){
        var active=tab===button;
        tab.classList.toggle('is-active',active);
        tab.setAttribute('aria-pressed',String(active));
      });
      document.getElementById('rag-effective').textContent=result.effective;
      document.getElementById('rag-amount').innerHTML=result.amount+' <small>gross / month</small>';
      document.getElementById('rag-citation').textContent=result.citation;
    });
  });
})();
