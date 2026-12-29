/* [우리이야기] card/lang.js · v4 · 261229 연락처 · QR 글 더함 · v1 · 261207 · 패키지 명함(C 1001 · C 1003 · C 1005) 한국어 · English · 中文 단추
   + 단추 꼴은 완성 명함 틀(card/look/look.js .lk-lg)과 같음 · 맨 위 띠 메뉴 왼쪽
   + 글은 화면 글자를 그대로 찾아 바꿈(공통 말 + 명함마다 window.CARD_I18N) · 고른 말은 이 휴대폰에 기억 · 주소 ?lang=en / zh 로도 열림
   + 나중에 뜨는 창(보내기 · 공유 · 펼치기)도 고른 말로 */
(function(){
var C={
 en:{'디지털 명함':'Digital Card','모바일 홈페이지':'Mobile Homepage','모바일 홍보 페이지':'Digital Flyer','마음 카드':'Heart Card','우리 이야기방':'Uriyagi Room','그때 그 놀이':'Retro Games','통합 솔루션':'Integrated Solutions','사용 전':'Coming soon',
  '전화':'Call','문자':'Text','홈':'Home','내비':'Navi','지도':'Map','예약':'Book',
  '받은 명함 연락처에 저장':'Save to Contacts','휴대폰 연락처에 한 번에':'One tap to your phone','내 명함 보내기':'Send My Card','내 명함도 드리기':'Give my card too','문자 · 카톡으로':'By text or KakaoTalk',
  '봉투에 넣어 카톡으로 보내기':'Send in an envelope via KakaoTalk','받는 분이 봉투를 열면 명함이 나옵니다':'The card appears when the envelope is opened','봉투 없이 주소만 보내기':'Send the link only',
  '사랑흐름 디지털 명함':'LOVE FLOW Digital Card','내 명함도 사진 한 장으로 · 디지털 명함 만들기 ›':'Make my card from one photo ›','신고':'Report','공유하기':'Share','QR 코드 보여주기':'Show QR code','닫기':'Close',
  '펼치기 ▾':'More ▾','접기 ▴':'Less ▴','더 보기':'More','연락처':'Contact','연락처 · QR':'Contact · QR','이 QR을 찍으면 이 명함이 열립니다':'Scan this QR to open this card','사랑흐름':'LOVE FLOW'},
 zh:{'디지털 명함':'数字名片','모바일 홈페이지':'移动主页','모바일 홍보 페이지':'数字传单','마음 카드':'心意卡','우리 이야기방':'我们的故事空间','그때 그 놀이':'怀旧游戏','통합 솔루션':'综合解决方案','사용 전':'即将推出',
  '전화':'电话','문자':'短信','홈':'主页','내비':'导航','지도':'地图','예약':'预约',
  '받은 명함 연락처에 저장':'保存到通讯录','휴대폰 연락처에 한 번에':'一键存入手机','내 명함 보내기':'发送我的名片','내 명함도 드리기':'也送上我的名片','문자 · 카톡으로':'通过短信或KakaoTalk',
  '봉투에 넣어 카톡으로 보내기':'装进信封通过KakaoTalk发送','받는 분이 봉투를 열면 명함이 나옵니다':'对方打开信封即可看到名片','봉투 없이 주소만 보내기':'只发送链接',
  '사랑흐름 디지털 명함':'LOVE FLOW 数字名片','내 명함도 사진 한 장으로 · 디지털 명함 만들기 ›':'用一张照片制作我的名片 ›','신고':'举报','공유하기':'分享','QR 코드 보여주기':'显示二维码','닫기':'关闭',
  '펼치기 ▾':'展开 ▾','접기 ▴':'收起 ▴','더 보기':'更多','연락처':'联系方式','연락처 · QR':'联系方式 · 二维码','이 QR을 찍으면 이 명함이 열립니다':'扫描二维码即可打开此名片','사랑흐름':'LOVE FLOW'}
};
var P=window.CARD_I18N||{}, KEY='uri_card_lang', L='ko', OT=document.title, orig=new WeakMap(), busy=false;
function D(l){ var o={}, k; for(k in C[l]){ o[k]=C[l][k]; } var p=P[l]||{}; for(k in p){ o[k]=p[k]; } return o; }
function walk(root,d){ var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), n, list=[];
  while((n=w.nextNode())){ var pe=n.parentNode; if(!pe||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(pe.nodeName)||(pe.closest&&pe.closest('.lk-lg'))){ continue; } list.push(n); }
  list.forEach(function(n){ var o=orig.has(n)?orig.get(n):n.nodeValue, k=o.trim();
    if(L==='ko'){ if(orig.has(n)&&n.nodeValue!==o){ n.nodeValue=o; } return; }
    if(d[k]!==undefined){ if(!orig.has(n)){ orig.set(n,o); } var v=o.replace(k,d[k]); if(n.nodeValue!==v){ n.nodeValue=v; } } }); }
function apply(){ busy=true; var d=L==='ko'?{}:D(L); document.documentElement.lang=L; walk(document.body,d);
  document.title=L==='ko'?OT:(d['@title']||OT);
  var g=document.querySelector('.lk-lg'); if(g){ [].forEach.call(g.children,function(b){ b.classList.toggle('on',b.getAttribute('data-l')===L); }); }
  busy=false; }
function set(l){ L=l; try{ localStorage.setItem(KEY,l); }catch(e){} apply(); }
var st=document.createElement('style');
st.textContent='.lk-lg{display:flex;background:rgba(0,0,0,.35);border-radius:20px;padding:3px;gap:2px;flex:none}.lk-lg button{border:0;background:transparent;color:#fff;font:inherit;font-size:12.5px;font-weight:700;padding:5px 9px;border-radius:16px;cursor:pointer;line-height:1.2}.lk-lg button.on{background:#fff;color:#1E4A76}@media(max-width:360px){.lk-lg button{padding:5px 6px;font-size:12px}}';
document.head.appendChild(st);
var tb=document.querySelector('.tb'), mn=tb&&tb.querySelector('.mn'); if(!tb){ return; }
var g=document.createElement('div'); g.className='lk-lg'; g.setAttribute('role','group'); g.setAttribute('aria-label','언어 · Language · 语言');
[['ko','한국어'],['en','English'],['zh','中文']].forEach(function(x){ var b=document.createElement('button'); b.type='button'; b.setAttribute('data-l',x[0]); b.textContent=x[1]; b.onclick=function(){ set(x[0]); }; g.appendChild(b); });
if(mn){ tb.insertBefore(g,mn); } else { tb.appendChild(g); }
try{ var q=new URLSearchParams(location.search).get('lang'); L=(q&&C[q])?q:(localStorage.getItem(KEY)||'ko'); if(!C[L]&&L!=='ko'){ L='ko'; } }catch(e){}
apply();
new MutationObserver(function(){ if(!busy&&L!=='ko'){ apply(); } }).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
