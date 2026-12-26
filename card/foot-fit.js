/* [우리이야기] card/foot-fit.js · v1 · 261225 · 1우리(총괄-1225-25 ③ 휴대폰 크기 점검) — 아래에 붙은 할 일 띠가 꼬리말(약관 · 문의)을 가리지 않게 그만큼 자리를 비움
   · 쓰는 화면: card/order · home/make · card/pkg/edit · data-bar = 띠 고르는 말 · data-lift="1" 이면 띠를 아래 길목 띠 위로 올림 · 글씨가 커져 띠가 높아져도 다시 셈 */
(function(){ var me=document.currentScript, sel=me.getAttribute('data-bar'), lift=me.getAttribute('data-lift')==='1', sp=null;
 function shown(e){ return !!e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>4; }
 function fit(){ if(!document.body){ return; } var bar=document.querySelector(sel), tab=document.getElementById('lfxTab');
  if(lift&&bar){ var b=(shown(tab)?tab.offsetHeight:0)+'px'; if(bar.style.bottom!==b){ bar.style.bottom=b; } }
  if(!sp){ sp=document.createElement('div'); sp.setAttribute('aria-hidden','true'); sp.id='footFit'; } if(document.body.lastElementChild!==sp&&!sp.parentNode){ document.body.appendChild(sp); }
  var now=sp.offsetHeight, end=0, y=window.pageYOffset; [].forEach.call(document.querySelectorAll('.lfft,.w'),function(e){ var r=e.getBoundingClientRect(), pb=parseFloat(getComputedStyle(e).paddingBottom)||0; if(r.height>4){ end=Math.max(end,r.bottom+y-(e.className==='w'?pb:0)); } });
  var top=shown(bar)?bar.getBoundingClientRect().top:innerHeight, need=Math.max(0,Math.ceil(end+innerHeight-top+8-(document.documentElement.scrollHeight-now)));
  if(document.documentElement.scrollHeight<=innerHeight&&end<=top){ need=0; }
  if(Math.abs(need-now)>2){ sp.style.height=need+'px'; } }
 var t=0; function soon(){ clearTimeout(t); t=setTimeout(fit,80); }
 addEventListener('load',soon); addEventListener('resize',soon); soon(); setTimeout(fit,1200);
 if(window.ResizeObserver){ var ro=new ResizeObserver(soon); ro.observe(document.documentElement); if(document.body){ ro.observe(document.body); } var w=setInterval(function(){ var b=document.querySelector(sel); if(b&&!b.__ff){ b.__ff=1; ro.observe(b); soon(); } },500); }
})();
