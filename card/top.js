/* [우리이야기] card/top.js · v1 · 261207 · 패키지 명함 맨 위 왼쪽 로고 · 이름을 누르면 홈으로(아래 단추 줄 「홈」과 같은 곳) · 누르면 「○○ 홈으로 갑니다」 알림 뒤 이동 · 이름 끝에 「›」 · 견본은 알림만 (대표 19:03 「로고를 눌렀는데 반응이 없다」) */
(function(){
var tb=document.querySelector('.tb'); if(!tb||tb.querySelector('.tb-home')){ return; }
var em=tb.querySelector('.em'), tt=tb.querySelector('.tt'); if(!em&&!tt){ return; }
var h=document.querySelector('nav.bt a.h, .btns a.h'), href=h&&h.getAttribute('href');
var st=document.createElement('style');
st.textContent='.tb-home{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-decoration:none;color:inherit;cursor:pointer}.tb-home .tt{flex:0 1 auto;min-width:0}.tb-home:after{content:"›";flex:none;margin-left:-4px;color:#fff;font-weight:800;font-size:16px;text-shadow:0 1px 3px rgba(0,0,0,.5)}.tb-toast{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:60;background:rgba(30,42,58,.94);color:#fff;font-size:14.5px;padding:11px 16px;border-radius:12px;max-width:86%;text-align:center;line-height:1.5;box-shadow:0 4px 14px rgba(0,0,0,.25)}';
document.head.appendChild(st);
var a=document.createElement('a'); a.className='tb-home'; a.setAttribute('role','link');
if(href){ a.href=href; if(/^https?:/.test(href)&&href.indexOf(location.host)<0){ a.rel='noopener'; } }
tb.insertBefore(a,em||tt); if(em){ a.appendChild(em); } if(tt){ a.appendChild(tt); }
function L(){ return (document.documentElement.lang||'ko').slice(0,2); }
function say(t){ var o=document.querySelector('.tb-toast'); if(o){ o.remove(); } o=document.createElement('div'); o.className='tb-toast'; o.textContent=t; document.body.appendChild(o); setTimeout(function(){ o.remove(); },2200); }
a.addEventListener('click',function(e){
  e.preventDefault(); var nm=(tt&&tt.textContent||'').trim(), l=L();
  if(!href){ say(l==='en'?'Sample card · on a real card this opens the home page':l==='zh'?'这是样本 · 实际名片会打开主页':'견본이라 열리지 않아요 · 실제 명함에서는 홈으로 갑니다'); return; }
  say(l==='en'?'Going to the '+nm+' home page':l==='zh'?'正在前往 '+nm+' 主页':nm+' 홈으로 갑니다');
  setTimeout(function(){ location.href=href; },700);
});
})();
