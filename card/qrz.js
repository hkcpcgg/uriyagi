/* [우리이야기] card/qrz.js · v1 · 261229 · 1번 우리창 · [대표 12/29 11:21 · 12:23 · 13:26 OK] 무료 명함 · 손으로 지은 명함의 QR 을 접어 둠 — 연락처 칸이 있으면 그 안에(「연락처 · QR」), 없으면 「QR」 한 줄 · 주소 글 뺌 · 앞은 낱장 열여덟 곳에 같은 글이 따로 박혀 있었음
   쓰는 법: <div id="qrz"></div><script src="/card/qrz.js?v=1" data-u="명함 주소"></script> · 또는 UriQr.mount(놓을 자리, 주소) · 접기는 공통 부품 lf/fold.js */
(function(){
if(window.UriQr){ return; }
function js(s,f){ var e=document.createElement('script'); e.src=s; e.onload=f; document.head.appendChild(e); }
function css(){ if(document.getElementById('qrzC')){ return; } var s=document.createElement('style'); s.id='qrzC'; s.textContent='.qrx{display:flex;gap:14px;align-items:center;padding:12px 16px 4px}.qrx .lk-qv{width:104px;height:104px;flex:0 0 auto;display:block;background:#fff;border-radius:10px;padding:5px;box-sizing:border-box}.qrx .lk-qv svg{width:100%;height:100%;display:block}.qrx p{margin:0;min-width:0;font-size:14.5px;line-height:1.5;word-break:keep-all}.qrw1{max-width:480px;margin:0 auto}'; document.head.appendChild(s); }
function mount(z,u){ if(!z||z._q){ return; } z._q=1; css();
 function go(){ var g=''; try{ var q=qrcode(0,'M'); q.addData(u); q.make(); g=q.createSvgTag({cellSize:4,margin:0}); }catch(e){ return; }
  var x=document.createElement('div'); x.className='qrx'; x.innerHTML='<span class="lk-qv">'+g+'</span><p>이 QR을 찍으면 이 명함이 열립니다</p>';
  var c=document.querySelector('[data-fold="연락처"]');
  if(c){ c.appendChild(x); c.setAttribute('data-fold','연락처 · QR'); var w=c.closest('.lff'), b=w&&w.querySelector('button b'); if(b){ b.textContent='연락처 · QR'; } z.remove(); return; }
  z.className='qrw1'; x.setAttribute('data-fold','QR'); z.appendChild(x);
  if(window.LFFold){ LFFold.run(); } else { js('https://www.loveflow.ai.kr/lf/fold.js?v=0.4',function(){ try{ LFFold.run(); }catch(e){} }); } }
 if(window.qrcode){ go(); } else { js('/card/qrcode.js',go); } }
window.UriQr={mount:mount};
var me=document.currentScript, u=me&&me.getAttribute('data-u'); if(u){ mount(document.getElementById('qrz'),u); }
})();
