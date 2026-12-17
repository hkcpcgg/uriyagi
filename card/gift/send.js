/* [우리이야기] card/gift/send.js · v5 · 보내는 창은 공통 부품 card/out.js 로(35회차) · 261217 · 대표 18:39 · 18:47 — 보내는 일은 둘로 가름
   ① 사랑흐름 › 받는 분(선물) : 봉투 「○○ 님께」 · 사랑흐름에서 보낸 명함 선물   CardGive · GiftEnv
   ② 명함 주인 › 다른 분(내 명함) : 봉투 「○○ 드림」 · ○○ 님이 보낸 명함          CardOut
      봉투에 넣어서 / 명함만 › 받은 명함 찍어서 · 연락처에서 골라 · 카카오톡 · QR  (card/env.js 필요) */
function GiftEnv(c,to,way){ var gf=!way||way==='gift', t=gf?'사랑흐름에서 보낸 디지털 명함 선물입니다':'주문하신 디지털 명함이 완성되었습니다'; return {kind:c&&c.kind,pk:c&&c.pk,name:to,line:to+' 님께',ct:t,kt:to+' 님, '+t}; }
function giftCopy(url,say){ try{ navigator.clipboard.writeText(url).then(function(){ say('링크를 복사했습니다','받으실 분 대화창에 붙여 넣어 주세요'); },function(){ say('이 링크를 보내 주세요',url); }); }catch(e){ say('이 링크를 보내 주세요',url); } }


/* ② 공통 부품 card/out.js 로 잇는 다리 — 명함 쪽 값만 넘김 */
function outJs(cb){ if(window.UriOut){ cb(); return; } var s=document.createElement('script'); s.src='/card/out.js?v=2'; s.onload=cb; document.head.appendChild(s); }
function cardUrl(no,d,env){ var q=[d?'v=d':'',env?'':'env=0'].filter(Boolean).join('&'); return 'https://uriyagi.kr/card/'+no+'/'+(q?'?'+q:''); }
/* 주인이 보냄 — pv 이미 고른 모습(0 국민명함 · 1 디지털 명함) */
function CardOut(c,pv){ outJs(function(){ var two=c.kind==='주문 제작'&&c.front, n=c.name||c.co||''; UriOut.open({p:'card',stage:'mine',url:function(env,f){ return cardUrl(c.no,two&&f,env); },img:function(f){ return two&&!f?c.face||c.front:c.front; },env:c,who:[c.co&&c.co!==n?c.co:'',c.title||'',n].filter(Boolean).join(' '),forms:two?['국민명함','디지털 명함']:null,form:pv||0,fixed:pv!==undefined}); }); }
/* 사랑흐름이 보냄 — 선물 · 주문 전달 · 받는 분을 이미 아니 바로 확인 화면 */
function CardGive(url,to,tel,way){ outJs(function(){ UriOut.open({p:'card',stage:!way||way==='gift'?'gift':'order',url:function(env){ return url+(env?'':'&env=0'); },env:{},to:{n:to,p:tel||''}}); }); }
