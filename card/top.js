/* [우리이야기] card/top.js · v3 · 261208 · window.uriGoAsk(이름, 주소) 를 밖에서도 부름(card/bar.js 맨 위 띠 사랑흐름 로고) · (v2) 261207 · 패키지 명함 맨 위 왼쪽 로고 · 이름을 누르면 홈으로(아래 단추 줄 「홈」과 같은 곳) · (v2) 누르면 바로 넘기지 않고 「○○ 홈으로 갈까요?」 창 · 홈으로 가기 › / 이 명함에 머물기 · 홈은 새 창(닫으면 명함으로 돌아옴 · 대표 19:09) · 이름 끝에 「›」 · 견본은 알림만 (대표 19:03 「로고를 눌렀는데 반응이 없다」) */
(function(){
var st=document.createElement('style');
st.textContent='.tb-home{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-decoration:none;color:inherit;cursor:pointer}.tb-home .tt{flex:0 1 auto;min-width:0}.tb-home:after{content:"›";flex:none;margin-left:-4px;color:#fff;font-weight:800;font-size:16px;text-shadow:0 1px 3px rgba(0,0,0,.5)}.tb-toast{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:60;background:rgba(30,42,58,.94);color:#fff;font-size:14.5px;padding:11px 16px;border-radius:12px;max-width:86%;text-align:center;line-height:1.5;box-shadow:0 4px 14px rgba(0,0,0,.25)}';
document.head.appendChild(st);
function L(){ return (document.documentElement.lang||'ko').slice(0,2); }
var T={ko:['{n} 홈으로 갈까요?','새 창으로 열려요. 그 창을 닫으면 이 명함으로 돌아옵니다.','홈으로 가기 ›','이 명함에 머물기'],
 en:['Open the {n} home page?','It opens in a new window. Close it to come back to this card.','Go to home page ›','Stay on this card'],
 zh:['要打开 {n} 主页吗？','将在新窗口打开，关闭后即可回到这张名片。','前往主页 ›','留在这张名片']};
function ask(nm,href,pg){ var t=(T[L()]||T.ko).slice(); if(pg){ t=t.map(function(x){ return x.replace(/이 명함/g,'이 화면').replace(/this card/g,'this page').replace(/这张名片/g,'这个页面'); }); } var o=document.createElement('div');
  o.className='tb-ask'; o.setAttribute('style','position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center');
  var B='display:block;width:100%;margin-top:10px;border-radius:12px;padding:15px;font:inherit;font-size:16.5px;font-weight:700;text-align:center;border:0;cursor:pointer;';
  o.innerHTML='<div role="dialog" style="background:#fff;color:#2E3A46;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom));font-family:inherit"><b style="display:block;font-size:19px;color:#1E4A76;line-height:1.4"></b><p style="margin:8px 0 6px;font-size:15px;color:#4A525C;line-height:1.55"></p><button type="button" data-go="1" style="'+B+'background:#1E4A76;color:#fff"></button><button type="button" data-x="1" style="'+B+'background:#F3EFE8;color:#2E3A46"></button></div>';
  o.querySelector('b').textContent=t[0].replace('{n}',nm); o.querySelector('p').textContent=t[1]; o.querySelector('[data-go]').textContent=t[2]; o.querySelector('[data-x]').textContent=t[3];
  o.addEventListener('click',function(e){ if(e.target===o||e.target.getAttribute('data-x')){ o.remove(); return; } if(e.target.getAttribute('data-go')){ o.remove(); var w=window.open(href,'_blank'); if(!w){ location.href=href; } } });
  document.body.appendChild(o); }
window.uriGoAsk=ask;

var tb=document.querySelector('.tb'); if(!tb||tb.querySelector('.tb-home')){ return; }
var em=tb.querySelector('.em'), tt=tb.querySelector('.tt'); if(!em&&!tt){ return; }
var h=document.querySelector('nav.bt a.h, .btns a.h'), href=h&&h.getAttribute('href');

var a=document.createElement('a'); a.className='tb-home'; a.setAttribute('role','link');
if(href){ a.href=href; if(/^https?:/.test(href)&&href.indexOf(location.host)<0){ a.rel='noopener'; } }
tb.insertBefore(a,em||tt); if(em){ a.appendChild(em); } if(tt){ a.appendChild(tt); }
function say(t){ var o=document.querySelector('.tb-toast'); if(o){ o.remove(); } o=document.createElement('div'); o.className='tb-toast'; o.textContent=t; document.body.appendChild(o); setTimeout(function(){ o.remove(); },2200); }
a.addEventListener('click',function(e){
  e.preventDefault(); var nm=(tt&&tt.textContent||'').trim(), l=L();
  if(!href){ say(l==='en'?'Sample card · on a real card this opens the home page':l==='zh'?'这是样本 · 实际名片会打开主页':'견본이라 열리지 않아요 · 실제 명함에서는 홈으로 갑니다'); return; }
  ask(nm,href);
});
})();
