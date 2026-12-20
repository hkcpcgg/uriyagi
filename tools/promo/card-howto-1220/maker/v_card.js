const rec=require('./rec_uri.js'); const G=require('./gas.js');
const C=(h,s,u)=>'https://uriyagi.kr/__c.html?h='+encodeURIComponent(h)+'&s='+encodeURIComponent(s)+'&u='+encodeURIComponent(u);
const T0=(h,s,u)=>'https://uriyagi.kr/__t.html?h='+encodeURIComponent(h)+'&s='+encodeURIComponent(s||'')+(u?'&u='+encodeURIComponent(u):'');
const mark=async(T,sel)=>{ const el=T.p.locator(sel).first(); await el.evaluate(e=>e.scrollIntoView({block:'center',behavior:'smooth'})); await T.wait(500); const bb=await el.boundingBox(); if(bb) await T.p.evaluate(([x,y])=>window.__tap(x,y),[bb.x+bb.width/2,bb.y+bb.height/2]); await T.wait(700); };
rec('명함만들기',async T=>{
  await T.go(C('종이 명함 한 장이면|디지털 명함이 됩니다','사진 한 장 찍으면 끝','무료로 만들기'),4200);
  // 만들기
  await T.go('https://uriyagi.kr/card/new/',1200);
  await T.cap('종이 명함 사진 한 장','지금 쓰시는 명함을 찍어 올려요',1800,true);
  await T.toSel('label.up',600); await mark(T,'label.up');
  await T.p.setInputFiles('#paper','paper.jpg'); await T.wait(700);
  await T.toSel('#pv',900,'start');
  await T.cap('글자는 저절로 채워져요','이름 · 직함 · 전화 · 주소',2600,true);
  await T.toSel('#co',1100,'start'); await T.wait(900);
  await T.toSel('#tel',1100,'start'); await T.cap('틀린 곳만 고치면 돼요','',1700,true);
  await T.toSel('#all',900);
  await T.cap('동의하고 만들기','',600,true); await T.tap('#all',900); await T.tap('#go',2200);
  await T.cap('명함이 바로 만들어졌어요','주소 하나 · 카톡으로 바로 보내요',2600,false);
  await T.cap('',' ',200);
  // 받는 분
  await T.go(T0('받는 분에게는|이렇게 도착해요','',''),2600);
  await T.go('https://uriyagi.kr/card/sample/k/car/',1300);
  await T.cap('봉투에 담겨 도착해요','누르면 열려요',1500,true);
  await T.p.evaluate(()=>window.__tap(206,330)); await T.wait(250); await T.p.mouse.click(206,330); await T.wait(3200);
  await T.cap('전화 · 카톡 · 이메일 · 길찾기','한 번 누르면 바로',1000,true);
  for(const s of ['a:has-text("전화")','a:has-text("카톡")','a:has-text("내비")']){ const ok=await T.p.locator(s).count(); if(ok) await mark(T,s); }
  await T.wait(600);
  await T.cap('한국어 · English · 中文','',500,true); await T.tap('button[data-lg="en"]',1500); await T.tap('button[data-lg="zh"]',1500); await T.tap('button[data-lg="ko"]',900);
  await T.toSel('.lk-sv',1000); await T.cap('받은 분 휴대폰 연락처에 저장','누르면 이름 · 전화 · 이메일이 그대로',1200,true); await mark(T,'.lk-sv'); await T.wait(1600);
  await T.cap('',' ',200);
  await T.go(C('지금 쓰시는 명함 그대로|디지털 명함으로','uriyagi.kr 에서 바로 만들어요','명함 만들기 ›'),5200);
},{gas:G,init:"try{localStorage.setItem('uri_card_ck','ck-demo')}catch(e){} document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');s.textContent='#lfhBand{display:none!important}'+(location.pathname==\'/card/new/\'?'body{opacity:0;transition:opacity .4s}body.__on{opacity:1}':'');setTimeout(function(){document.body.classList.add(\'__on\')},900);document.head.appendChild(s);});"});
