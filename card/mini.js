/* [우리이야기] card/mini.js · v1.2 · 261218 받은 명함 아래를 간결하게(대표 12:44 ~ 13:23 OK · 시안 「황규현_받은명함_시안3_1218」): 큰 단추 하나 + 작은 글자 둘(▾) · 누르면 줄이 펼쳐지고 줄 하나가 곧 단추 · 일을 하나 하면 칸이 스르륵 닫힘 · 「이용 기간 · 이용 횟수」 바로 열기(nums) · 「홈 화면에 추가」 순서 창
   LFMini.bar(놓을 자리,{free,send, home,self,img,copy,rec,look,edit,nums, scan,list}) · 없는 일은 줄이 안 보임 · open(o) 에 o.start:'rec'|'nums' 를 주면 그 화면부터(뒤로 = 닫기)
   (이전) card/mini.js · v1.1 · 261218 이용 기간은 만료 30일 전부터만 보임(선물이 「사라는 말」로 읽히지 않게 · 대표 10:19) · v1 · 261217 · 작은 관리자 — 상품을 받은 분이 스스로 관리하는 화면(대표 22:01 ~ 22:35 OK · 36회차 7장)
   ★ 모든 상품 공통 틀 · 상품마다 다른 것은 값만 넘김 · 말 · 색 · 차례는 이 파일에서만 고침 · 필요: card/out.js(보내기 · 그림 · 기록)
   ① 단추 셋   LFMini.bar(놓을 자리,{free,send,admin,got,l:{send,admin,got}})
   ② 관리      LFMini.open({
        title:'내 디지털 명함 관리', name:'홍길동', sub:'한빛상사 대표', id:'C-1010',
        tabs:[{n:'사랑흐름 국민명함',f:0,c:'k'},{n:'무료 디지털 명함',f:1,c:'d'}],   c: k 남색(유료) · d 초록(무료) · 하나뿐이면 단추가 안 보임
        l:{rec:'명함 보낸 기록',look:'보내기 방식 설정',edit:'명함 수정'},  looks:'봉투에 넣어서 · 명함만', edits:'이름 · 직함 · 연락처 · 사진',
        nums:function(cb){ cb({a:{m:[보낸,열람,저장,연락],y:[..]},b:{..},since:'2026-12-18',seen:['s…'],until:'2027-12-16'}) },   못 받으면 cb(null) → 횟수 칸을 아예 안 보임
        numn:['명함 보낸 횟수', …],  until:'2027-12-16'(없으면 이용 기간 줄 없음 · 만료 30일 전부터만 보임 · 대표 261218 10:19),
        keep:'명함 보기 · 전화 · …', back:'명함 수정 · 봉투 · …',  look:fn(f), edit:fn(), again:fn(기록) })
   ③ 받은 명함 LFMini.got({scan:fn(cb), send:fn(받은 명함)})
   지키는 것: 없는 숫자는 보이지 않음 · 받는 사람 이름과 번호는 이 휴대폰에만 · 한 화면에 상품 이름은 한 번 · 주인에게만 */
(function(){
if(window.LFMini){ return; }
var O=null,A=null,box=null;
function esc(v){ return String(v==null?'':v).replace(/[&<>"']/g,function(c){ return '&#'+c.charCodeAt(0)+';'; }); }
function day(d){ var a=String(d||'').split('-'); return a.length===3?+a[0]+'년 '+ +a[1]+'월 '+ +a[2]+'일':''; }
function md(d){ var a=String(d||'').split('-'); return a.length===3?+a[1]+'월 '+ +a[2]+'일':''; }
function left(u){ var a=String(u).split('-'), n=new Date(); return Math.round((Date.UTC(+a[0],a[1]-1,+a[2])-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5); }
var CSS='.lfmini,.lfminib{--c:#1E4A76;--h:#1B2C47;--g:#C9A96E;font:16px/1.5 "Noto Sans KR",-apple-system,"Apple SD Gothic Neo",sans-serif;word-break:keep-all;color:#22303f}.lfmini.m-d,.lfminib.m-d{--c:#1F7A55;--h:#1F7A55;--g:#BFE3D0}.lfmini *,.lfminib *{box-sizing:border-box}.lfmini button,.lfminib button{width:auto;margin:0;box-shadow:none;letter-spacing:inherit;font:inherit;color:inherit;cursor:pointer}.lfmini button:focus-visible,.lfminib button:focus-visible{outline:3px solid #C9A96E;outline-offset:2px}'+
'.lfminib{padding:12px 0 6px}.lfminib .m-go{display:block;width:100%;border:0;border-radius:13px;background:var(--c);color:#fff;font-weight:800;font-size:17px;min-height:52px}'+
'.lfminib .m-tl{display:flex;margin-top:4px}.lfminib .m-tl button{flex:1;border:0;background:none;color:var(--c);font-weight:700;font-size:15px;min-height:44px;padding:4px}.lfminib .m-tl button+button{border-left:1px solid #E3DACB}.lfminib .m-tl button[aria-expanded=true]{color:#22303f}'+
'.lfminib .m-pn{overflow:hidden;max-height:0;transition:max-height .45s ease}.lfminib .m-pn.on{max-height:1200px}'+
'.lfminib .m-rw{display:flex;align-items:center;gap:8px;width:100%;border:0;border-bottom:1px solid #F1EADF;background:none;text-align:left;padding:11px 2px;min-height:52px}.lfminib .m-rw span{flex:1;min-width:0;font-size:15.5px;color:#22303f}.lfminib .m-rw small{display:block;font-size:12.5px;color:#8A8F96;margin-top:1px}.lfminib .m-rw em{font-style:normal;color:#A89C8C}'+
'.lfmhs{position:fixed;inset:0;z-index:2147482100;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}.lfmhs>div{background:#fff;width:100%;max-width:480px;border-radius:20px 20px 0 0;padding:18px 18px 22px;font:15px/1.6 "Noto Sans KR",sans-serif;color:#22303f}.lfmhs h3{margin:0 0 6px;font-size:17px;color:#1E4A76}.lfmhs p{margin:0 0 8px;color:#5C636B;font-size:14px}.lfmhs ol{margin:4px 0 12px;padding-left:22px}.lfmhs button{display:block;width:100%;border:0;border-radius:12px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;padding:12px;margin-top:6px}'+
'.lfmini{position:fixed;inset:0;z-index:2147482000;background:var(--h);display:flex;flex-direction:column}.lfmini .m-wh{width:100%;max-width:480px;margin:0 auto;display:flex;align-items:center;gap:10px;min-height:56px;padding:0 18px;color:#fff;font-weight:800;border-bottom:3px solid var(--g);flex:none}.lfmini .m-wh small{font-weight:400;font-size:14px;opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lfmini .m-sh{width:100%;max-width:480px;margin:0 auto;flex:1;min-height:0;background:#FFFCF7;border-radius:20px 20px 0 0;display:flex;flex-direction:column;overflow:hidden}'+
'.lfmini .m-hd{display:flex;align-items:center;border-bottom:1px solid #E6DDCF;padding:6px 4px 6px 6px;flex:none}.lfmini [hidden]{display:none}.lfmini .m-bk[hidden]+b{padding-left:12px}.lfmini .m-hd b{flex:1;font-size:18px;color:var(--c)}.lfmini .m-hd button{border:0;background:none;color:var(--c);font-weight:800;min-height:44px;padding:0 12px}.lfmini .m-hd .m-bk{font-size:26px;line-height:1;min-width:44px;padding:0}.lfmini .m-in{overflow:auto;-webkit-overflow-scrolling:touch;flex:1;padding:14px 14px calc(28px + env(safe-area-inset-bottom))}'+
'.lfmini .m-kt{display:flex;gap:8px;margin:0 0 14px}.lfmini .m-kt button{flex:1;min-height:50px;border-radius:12px;font-weight:800;font-size:15.5px;background:#fff;padding:4px}.lfmini .m-kt .m-k{border:2px solid #1E4A76;color:#1E4A76}.lfmini .m-kt .m-d{border:2px solid #1F7A55;color:#1F7A55}.lfmini .m-kt .m-k[aria-pressed=true]{background:#1E4A76;color:#fff}.lfmini .m-kt .m-d[aria-pressed=true]{background:#1F7A55;color:#fff}'+
'.lfmini .m-ro{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #E6DDCF;border-radius:13px;padding:11px 13px;margin:0 0 9px;width:100%;text-align:left;min-height:60px}.lfmini .m-ro>span{flex:1;font-size:14px;color:#5C636B;min-width:0;overflow-wrap:anywhere}.lfmini .m-ro b{display:block;font-size:16px;color:#22303f}.lfmini .m-ro em{font-style:normal;font-weight:800;font-size:13.5px;border-radius:999px;padding:3px 10px;background:#EEE9DF;color:#5C636B;white-space:nowrap}.lfmini .m-ro em.m-y{background:#E3ECF6;color:#1E4A76}.lfmini .m-ro.m-ar::after{content:"›";font-size:24px;color:var(--c);line-height:1}.lfmini .m-ro .m-tn{flex:none;width:58px}.lfmini .m-ro .m-tn svg{display:block;width:100%;height:auto}'+
'.lfmini h2{font-size:16px;margin:20px 0 8px}.lfmini .m-sg{display:flex;gap:8px;margin:0 0 12px}.lfmini .m-sg button{flex:1;min-height:46px;border:1.5px solid var(--c);border-radius:11px;background:#fff;color:var(--c);font-weight:800;padding:4px}.lfmini .m-sg [aria-pressed=true]{background:var(--c);color:#fff}.lfmini .m-nu{display:grid;grid-template-columns:1fr 1fr;gap:9px}.lfmini .m-nu div{background:#fff;border:1.5px solid #E6DDCF;border-radius:14px;padding:11px 13px}.lfmini .m-nu b{display:block;font-size:27px;line-height:1.25;color:var(--c)}.lfmini .m-nu span{font-size:14.5px;color:#5C636B}.lfmini .m-nt{font-size:14px;color:#5C636B;margin:10px 0 0}'+
'.lfmini .m-bx{background:#fff;border:1.5px solid #E6DDCF;border-radius:14px;padding:14px 15px;margin:0 0 10px;font-size:15px;color:#4A525C}.lfmini .m-bx b{display:block;font-size:17px;color:#22303f}.lfmini .m-bx.m-ct{text-align:center}.lfmini .m-bx.m-ct b{font-size:30px;color:var(--c);line-height:1.3}.lfmini .m-bx.m-al{background:#FFF4DF;border-color:#E6C17A}.lfmini .m-bx.m-al b{color:#6B4400}.lfmini .m-go,.lfmini .m-ad{display:block;width:100%;border-radius:13px;font-weight:800;min-height:52px;margin:0 0 9px;padding:6px 10px;text-align:center}.lfmini .m-go{border:0;background:var(--c);color:#fff;font-size:17px}.lfmini .m-ad{border:1.5px solid var(--c);background:#fff;color:var(--c)}.lfmini .m-ad.m-x{border-color:#E0B2AC;color:#8E1B14}';
function css(){ if(!document.getElementById('miC')){ var s=document.createElement('style'); s.id='miC'; s.textContent=CSS; document.head.appendChild(s); } }
function ro(t,d,a,em){ return '<button type="button" class="m-ro m-ar" data-a="'+a+'"><span><b>'+esc(t)+'</b>'+esc(d)+'</span>'+(em?'<em>'+esc(em)+'</em>':'')+'</button>'; }
function tab(){ return O.tabs[A.t]; }
function until(){ return tab().c==='k'?(A.n&&A.n.until)||O.until||'':''; }
function leftT(){ var n=left(until()); return n>0?n+'일 남음':n===0?'오늘 만료':'만료'; }
function recs(){ return UriOut.logs(O.id).filter(function(x){ return O.tabs.length<2||(x.f?1:0)===tab().f; }); }
function seen(x){ return A.n&&A.n.seen&&A.n.seen.indexOf(x.s)>=0; }
var V={
 home:function(){ var b='', n=A.n&&(tab().f?A.n.b:A.n.a);
  if(O.tabs.length>1){ b+='<div class="m-kt">'+O.tabs.map(function(x,i){ return '<button type="button" class="m-'+x.c+'" data-t="'+i+'" aria-pressed="'+(i===A.t)+'">'+esc(x.n)+'</button>'; }).join('')+'</div>'; }
  if(until()&&left(until())<=30){ b+='<button type="button" class="m-bx m-al" data-a="term" style="display:block;width:100%;text-align:left">'+(left(until())<0?'<b>명함 꾸밈 기간이 '+md(until())+'에 끝났어요</b>':'<b>명함 꾸밈은 '+md(until())+'까지예요</b>그 뒤에도 ')+'명함 주소 · QR 코드 · 전화 · 문자는 그대로 쓰실 수 있어요</button>'; }
  b+=ro(O.l.rec,'받는 사람 · 날짜'+(A.n?' · 열람 여부':''),'rec')+(O.look?ro(O.l.look,O.looks,'look'):'')+(O.edit?ro(O.l.edit,O.edits,'edit'):'')+(until()&&left(until())<=30?ro('이용 기간','만료일: '+day(until()),'term',leftT()):'');
  if(n){ var v=A.p==='m'?n.m:n.y; b+='<h2>이용 횟수</h2><div class="m-sg"><button type="button" data-p="m" aria-pressed="'+(A.p==='m')+'">이번 달</button><button type="button" data-p="y" aria-pressed="'+(A.p==='y')+'">지난 1년</button></div><div class="m-nu">'+O.numn.map(function(x,i){ return '<div><b>'+(+v[i]||0).toLocaleString('ko-KR')+'회</b><span>'+esc(x)+'</span></div>'; }).join('')+'</div><p class="m-nt">집계 시작일: '+day(A.n.since)+'</p>'; }
  return b; },
 rec:function(){ var L=recs(), M=L.filter(function(x){ return A.f==='a'||(A.f==='1')===!!seen(x); });
  return (A.n&&L.length?'<div class="m-sg">'+[['a','전체'],['1','열람'],['0','미열람']].map(function(x){ return '<button type="button" data-f="'+x[0]+'" aria-pressed="'+(A.f===x[0])+'">'+x[1]+'</button>'; }).join('')+'</div>':'')+
   (M.length?M.map(function(x){ return '<button type="button" class="m-ro" data-a="one" data-s="'+esc(x.s)+'"><i class="m-tn">'+UriOut.thumb(tab().c==='d'?1:0,x.e)+'</i><span><b>'+esc(x.n||x.p||(x.w==='카카오톡'?'카카오톡으로 보냄':x.w==='문자'?'문자로 보냄':x.w))+'</b>'+md(x.d)+(x.n||x.p?' · '+esc(x.w):'')+'<br>'+(x.e?'봉투에 넣어서':esc(O.only||'명함만'))+'</span>'+(A.n?'<em class="'+(seen(x)?'m-y':'')+'">'+(seen(x)?'열람':'미열람')+'</em>':'')+'</button>'; }).join(''):'<div class="m-bx"><b>'+(L.length?'해당하는 기록 없음':'보낸 기록 없음')+'</b></div>')+'<p class="m-nt">받는 사람의 이름과 번호는 이 휴대폰에만 저장됩니다.</p>'; },
 one:function(){ var x=recs().filter(function(y){ return y.s===A.s; })[0]; if(!x){ return ''; } return '<div class="m-bx"><b>'+esc(x.n||x.w)+'</b>'+(x.p?esc(x.p)+'<br>':'')+day(x.d)+' · '+esc(x.w)+'<br>'+(x.e?'봉투에 넣어서':esc(O.only||'명함만'))+(A.n?'<br>'+(seen(x)?'열람':'미열람'):'')+'</div><button type="button" class="m-go" data-a="again">다시 보내기</button>'; },
 nums:function(){ var n=A.n&&(tab().f?A.n.b:A.n.a), b='';
  if(until()){ b+='<div class="m-bx"><b>이용 기간</b>만료일: '+day(until())+' · '+leftT()+'</div>'; }
  if(n){ var v=A.p==='m'?n.m:n.y; b+='<div class="m-sg"><button type="button" data-p="m" aria-pressed="'+(A.p==='m')+'">이번 달</button><button type="button" data-p="y" aria-pressed="'+(A.p==='y')+'">지난 1년</button></div><div class="m-nu">'+O.numn.map(function(x,i){ return '<div><b>'+(+v[i]||0).toLocaleString('ko-KR')+'회</b><span>'+esc(x)+'</span></div>'; }).join('')+'</div>'; }
  return b||'<div class="m-bx"><b>아직 셀 것이 없습니다</b>명함을 보내면 그날부터 횟수가 쌓입니다.</div>'; },
 term:function(){ return '<div class="m-bx m-ct">만료일: '+day(until())+'<b>'+leftT()+'</b></div><div class="m-bx"><b>만료 알림</b>만료 30일 전부터 관리 화면 맨 위에 표시됩니다.</div><div class="m-bx"><b>만료 후에도 되는 것</b>'+esc(O.keep)+'</div><div class="m-bx"><b>만료 후 1년 연장하면 다시 되는 것</b>'+esc(O.back)+'</div>'+(O.pay?'<button type="button" class="m-go" data-a="pay">1년 연장하기</button>':''); },
 got:function(){ var L=UriOut.book(); return '<button type="button" class="m-go" data-a="scan">받은 종이 명함 촬영해서 등록</button>'+(L.length?L.map(function(x,i){ return '<button type="button" class="m-ro m-ar" data-a="gone" data-i="'+i+'"><span><b>'+esc(x.n||x.p)+'</b>'+esc([x.c,x.p].filter(Boolean).join(' · '))+'</span></button>'; }).join(''):'<div class="m-bx"><b>등록한 받은 명함 없음</b></div>')+'<p class="m-nt">받은 명함은 이 휴대폰에만 저장됩니다.</p>'; },
 gone:function(){ var x=A.r; return '<div class="m-bx"><b>'+esc(x.n||x.p)+'</b>'+(x.c?esc(x.c)+'<br>':'')+esc(x.p)+'</div><button type="button" class="m-go" data-a="gsend">이 사람에게 내 명함 보내기</button><button type="button" class="m-ad" data-a="call">전화</button><button type="button" class="m-ad" data-a="vcf">연락처에 저장</button><button type="button" class="m-ad m-x" data-a="del">'+(A.del?'한 번 더 누르면 삭제됩니다':'삭제')+'</button>'; }
};
function ttl(){ return {nums:'이용 기간 · 이용 횟수',home:O.title,rec:O.l&&O.l.rec,one:O.l&&O.l.rec,term:'이용 기간',got:'받은 명함 관리',gone:'받은 명함'}[A.v]; }
function draw(k){ if(!box){ return; } var i=box.querySelector('.m-in'), y=i?i.scrollTop:0; box.className='lfmini m-'+(O.tabs?tab().c:O.free?'d':'k'); box.innerHTML='<div class="m-wh"><span>'+esc(O.name)+'</span><small>'+esc(O.sub||'')+'</small></div><div class="m-sh"><div class="m-hd"><button type="button" class="m-bk" data-a="back" aria-label="뒤로"'+(A.h.length?'':' hidden')+'>‹</button><b>'+esc(ttl())+'</b><button type="button" data-a="close">닫기</button></div><div class="m-in">'+V[A.v]()+'</div></div>'; if(k){ box.querySelector('.m-in').scrollTop=y; } }
function go(v){ A.h.push(A.v); A.v=v; draw(); }
function end(){ if(!box){ return; } box.remove(); box=null; document.documentElement.style.overflow=O.ov||''; window.removeEventListener('popstate',pop); }
function close(){ if(!box){ return; } end(); try{ if(history.state&&history.state.mi){ history.back(); } }catch(e){} }
function back(){ if(!A.h.length){ close(); return; } A.v=A.h.pop(); A.del=0; draw(); }
function pop(e){ if(!box||(history.state&&history.state.mi)){ return; } if(A.h.length){ back(); try{ history.pushState({mi:1},''); }catch(x){} } else { end(); } }   /* 위에 뜬 보내기 창이 닫힐 때는 그대로 있음 */
function show(v){ css(); box=document.createElement('div'); box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); document.body.appendChild(box); O.ov=document.documentElement.style.overflow; document.documentElement.style.overflow='hidden'; A={v:v,h:[],t:0,p:'m',f:'a',n:null,del:0}; box.onclick=click; try{ history.pushState({mi:1},''); }catch(e){} window.addEventListener('popstate',pop); draw(); }
function click(e){ var b=e.target.closest('button'); if(!b){ return; } var d=b.dataset, a=d.a;
 if(d.t){ A.t=+d.t; draw(1); } else if(d.p){ A.p=d.p; draw(1); } else if(d.f){ A.f=d.f; draw(); }
 else if(a==='close'){ close(); } else if(a==='back'){ back(); }
 else if(a==='rec'||a==='term'){ go(a); } else if(a==='one'){ A.s=d.s; go('one'); }
 else if(a==='look'){ O.look(tab().f); } else if(a==='edit'){ end(); try{ if(history.state&&history.state.mi){ history.back(); } }catch(x){} setTimeout(O.edit,60); }
 else if(a==='again'){ O.again(recs().filter(function(y){ return y.s===A.s; })[0]); } else if(a==='pay'){ O.pay(); }
 else if(a==='scan'){ O.scan(function(){ if(box){ draw(); } }); } else if(a==='gone'){ A.r=UriOut.book()[+d.i]; A.del=0; go('gone'); }
 else if(a==='gsend'){ O.send(A.r); } else if(a==='call'){ location.href='tel:'+String(A.r.p).replace(/[^0-9+]/g,''); } else if(a==='vcf'){ UriOut.vcard(A.r); }
 else if(a==='del'){ if(!A.del){ A.del=1; draw(1); } else { UriOut.drop(A.r.p); back(); } } }
window.LFMini={
 open:function(o){ if(box){ return; } O=o; if(o.start==='look'){ o.look(o.tab||0); return; } show(V[o.start]?o.start:'home'); if(o.tab){ A.t=o.tab; draw(); } if(o.nums){ o.nums(function(r){ if(box&&O===o&&r&&r.a){ A.n=r; draw(1); } }); } },
 got:function(o){ if(box){ return; } O=o; show('got'); },
 redraw:function(){ draw(1); },
 bar:function(el,o){ css(); var l=o.l||{}, W=o.what||'명함',
   M=[['home','📲 홈 화면에 추가','휴대폰 화면에서 바로 열기'],['self','카톡 나와의 채팅에 보내 두기','내 카톡에 넣어 두기'],['img',W+' 이미지 저장','앨범에 '+W+' 한 장'],['copy','링크 복사','메모장 · 문자에 붙여 넣기'],['rec',W+' 보낸 기록','누구에게 언제 보냈는지'],['look','보내기 방식 설정','봉투에 넣어서 보내기 · '+W+'만 보내기'],['edit',W+' 수정','글자 · 소개 · 사진 · 바탕색'],['nums','이용 기간 · 이용 횟수','만료일 · 보낸 횟수 · 열람 횟수']],
   G=[['scan','받은 종이 명함 촬영','찍어서 이 휴대폰에 등록'],['list','받은 명함 목록','전화 · 연락처 저장 · 내 명함 보내기']];
  function rows(L){ return L.filter(function(x){ return typeof o[x[0]]==='function'; }).map(function(x){ return '<button type="button" class="m-rw" data-k="'+x[0]+'"><span>'+esc(x[1])+'<small>'+esc(x[2])+'</small></span><em>›</em></button>'; }).join(''); }
  var rm=rows(M), rg=rows(G);
  el.innerHTML='<div class="lfminib m-'+(o.free?'d':'k')+'"><button type="button" class="m-go">'+esc(l.send||'내 '+W+' 보내기')+'</button><div class="m-tl">'+(rm?'<button type="button" data-p="m" aria-expanded="false">'+esc(l.admin||'내 디지털 '+W+' 관리')+' ▾</button>':'')+(rg?'<button type="button" data-p="g" aria-expanded="false">'+esc(l.got||'받은 '+W+' 관리')+' ▾</button>':'')+'</div><div class="m-pn" data-n="m">'+rm+'</div><div class="m-pn" data-n="g">'+rg+'</div></div>';
  var bx=el.firstChild;
  function shut(){ [].forEach.call(bx.querySelectorAll('.m-pn'),function(p){ p.classList.remove('on'); }); [].forEach.call(bx.querySelectorAll('[data-p]'),function(t){ t.setAttribute('aria-expanded','false'); t.textContent=t.textContent.replace(' ▴',' ▾'); }); }
  bx.onclick=function(e){ var b=e.target.closest('button'); if(!b){ return; }
   if(b.classList.contains('m-go')){ shut(); o.send(); return; }
   if(b.dataset.p){ var p=bx.querySelector('[data-n="'+b.dataset.p+'"]'), was=p.classList.contains('on'); shut(); if(!was){ p.classList.add('on'); b.setAttribute('aria-expanded','true'); b.textContent=b.textContent.replace(' ▾',' ▴'); } return; }
   if(b.dataset.k){ var k=b.dataset.k; setTimeout(shut,250); o[k](); } }; },
 homeAdd:function(){ css(); var d=document.createElement('div'), ios=/iPhone|iPad|iPod/.test(navigator.userAgent), kk=/KAKAOTALK/i.test(navigator.userAgent); d.className='lfmhs';
  d.innerHTML='<div><h3>📲 홈 화면에 추가</h3>'+(kk?'<p>카톡에서 여셨으면 먼저 오른쪽 위 ⋮ 를 누르고 「휴대폰 기본 앱에서 열기」</p>':'')+(ios?'<ol><li>사파리로 엽니다</li><li>아래 가운데 공유 단추 누르기</li><li>「홈 화면에 추가」 누르기</li><li>오른쪽 위 「추가」</li></ol>':'<ol><li>삼성 인터넷은 오른쪽 아래 ≡, 크롬은 오른쪽 위 ⋮ 누르기</li><li>「현재 페이지 추가」 또는 「홈 화면에 추가」 누르기</li><li>「홈 화면」 고르고 「추가」</li></ol>')+'<button type="button">닫기</button></div>';
  d.onclick=function(e){ if(e.target===d||e.target.tagName==='BUTTON'){ d.remove(); } }; document.body.appendChild(d); }
};
})();
