(function(){
  function ready(){
    document.documentElement.classList.add('worlds-ready');
    const sort=document.querySelector('#product-filter');
    if(sort){sort.addEventListener('change',function(e){const u=new URL(window.location.href);u.searchParams.set('sort',e.target.value);window.location.href=u.toString();});}
    document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){const t=document.querySelector(this.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});});
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ready):ready();
})();
