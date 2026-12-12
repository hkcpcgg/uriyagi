/* [우리이야기] card/bar.js · v3.4 · 261212 돌아가는 길(lf/back.js) 붙임 · v3 · 261203 · 총괄 508 · 513 · 523번 화면 이동 규칙: 위 가운데 사랑흐름 로고(누르면 사랑흐름 메인) · 로고 아래 작은 글 「사랑흐름 홈」 · 위 왼쪽 ⌂ 뺌 · 아래 ← ⌂ → 의 ⌂ = 그 서비스 홈(명함 › /card/my/ · 모바일 홈페이지 › /home/) · ⌂ 아래 작은 글 「명함 홈」 · 「모바일 홈페이지 홈」 · 모바일 홈 입구 · 견본 모음 · 견본에도 씀(우-12) · 바닥글이 없는 화면은 맨 아래에 붙임 · v2.5 · 261203 · 총괄: 공통 부품 「늘 새 화면」(lf/fresh.js) 불러옴 · 그 밖 v2.4 그대로 · (이전) v2.4 · 261202 · 대표 22:06 입구 이름 「디지털 명함」(관리 ?m=1 은 「내 명함 관리」) · 전시관 「견본 전시관」 · v2.3 · 261202 · 위 띠 표준 꼴: 왼쪽 ⌂(명함 입구) · 가운데 사랑흐름 로고 · 화면 이름 · 오른쪽 ☰ (총괄 353번 ③ · 대표 7:49) · v2.2 · 261201 · 아래 ← ⌂ → 저절로(공통 바닥 바로 위 · 홈은 명함 입구 · 대표 16:56) · v2.1 · 261201 · ☰ 에 「종이 명함 찍어 저장」(card/scan · 대표 15:31) · v2 · 261130 · 위 띠를 표준 꼴로: 왼쪽 로고 · 화면 이름 · 오른쪽 ☰ 메뉴 하나(대표 23:18 「만들기 · 내 명함 구분이 안 감」 · 입구 나누기 시안) · 만들기 · 내 명함 · 전시관 · 상품 비교 · 선물 · 단체 · 사용 안내는 ☰ 안으로
   (v1) 261128 · 「‹ 뒤로 · 만들기 · 내 명함 · 전시관」
   쓰는 법: 화면 맨 아래에 <script src="/card/bar.js?v=3.3" defer></script> 한 줄 · 몸 맨 앞에 저절로 붙음
   로고를 누르면 명함 입구(/card/) · 내 명함이 있는 분은 입구에서 바로 내 명함으로 감 */
/* 늘 새 화면(총괄 261203) — 이 부품을 쓰는 새 화면도 저절로 */
/* v3.4 · 261212 · 손님 길 표준 v1 단추 규칙 넷째(대표 08:59 · 총괄 지침 v1.1) · 공통 부품 「돌아가는 길」 lf/back.js 를 이 띠가 붙는 모든 화면에 한 번에 */
(function () { try { if (!window.LFBack && !document.querySelector('script[src*="lf/back.js"]')) { var b = document.createElement('script'); b.src = 'https://www.loveflow.ai.kr/lf/back.js?v=1'; b.defer = true; (document.head || document.documentElement).appendChild(b); } } catch (e) {} })();
(function () { try { if (!window.LF_FRESH && !document.querySelector('script[src*="lf/fresh.js"]')) { var f = document.createElement('script'); f.src = '/lf/fresh.js?v=2'; f.async = true; (document.head || document.documentElement).appendChild(f); } } catch (e) {} })();

(function(){
  if(document.getElementById('cbar')){ return; }
  var P=location.pathname, isCard=/^\/card\/C-\d+\/?$/i.test(P), ck='';
  try{ ck=localStorage.getItem('uri_card_ck')||''; }catch(e){}
  var T=[[/^\/card\/my\//,/[?&](m=1|code=|kerr=)/.test(location.search)?'내 명함 관리':'디지털 명함'],[/^\/card\/new\//,'디지털 명함(무료) 만들기'],[/^\/card\/order\//,/gift=1/.test(location.search)?'선물 명함':'국민명함 만들기'],[/^\/card\/hall\//,'견본 전시관'],[/^\/card\/package\//,'패키지 명함'],[/^\/card\/kook\//,'국민명함'],[/^\/card\/free\//,'디지털 명함(무료)'],[/^\/card\/guide\//,'사용 안내'],[/^\/card\/look\//,'디지털 명함'],[/^\/card\/scan\//,'종이 명함 찍어 저장']];
  var HOMEPG=/^\/home\//.test(P), SV=HOMEPG?{home:'/home/',name:'모바일 홈페이지 홈',aria:'모바일 홈페이지'}:{home:'/card/my/',name:'명함 홈',aria:'디지털 명함'};   /* ★v3 서비스 홈 */
  T.push([/^\/home\/$/,'모바일 홈페이지'],[/^\/home\/hall\//,'모바일 홈페이지 견본'],[/^\/home\/sample-/,'모바일 홈페이지 견본']);
  var title='디지털 명함'; T.forEach(function(x){ if(x[0].test(P)){ title=x[1]; } });
  var M=[];
  if(HOMEPG){ M.push(['모바일 홈페이지','/home/'],['모바일 홈페이지 견본','/home/hall/'],['디지털 명함','/card/my/']); }
  else { M.push(['디지털 명함 입구','/card/my/']); if(ck){ M.push(['내 명함 관리','/card/my/?m=1']); }
  M.push(['패키지 명함','/card/package/'],['국민명함','/card/kook/'],['디지털 명함(무료)','/card/free/'],['명함 선물하기','/card/order/?gift=1'],['명함 전시관','/card/hall/'],['종이 명함 찍어 저장','/card/scan/'],['사용 안내','/card/guide/'],['사랑흐름','https://www.loveflow.ai.kr/']); }   /* ★v3.1 261206 대표 「1 ~ 8」 · 입구 한 줄 · 「내 명함 관리」 · 패키지 · 국민명함 이름 · 옛 입구 줄 뺌 */
  var css='#cbar{position:relative;z-index:30;background:#1E4A76;color:#fff;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif}'+
  '#cbar .cb{max-width:560px;margin:0 auto;display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:4px;padding:0 6px;height:54px}'+
  '#cbar .hm{width:44px;height:44px}'+
  '#cbar .lg{display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;text-decoration:none;font-weight:800;font-size:16px;min-width:0}#cbar .lw{display:flex;flex-direction:column;align-items:center;min-width:0;color:#fff;text-decoration:none}#cbar .lw small{font-size:9.5px;color:#fff;opacity:.9;line-height:1;margin-top:1px;text-decoration:none}'+
  '#cbar .lg img{width:30px;height:30px;border-radius:50%;background:#fff;object-fit:contain;padding:2px;flex:0 0 auto}'+
  '#cbar .lg span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#cbar .mn{width:44px;height:44px;border:0;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;border-radius:10px}'+
  '#cbar .mn:focus-visible,#cbar a:focus-visible{outline:2px solid #C9A96E;outline-offset:1px}'+
  '#cbar .dr{display:none;position:absolute;right:8px;top:54px;background:#fff;border:1px solid #E6DCCB;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.18);min-width:210px;padding:6px;z-index:40}'+
  '#cbar .dr.on{display:block}'+
  '#cbar .dr a{display:block;padding:11px 14px;color:#2E3A46;text-decoration:none;font-size:15px;font-weight:700;border-radius:10px}'+
  '#cbar .dr a.on{background:#F4EEE4;color:#1E4A76}';
  var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);
  var nav=document.createElement('nav'); nav.id='cbar'; nav.setAttribute('aria-label',SV.aria);
  nav.innerHTML='<div class="cb"><span class="hm"></span><a class="lw" href="https://www.loveflow.ai.kr/" aria-label="사랑흐름 홈"><span class="lg"><img src="/card/C-1001/logo.png" alt=""><span>'+title+'</span></span><small>사랑흐름 홈</small></a><button type="button" class="mn" aria-label="메뉴" aria-expanded="false">☰</button></div>'+
    '<div class="dr" role="menu">'+M.map(function(x){ var on=x[1].split('?')[0]===P&&!/gift/.test(x[1]); return '<a role="menuitem" href="'+x[1]+'"'+(on?' class="on"':'')+'>'+x[0]+'</a>'; }).join('')+'</div>';
  document.body.insertBefore(nav,document.body.firstChild);
  var b=nav.querySelector('.mn'), d=nav.querySelector('.dr');
  /* ★v3.2 261208 맨 위 사랑흐름 로고 · 바로 넘기지 않고 「사랑흐름 홈으로 갈까요?」 창(card/top.js 와 같은 창 · 새 창 · 머물기) · 대표 261207 19:09 */
  var lw=nav.querySelector('.lw'); if(lw){ lw.addEventListener('click',function(e){ e.preventDefault(); var go=function(){ window.uriGoAsk('사랑흐름',lw.href,!document.querySelector('.tb, .lk, #lk'));};
    if(window.uriGoAsk){ go(); return; } var sc=document.createElement('script'); sc.src='/card/top.js?v=3'; sc.onload=go; sc.onerror=function(){ location.href=lw.href; }; document.head.appendChild(sc); }); }
  b.onclick=function(e){ e.stopPropagation(); var o=!d.classList.contains('on'); d.classList.toggle('on',o); b.setAttribute('aria-expanded',o?'true':'false'); };
  document.addEventListener('click',function(e){ if(!nav.contains(e.target)){ d.classList.remove('on'); b.setAttribute('aria-expanded','false'); } });
  /* ★v2.2 아래 ← ⌂ → (사랑흐름 공통 차례: 알맹이 › 서비스 띠 › ← ⌂ → › 공통 바닥 · 총괄 275번 · 대표 16:56 「하단 홈 · 뒤로 가기도 없고」) · 모양은 사랑흐름 lf/frame.js 와 같음 · 홈 = 명함 입구 */
  var wc=document.createElement('style'); wc.textContent='.cway .cwh{position:relative;display:grid;justify-items:center}.cway .cwh small{position:absolute;top:47px;white-space:nowrap;font-size:11.5px;font-weight:800;color:#1E4A76}.cway{margin-bottom:26px !important}.cway{display:flex;justify-content:center;gap:26px;margin:22px 0 10px;clear:both}.cway button{width:44px;height:44px;border-radius:50%;border:0;background:#1E4A76;color:#fff;font-size:20px;line-height:1;display:grid;place-items:center;cursor:pointer;font-family:inherit;padding:0}.cway button:active{opacity:.6}@media print{.cway{display:none!important}}'; document.head.appendChild(wc);
  var STEPPG=/^\/card\/(order|new)\//.test(P);   /* ★v3.1 261206 대표 「1 ~ 8」 6번 · 단계 화면(국민명함 주문 · 무료 만들기)은 「다음」 · 「이전」만 · 아래 ← ⌂ → 숨김(띠 모양은 그대로) */
  function way(){ if(STEPPG){ return true; } if(document.getElementById('cway')){ return true; } var at=document.getElementById('lfFoot')||document.querySelector('footer.ft'); if(!at||!at.parentNode){ if(document.readyState!=='complete'){ return false; } var e=document.createElement('div'); document.body.appendChild(e); at=e; }
    var w=document.createElement('div'); w.className='cway'; w.id='cway'; w.innerHTML='<button type="button" aria-label="앞 화면">&#8592;</button><span class="cwh"><button type="button" aria-label="'+SV.name+'">&#8962;</button><small>'+SV.name+'</small></span><button type="button" aria-label="앞으로">&#8594;</button>';
    var bs=w.getElementsByTagName('button'); bs[0].onclick=function(){ if(history.length>1&&document.referrer){ history.back(); } else { location.href='https://www.loveflow.ai.kr/'; } }; bs[1].onclick=function(){ location.href=SV.home; }; bs[2].onclick=function(){ history.forward(); };
    at.parentNode.insertBefore(w,at); return true; }
  if(!way()){ var n=0, t=setInterval(function(){ if(way()||++n>40){ clearInterval(t); } },250); }
})();
