/* [우리이야기] card/parts.js · v1 · 261201 · 명함 부속을 다른 상품도 부르게 뗌(총괄 263번 · 대표님 12월 1일 14시 43분 「오늘 안에 장착」 · 상품 공사 252번 크리스마스 카드)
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
   [원칙] 백틱 금지 · 문자열 연결(+)만 · 바깥 라이브러리 없음 */
(function(){
if(window.UriParts){ return; }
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
function shrink(file,max,cb){ var fr=new FileReader(); fr.onload=function(){ toImg(fr.result,function(im){ if(!im){ cb(''); return; } var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas'); c.width=Math.round(w*k); c.height=Math.round(h*k); var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); cb(c.toDataURL('image/jpeg',0.86)); }); }; fr.readAsDataURL(file); }
function rotate(d,cb){ toImg(d,function(im){ var c=document.createElement('canvas'); c.width=im.naturalHeight; c.height=im.naturalWidth; var x=c.getContext('2d'); x.translate(c.width,0); x.rotate(Math.PI/2); x.drawImage(im,0,0); cb(c.toDataURL('image/jpeg',0.88)); }); }
/* ① 사진 칸 */
function photo(box,o){ if(!box){ return; } css(); o=o||{}; var k=o.kind==='cover'?'cover':o.kind==='logo'?'logo':'face', ar=k==='cover'?2.2:1, max=k==='cover'?1400:800, label=o.label||(k==='cover'?'배경 사진':k==='logo'?'가게 로고':'얼굴 사진'), val=o.value||'';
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
function read(ck,imgs,cb){ if(!ck){ cb({status:'err',reason:'NO_KEY',msg:'카카오로 시작한 뒤 읽을 수 있습니다.'}); return; } post({action:'recCardOcr',ck:ck,imgs:[].concat(imgs||[]).slice(0,2)},cb); }
/* ③ 링크 종류 · ④ 지도 */
function link(u){ for(var i=0;i<LT.length;i++){ if(LT[i][3].test(String(u||''))){ return {name:LT[i][0],mark:LT[i][1],color:LT[i][2]}; } } return {name:'홈페이지',mark:'🌐',color:'#5B6B7B'}; }
function linkIcon(u,sz){ css(); var l=link(u); sz=sz||28; return '<span class="upt-li" style="width:'+sz+'px;height:'+sz+'px;background:'+l.color+';font-size:'+Math.round(sz*0.42)+'px" title="'+esc(l.name)+'">'+esc(l.mark)+'</span>'; }
function mapUrl(a,w){ return a?(w==='kakao'?'https://map.kakao.com/?q=':'https://map.naver.com/p/search/')+encodeURIComponent(a):''; }
function naviUrl(a){ return a?'https://map.kakao.com/link/search/'+encodeURIComponent(a):''; }
window.UriParts={photo:photo,crop:crop,card:card,read:read,link:link,linkIcon:linkIcon,mapUrl:mapUrl,naviUrl:naviUrl,GAS:GAS};
})();
