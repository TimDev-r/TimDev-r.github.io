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
})();
