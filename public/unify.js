/* Make the portfolio pages match the front page: dark navy surfaces, light text, shared top bar. */
(function(){
  var SURF='#18233A', LINE='rgba(244,217,176,.16)', TXT='#EEF1F6';
  function lum(c){var m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var v=m[1].split(',').map(parseFloat);if(v.length>3&&v[3]<0.35)return null;
    var f=function(x){x/=255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4)};return 0.2126*f(v[0])+0.7152*f(v[1])+0.0722*f(v[2]);}
  function fix(root){
    var els=(root||document.getElementById('root')||document.body).querySelectorAll('*');
    for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('#uhdr')||e.tagName==='svg'||e.closest('svg')||e.tagName==='IMG')continue;
      var cs=getComputedStyle(e);var lb=lum(cs.backgroundColor);
      if(lb!==null&&lb>0.6&&e.offsetWidth>40&&e.offsetHeight>24&&!e.dataset.u){e.dataset.u=1;e.style.setProperty('background-color',SURF,'important');e.style.setProperty('background-image','none','important');e.style.setProperty('border-color',LINE,'important');e.style.setProperty('box-shadow','0 10px 30px rgba(0,0,0,.35)','important')}
      var lt=lum(cs.color);if(lt!==null&&lt<0.12&&!e.dataset.t){e.dataset.t=1;e.style.setProperty('color',TXT,'important')}
    }
  }
  var t;function later(){clearTimeout(t);t=setTimeout(function(){fix()},120)}
  new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('load',later);window.addEventListener('hashchange',function(){setTimeout(fix,300);mark()});
  function mark(){var h=location.hash;document.querySelectorAll('#uhdr nav a').forEach(function(a){a.classList.toggle('on',!!a.dataset.r&&h.indexOf(a.dataset.r)===0)})}
  document.addEventListener('DOMContentLoaded',mark);
  window.addEventListener('scroll',function(){var h=document.getElementById('uhdr');if(h)h.classList.toggle('solid',scrollY>20)},{passive:true});
})();
