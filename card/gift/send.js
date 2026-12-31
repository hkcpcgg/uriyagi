/* [우리이야기] card/gift/send.js · v9 · 261218 보내는 창에 실물 명함(mini) · v8 · 261218 CardAdmin 에 start(rec · look · nums) · CardGot(c,{scan:1}) 은 바로 촬영 · (이전) v7 · 작은 관리자 CardAdmin · 받은 명함 CardGot(card/mini.js · 36회차) · 보내는 창은 공통 부품 card/out.js 로(35회차) · 261217 · 대표 18:39 · 18:47 — 보내는 일은 둘로 가름
   ① 사랑흐름 › 받는 분(선물) : 봉투 「○○ 님께」 · 사랑흐름에서 보낸 명함 선물   CardGive · GiftEnv
   ② 명함 주인 › 다른 분(내 명함) : 봉투 「○○ 드림」 · ○○ 님이 보낸 명함          CardOut
      봉투에 넣어서 / 명함만 › 받은 명함 찍어서 · 연락처에서 골라 · 카카오톡 · QR  (card/env.js 필요) */
function GiftEnv(c,to,way){ var gf=!way||way==='gift', t=gf?'사랑흐름에서 보낸 디지털 명함 선물입니다':'주문하신 디지털 명함이 완성되었습니다'; return {kind:c&&c.kind,pk:c&&c.pk,th:c&&c.th,name:to,line:to+' 님께',ct:t,kt:to+' 님, '+t}; }
function giftCopy(url,say){ try{ navigator.clipboard.writeText(url).then(function(){ say('링크를 복사했습니다','받으실 분 대화창에 붙여 넣어 주세요'); },function(){ say('이 링크를 보내 주세요',url); }); }catch(e){ say('이 링크를 보내 주세요',url); } }


/* ② 공통 부품 card/out.js 로 잇는 다리 — 명함 쪽 값만 넘김 */
function outJs(cb){ if(window.UriOut){ cb(); return; } var s=document.createElement('script'); s.src='/card/out.js?v=10'; s.onload=cb; document.head.appendChild(s); }
function cardUrl(no,d,env){ var q=[d?'v=d':'',env?'':'env=0'].filter(Boolean).join('&'); return 'https://uriyagi.kr/card/'+no+'/'+(q?'?'+q:''); }
function cardHit(no){ return function(k,f,sid){ var G=(window.LF_CONFIG&&LF_CONFIG.gas&&LF_CONFIG.gas.rec)||''; if(G){ try{ fetch(G,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'recCardHit',no:no,k:k,f:f?'1':'',s:sid||''})}).catch(function(){}); }catch(e){} } }; }
/* 주인이 보냄 — pv 이미 고른 모습(0 국민명함 · 1 종이 명함 그대로) · x 더 넘길 것(to · start · scan · envSave · onclose) */
function CardOut(c,pv,x){ outJs(function(){ var paid=c.kind==='주문 제작', two=paid&&c.front, n=c.name||c.co||'', o={p:'card',stage:'mine',id:c.no,free:paid?0:1,hit:cardHit(c.no),url:function(env,f){ return cardUrl(c.no,two&&f,env); },img:function(f){ return two&&!f?c.face||c.front:c.front; },mini:paid?function(el){ function go(){ LookCard.ready(c.th,go1); } function go1(){ LookCard.render(el,{cover:c.cover||'',name:c.name,title:c.title,brand:c.co,intro:'',face:c.face,mobile:c.st||c.mobile||'',tel:c.tel,fax:c.fax||'',mail:c.mail,web:c.web,addr:c.addr,links:[]},c.th||'dk'); [].forEach.call(el.querySelectorAll('.lk-two,.lk-hp,.lk-qr,.lk-sc,.lff,.lk-bt'),function(x){ x.style.display='none'; }); } if(window.LookCard){ go(); return; } var q=document.createElement('script'); q.src='/card/look/look.js?v=32'; q.onload=go; document.head.appendChild(q); }:null,env:c,who:[c.co&&c.co!==n?c.co:'',c.title||'',n].filter(Boolean).join(' '),forms:two?['사랑흐름 국민명함','무료 디지털 명함']:null,fixed:two&&pv!==undefined}; if(pv!==undefined){ o.form=two?pv:0; } if(x&&typeof x==='object'){ for(var k in x){ o[k]=x[k]; } } UriOut.open(o); }); }
function miniJs(cb){ outJs(function(){ if(window.LFMini){ cb(); return; } var s=document.createElement('script'); s.src='/card/mini.js?v=8'; s.onload=cb; document.head.appendChild(s); }); }
/* 작은 관리자 — key {ck} 또는 {g}(받은 링크로 쓰는 분) · x {edit, envSave, tab} */
function CardAdmin(c,key,x){ x=x||{}; miniJs(function(){ var paid=c.kind==='주문 제작', two=paid&&c.front, n=c.name||c.co||'', T=paid?[{n:'사랑흐름 국민명함',f:0,c:'k'}].concat(two?[{n:'무료 디지털 명함',f:1,c:'d'}]:[]):[{n:'무료 디지털 명함',f:0,c:'d'}];
  LFMini.open({start:x.start||'',title:'내 디지털 명함 관리',name:n,sub:[c.co&&c.co!==n?c.co:'',c.title||''].filter(Boolean).join(' '),id:c.no,tabs:T,tab:x.tab||0,l:{rec:'명함 보낸 기록',look:'보내기 방식 설정',edit:'명함 수정'},looks:'봉투에 넣어서 · 명함만',edits:'이름 · 직함 · 연락처 · 사진',numn:['명함 보낸 횟수','명함 열람 횟수','연락처 저장 횟수','전화 · 문자 횟수'],until:c.until||'',keep:'명함 보기 · 전화 · 문자 · 연락처 저장',back:'명함 수정 · 봉투 · 사진과 디자인',
   nums:function(cb){ var G=(window.LF_CONFIG&&LF_CONFIG.gas&&LF_CONFIG.gas.rec)||'', q={action:'recCardNums',no:c.no}; for(var k in key){ q[k]=key[k]; } fetch(G,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(q)}).then(function(r){ return r.json(); }).then(function(r){ cb(r&&r.status==='ok'?r:null); }).catch(function(){ cb(null); }); },
   look:function(){ CardOut(c,undefined,{start:'look',envSave:x.envSave}); },edit:x.edit,
   again:function(r){ CardOut(c,two?r.f:undefined,{to:r.p?{n:r.n,p:r.p}:null,onclose:function(){ LFMini.redraw(); }}); }}); }); }
/* 받은 명함 관리 */
function CardGot(c,x){ x=x||{}; if(x.scan){ outJs(function(){ CardOut(c,undefined,{scan:function(){ CardGot(c); }}); }); return; } miniJs(function(){ var n=c.name||c.co||''; LFMini.got({name:n,sub:[c.co&&c.co!==n?c.co:'',c.title||''].filter(Boolean).join(' '),free:c.kind!=='주문 제작',scan:function(cb){ CardOut(c,undefined,{scan:cb}); },send:function(r){ CardOut(c,undefined,{to:{n:r.n,p:r.p}}); }}); }); }
/* 사랑흐름이 보냄 — 선물 · 주문 전달 · 받는 분을 이미 아니 바로 확인 화면 */
function CardGive(url,to,tel,way){ outJs(function(){ UriOut.open({p:'card',stage:!way||way==='gift'?'gift':'order',url:function(env){ return url+(env?'':'&env=0'); },env:{},to:{n:to,p:tel||''}}); }); }
