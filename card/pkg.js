/* [우리이야기] card/pkg.js · v3.4 · 261230 · 1번 우리창 · [대표 12/30 17:11 「고친 뒤로 하세요」 · 총괄-1230-18] 모바일 홈 메뉴(☰)에 그 가게가 쓰는 것만 · 「사용 전」과 우리 상품 소개로 나가는 길 · 번호 · 제자리로 가는 줄을 뺌 · 맨 아래 줄이 사진 밑에서 잘리던 것 · 이야기방 줄에 한 줄 설명(새 소식이 있을 때) · (v3.3) 261229 · 카카오톡 안에서 「받은 명함 연락처에 저장」을 눌러도 아무 일이 없던 것 › 서버 연락처 파일을 휴대폰 기본 앱으로 엶(국민명함 look.js v3 와 같은 길) · 링크 복사가 막힐 때 · (v3.2) 261228 · 다른 말 화면에 남던 견본 안내 줄 · 첫 글자도 그 말로(운영-1228-03 ⑦) · (v3.1) 261227 · 모바일 홈 English · 中文 에서 칸 제목 · 상호 · 주소 · 대표 상품 · 소개까지 그 말로 나옴(서버가 채운 글 pg.tr · 명함의 다른 말 i18n) · (v3.0) 261225 · 손님 홈 맨 아래 꼬리말이 아이콘 띠에 가리던 것 · (v2.9) 261215 · 명함 링크에 카톡 채널 · 오픈채팅이 있으면 아래 단추 카톡으로(서버 꾸밈 칸에 kakao 가 없어 손님 홈에 안 나오던 것) · (v2.8) 261214 · 아래 단추 얇은 선 꼴(바탕 없음 · 회색 · 예약만 금색 · 대표 19:02) · 카톡 채널 있으면 문자 대신 카톡(대표 18:48) · 아래 단추 가운데 홈(대표 17:52) · 펼친 칸은 뒤로 단추로 닫힘 · 아래 단추는 아이콘만(글자 뺌 · 대표 17:37) · 카톡은 말풍선 아이콘 · 아래 단추 전화 · 문자 · 카톡 문의 · 내비 · 예약(지도 걷음 · 대표 17:09) · 맨 위 띠(로고 · 상호 · 세 나라 말 · ☰ 일곱 상품) · 연락처 저장 · 공유하기 · 아래 단추는 브랜드 색(대표 16:42) · 한 화면에 같은 사진 한 번만(대표 15:31) · 아래 단추 둥근 색 단추(대표 15:08) · 칸 이름은 말 사전 그대로(소식 · 대표 상품 · 소개 · 사진 · 우리 이야기방 · 영상 · 자주 묻는 질문 · 오시는 길 · 더 보기) · 대표 상품은 첫 화면 한 번만 · CardPkg.homeV2 = 34회차 모바일 홈 새 꼴(간판 첫 화면 · 사진 붙은 접힌 칸 · 아래 단추) · CardPkg.home 은 v1 그대로 · 이야기방 창도 접힘(대표 13:52 · 메인 사진이 있으니) · v2 아래 붙박이 전화 · 문자 · 내비 · 지도 · 예약 · 오시는 길은 내비 단추 · 걸 수 있는 링크 모두(대표 13:36) · v2 는 칸마다 접힘(lf/fold.js · 대표 13:34) · CardPkg.home(놓을자리, 명함자료, {v2:true, news:[{img,t,when}]}) = 2단계 골격(시험) · 옵션이 없으면 v1 그대로
   (이전) card/pkg.js · v1 · 261212 · 패키지 명함 · 모바일 홈페이지를 손님이 넣은 자료(꾸밈 pg)로 저절로 그림
   대표 261212 09:39 「손님이 직접 만들고 직접 수정 · 기존 것을 업그레이드」 · 11:16 「한 곳에서 수정하면 모두 반영」
   + 명함(/card/C-번호/)과 모바일 홈(/home/v/?c=C-번호)이 같은 자료(서버 recCardGet 의 명함 칸 + pg)를 읽음 = 한 번 수정하면 둘 다 바뀜
   + 꼴은 패키지 견본(card/sample-v3 · v3s.css)과 같음 · 값 없음
   쓰는 법: CardPkg.card(놓을자리, 명함자료, {vcfUrl, url, ft}) · CardPkg.home(놓을자리, 명함자료) */
/* 261229 링크 복사가 막힌 곳(카카오톡 안 등)에서 눌러도 아무 일이 없거나 안 됐는데 「복사했다」고 나오던 것 — 막히면 옛 방법으로 복사 · 그것도 안 되면 주소를 보여 주는 칸으로(card/bar.js · card/pkg.js 같은 글) */
(function () { try { var N = navigator, C = N.clipboard, w0 = C && C.writeText ? C.writeText.bind(C) : null; if (window.__uriClip) { return; } window.__uriClip = 1;
  function old(t) { var a = document.activeElement, e = document.createElement('textarea'), ok = false; e.value = t; e.setAttribute('readonly', ''); e.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; document.body.appendChild(e); e.select(); try { e.setSelectionRange(0, t.length); ok = document.execCommand('copy'); } catch (x) {} e.remove(); try { if (a && a.focus) { a.focus({ preventScroll: true }); } } catch (x) {} if (!ok) { window.prompt('링크를 복사해 주세요', t); } return ok; }
  function wt(t) { t = String(t); if (!w0) { return old(t) ? Promise.resolve() : new Promise(function () {}); } return w0(t)['catch'](function () { return old(t) ? undefined : new Promise(function () {}); }); }
  if (C) { try { C.writeText = wt; } catch (x) {} if (C.writeText !== wt) { Object.defineProperty(C, 'writeText', { value: wt, configurable: true }); } } else { Object.defineProperty(N, 'clipboard', { value: { writeText: wt }, configurable: true }); }
} catch (e) {} })();
function pkVcf(u) { var ua = navigator.userAgent || '', abs = /^https?:/.test(u) ? u : new URL(u, location.href).href; if (/KAKAOTALK/i.test(ua) && /Android/i.test(ua)) { location.href = 'intent://' + abs.replace(/^https:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'; } else if (/KAKAOTALK/i.test(ua) && /iPhone|iPad|iPod/i.test(ua)) { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(abs); } else { location.href = u; } }
(function () {
  var NAVY = '#1E4A76';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tel(c) { return String(c.st || c.tel || '').replace(/[^0-9+]/g, ''); }
  function nmOf(c) { return c.name || c.co || ''; }
  function mapU(a) { return 'https://map.naver.com/p/search/' + encodeURIComponent(a); }
  function naviU(a) { return 'https://map.kakao.com/link/search/' + encodeURIComponent(a); }   /* card/parts.js naviUrl 과 같음 */
  function linksOf(c) { var L = c.links; if (typeof L === 'string') { try { L = JSON.parse(L); } catch (e) { L = []; } } return Array.isArray(L) ? L.filter(function (x) { return x && /^https?:\/\//.test(x.u || ''); }) : []; }
  function ytId(u) { var m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([A-Za-z0-9_-]{6,})/.exec(u || ''); return m ? m[1] : ''; }
  function css(href) { if (document.querySelector('link[href="' + href + '"]')) { return; } var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); }
  function js(src) { if (document.querySelector('script[src="' + src + '"]')) { return; } var s = document.createElement('script'); s.src = src; s.defer = true; document.body.appendChild(s); }
  var IC = {
    call: '<svg viewBox="0 0 24 24"><path d="M6.6 3.5h3l1.6 4.2-2 1.3a11 11 0 0 0 5.8 5.8l1.3-2 4.2 1.6v3a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.5 5.6a2 2 0 0 1 2.1-2.1z"/></svg>',
    sms: '<svg viewBox="0 0 24 24"><path d="M4.5 5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H4.5A1.5 1.5 0 0 1 3 15.5v-9A1.5 1.5 0 0 1 4.5 5z"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    talk: '<svg viewBox="0 0 24 24"><path d="M12 4.5c-4.7 0-8.5 2.9-8.5 6.5 0 2.3 1.6 4.3 4 5.5l-.9 3.4 3.8-2.6c.5.1 1 .1 1.6.1 4.7 0 8.5-2.9 8.5-6.5S16.7 4.5 12 4.5z"/></svg>',
    navi: '<svg viewBox="0 0 24 24"><path d="M12 3l7.5 17-7.5-4-7.5 4z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M9 14l2 2 4-4"/></svg>'
  };
  var IC2 = {   /* 아래 단추 얇은 선 꼴(대표 19:02 「다」 · 바탕 없음 · 회색 선 · 예약만 금색) */
    call: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    sms: '<svg viewBox="0 0 24 24"><path d="M8 9h8M8 13h6M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/></svg>',
    talk: '<svg viewBox="0 0 24 24"><path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9L6.4 20.5l4-2.7c.5.1 1 .1 1.6.1 5 0 9-3.1 9-6.9S17 4 12 4z"/><text x="12" y="12.9" text-anchor="middle" font-size="4.6" font-weight="700" font-family="Arial,sans-serif" stroke="none" fill="currentColor">TALK</text></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M5 12H3l9-9 9 9h-2M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/></svg>',
    navi: '<svg viewBox="0 0 24 24"><path d="M12 18.5l7.3 2.5c.4.1.8-.3.7-.7L12 3 4 20.3c-.1.4.3.8.7.7z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M11.5 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M16 3v4M8 3v4M4 11h16M15 19l2 2 4-4"/></svg>'
  };
  var SNS = { place: '네이버 플레이스', blog: '블로그', insta: '인스타그램', yt: '유튜브', shop: '온라인 상점' };
  var CSS = '.pkx .btns a{color:#E9EEF4}.pkx .btns a i{background:#1B3550;color:#F2D59B}.pkx .btns a i svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + '.pkx .it3{background:#1B3550;color:#fff;border-radius:14px;padding:11px 12px;margin-top:8px;display:flex;gap:10px;align-items:center}.pkx .it3 img{width:64px;height:64px;border-radius:10px;object-fit:cover;flex:none}.pkx .it3 b{display:block;font-size:14.5px}.pkx .it3 small{display:block;font-size:12.5px;opacity:.8;line-height:1.45}.pkx .it3 em{margin-left:auto;font-style:normal;color:#F2D59B;font-weight:800;font-size:13px;white-space:nowrap}'
    + '.pkx .hr{background:#1B3550;color:#E9EEF4;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.6}.pkx .hr .off{display:block;margin-top:8px;background:#F2D59B;color:#0F2236;border-radius:10px;padding:8px 10px;font-weight:800}'
    + '.pkx .fq{background:#1B3550;color:#E9EEF4;border-radius:14px;padding:11px 14px;margin-top:8px;font-size:13.5px;line-height:1.55}.pkx .fq b{display:block;color:#F2D59B;margin-bottom:3px}'
    + '.pkx .tw a{cursor:pointer}.pkx .tw3{display:block;margin:10px 14px 0;text-align:center;padding:12px;border-radius:13px;background:transparent;border:1px solid #33506E;color:#E9EEF4;font-weight:800;font-size:14px;text-decoration:none;cursor:pointer}'
    + '.pkx .eb .ly img{width:100%;height:100%;object-fit:cover;display:block}';
  function style() { if (document.getElementById('pkxCss')) { return; } var s = document.createElement('style'); s.id = 'pkxCss'; s.textContent = CSS; document.head.appendChild(s); }

  /* 사진이 돌아가는 창 — 견본(sample-v3)과 같은 움직임 */
  function rot(el, pics, caps, ms) {
    if (!el || !pics.length) { return; }
    var a = document.createElement('div'), b = document.createElement('div'); a.className = b.className = 'ly'; el.insertBefore(b, el.firstChild); el.insertBefore(a, el.firstChild);
    var cap = el.querySelector('.cap'), dots = el.querySelector('.dots'), i = 0, front = a;
    if (dots) { dots.innerHTML = pics.map(function () { return '<i></i>'; }).join(''); }
    function show(n) { var back = front === a ? b : a; back.innerHTML = '<img src="' + esc(pics[n]) + '" alt="">'; back.style.opacity = 1; front.style.opacity = 0; el.insertBefore(back, front.nextSibling); front = back;
      if (cap) { cap.innerHTML = caps && caps[n] ? '<b>' + esc(caps[n]) + '</b>' : ''; }
      if (dots) { [].forEach.call(dots.children, function (d, j) { d.className = j === n ? 'on' : ''; }); } }
    a.style.opacity = 0; b.style.opacity = 0; show(0);
    if (pics.length > 1) { setInterval(function () { i = (i + 1) % pics.length; show(i); }, ms || 3800); }
  }

  /* ── 패키지 명함 ── */
  function card(el, c, o) {
    o = o || {}; style(); css('/card/sample-v3/v3s.css?v=1'); document.body.style.background = '#0F2236';
    var p = c.pg || {}, nm = nmOf(c), T = tel(c), pics = (p.pics || []).slice(), items = p.items || [], sns = p.sns || {};
    var cover = c.cover || pics[0] || '', isHome = c.grade === '홈' && p.home, HU = '/home/v/?c=' + encodeURIComponent(c.no);
    var em = esc((c.co || nm || ' ').charAt(0));
    var h = '<div class="pkx"><div class="pgw"><div class="cd c5">'
      + '<div class="hd">' + (cover ? '<div class="bg" style="background:url(\'' + esc(cover) + '\') center/cover"></div>' : '<div class="bg" style="background:linear-gradient(160deg,#0B2545,#1E4A76)"></div>') + '<div class="fd"></div>'
      + '<div class="tb"><span class="em"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#C9A96E"/><text x="20" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#0F2236">' + em + '</text></svg></span><span class="tt">' + esc(c.co || nm) + '</span></div></div>'
      + '<div class="who">' + (c.face ? '<img class="face" src="' + esc(c.face) + '" alt="" style="object-fit:cover">' : '') + '<h2>' + esc(c.name || c.co) + '</h2><div class="t">' + esc([c.co && c.name ? c.co : '', c.title].filter(String).join(' ')) + '</div>' + (p.tag || c.intro ? '<div class="say">' + esc(p.tag || c.intro) + '</div>' : '') + '</div>';
    if (pics.length || p.vid) {
      h += '<div class="sec" data-fold="사진 · 영상" data-fold-play><div class="emb"><div class="eh"><span class="live"></span> ' + esc(c.co || nm) + '</div>'
        + (pics.length ? '<div class="eb" id="pkRot"><div class="dots"></div><div class="cap"></div></div>' : '')
        + (p.vid ? '<a class="ef" href="' + esc(p.vid) + '" target="_blank" rel="noopener" style="text-decoration:none"><span>영상이 새 창으로 열려요</span><b>영상 보기 ›</b></a>' : '') + '</div></div>';
    }
    if (items.length) {
      h += '<div class="sec" data-fold="대표 상품" data-fold-sub="' + esc(items.slice(0, 3).map(function (x) { return x.t; }).join(' · ')) + '">'
        + items.map(function (x) { return '<div class="it3">' + (x.img ? '<img src="' + esc(x.img) + '" alt="" loading="lazy">' : '') + '<span><b>' + esc(x.t) + '</b>' + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + '</span>' + (x.p ? '<em>' + esc(x.p) + '</em>' : '') + '</div>'; }).join('') + '</div>';
    }
    if (p.hours || p.off) {
      h += '<div class="sec" data-fold="여는 시간 · 알림"' + (p.off ? ' data-fold-sub="' + esc(p.off) + '"' : '') + '><div class="hr">' + esc(p.hours || '') + (p.off ? '<span class="off">' + esc(p.off) + '</span>' : '') + '</div></div>';
    }
    var go = [];
    if (isHome) { go.push('<a class="go" href="' + HU + '"><span class="ic" style="background:#F2D59B;color:#0F2236">⌂</span><span><b>모바일 홈페이지</b><span>대표 상품 · 사진 · 오시는 길 · 자주 묻는 질문</span></span><em>›</em></a>'); }
    if (p.room) { go.push('<a class="go" href="https://uriyagi.kr/?c=' + esc(p.room) + '"><span class="ic" style="background:#E3EFE7;color:#14593A">❀</span><span><b>우리 이야기방</b><span>사진과 소식 · 공개 글</span></span><em>›</em></a>'); }
    Object.keys(SNS).forEach(function (k) { if (sns[k]) { go.push('<a class="go" href="' + esc(sns[k]) + '" target="_blank" rel="noopener"><span class="ic" style="background:#E9EEF4;color:' + NAVY + '">↗</span><span><b>' + SNS[k] + '</b><span>새 창으로 열려요</span></span><em>›</em></a>'); } });
    if (go.length) { h += '<div class="sec" data-fold="더 보기" data-fold-sub="' + (isHome ? '모바일 홈페이지 · ' : '') + (p.room ? '이야기방 · ' : '') + '바로 가기">' + go.join('') + '</div>'; }
    if ((p.faq || []).length) { h += '<div class="sec" data-fold="자주 묻는 질문">' + p.faq.map(function (x) { return '<div class="fq"><b>' + esc(x.q) + '</b>' + esc(x.a) + '</div>'; }).join('') + '</div>'; }
    var bt = [];
    if (T) { bt.push('<a href="tel:' + T + '"><i>' + IC.call + '</i>전화</a>', '<a href="sms:' + T + '"><i>' + IC.sms + '</i>문자</a>'); }
    if (isHome) { bt.push('<a href="' + HU + '"><i>' + IC.home + '</i>홈</a>'); } else if (c.web) { bt.push('<a href="' + esc(c.web) + '" target="_blank" rel="noopener"><i>' + IC.web + '</i>홈페이지</a>'); }
    if (c.addr) { bt.push('<a href="' + mapU(c.addr) + '" target="_blank" rel="noopener"><i>' + IC.map + '</i>길 찾기</a>'); }
    h += '<div class="btns bt">' + bt.join('') + '</div>'
      + '<div class="tw"><a class="a" id="pkSave">받은 명함 연락처에 저장<small>휴대폰에 한 번에</small></a><a class="b" id="send" href="#" data-card="' + esc(c.no) + '" data-tel="' + esc(T) + '" data-name="' + esc(nm) + '">내 명함 보내기<small>카톡 봉투로</small></a></div>'
      + '<a class="tw3" id="pkShare">공유하기</a>'
      + (o.ft || '') + '</div></div></div>';
    el.innerHTML = h;
    rot(document.getElementById('pkRot'), pics, [], 3800);
    var sv = document.getElementById('pkSave'); if (sv) { sv.onclick = function () { if (o.vcfUrl) { pkVcf(o.vcfUrl); } }; }
    var sh = document.getElementById('pkShare'); if (sh) { sh.onclick = function () { var u = o.url || location.href, d = { title: nm + ' · 디지털 명함', url: u }; if (navigator.share) { navigator.share(d)['catch'](function () {}); return; } try { navigator.clipboard.writeText(u); sh.textContent = '링크를 복사했어요'; } catch (e) {} }; }
    js('https://www.loveflow.ai.kr/lf/fold.js?v=0.3');
  }

  /* ── 모바일 홈페이지 ── */
  var HCSS = 'body{margin:0;background:#FFFCF7;color:#2E3A46;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif}'
    + '.hmx{max-width:560px;margin:0 auto;padding-bottom:30px}.hmx .hero{position:relative;height:240px;background:linear-gradient(160deg,#0B2545,#1E4A76) center/cover;color:#fff}.hmx .hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(0,0,0,.62))}'
    + '.hmx .hero .in{position:absolute;left:18px;right:18px;bottom:16px;z-index:1}.hmx .hero h1{margin:0;font-size:26px;line-height:1.25}.hmx .hero p{margin:6px 0 0;font-size:15px;opacity:.95}'
    + '.hmx .qk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:14px}.hmx .qk a{display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border:1px solid #E6DCCB;border-radius:14px;padding:10px 4px;font-size:12.5px;font-weight:700;color:#1E4A76;text-decoration:none;min-height:48px}.hmx .qk svg{width:22px;height:22px;fill:none;stroke:#1E4A76;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + '.hmx .off{margin:0 14px 4px;background:#FFF1BF;color:#5C4300;border-radius:12px;padding:10px 12px;font-weight:800;font-size:14px}'
    + '.hmx section{margin:18px 14px 0}.hmx h2{font-size:17px;margin:0 0 10px;color:#1E4A76}.hmx .ab{white-space:pre-line;line-height:1.7;font-size:15px;background:#fff;border-radius:14px;padding:14px;border:1px solid #EFE7DA}'
    + '.hmx .its{display:grid;grid-template-columns:1fr 1fr;gap:10px}.hmx .its div{background:#fff;border:1px solid #EFE7DA;border-radius:14px;overflow:hidden}.hmx .its img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;background:#F4EEE4}.hmx .its b{display:block;padding:8px 10px 0;font-size:14px}.hmx .its small{display:block;padding:2px 10px;font-size:12.5px;color:#4A525C;line-height:1.45}.hmx .its em{display:block;padding:4px 10px 10px;font-style:normal;font-weight:800;color:#1E4A76;font-size:13.5px}'
    + '.hmx .gal{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.hmx .gal img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;border-radius:6px}'
    + '.hmx .box{background:#fff;border:1px solid #EFE7DA;border-radius:14px;padding:14px;line-height:1.7;font-size:15px}.hmx .box a{color:#1E4A76;font-weight:800}'
    + '.hmx .fq{background:#fff;border:1px solid #EFE7DA;border-radius:14px;padding:12px 14px;margin-bottom:8px;font-size:14.5px;line-height:1.6}.hmx .fq b{display:block;color:#1E4A76;margin-bottom:2px}'
    + '.hmx .ln a{display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid #EFE7DA;border-radius:14px;padding:13px 14px;margin-bottom:8px;color:#2E3A46;text-decoration:none;font-weight:700;min-height:24px}.hmx .ln a em{font-style:normal;color:#1E4A76}'
    + '.hmx .vd{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}.hmx .vd iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
    + '.hmx .ft{margin:26px 14px 0;text-align:center;font-size:12px;color:#4A525C}.hmx .ft a{color:#1E4A76}'
    + '.hmx .off.v2{margin:0;border-radius:0;text-align:center;background:#FFF1DC;color:#7A3520}'
    + '.hmx .nwin{position:relative;margin:12px 14px 0;height:210px;border-radius:16px;overflow:hidden;background:#E8E0D2}.hmx .nwin .ly{position:absolute;inset:0;transition:opacity .8s}.hmx .nwin .ly img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.hmx .nwin .cap{position:absolute;left:0;right:0;bottom:0;z-index:2;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff;padding:26px 12px 22px;font-size:14px}.hmx .nwin .dots{position:absolute;left:0;right:0;bottom:7px;z-index:3;text-align:center}.hmx .nwin .dots i{display:inline-block;width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.5);margin:0 2px}.hmx .nwin .dots i.on{background:#fff}'
    + '.hmx .opn{margin:10px 14px 0;font-size:14.5px;font-weight:700;color:#2F5A2A}'
    + '.hmx .nws{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #EFE7DA;border-radius:14px;padding:8px;margin-bottom:8px}.hmx .nws img{width:58px;height:58px;border-radius:10px;object-fit:cover;flex:none}.hmx .nws b{display:block;font-size:14.5px;line-height:1.4}.hmx .nws small{color:#8A8F96;font-size:12.5px}.hmx .more{display:block;text-align:right;color:#1E4A76;font-weight:800;font-size:14px;text-decoration:none;padding:2px 4px}'
    + '.hmx .go2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hmx .go2 a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:48px;border-radius:12px;background:#1E4A76;color:#fff;font-weight:800;text-decoration:none}.hmx .go2 a+a{background:#fff;color:#1E4A76;border:1.5px solid #1E4A76}.hmx .go2 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}.hmx .adr{margin-top:8px;font-size:13.5px;color:#4A525C}'
    + '.hmx.v2{padding-bottom:96px}.hmx .dock{position:fixed;left:0;right:0;bottom:0;z-index:20;max-width:560px;margin:0 auto;display:grid;background:#fff;border-top:1px solid #E6DCCB;padding:6px 4px calc(8px + env(safe-area-inset-bottom))}.hmx .dock a{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;font-weight:800;color:#1E4A76;text-decoration:none;min-height:44px;justify-content:center}.hmx .dock svg{width:22px;height:22px;fill:none;stroke:#1E4A76;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.hmx .dock a.bk{color:#7A3520}.hmx .dock a.bk svg{stroke:#7A3520}';
  function home(el, c, o) {
    o = o || {}; var V2 = !!o.v2, NEWS = o.news || [];   /* ★v1.2 · 261214 · 2단계 골격(우리-1214-05 시안 · 대표 13:22 「다섯 개 만들어 시험」) · o.v2 일 때만 · 없으면 v1 그대로 */
    var s = document.getElementById('hmxCss'); if (!s) { s = document.createElement('style'); s.id = 'hmxCss'; s.textContent = HCSS; document.head.appendChild(s); }
    var p = c.pg || {}, nm = nmOf(c), co = c.co || nm, T = tel(c), pics = p.pics || [], items = p.items || [], sns = p.sns || {}, cover = c.cover || pics[0] || '', CU = 'https://uriyagi.kr/card/' + c.no + '/';
    var h = '<div class="hmx' + (V2 ? ' v2' : '') + '"><div class="hero"' + (cover ? ' style="background-image:url(\'' + esc(cover) + '\')"' : '') + '><div class="in"><h1>' + esc(co) + '</h1>' + (p.tag || c.intro ? '<p>' + esc(p.tag || c.intro) + '</p>' : '') + '</div></div>';
    var q = [];
    if (T) { q.push('<a href="tel:' + T + '">' + IC.call + '전화</a>', '<a href="sms:' + T + '">' + IC.sms + '문자</a>'); }
    if (c.addr) { q.push('<a href="' + mapU(c.addr) + '" target="_blank" rel="noopener">' + IC.map + '길 찾기</a>'); }
    q.push('<a href="' + CU + '">' + IC.web + '명함 보기</a>');
    if (V2) {
      var M = String(c.st || '').replace(/[^0-9+]/g, ''), d = [], LK = linksOf(c), BK = p.book || ((LK.filter(function (x) { return /booking|예약/.test((x.u || '') + (x.label || '')); })[0] || {}).u) || '';
      if (T || M) { d.push('<a href="tel:' + (T || M) + '">' + IC.call + '전화</a>'); }
      if (M || T) { d.push('<a href="sms:' + (M || T) + '">' + IC.sms + '문자</a>'); }
      if (c.addr) { d.push('<a href="' + naviU(c.addr) + '" target="_blank" rel="noopener">' + IC.navi + '내비</a>', '<a href="' + mapU(c.addr) + '" target="_blank" rel="noopener">' + IC.map + '지도</a>'); }
      if (BK) { d.push('<a class="bk" href="' + esc(BK) + '" target="_blank" rel="noopener">' + IC.book + '예약</a>'); }
      else if (p.kakao) { d.push('<a href="' + esc(p.kakao) + '" target="_blank" rel="noopener">' + IC.sms + '카톡 문의</a>'); }
      h += (p.off ? '<div class="off v2">' + esc(p.off) + '</div>' : '');
      var nw = NEWS.filter(function (x) { return x.img; });
      if (nw.length) { h += '<div class="nwf" data-fold="우리 이야기방" data-fold-sub="' + esc((nw[0].t || '새 사진')) + '" data-fold-play><div class="nwin" id="hmNw"><div class="cap"></div><div class="dots"></div></div>' + (p.room ? '<a class="more" href="https://uriyagi.kr/?c=' + esc(p.room) + '">이야기방 들어가기 ›</a>' : '') + '</div>'; }
      if (p.hours) { h += '<div class="opn">' + esc(p.hours) + '</div>'; }
      if (NEWS.length) { h += '<section><h2>소식</h2>' + NEWS.slice(0, 3).map(function (x) { return '<div class="nws">' + (x.img ? '<img src="' + esc(x.img) + '" alt="" loading="lazy">' : '') + '<span><b>' + esc(x.t || '새 사진') + '</b>' + (x.when ? '<small>' + esc(x.when) + '</small>' : '') + '</span></div>'; }).join('') + (p.room ? '<a class="more" href="https://uriyagi.kr/?c=' + esc(p.room) + '">소식 더 ›</a>' : '') + '</section>'; }
      h += '<nav class="dock" style="grid-template-columns:repeat(' + d.length + ',1fr)">' + d.join('') + '</nav>';
    } else {
      h += '<div class="qk">' + q.join('') + '</div>' + (p.off ? '<div class="off">알림 · ' + esc(p.off) + '</div>' : '');
    }
    if (p.about || c.intro) { h += '<section><h2>소개</h2><div class="ab">' + esc(p.about || c.intro) + '</div></section>'; }
    if (items.length) { h += '<section><h2>대표 상품</h2><div class="its">' + items.map(function (x) { return '<div>' + (x.img ? '<img src="' + esc(x.img) + '" alt="' + esc(x.t) + '" loading="lazy">' : '') + '<b>' + esc(x.t) + '</b>' + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + (x.p ? '<em>' + esc(x.p) + '</em>' : '<em></em>') + '</div>'; }).join('') + '</div></section>'; }
    if (pics.length) { h += '<section><h2>사진</h2><div class="gal">' + pics.map(function (u) { return '<img src="' + esc(u) + '" alt="' + esc(co) + ' 사진" loading="lazy">'; }).join('') + '</div></section>'; }
    var yt = ytId(p.vid); if (yt) { h += '<section><h2>영상</h2><div class="vd"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(yt) + '" title="영상" allowfullscreen loading="lazy"></iframe></div></section>'; }
    if (p.hours && !V2) { h += '<section><h2>여는 시간</h2><div class="box">' + esc(p.hours) + '</div></section>'; }
    if (c.addr && !V2) { h += '<section><h2>오시는 길</h2><div class="box">' + esc(c.addr) + '<br><a href="' + mapU(c.addr) + '" target="_blank" rel="noopener">네이버 지도에서 보기 ›</a></div></section>'; }
    if (c.addr && V2) { h += '<section><h2>오시는 길</h2><div class="go2"><a href="' + naviU(c.addr) + '" target="_blank" rel="noopener">' + IC.navi + '내비</a><a href="' + mapU(c.addr) + '" target="_blank" rel="noopener">' + IC.map + '지도</a></div><div class="adr">' + esc(c.addr) + '</div></section>'; }
    if ((p.faq || []).length) { h += '<section><h2>자주 묻는 질문</h2>' + p.faq.map(function (x) { return '<div class="fq"><b>' + esc(x.q) + '</b>' + esc(x.a) + '</div>'; }).join('') + '</section>'; }
    var ln = []; if (V2) { ln.push('<a href="' + CU + '">디지털 명함<em>›</em></a>'); linksOf(c).forEach(function (x) { if (x.u !== c.web) { ln.push('<a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.label || '바로 가기') + '<em>›</em></a>'); } }); if (c.mail) { ln.push('<a href="mailto:' + esc(c.mail) + '">이메일<em>›</em></a>'); } }
    if (p.room) { ln.push('<a href="https://uriyagi.kr/?c=' + esc(p.room) + '">우리 이야기방 · 사진과 소식<em>›</em></a>'); }
    Object.keys(SNS).forEach(function (k) { if (sns[k]) { ln.push('<a href="' + esc(sns[k]) + '" target="_blank" rel="noopener">' + SNS[k] + '<em>›</em></a>'); } });
    if (c.web) { ln.push('<a href="' + esc(c.web) + '" target="_blank" rel="noopener">홈페이지<em>›</em></a>'); }
    if (ln.length) { h += '<section class="ln"><h2>더 보기</h2>' + ln.join('') + '</section>'; }
    h += '<div class="ft">' + esc(co) + (c.tel ? ' · ' + esc(c.tel) : '') + '</div></div>';   /* ★261213 고객 결과물(총괄-1213-17): 「사랑흐름 모바일 홈페이지 · 나도 모바일 홈페이지 만들기」 걷음 */
    if (V2) {   /* ★v1.3 대표 13:34 「한꺼번에 늘어놓으면 어지러움」 · 패키지 명함 지침 그대로: 대표 창(상호 · 새 소식 창)만 보이고 나머지는 이름 한 줄 · 누르면 하나씩 펼침(lf/fold.js) */
      var sub = { '소식': (NEWS[0] && (NEWS[0].t || '새 사진')) || '', '대표 상품': items.slice(0, 3).map(function (x) { return x.t; }).join(' · '), '오시는 길': c.addr || '' };
      h = h.replace(/<section( class="ln")?><h2>([^<]+)<\/h2>/g, function (m, k, t) { return '<section' + (k || '') + ' data-fold="' + t + '"' + (sub[t] ? ' data-fold-sub="' + esc(sub[t]) + '"' : '') + '>'; });
    }
    el.innerHTML = h;
    if (V2) { var nb = document.getElementById('hmNw'); if (nb) { var nn = NEWS.filter(function (x) { return x.img; }).slice(0, 6); rot(nb, nn.map(function (x) { return x.img; }), nn.map(function (x) { return '새 소식 · ' + (x.t || '새 사진'); }), 3600); } }
    document.title = co + (p.tag ? ' · ' + p.tag : '') + ' · 모바일 홈페이지';
    if (V2) { js('https://www.loveflow.ai.kr/lf/fold.js?v=0.3'); }
    try { /* 검색이 상호 · 주소 · 전화 · 여는 시간을 읽게 */
      var ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: co, url: location.origin + '/home/v/?c=' + c.no };
      if (c.tel || T) { ld.telephone = c.tel || T; } if (c.addr) { ld.address = c.addr; } if (cover) { ld.image = cover; } if (p.tag || c.intro) { ld.description = p.tag || c.intro; } if (p.hours) { ld.openingHours = p.hours; }
      var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
      var md = document.querySelector('meta[name="description"]'); if (md) { md.setAttribute('content', [co, p.tag || c.intro, c.addr, c.tel].filter(String).join(' · ')); }
    } catch (e) {}
  }
  /* ── 모바일 홈페이지 v2 · 34회차 GPT 이사 권고 + 대표 261214 · 첫 화면 = 간판(큰 사진 · 상호 · 한 줄 · 영업 상태 · 대표 상품 · 행동 단추) · 아래 = 사진 붙은 접힌 칸(하나씩 펼침) · 아래 단추 늘 보임 ── */
  var V2CSS = 'body{margin:0;background:#F6F1E9;color:#2E3A46;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif}'
    + 'body:has(.h2x){padding-bottom:64px}.h2x{max-width:560px;margin:0 auto;padding-bottom:40px;background:#F6F1E9}'
    + '.h2x .sg{position:relative;height:330px;background:#1E4A76 center/cover;color:#fff}.h2x .sg:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,20,35,.05) 35%,rgba(10,20,35,.78))}'
    + '.h2x .sg .in{position:absolute;left:18px;right:18px;bottom:18px;z-index:1}.h2x .sg h1{margin:0;font-size:29px;line-height:1.2;letter-spacing:-.3px;text-shadow:0 2px 10px rgba(0,0,0,.35)}.h2x .sg p{margin:6px 0 0;font-size:15.5px;opacity:.95}'
    + '.h2x .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.h2x .chips span{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(4px);border-radius:999px;padding:4px 11px;font-size:13px;font-weight:700}.h2x .chips .off{background:#F2D59B;color:#3A2A08;border-color:#F2D59B}'
    + '.h2x .best{padding:16px 0 4px}.h2x .best h2{margin:0 16px 10px;font-size:17px;color:#1E4A76}.h2x .rail{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 6px}.h2x .rail a,.h2x .rail div{flex:0 0 46%;scroll-snap-align:start;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(30,40,60,.08);color:#2E3A46;text-decoration:none}'
    + '.h2x .rail img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#EEE6D8}.h2x .rail b{display:block;padding:8px 10px 0;font-size:14px;line-height:1.35}.h2x .rail small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;padding:2px 10px 0;font-size:12px;color:#4A525C;line-height:1.4}.h2x .rail em{display:block;padding:2px 10px 10px;font-style:normal;font-weight:800;color:#7A3520;font-size:13.5px}.h2x .rail .nop{aspect-ratio:4/3;display:grid;place-items:center;background:linear-gradient(135deg,#1E4A76,#2D5A9A);color:#F2D59B;font-size:30px;font-weight:800}'
    + '.h2x .lff{margin:10px 14px 0;background:#fff;border-radius:18px;box-shadow:0 2px 10px rgba(30,40,60,.06)}.h2x .lff>button{padding:10px 14px}.h2x .lff>button .tn{width:46px;height:46px;border-radius:14px;flex:none;display:grid;place-items:center;font-size:21px;background:#EEF3F9}.h2x .lff>button b{font-size:16px;color:#1E4A76}.h2x .lff>button small{color:#4A525C}.h2x .lff>div{padding:0 14px 14px}'
    + '.h2x .nwin{position:relative;height:230px;border-radius:14px;overflow:hidden;background:#E8E0D2}.h2x .nwin .ly{position:absolute;inset:0;transition:opacity .8s}.h2x .nwin .ly img{width:100%;height:100%;object-fit:cover;display:block}.h2x .nwin .cap{position:absolute;left:0;right:0;bottom:0;z-index:2;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff;padding:26px 12px 22px;font-size:14px}.h2x .nwin .dots{position:absolute;left:0;right:0;bottom:7px;z-index:3;text-align:center}.h2x .nwin .dots i{display:inline-block;width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.5);margin:0 2px}.h2x .nwin .dots i.on{background:#fff}'
    + '.h2x .nws{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #EFE7DA}.h2x .nws img{width:64px;height:64px;border-radius:12px;object-fit:cover;flex:none}.h2x .nws b{display:block;font-size:14.5px;line-height:1.4}.h2x .nws small{color:#8A8F96;font-size:12.5px}'
    + '.h2x .its div{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #EFE7DA}.h2x .its img{width:72px;height:72px;border-radius:12px;object-fit:cover;flex:none}.h2x .its b{display:block;font-size:15px}.h2x .its small{display:block;font-size:13px;color:#4A525C;line-height:1.45}.h2x .its em{display:block;font-style:normal;font-weight:800;color:#7A3520;font-size:13.5px}'
    + '.h2x .gal{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.h2x .gal img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;border-radius:8px}'
    + '.h2x .vd{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}.h2x .vd iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
    + '.h2x .tx{white-space:pre-line;line-height:1.7;font-size:15px}.h2x .fq{padding:10px 0;border-bottom:1px solid #EFE7DA;font-size:14.5px;line-height:1.6}.h2x .fq b{display:block;color:#1E4A76}'
    + '.h2x .go2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.h2x .go2 a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:50px;border-radius:12px;background:#1E4A76;color:#fff;font-weight:800;text-decoration:none}.h2x .go2 a+a{background:#fff;color:#1E4A76;border:1.5px solid #1E4A76}.h2x .go2 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}.h2x .adr{margin-top:8px;font-size:13.5px;color:#4A525C}'
    + '.h2x .lk a{display:flex;justify-content:space-between;align-items:center;padding:13px 2px;border-bottom:1px solid #EFE7DA;color:#2E3A46;text-decoration:none;font-weight:700}.h2x .lk a em{font-style:normal;color:#1E4A76}.h2x .more{display:block;text-align:right;color:#1E4A76;font-weight:800;font-size:14px;text-decoration:none;padding:8px 2px 0}'
    + '.h2x .dock{position:fixed;left:0;right:0;bottom:0;z-index:20;max-width:560px;margin:0 auto;display:grid;background:#fff;border-top:1px solid #E6DCCB;padding:4px 4px calc(8px + env(safe-area-inset-bottom));box-shadow:0 -4px 14px rgba(30,40,60,.08)}.h2x .dock a{display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:48px}.h2x .dock a svg{width:27px;height:27px;fill:none;stroke:#6B7684;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;color:#6B7684}.h2x .dock a.bk svg{stroke:#A8854A;color:#A8854A}.h2x .dock a.bk{color:#7A3520}'
    + '.h2x .tb{position:absolute;top:0;left:0;right:0;z-index:4;display:flex;align-items:center;gap:8px;padding:10px 10px 18px 12px;background:linear-gradient(rgba(0,0,0,.38),transparent)}.h2x .tb .em{width:42px;height:42px;flex:none;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.25);color:#1E4A76;font-weight:800}.h2x .tb .em img{width:88%;height:88%;object-fit:contain}.h2x .tb .tt{color:#fff;font-weight:800;font-size:14px;text-shadow:0 1px 3px rgba(0,0,0,.5);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.h2x .mn{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)}.h2x .mn i{display:block;width:16px;height:2px;background:#1E4A76;border-radius:2px}.h2x .dd{display:none;position:absolute;top:58px;right:10px;width:205px;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.25);padding:4px;z-index:6}.h2x .dd.on{display:block}.h2x .dd a{display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;min-height:50px;padding:7px 12px;border-radius:9px;font-size:15px;line-height:1.35;color:#2E3A46;text-decoration:none}.h2x .dd a+a{border-top:1px solid #F4EEE4}.h2x .dd small{font-weight:400;font-size:13px;color:#4A525C;margin-top:2px}'
    + '.h2x .tw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 14px 0}.h2x .tw a{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:56px;border-radius:14px;font-weight:800;font-size:14.5px;text-decoration:none;cursor:pointer}.h2x .tw a small{font-weight:400;font-size:12px;opacity:.85}.h2x .tw .a{background:#1E4A76;color:#fff}.h2x .tw .b{background:#fff;color:#1E4A76;border:1.5px solid #1E4A76}'
    + '.h2x .ft{margin:22px 14px 0;text-align:center;font-size:12px;color:#8A8F96}';
  /* 261227 모바일 홈 세 언어 — 칸 제목은 아래 표 · 상호 · 주소는 명함의 다른 말 · 홈 글은 서버가 채우고 주인이 수정한 pg.tr */
  var HL = { en: { '대표 상품': 'Our Best', '하는 일': 'What We Do', '소식': 'News', '새 사진': 'New photo', '새로 올린 사진과 소식': 'New photos and news', '소개': 'About', '사진': 'Photos', '영상': 'Video', '자주 묻는 질문': 'FAQ', '오시는 길': 'Directions', '더 보기 ›': 'More ›', '우리 이야기방 가기 ›': 'Visit Uriyagi Room ›', '이메일': 'Email', '홈페이지': 'Website', '바로 가기': 'Link', '블로그': 'Blog', '인스타그램': 'Instagram', '유튜브': 'YouTube', '유튜브 채널': 'YouTube', '네이버 플레이스': 'Naver Place', '온라인 상점': 'Online Shop', '주소를 복사했어요': 'Link copied', '견본입니다 · 사람과 이름은 가상': 'Sample · People and names are fictional', '함께하는 사람': 'Our People', '펼치기 ▾': 'More ▾', '접기 ▴': 'Less ▴', '펼치기': 'More', '접기': 'Less' },
    zh: { '대표 상품': '主打推荐', '하는 일': '业务内容', '소식': '最新消息', '새 사진': '新照片', '새로 올린 사진과 소식': '最新照片与消息', '소개': '简介', '사진': '照片', '영상': '视频', '자주 묻는 질문': '常见问题', '오시는 길': '交通指南', '더 보기 ›': '更多 ›', '우리 이야기방 가기 ›': '前往故事空间 ›', '이메일': '电子邮件', '홈페이지': '官网', '바로 가기': '链接', '블로그': '博客', '인스타그램': 'Instagram', '유튜브': 'YouTube', '유튜브 채널': 'YouTube', '네이버 플레이스': 'Naver Place', '온라인 상점': '网上商店', '주소를 복사했어요': '已复制链接', '견본입니다 · 사람과 이름은 가상': '样本 · 人物和名称均为虚构', '함께하는 사람': '我们的伙伴', '펼치기 ▾': '展开 ▾', '접기 ▴': '收起 ▴', '펼치기': '展开', '접기': '收起' } };
  function homeLang(c, p, co, given) {
    var out = {}; ['en', 'zh'].forEach(function (l) {
      var m = {}, k, I = (c.i18n || {})[l] || {}, T = (p.tr || {})[l] || {}, G = (given || {})[l] || {};
      for (k in HL[l]) { m[k] = HL[l][k]; }
      if (co && I.co) { m[co] = I.co; } if (c.addr && I.addr) { m[c.addr] = I.addr; } if (c.intro && I.intro) { m[c.intro] = I.intro; }
      for (k in T) { m[String(k).trim()] = T[k]; } for (k in G) { m[k] = G[k]; }
      var ab = p.about || c.intro || ''; if (ab && m[ab.trim()]) { m[ab.slice(0, 30).trim()] = m[ab.trim()].slice(0, 60); }
      if (co && m[co]) { m[co + (c.tel ? ' · ' + c.tel : '')] = m[co] + (c.tel ? ' · ' + c.tel : ''); if (!m['@title']) { m['@title'] = m[co] + (l === 'en' ? ' · Mobile Homepage' : ' · 移动主页'); } }
      if (co && m[co]) { m[co.charAt(0)] = m[co].charAt(0); }   /* 261228 로고 없는 동그라미 첫 글자 */
      (p.items || []).forEach(function (x) { var t = String((x && x.t) || '').trim(); if (t && !x.img && m[t] && m[t.charAt(0)] === undefined) { m[t.charAt(0)] = m[t].charAt(0); } });   /* 사진 없는 상품의 첫 글자 */
      out[l] = m; }); return out;
  }
  function homeV2(el, c, o) {
    var s = document.getElementById('h2xCss'); if (!s) { s = document.createElement('style'); s.id = 'h2xCss'; s.textContent = V2CSS; document.head.appendChild(s); }
    document.body.setAttribute('data-fold-one', '');
    var p = c.pg || {}, nm = nmOf(c), co = c.co || nm, T = tel(c), M = String(c.st || '').replace(/[^0-9+]/g, ''), pics = p.pics || [], items = p.items || [], sns = p.sns || {}, NEWS = o.news || [], LK = linksOf(c), CU = 'https://uriyagi.kr/card/' + c.no + '/';
    var cover = c.cover || pics[0] || '', BK = p.book || ((LK.filter(function (x) { return /booking|예약/.test((x.u || '') + (x.label || '')); })[0] || {}).u) || '';
    if (!p.kakao) { p.kakao = ((LK.filter(function (x) { return /(pf|open)\.kakao\.com/.test(x.u || ''); })[0]) || {}).u || ''; }   /* ★v2.9 */
    var N = o.names || {}; function nmx(k, d) { return N[k] || d; }
    var USED = {}; function use(u) { if (u) { USED[u] = 1; } return u; } function fresh(a) { return a.filter(function (u) { return u && !USED[u]; }); }   /* ★v2.3 대표 15:31 「같은 사진 두 번 · 세 번 쓰기 없기」 · 한 화면에 한 번만 */
    use(cover); items.forEach(function (x) { use(x.img); });
    function tn(img, ch) { return '<span class="tn">' + ch + '</span>'; }   /* 접힌 칸 그림은 색 아이콘 · 사진을 겹쳐 쓰지 않음 */
    var f = [];   /* 접힌 칸: [이름, 한 줄, 작은 그림, 속] */
    var MU = [['디지털 명함', CU, '']];   /* ★v3.4 가게 손님이 보는 메뉴 = 이어진 것만 · 차례는 상품 차례 그대로 */
    if (p.poster) { MU.push(['모바일 홍보 페이지', p.poster, '']); } if (p.mcard) { MU.push(['마음 카드', p.mcard, '']); } if (p.room) { MU.push(['우리 이야기방', 'https://uriyagi.kr/?c=' + p.room, NEWS.length ? '새로 올린 사진과 소식' : '']); } if (p.nori) { MU.push(['그때 그 놀이', p.nori, '']); }
    var TB = '<div class="tb"><span class="em">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="">' : esc(co.charAt(0))) + '</span><span class="tt">' + esc(co) + '</span><button class="mn" type="button" aria-label="메뉴"><i></i><i></i><i></i></button><div class="dd">' + MU.map(function (x) { return '<a href="' + esc(x[1]) + '"><b>' + x[0] + '</b>' + (x[2] ? '<small>' + x[2] + '</small>' : '') + '</a>'; }).join('') + '</div></div>';
    var h = '<div class="h2x"><div class="sg"' + (cover ? ' style="background-image:url(\'' + esc(cover) + '\')"' : '') + '>' + TB + '<div class="in"><h1>' + esc(co) + '</h1>' + (p.tag || c.intro ? '<p>' + esc(p.tag || c.intro) + '</p>' : '')
      + '<div class="chips">' + (p.off ? '<span class="off">' + esc(p.off) + '</span>' : '') + (p.hours ? '<span>' + esc(p.hours) + '</span>' : '') + '</div></div></div>';
    if (items.length) { h += '<div class="best"><h2>' + esc(nmx('best', '대표 상품')) + '</h2><div class="rail">' + items.slice(0, 10).map(function (x) { return '<div>' + (x.img ? '<img src="' + esc(x.img) + '" alt="' + esc(x.t) + '" loading="lazy">' : '<span class="nop">' + esc((x.t || ' ').charAt(0)) + '</span>') + '<b>' + esc(x.t) + '</b>' + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + '<em>' + esc(x.p || '') + '</em></div>'; }).join('') + '</div></div>'; }
    NEWS = NEWS.filter(function (x) { return !x.img || !USED[x.img]; }); NEWS.forEach(function (x, i) { if (i < 3) { use(x.img); } });
    if (NEWS.length) { f.push([nmx('news', '소식'), NEWS[0].t || '새 사진', (NEWS.filter(function (x) { return x.img; })[0] || {}).img, '📣', NEWS.slice(0, 3).map(function (x) { return '<div class="nws">' + (x.img ? '<img src="' + esc(x.img) + '" alt="" loading="lazy">' : '') + '<span><b>' + esc(x.t || '새 사진') + '</b>' + (x.when ? '<small>' + esc(x.when) + '</small>' : '') + '</span></div>'; }).join('') + (p.room ? '<a class="more" href="https://uriyagi.kr/?c=' + esc(p.room) + '">더 보기 ›</a>' : '')]); }
    if (false && items.length) { f.push([nmx('items', '대표 상품'), items.slice(0, 3).map(function (x) { return x.t; }).join(' · '), (items.filter(function (x) { return x.img; })[0] || {}).img, '🍽', '<div class="its">' + items.map(function (x) { return '<div>' + (x.img ? '<img src="' + esc(x.img) + '" alt="" loading="lazy">' : '') + '<span><b>' + esc(x.t) + '</b>' + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + (x.p ? '<em>' + esc(x.p) + '</em>' : '') + '</span></div>'; }).join('') + '</div>']); }
    if (p.about || c.intro) { f.push([nmx('about', '소개'), (p.about || c.intro).slice(0, 30), '', '✍', '<div class="tx">' + esc(p.about || c.intro) + '</div>']); }
    pics = fresh(pics); pics.forEach(use);
    if (pics.length) { f.push([nmx('pics', '사진'), '', pics[0], '📷', '<div class="gal">' + pics.map(function (u) { return '<img src="' + esc(u) + '" alt="" loading="lazy">'; }).join('') + '</div>']); }
    var nw = NEWS.slice(3).filter(function (x) { return x.img && !USED[x.img]; }).slice(0, 6);
    if (p.room) { f.push([nmx('room', '우리 이야기방'), nw.length ? (nw[0].t || '') : '', '', '❀', (nw.length ? '<div class="nwin" id="hmNw"><div class="cap"></div><div class="dots"></div></div>' : '') + '<a class="more" href="https://uriyagi.kr/?c=' + esc(p.room) + '">우리 이야기방 가기 ›</a>', 1]); }
    var yt = ytId(p.vid); if (yt) { f.push([nmx('vid', '영상'), '', 'https://i.ytimg.com/vi/' + yt + '/mqdefault.jpg', '▶', '<div class="vd"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(yt) + '" title="영상" allowfullscreen loading="lazy"></iframe></div>']); }
    if ((p.faq || []).length) { f.push([nmx('faq', '자주 묻는 질문'), p.faq[0].q, '', '?', p.faq.map(function (x) { return '<div class="fq"><b>' + esc(x.q) + '</b>' + esc(x.a) + '</div>'; }).join('')]); }
    if (c.addr) { f.push([nmx('way', '오시는 길'), c.addr, '', '📍', '<div class="go2"><a href="' + naviU(c.addr) + '" target="_blank" rel="noopener">' + IC.navi + '내비</a><a href="' + mapU(c.addr) + '" target="_blank" rel="noopener">' + IC.map + '지도</a></div><div class="adr">' + esc(c.addr) + '</div>']); }
    var ln = ['<a href="' + CU + '">디지털 명함<em>›</em></a>'];
    if (c.web) { ln.push('<a href="' + esc(c.web) + '" target="_blank" rel="noopener">홈페이지<em>›</em></a>'); }
    if (BK) { ln.push('<a href="' + esc(BK) + '" target="_blank" rel="noopener">예약<em>›</em></a>'); }
    LK.forEach(function (x) { if (x.u !== c.web && x.u !== BK) { ln.push('<a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.label || '바로 가기') + '<em>›</em></a>'); } });
    Object.keys(SNS).forEach(function (k) { if (sns[k]) { ln.push('<a href="' + esc(sns[k]) + '" target="_blank" rel="noopener">' + SNS[k] + '<em>›</em></a>'); } });
    if (p.room) { ln.push('<a href="https://uriyagi.kr/?c=' + esc(p.room) + '">우리 이야기방<em>›</em></a>'); }
    if (c.mail) { ln.push('<a href="mailto:' + esc(c.mail) + '">이메일<em>›</em></a>'); }
    f.push([nmx('links', '더 보기'), '', '', '↗', '<div class="lk">' + ln.join('') + '</div>']);
    h += f.map(function (x, i) { return '<div data-fold="' + esc(x[0]) + '"' + (x[1] ? ' data-fold-sub="' + esc(x[1]) + '"' : '') + ' data-tn="' + esc(x[2] || '') + '" data-ch="' + esc(x[3]) + '">' + x[4] + '</div>'; }).join('');
    var d = [];
    if (T || M) { d.push('<a href="tel:' + (T || M) + '" aria-label="전화">' + IC2.call + '</a>'); }
    if (p.kakao) { d.push('<a href="' + esc(p.kakao) + '" target="_blank" rel="noopener" aria-label="카톡 문의">' + IC2.talk + '</a>'); }   /* 카톡 채널이 있으면 문자 대신 카톡(대표 18:48) */
    else if (M || T) { d.push('<a href="sms:' + (M || T) + '" aria-label="문자">' + IC2.sms + '</a>'); }
    if (c.addr) { d.push('<a href="' + naviU(c.addr) + '" target="_blank" rel="noopener" aria-label="내비">' + IC2.navi + '</a>'); }   /* 내비가 있으면 지도 단추는 두지 않음(대표 17:09 · 단추 원칙 261211) · 차례는 총괄 표준 회신 뒤 맞춤 */
    if (BK) { d.push('<a class="bk" href="' + esc(BK) + '" target="_blank" rel="noopener" aria-label="예약">' + IC2.book + '</a>'); }
    d.splice(Math.ceil(d.length / 2), 0, '<a class="hm" href="#" id="hmHome" aria-label="홈">' + IC2.home + '</a>');   /* 홈 단추 가운데(대표 17:52 · 261130 유료 명함 「전화 · 문자 · 홈 · 내비 · 지도」 홈 가운데) */
    h += '<div class="tw"><a class="a" id="hmSave">받은 명함 연락처에 저장<small>휴대폰 연락처에 한 번에</small></a><a class="b" id="hmShare">공유하기<small>문자 · 카톡으로</small></a></div>';   /* 명함 부품 말 그대로 */
    h += '<nav class="dock" style="grid-template-columns:repeat(' + d.length + ',1fr)">' + d.join('') + '</nav><div class="ft">' + esc(co) + (c.tel ? ' · ' + esc(c.tel) : '') + '</div></div>';
    el.innerHTML = h;
    document.title = co + (p.tag ? ' · ' + p.tag : '') + ' · 모바일 홈페이지';
    var nb = document.getElementById('hmNw'); if (nb && nw.length) { rot(nb, nw.map(function (x) { return x.img; }), nw.map(function (x) { return x.t || '새 사진'; }), 3600); }
    js('https://www.loveflow.ai.kr/lf/fold.js?v=0.3');
    var mn = el.querySelector('.mn'), dd = el.querySelector('.dd'); if (mn) { mn.onclick = function (e) { e.stopPropagation(); dd.classList.toggle('on'); }; document.addEventListener('click', function () { dd.classList.remove('on'); }); }
    var sv = document.getElementById('hmSave'); if (sv) { sv.onclick = function () { if (o.vcfUrl && (!o.vcfKk || /KAKAOTALK/i.test(navigator.userAgent || ''))) { pkVcf(o.vcfUrl); return; } var v = 'BEGIN:VCARD\nVERSION:3.0\nFN:' + co + '\nORG:' + co + (c.tel ? '\nTEL;TYPE=WORK:' + c.tel : '') + (c.st ? '\nTEL;TYPE=CELL:' + c.st : '') + (c.addr ? '\nADR:;;' + c.addr + ';;;;' : '') + '\nURL:' + location.href + '\nEND:VCARD'; var a = document.createElement('a'); a.href = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(v); a.download = co + '.vcf'; a.click(); }; }
    var sh = document.getElementById('hmShare'); if (sh) { sh.onclick = function () { var d = { title: co + ' · 모바일 홈페이지', url: location.href }; if (navigator.share) { navigator.share(d)['catch'](function () {}); return; } try { navigator.clipboard.writeText(location.href); sh.firstChild.textContent = '주소를 복사했어요'; } catch (x) {} }; }
    /* 펼친 칸은 휴대폰 뒤로 단추로 닫힘 · 홈 단추는 펼친 칸을 닫고 맨 위로(대표 17:52 「펼치면 뒤로 갈 수 있나」) */
    function opened() { return document.querySelector('.lff.on'); }
    function shutAll() { [].forEach.call(document.querySelectorAll('.lff.on>button'), function (x) { x.click(); }); }
    var popping = false;
    document.addEventListener('click', function (e) { var bt = e.target.closest ? e.target.closest('.lff>button') : null; if (!bt || popping) { return; }
      setTimeout(function () { var mine = history.state && history.state.hmF; if (opened()) { if (!mine) { try { history.pushState({ hmF: 1 }, ''); } catch (x) {} } } else if (mine) { popping = true; history.back(); } }, 0); });
    window.addEventListener('popstate', function () { if (popping) { popping = false; return; } if (opened()) { popping = true; shutAll(); popping = false; } });
    var hb = document.getElementById('hmHome'); if (hb) { hb.onclick = function (e) { e.preventDefault(); if (opened()) { if (history.state && history.state.hmF) { history.back(); } else { shutAll(); } } setTimeout(function () { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) { window.scrollTo(0, 0); } }, 120); }; }
    window.CARD_I18N = homeLang(c, p, co, o.i18n); js('/card/lang.js?v=2');   /* 한국어 · English · 中文(명함 부품 그대로 · 맨 위 띠 메뉴 왼쪽) */
    var tries = 0; (function tnUp() { var bs = el.querySelectorAll('.lff>button'); if (!bs.length) { if (tries++ < 40) { setTimeout(tnUp, 150); } return; }
      [].forEach.call(bs, function (b) { var src = b.parentNode.querySelector('[data-fold]'); if (!src || b.querySelector('.tn')) { return; } var t = src.getAttribute('data-tn'), ch = src.getAttribute('data-ch'); b.insertAdjacentHTML('afterbegin', tn(t, esc(ch))); }); })();   /* 접힌 칸 이름 옆 작은 그림 · lf/fold.js 는 고치지 않음 */
  }

  window.CardPkg = { card: card, home: home, homeV2: homeV2, esc: esc };
})();
