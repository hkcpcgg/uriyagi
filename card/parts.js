/* [우리이야기] card/parts.js · v4 · 261231 · 1번 우리창 · [상품-1231-03] ⑥ 읽은 글자를 보여 줄 칸을 부르는 화면이 고름 · 안 주면 앞과 똑같이 여덟 칸
     UriParts.scan({ fields:['co','tel','addr'], ... })  고를 수 있는 칸: co name title tel mobile addr mail web
     tel 만 고르고 mobile 을 안 골랐는데 휴대폰만 읽혔으면 그 번호를 전화 칸에 보임 · 돌려주는 F 에는 보여 준 칸만 값이 있음(나머지는 빈 글)
   (이전) card/parts.js · v3 · 261230 · 1번 우리창 · [상품-1230-14 ⑤ · 대표 12/30 17:24 「너무 어수선해」] ⑥ 명함 사진 읽기에 짧은 길 둘을 더함 · 안 부르면 앞과 똑같음
     가) UriParts.scan({ file:고른사진, agree:1, src:'', onDone, onCancel })  부르는 화면이 이미 고른 사진을 넘기면 첫 화면 없이 바로 읽음
     나) UriParts.scan({ row:1, agree:1, ... })  첫 화면을 한 줄(사진 찍기 · 사진 고르기 · 오른쪽 위 ✕)로
     agree:1 은 부르는 화면의 버튼 곁에 「사진은 글자를 읽는 데만 쓰고 보관하지 않아요. 내 가게 명함만 넣어 주세요.」를 이미 보여 준 때만. 안 주면 읽기 앞에 확인 창이 한 번 뜸(동의를 건너뛰지 않음)
   (이전) card/parts.js · v2 · 261206 · ⑥ UriParts.scan 더함(총괄 · 대표님 12월 6일 18시 18분 · 19시 49분 「명함 사진 찍어 정보 입력 · 부속이 있으니 갖다 쓰고 · 여기서 해」 · 소통 612) — 「받은 명함 저장」(card/scan v1.4.1) 의 동의 › 확인 창 › 찍기 · 앨범 › 하트 기다림 › 읽은 글자 고치기를 글자 그대로 떼어 한 칸으로 · 서버 길도 그 화면과 같음(recCardOcr · agree · dv · 로그인 없이) · card/scan 화면은 그대로(이 칸을 부르지 않음) · ①~⑤ 그대로
   (이전) [우리이야기] card/parts.js · v1 · 261201 · 명함 부속을 다른 상품도 부르게 뗌(총괄 263번 · 대표님 12월 1일 14시 43분 「오늘 안에 장착」 · 상품 공사 252번 크리스마스 카드)
   유료 명함 만들기(card/order)에 묶여 있던 것을 그대로 떼어 한 파일로 · 명함 화면은 그대로(이 파일을 안 부름) · 다른 방은 부르기만(고칠 일은 우리 이야기에 대장 한 줄)
   부르기: <script src="https://uriyagi.kr/card/parts.js?v=1"></script>
   ① UriParts.photo(상자, {kind:'face'|'logo'|'cover', label:'얼굴 사진', value:처음사진, onChange:function(dataURL){}})
        사진 칸 하나 — 눌러서 찍기 · 앨범에서 고르기 → 바꾸기 · 돌리기 · 자르기(틀 안에 끌어 맞추기 · 크기) · 빼기
        face · logo = 정사각(동그랗게 보임 · 800px) / cover = 가로 2.2:1(매장 · 가게 · 풍경 · 1400px) · 돌려받는 값은 JPEG dataURL(폰 안에서만 · 서버로 안 보냄)
   ② UriParts.card('C-1001', function(c){ })  명함 번호로 명함 읽기(카카오 로그인 필요 없음 · 열린 명함만)
        c = { status:'ok', co, name, title, tel, st(휴대폰), mail, addr, web, intro, face(얼굴 사진 주소), cover(배경 사진 주소), links:[{u,label}], hanja, fax, i18n, url(명함 주소) } · 못 읽으면 { status:'err', msg }
   ③ UriParts.link(주소) → { name:'인스타그램', mark:'IG', color:'#C13584' }  링크 종류 알아보기(아홉 갈래 · 모르면 홈페이지)
      UriParts.linkIcon(주소, 크기) → 동그란 표시 HTML
   ④ UriParts.mapUrl(주소, 'naver'|'kakao') → 지도 검색 주소 · UriParts.naviUrl(주소) → 카카오내비 검색 주소
   ⑤ UriParts.read(ck, [사진dataURL, 사진dataURL], function(r){ })  종이 명함 · 사업장 사진 글자 읽기(recCardOcr) — 카카오 명함 열쇠(ck)가 꼭 있어야 함 · ck 없이 여는 것은 대표님 결정 전
   ⑥ UriParts.scan({ title:'명함 사진 한 장이면 기본 정보 입력 끝', src:'lfcard', onDone:function(F){ } })  ★v2
        명함 사진 찍기 · 앨범 → 글자 읽기 → 읽은 칸(고칠 수 있음) → 「확인」 → F = { co, name, title, tel, mobile, addr, mail, web }
        로그인 없이(받은 명함 저장과 같은 길 · 동의 + 기기 번호) · 사진과 읽은 글자는 서버에 남지 않음 · src 는 서버가 어디서 왔는지 셀 때 씀
   [원칙] 백틱 금지 · 문자열 연결(+)만 · 바깥 라이브러리 없음 */
(function(){
if(window.UriParts&&window.UriParts.v>=4){ return; }   /* v3: 앞 판이 먼저 와 있어도 덮음 */
var GAS=(window.LF_CONFIG&&LF_CONFIG.gas&&LF_CONFIG.gas.rec)||'https://script.google.com/macros/s/AKfycbyxGWMrhY9Ffihk56ve-8s_S87fdkg_WEMpJO7q3FZRkdlBZWwkWo8m2Gs-fBbrhoVMOg/exec';
var LT=[['인스타그램','IG','#C13584',/instagram\.com/i],['페이스북','f','#1877F2',/facebook\.com|fb\.me/i],['유튜브','▶','#FF0000',/youtube\.com|youtu\.be/i],['네이버 플레이스','N','#03C75A',/place\.naver|naver\.me|map\.naver/i],['블로그','B','#03C75A',/blog\.naver|tistory|brunch\.co|velog/i],['카카오 채널','K','#3C1E1E',/pf\.kakao|open\.kakao/i],['예약','예','#1E4A76',/booking|reserv|catchtable|tablenow|예약/i],['쇼핑몰','🛒','#7A5A20',/smartstore|shop|store/i],['홈페이지','🌐','#5B6B7B',/./]];
var TIC={swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',rot:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',crop:'<path d="M6 2v16h16"/><path d="M2 6h16v16"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'};
var CSS='.upt *{box-sizing:border-box}.upt-pic{position:relative;height:112px;border-radius:12px;border:2px dashed #CDBFA8;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:14px;color:#1E4A76;font-weight:700;cursor:pointer;overflow:hidden;padding:6px}'+
'.upt-pic small{display:block;font-weight:400;color:#5C636B;font-size:11.5px}.upt-pic.has{border:1px solid #D9CFC0;padding:0}.upt-pic.has img{width:100%;height:100%;object-fit:cover}.upt-pic.rd.has img{width:104px;height:104px;border-radius:50%;object-fit:cover}.upt-pic.rd.has{background:#F6F2EA}'+
'.upt-pic .lb{position:absolute;left:6px;top:6px;font-size:11px;background:#fff;border:1px solid #ddd;border-radius:9px;padding:0 6px;color:#666}'+
'.upt-tl{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #D9CFC0;border-top:0;border-radius:0 0 12px 12px;background:#fff;overflow:hidden}.upt-tl button{border:0;border-right:1px solid #EFEAE1;background:#fff;font:inherit;font-size:12.5px;color:#1E4A76;padding:8px 2px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer}.upt-tl button:last-child{border-right:0}.upt-tl svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'+
'.upt-sh{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}.upt-sh>div{width:100%;max-width:520px;background:#fff;border-radius:18px 18px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom));color:#2E3A46;font-size:15px}'+
'.upt-cr{height:230px;background:#2b2b2b;border-radius:12px;position:relative;overflow:hidden;margin:8px 0;touch-action:none}.upt-cr canvas{position:absolute;inset:0;width:100%;height:100%}'+
'.upt-two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.upt-two button{border:0;border-radius:12px;padding:13px;font:inherit;font-weight:700;font-size:15px;cursor:pointer}.upt-two .w{background:#F4EEE4;color:#2E3A46}.upt-two .y{background:#1E4A76;color:#fff}'+
'.upt-li{display:inline-grid;place-items:center;border-radius:50%;color:#fff;font-weight:800;font-family:sans-serif;vertical-align:middle}';
function css(){ if(document.getElementById('uptCss')){ return; } var s=document.createElement('style'); s.id='uptCss'; s.textContent=CSS; document.head.appendChild(s); }
function esc(v){ return String(v==null?'':v).replace(/[&<>"']/g,function(c){ return '&#'+c.charCodeAt(0)+';'; }); }
function tsv(k){ return '<svg viewBox="0 0 24 24" aria-hidden="true">'+TIC[k]+'</svg>'; }
function toImg(src,cb){ var im=new Image(); im.onload=function(){ cb(im); }; im.onerror=function(){ cb(null); }; im.src=src; }
function shrink(file,max,cb){ var fr=new FileReader(); fr.onload=function(){ toImg(fr.result,function(im){ if(!im){ cb(''); return; } var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas'); c.width=Math.round(w*k); c.height=Math.round(h*k); var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); cb(c.toDataURL('image/jpeg',0.86)); }); }; fr.onerror=function(){ cb(''); }; fr.readAsDataURL(file); }
function rotate(d,cb){ toImg(d,function(im){ var c=document.createElement('canvas'); c.width=im.naturalHeight; c.height=im.naturalWidth; var x=c.getContext('2d'); x.translate(c.width,0); x.rotate(Math.PI/2); x.drawImage(im,0,0); cb(c.toDataURL('image/jpeg',0.88)); }); }
/* ① 사진 칸 */
function photo(box,o){ if(!box){ return; } css(); o=o||{}; var k=o.kind==='cover'?'cover':o.kind==='logo'?'logo':'face', ar=k==='cover'?2.2:1, max=k==='cover'?1400:800, label=o.label||(k==='cover'?'배경 사진':k==='logo'?'로고':'얼굴 사진'), val=o.value||'';
  var fi=document.createElement('input'); fi.type='file'; fi.accept='image/*'; fi.style.display='none';
  function set(d){ val=d; draw(); if(o.onChange){ o.onChange(val); } }
  function draw(){ box.className=(box.className.replace(/\s*upt\b/,'')+' upt').trim();
    box.innerHTML=val?'<div class="upt-pic has'+(ar===1?' rd':'')+'" data-a="crop"><img src="'+val+'" alt=""><span class="lb">'+esc(label)+'</span></div><div class="upt-tl"><button type="button" data-a="pick">'+tsv('swap')+'바꾸기</button><button type="button" data-a="rot">'+tsv('rot')+'돌리기</button><button type="button" data-a="crop">'+tsv('crop')+'자르기</button><button type="button" data-a="del">'+tsv('del')+'빼기</button></div>'
      :'<div class="upt-pic" data-a="pick">📷 '+esc(label)+'<small>'+(k==='cover'?'매장 · 가게 · 풍경':k==='logo'?'동그랗게 보여요':'얼굴이 잘 보이게')+'</small><small>눌러서 찍기 · 앨범에서 고르기</small></div>';
    box.appendChild(fi);
    [].forEach.call(box.querySelectorAll('[data-a]'),function(b){ b.onclick=function(){ var a=b.getAttribute('data-a'); if(a==='pick'){ fi.click(); } else if(a==='rot'){ rotate(val,set); } else if(a==='del'){ set(''); } else if(a==='crop'){ crop(val,ar,set); } }; }); }
  fi.onchange=function(){ var f=fi.files[0]; fi.value=''; if(!f){ return; } shrink(f,max,function(d){ if(d){ set(d); } }); };
  draw(); return { get:function(){ return val; }, set:set }; }
function crop(src,ar,done){ toImg(src,function(im){ if(!im){ return; } css(); var CR={z:1,dx:0,dy:0}, sh=document.createElement('div'); sh.className='upt-sh';
  sh.innerHTML='<div><b>자르고 위치 맞추기</b><div class="upt-cr"><canvas></canvas></div><small style="color:#5C636B">사진을 손가락으로 끌어 노란 틀에 맞추세요</small><div style="display:flex;align-items:center;gap:8px;margin:8px 0">크기 <input type="range" min="1" max="3" step="0.02" value="1" style="flex:1"></div><div class="upt-two"><button type="button" class="w">취소</button><button type="button" class="y">이대로 쓰기</button></div></div>';
  document.body.appendChild(sh); var cv=sh.querySelector('canvas');
  function dr(){ var r=cv.getBoundingClientRect(); cv.width=r.width*2; cv.height=r.height*2; var x=cv.getContext('2d'), W=cv.width, H=cv.height, fw=W*0.86, fh=fw/ar; if(fh>H*0.8){ fh=H*0.8; fw=fh*ar; } var fx=(W-fw)/2, fy=(H-fh)/2; CR.fr={x:fx,y:fy,w:fw,h:fh};
    var base=Math.max(fw/im.naturalWidth,fh/im.naturalHeight), s=base*CR.z, iw=im.naturalWidth*s, ih=im.naturalHeight*s; CR.s=s; CR.ix=W/2-iw/2+CR.dx*2; CR.iy=H/2-ih/2+CR.dy*2;
    x.fillStyle='#2b2b2b'; x.fillRect(0,0,W,H); x.drawImage(im,CR.ix,CR.iy,iw,ih); x.fillStyle='rgba(0,0,0,.45)'; x.fillRect(0,0,W,fy); x.fillRect(0,fy+fh,W,H-fy-fh); x.fillRect(0,fy,fx,fh); x.fillRect(fx+fw,fy,W-fx-fw,fh); x.strokeStyle='#FEE500'; x.lineWidth=4; x.strokeRect(fx,fy,fw,fh); }
  setTimeout(dr,0); sh.querySelector('input').oninput=function(){ CR.z=+this.value; dr(); };
  var st=null; cv.onpointerdown=function(e){ st={x:e.clientX-CR.dx,y:e.clientY-CR.dy}; try{ cv.setPointerCapture(e.pointerId); }catch(x){} }; cv.onpointermove=function(e){ if(!st){ return; } CR.dx=e.clientX-st.x; CR.dy=e.clientY-st.y; dr(); }; cv.onpointerup=cv.onpointercancel=function(){ st=null; };
  sh.querySelector('.w').onclick=function(){ sh.remove(); };
  sh.querySelector('.y').onclick=function(){ var f=CR.fr, sx=(f.x-CR.ix)/CR.s, sy=(f.y-CR.iy)/CR.s, sw=f.w/CR.s, sh2=f.h/CR.s, ow=Math.min(1600,Math.round(sw)), oh=Math.round(ow/ar), c=document.createElement('canvas'); c.width=ow; c.height=oh; var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,ow,oh); x.drawImage(im,sx,sy,sw,sh2,0,0,ow,oh); sh.remove(); done(c.toDataURL('image/jpeg',0.88)); };
}); }
/* ② 명함 번호로 읽기 · ⑤ 글자 읽기 */
function post(o,cb){ fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)}).then(function(r){ return r.json(); }).then(cb).catch(function(){ cb({status:'err',msg:'지금은 연결되지 않습니다. 잠시 후 다시 해 주세요.'}); }); }
function card(no,cb){ no=String(no||'').trim().toUpperCase().replace(/^C?-?(\d)/,'C-$1'); if(!/^C-\d{4,6}$/.test(no)){ cb({status:'err',msg:'명함 번호를 확인해 주세요(예 C-1001).'}); return; } post({action:'recCardGet',no:no},function(r){ if(r&&r.status==='ok'){ r.url=r.url||'https://uriyagi.kr/card/'+r.no+'/'; } cb(r||{status:'err'}); }); }
function read(ck,imgs,cb){ if(!ck){ cb({status:'err',reason:'NO_KEY',msg:'카카오 로그인한 뒤 읽을 수 있습니다.'}); return; } post({action:'recCardOcr',ck:ck,imgs:[].concat(imgs||[]).slice(0,2)},cb); }
/* ⑥ 명함 사진으로 정보 넣기 ★v2 — card/scan v1.4.1 의 흐름 그대로(동의 › 확인 창 › 찍기 › 하트 › 고치기) */
var LFH='<svg class="lfh" viewBox="0 0 120 112" aria-hidden="true"><defs><linearGradient id="lfhG" x1="0" x2="1"><stop offset="0" stop-color="#2E8B57"/><stop offset=".5" stop-color="#C9B43A"/><stop offset="1" stop-color="#C9A96E"/></linearGradient><radialGradient id="lfhF" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#FFE3EA"/><stop offset=".6" stop-color="#FFC9A8"/><stop offset="1" stop-color="#FFE9B8"/></radialGradient></defs><path d="M60 104C20 76 4 52 4 34 4 18 16 6 32 6c12 0 22 7 28 18 6-11 16-18 28-18 16 0 28 12 28 28 0 18-16 42-56 70z" fill="none" stroke="#F1E8DA" stroke-width="7" stroke-linejoin="round"/><path class="hf" d="M60 104C20 76 4 52 4 34 4 18 16 6 32 6c12 0 22 7 28 18 6-11 16-18 28-18 16 0 28 12 28 28 0 18-16 42-56 70z" fill="url(#lfhF)"/><path class="hr" pathLength="100" d="M60 104C20 76 4 52 4 34 4 18 16 6 32 6c12 0 22 7 28 18 6-11 16-18 28-18 16 0 28 12 28 28 0 18-16 42-56 70z" fill="none" stroke="url(#lfhG)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path class="hb" style="--x:0.0px;--y:-41.4px;animation-delay:0.0s" fill="#FF6B8B" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:24.3px;--y:-45.4px;animation-delay:0.03s" fill="#FF8A5B" cx="60" cy="55" r="3.6"/><path class="hb" style="--x:51.6px;--y:-37.0px;animation-delay:0.06s" fill="#FFB547" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:44.8px;--y:-9.2px;animation-delay:0.09s" fill="#F7D13D" cx="60" cy="55" r="2.6"/><path class="hb" style="--x:54.6px;--y:11.2px;animation-delay:0.0s" fill="#9BD55C" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:51.6px;--y:37.0px;animation-delay:0.03s" fill="#2E8B57" cx="60" cy="55" r="4.6"/><path class="hb" style="--x:20.0px;--y:37.3px;animation-delay:0.06s" fill="#5BC0EB" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:0.0px;--y:50.4px;animation-delay:0.09s" fill="#9B7BEA" cx="60" cy="55" r="3.6"/><path class="hb" style="--x:-28.6px;--y:53.5px;animation-delay:0.0s" fill="#FF6B8B" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:-36.0px;--y:25.8px;animation-delay:0.03s" fill="#FFB547" cx="60" cy="55" r="2.6"/><path class="hb" style="--x:-54.6px;--y:11.2px;animation-delay:0.06s" fill="#5BC0EB" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:-64.3px;--y:-13.2px;animation-delay:0.09s" fill="#9BD55C" cx="60" cy="55" r="4.6"/><path class="hb" style="--x:-36.0px;--y:-25.8px;animation-delay:0.0s" fill="#FF8A5B" d="M60 60c-4-3-6-5.5-6-7.5 0-1.8 1.4-3 3-3 1.3 0 2.4.8 3 2 .6-1.2 1.7-2 3-2 1.6 0 3 1.2 3 3 0 2-2 4.5-6 7.5z"/><circle class="hb" style="--x:-24.3px;--y:-45.4px;animation-delay:0.03s" fill="#9B7BEA" cx="60" cy="55" r="3.6"/></svg>';
var SCSS='.lfh{display:block;width:120px;height:112px;margin:14px auto 6px;overflow:visible}.lfh .hr{stroke-dasharray:100 100;animation:lfhD 6s cubic-bezier(.45,.05,.4,1) infinite}@keyframes lfhD{0%{stroke-dashoffset:100}62%{stroke-dashoffset:0}84%{stroke-dashoffset:0;opacity:1}96%{stroke-dashoffset:0;opacity:0}100%{stroke-dashoffset:100;opacity:0}}.lfh .hf{transform-origin:60px 55px;transform-box:view-box;animation:lfhF 6s ease-out infinite;opacity:0}@keyframes lfhF{0%,60%{opacity:0;transform:scale(.6)}68%{opacity:.9;transform:scale(1.08)}76%{opacity:.85;transform:scale(1)}88%{opacity:0;transform:scale(1)}100%{opacity:0}}.lfh .hb{transform-origin:60px 55px;transform-box:view-box;opacity:0;animation:lfhP 6s cubic-bezier(.15,.7,.3,1) infinite}@keyframes lfhP{0%,62%{opacity:0;transform:translate(0,0) scale(.3)}64%{opacity:1}80%{opacity:.9;transform:translate(var(--x),var(--y)) scale(1)}88%{opacity:0;transform:translate(var(--x),calc(var(--y) + 10px)) scale(.8)}100%{opacity:0}}'+
'.ups *{box-sizing:border-box}.upt-sh>div.ups{max-height:90vh;overflow:auto;-webkit-overflow-scrolling:touch}.ups h3{margin:2px 0 4px;font-size:17px;color:#1E4A76;text-align:center;word-break:keep-all}.ups .sub{margin:0 0 12px;font-size:13.5px;color:#5C636B;text-align:center;word-break:keep-all}'+
'.ups .ag{display:flex;gap:8px;align-items:flex-start;padding:12px;border:1.5px solid #E6C17A;background:#FFFBF0;border-radius:12px;font-size:14px;line-height:1.55;margin:0 0 10px;cursor:pointer}.ups .ag input{width:20px;height:20px;flex:0 0 20px;margin:1px 0 0;accent-color:#1E4A76}'+
'.ups .shot{display:block;width:100%;border:0;border-radius:14px;padding:16px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;font-size:17px;cursor:pointer}.ups .shot small{display:block;font-weight:500;font-size:12.5px;opacity:.85;margin-top:3px}'+
'.ups .alb{display:block;width:100%;margin-top:8px;border:1.5px solid #D9CFC0;background:#fff;border-radius:14px;padding:13px;font:inherit;font-weight:700;font-size:15px;color:#2E3A46;cursor:pointer}'+
'.ups .off{opacity:.45}.ups .msg{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:#FFF1F0;color:#8A2A1F;font-size:14px;line-height:1.55}'+
'.ups .pv{display:block;width:100%;max-height:190px;object-fit:contain;border-radius:12px;background:#F4EEE4;margin:0 0 8px}.ups .wt{text-align:center;font-size:15px;color:#1E4A76;font-weight:700;padding-bottom:10px}'+
'.ups .f{margin:0 0 8px}.ups .f label{display:block;font-size:13px;font-weight:800;color:#2E3A46;margin:0 0 3px}.ups .f input{width:100%;font:inherit;font-size:16px;padding:10px 12px;border:1.5px solid #D9CFC0;border-radius:10px}'+
'.ups .nt{text-align:center;font-size:13.5px;color:#5C636B;margin:0 0 8px}.ups-cf{position:fixed;inset:0;z-index:4001;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px}'+
'.ups-cf>div{width:100%;max-width:420px;background:#fff;border-radius:16px;padding:18px 16px}.ups-cf h3{margin:0 0 8px;font-size:17px;color:#1E4A76}.ups .rh{display:flex;align-items:center;gap:8px;margin:0 0 6px}.ups .rh h3{flex:1;margin:0;text-align:left}.ups .rx{width:44px;height:44px;margin:-8px -8px -8px 0;border:0;background:none;color:#4A525C;font:inherit;font-size:20px;cursor:pointer}.ups .rw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ups .rw button{min-height:52px;border:1.5px solid #1E4A76;border-radius:13px;background:#fff;color:#1E4A76;font:inherit;font-weight:800;font-size:16px;cursor:pointer}.ups .rw button:first-child{background:#1E4A76;color:#fff}.ups .rn{margin:9px 0 0;font-size:14px;line-height:1.5;color:#4A525C;word-break:keep-all}.ups-cf ul{margin:0 0 12px;padding-left:18px;font-size:14px;line-height:1.75;color:#2E3A46}';
function scan(o){ css(); o=o||{}; if(!document.getElementById('upsCss')){ var st=document.createElement('style'); st.id='upsCss'; st.textContent=SCSS; document.head.appendChild(st); }
  var FL=[['co','상호 · 회사'],['name','이름'],['title','직함'],['tel','전화'],['mobile','휴대폰'],['addr','주소'],['mail','이메일'],['web','홈페이지']], ALL=FL.map(function(k){ return k[0]; });
  if(o.fields&&o.fields.length){ var pf=FL.filter(function(k){ return o.fields.indexOf(k[0])>=0; }); if(pf.length){ FL=pf; } }   /* ★v4 */
  var has=function(k){ return FL.some(function(x){ return x[0]===k; }); };
  var ROW=!!(o.row||o.file), S={step:'shot',agree:String(o.agree)==='1'?1:0,img:'',F:{},err:''}, DV='', CK='';
  try{ DV=localStorage.getItem('uri_dv')||''; if(!DV){ DV='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,12); localStorage.setItem('uri_dv',DV); } CK=localStorage.getItem('uri_card_ck')||''; }catch(e){ DV=DV||('d'+Date.now().toString(36)); }
  var sh=document.createElement('div'); sh.className='upt-sh'; sh.style.zIndex='4000'; sh.innerHTML='<div class="ups"></div>'; document.body.appendChild(sh);
  var box=sh.firstChild, fc=document.createElement('input'), fa=document.createElement('input');
  fc.type='file'; fc.accept='image/*'; fc.setAttribute('capture','environment'); fc.style.display='none'; fa.type='file'; fa.accept='image/*'; fa.style.display='none'; sh.appendChild(fc); sh.appendChild(fa);
  function close(){ sh.remove(); if(o.onCancel){ o.onCancel(); } }
  function paint(){ var h='';
    if(S.step==='shot'&&ROW){
      h='<div class="rh"><h3>'+esc(o.title||'명함으로 한 번에 채우기')+'</h3><button type="button" class="rx" data-a="x" aria-label="닫기">✕</button></div>'+
        (S.err?'<div class="msg" style="margin:0 0 9px" role="alert">'+esc(S.err)+'</div>':'')+
        '<div class="rw"><button type="button" data-a="cam">사진 찍기</button><button type="button" data-a="alb">사진 고르기</button></div>'+
        '<p class="rn">사진은 글자를 읽는 데만 쓰고 보관하지 않아요. 내 가게 명함만 넣어 주세요.</p>';
    } else if(S.step==='shot'){
      h='<h3>📷 '+esc(o.title||'명함 사진 한 장이면 기본 정보 입력 끝')+'</h3><p class="sub">찍으면 글자를 읽어 칸을 채워 드려요 · 확인만 눌러 주세요</p>'+
        '<label class="ag"><input type="checkbox" id="upsAg"'+(S.agree?' checked':'')+'><span>사진은 글자를 읽는 데만 쓰고 보관하지 않습니다. 이에 동의합니다.'+(S.agree?' <b style="color:#14593A">· 동의함</b>':'')+'</span></label>'+
        '<div class="'+(S.agree?'':'off')+'"><button type="button" class="shot" data-a="cam">📷 명함 사진 찍기<small>'+(S.agree?'명함이 화면에 꽉 차게 · 밝은 곳에서':'위 동의에 체크하면 찍을 수 있어요')+'</small></button><button type="button" class="alb" data-a="alb">앨범에서 고르기</button></div>'+
        (S.err?'<div class="msg">'+esc(S.err)+'</div>':'')+'<div class="upt-two"><button type="button" class="w" data-a="x">취소</button><button type="button" class="y" data-a="self">직접 적을게요</button></div>';
    } else if(S.step==='read'){
      h='<img class="pv" src="'+S.img+'" alt="찍은 명함"><div class="wt">'+LFH+'글자를 읽는 중이에요…</div>';
    } else {
      h='<img class="pv" src="'+S.img+'" alt="찍은 명함">'+(S.err?'<div class="msg" style="margin:0 0 8px">'+esc(S.err)+'</div>':'<p class="nt">읽은 글자예요. 틀린 곳만 고쳐 주세요.</p>')+
        FL.map(function(k){ return '<div class="f"><label>'+k[1]+'</label><input data-k="'+k[0]+'" value="'+esc(S.F[k[0]]||'')+'"'+(k[0]==='mail'?' inputmode="email"':/mobile|tel/.test(k[0])?' inputmode="tel"':'')+'></div>'; }).join('')+
        '<div class="upt-two"><button type="button" class="w" data-a="again">다시 찍기</button><button type="button" class="y" data-a="ok">확인</button></div>';
    }
    box.innerHTML=h; bind(); }
  function need(){ if(!S.agree){ S.err='먼저 동의에 체크해 주세요.'; paint(); return false; } return true; }
  function bind(){
    var g=box.querySelector('#upsAg'); if(g){ g.onchange=function(){ if(!g.checked){ S.agree=0; paint(); return; } g.checked=false; confirmPriv(); }; }
    [].forEach.call(box.querySelectorAll('[data-a]'),function(b){ b.onclick=function(){ var a=b.getAttribute('data-a');
      if(ROW&&(a==='cam'||a==='alb')){ var pick=a==='cam'?fc:fa; if(S.agree){ pick.click(); } else { confirmPriv(function(){ pick.click(); }); } }
      else if(a==='cam'){ if(need()){ fc.click(); } } else if(a==='alb'){ if(need()){ fa.click(); } }
      else if(a==='x'){ close(); } else if(a==='self'){ sh.remove(); if(o.onSelf){ o.onSelf(); } else if(o.onCancel){ o.onCancel(); } }
      else if(a==='again'){ S.step='shot'; S.err=''; paint(); }
      else if(a==='ok'){ var F={}; ALL.forEach(function(k){ F[k]=''; }); FL.forEach(function(k){ F[k[0]]=String(S.F[k[0]]||'').trim(); }); if(!(F.co||F.name)&&!(F.tel||F.mobile)){ S.err='상호(또는 이름)나 전화 가운데 하나는 넣어 주세요.'; paint(); return; } sh.remove(); if(o.onDone){ o.onDone(F); } } }; });
    [].forEach.call(box.querySelectorAll('input[data-k]'),function(i){ i.oninput=function(){ S.F[i.getAttribute('data-k')]=i.value; }; });
  }
  function confirmPriv(yes,no){ var c=document.createElement('div'); c.className='ups-cf'; c.innerHTML='<div role="dialog" aria-label="개인정보 확인"><h3>찍기 전에 꼭 확인해 주세요</h3><ul>'+
    '<li>명함 사진은 <b>글자를 읽는 데만</b> 쓰고, 읽은 뒤 <b>바로 지웁니다</b></li>'+
    '<li>사진과 읽은 글자는 <b>우리 서버에 남지 않습니다</b></li>'+
    '<li>읽은 정보는 <b>이 휴대폰</b>에만 기억해 다음에 다시 묻지 않아요</li>'+
    '<li>내 명함이나 알릴 권한이 있는 명함만 찍어 주세요</li></ul>'+
    '<div class="upt-two"><button type="button" class="w">취소</button><button type="button" class="y">동의</button></div></div>';
    document.body.appendChild(c); c.querySelector('.y').onclick=function(){ c.remove(); S.agree=1; S.err=''; if(yes){ yes(); return; } paint(); }; c.querySelector('.w').onclick=function(){ c.remove(); S.agree=0; if(no){ no(); return; } if(!yes){ paint(); } }; }
  function got(f){ if(!f){ return; } shrink(f,1600,function(d){ if(!d){ S.err='사진을 읽지 못했어요. 다시 찍어 주세요.'; paint(); return; } S.img=d; S.step='read'; S.err=''; paint();
    post({action:'recCardOcr',ck:CK,agree:'1',dv:DV,src:o.src||'',imgs:[d]},function(r){ S.F={};
      if(r&&r.status==='ok'){ var g=r.fields||{}; FL.forEach(function(k){ S.F[k[0]]=String(g[k[0]]||'').trim(); }); if(has('tel')&&!has('mobile')&&!S.F.tel){ S.F.tel=String(g.mobile||'').trim(); } S.err=r.read?'':'글자를 읽지 못했어요. 칸을 직접 채워 주세요.'; }
      else if(r&&(r.reason==='DAY'||r.reason==='BUSY'||r.reason==='MANY')){ S.step='shot'; S.err=r.msg||'지금은 글자 읽기가 많아요. 잠시 뒤 다시 해 주세요.'; paint(); return; }
      else { S.err=((r&&r.msg)||'글자를 읽지 못했어요.')+' 칸을 직접 채워 주셔도 돼요.'; }
      S.step='edit'; paint(); }); }); }
  fc.onchange=function(){ var f=fc.files[0]; fc.value=''; got(f); }; fa.onchange=function(){ var f=fa.files[0]; fa.value=''; got(f); };
  if(o.file){ box.innerHTML='<div class="wt">사진을 여는 중이에요</div>'; if(S.agree){ got(o.file); } else { confirmPriv(function(){ got(o.file); },close); } return; }   /* ★v3 고른 사진을 바로 읽음 */
  paint(); }
/* ③ 링크 종류 · ④ 지도 */
function link(u){ for(var i=0;i<LT.length;i++){ if(LT[i][3].test(String(u||''))){ return {name:LT[i][0],mark:LT[i][1],color:LT[i][2]}; } } return {name:'홈페이지',mark:'🌐',color:'#5B6B7B'}; }
function linkIcon(u,sz){ css(); var l=link(u); sz=sz||28; return '<span class="upt-li" style="width:'+sz+'px;height:'+sz+'px;background:'+l.color+';font-size:'+Math.round(sz*0.42)+'px" title="'+esc(l.name)+'">'+esc(l.mark)+'</span>'; }
function mapUrl(a,w){ return a?(w==='kakao'?'https://map.kakao.com/?q=':'https://map.naver.com/p/search/')+encodeURIComponent(a):''; }
function naviUrl(a){ return a?'https://map.kakao.com/link/search/'+encodeURIComponent(a):''; }
window.UriParts={v:4,photo:photo,crop:crop,card:card,read:read,scan:scan,link:link,linkIcon:linkIcon,mapUrl:mapUrl,naviUrl:naviUrl,GAS:GAS};
})();
