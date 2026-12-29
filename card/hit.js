/* [우리이야기] card/hit.js · v1.1 · 261217 · 명함 열람 · 연락처 저장 · 전화와 문자 횟수(대표 22:35 · 36회차) — 명함 화면(404.html)에서 부름
   누가 봤는지는 보내지 않음(명함 번호 · 종류뿐) · 주인이 본 것은 세지 않음 · 카카오톡 미리보기는 이 파일을 돌리지 않아 세지 않음 */
(function(){
if(window.CardHit){ return; }
function hit(no,k,f,s){ var G=(window.LF_CONFIG&&LF_CONFIG.gas&&LF_CONFIG.gas.rec)||''; if(!G||!no){ return; } try{ fetch(G,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'recCardHit',no:no,k:k,f:f?'1':'',s:s||''})}).catch(function(){}); }catch(e){} }
function mine(no){ try{ var m=JSON.parse(localStorage.getItem('uri_my_card')||'null'); if(m&&m.c===no){ return true; } return JSON.parse(localStorage.getItem('uri_mine_nos')||'[]').indexOf(no)>=0; }catch(e){ return false; } }
/* 명함을 그린 뒤 한 번 · f 1 = 종이 명함 모습(?v=d) */
function view(no,f){ var q=new URLSearchParams(location.search), s=/^s[a-z0-9]{9}$/.test(q.get('s')||'')?q.get('s'):'';
  if(s){ q.delete('s'); try{ history.replaceState(history.state,'',location.pathname+(q.toString()?'?'+q.toString():'')+location.hash); }catch(e){} }   /* 받은 분이 주소를 다시 보내도 처음 번호가 따라가지 않게 */
  if(q.get('me')==='1'||mine(no)){ return; }
  hit(no,'open',f);   /* v1.1 · 261228 받는 분마다의 번호는 더는 보내지 않음(대표 21:42 「열람 · 미열람 … 빼버려」) · 횟수만 셈 */
  document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a,button'); if(!a||a.hasAttribute('data-two')){ return; } var h=a.getAttribute('href')||''; if(/^(tel|sms):/.test(h)&&a.id!=='send'){ hit(no,'call',f); } else if(a.getAttribute('data-lk')==='save'||a.id==='pkSave'||/recCardVcf/.test(h)){ hit(no,'save',f); } },true); }
window.CardHit={hit:hit,view:view};
})();
