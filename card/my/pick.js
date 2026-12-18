/* [우리이야기] 불러오기 창 · card/my/pick.js · v1.1 · 261206 · &back= 받음 · v1 · 261206
   상품 공사 부탁(대표 20:01 전달) · 대표 20:25 「지어서 보여 줘 1 ~ 8」 · 결정지 261206 권고대로
   쓰는 곳: 다른 상품 만들기 첫 화면(lf/biz.js)이 작은 창으로 https://uriyagi.kr/card/my/?pick=1 을 엶
   하는 일: 카카오로 시작 → 열린 내 명함 목록 → 「이 명함 정보로 채우기」 → 서버 recBizTok {ck,no} 로 한 번 쓰는 표(10분)
            → 연 창(opener)에 {lf:'biz', no, tok} 를 보냄(허락한 주소 넷에만) → 창 닫힘
            연 창이 끊겼으면(카톡 안 새 탭) 처음 들어온 주소로 돌아가며 #lfbiz=번호.표
   지키는 것: 이 창에서는 위 띠 · 아래 ← ⌂ → · 바닥글 · 입구 · 관리 화면을 모두 숨김 · 명함이 없어도 옛 입구로 넘기지 않음 */
(function () {
  var Q = new URLSearchParams(location.search);
  if (Q.get('pick') !== '1') { return; }
  window.CARD_PICK = 1;
  var ALLOW = ['https://www.loveflow.ai.kr', 'https://loveflow.ai.kr', 'https://uriyagi.kr', 'https://www.uriyagi.kr', 'https://cwp-dev.pages.dev'];
  var KREST = 'fe792945db813c2a38cacfbe273cba8d', KREDIR = 'https://uriyagi.kr/';
  var css = 'html.lfpick #cbar,html.lfpick #lfxTop,html.lfpick #lfxTab,html.lfpick #lfxFab,html.lfpick #lfxWay,html.lfpick #lfhBand,html.lfpick #cway,html.lfpick .cway,html.lfpick #lfFoot,html.lfpick #land,html.lfpick #mg,html.lfpick .band,html.lfpick [data-howto]{display:none!important}' +
    'html.lfpick,html.lfpick body{background:#FFFCF7!important;min-height:100%}#lfPick *{box-sizing:border-box}#lfPick button{margin-left:0;margin-right:0}' +
    '#lfPick{min-height:100vh;max-width:480px;margin:0 auto;padding:22px 16px 30px;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;color:#2E3A46}' +
    '#lfPick h1{font-size:21px;line-height:1.4;color:#1E4A76;margin:0 0 6px;font-weight:800}' +
    '#lfPick .sub{font-size:15px;line-height:1.55;color:#5B6670;margin:0 0 18px}' +
    '#lfPick .kk{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;border-radius:14px;background:#FEE500;color:#191919;font:inherit;font-size:17px;font-weight:800;padding:16px 0;cursor:pointer}' +
    '#lfPick .row{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #E6DDCF;border-radius:16px;padding:12px;margin:0 0 12px}' +
    '#lfPick .row img,#lfPick .row .ph{width:56px;height:56px;border-radius:50%;object-fit:cover;flex:0 0 auto;background:#F4EEE4}' +
    '#lfPick .row .ph{display:grid;place-items:center;font-size:24px}' +
    '#lfPick .row .tx{flex:1;min-width:0}#lfPick .row b{display:block;font-size:16.5px;color:#1E4A76;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#lfPick .row small{display:block;font-size:13.5px;color:#5B6670;margin-top:2px}' +
    '#lfPick .go{display:block;width:100%;border:0;border-radius:14px;background:#1E4A76;color:#fff;font:inherit;font-size:16.5px;font-weight:800;padding:14px 0;cursor:pointer;margin:-4px 0 16px}' +
    '#lfPick .go[disabled]{opacity:.55}' +
    '#lfPick .ln{display:block;width:100%;border:1.5px solid #1E4A76;border-radius:14px;background:#fff;color:#1E4A76;font:inherit;font-size:16px;font-weight:800;padding:13px 0;cursor:pointer;margin-top:10px}' +
    '#lfPick .msg{font-size:15px;line-height:1.6;background:#F4EEE4;border-radius:14px;padding:14px 16px;margin:0 0 14px}' +
    '#lfPick .ok{font-size:19px;font-weight:800;color:#1D7A5C;text-align:center;margin:30px 0 8px}' +
    '#lfPick .note{font-size:13.5px;color:#5B6670;text-align:center;margin:14px 0 0}';
  document.documentElement.className += ' lfpick';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  /* 처음 들어온 주소(돌아갈 곳) · 카카오를 다녀와도 남게 이 창 안에만 둠 */
  try { var bk = Q.get('back') || ''; if (bk && ALLOW.some(function (o) { return bk.indexOf(o + '/') === 0; })) { sessionStorage.setItem('lfPickBack', bk.split('#')[0]); } } catch (e) {}   /* v1.1 상품 공사 618번 · biz.js v0.5 가 &back= 을 붙여 엶 · 세 곳(넷 주소)에 들 때만 */
  try { var rf = document.referrer || ''; if (rf && ALLOW.some(function (o) { return rf.indexOf(o + '/') === 0; }) && !sessionStorage.getItem('lfPickBack')) { sessionStorage.setItem('lfPickBack', rf.split('#')[0]); } } catch (e) {}

  function $(i) { return document.getElementById(i); }
  function esc(v) { return String(v || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gas() { return (window.LF_CONFIG && LF_CONFIG.gas && LF_CONFIG.gas.rec) || ''; }
  function post(o, cb) { fetch(gas(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }).then(cb).catch(function () { cb({ status: 'err', msg: '지금은 연결되지 않아요. 잠시 뒤 다시 해 주세요.' }); }); }
  function ck() { try { return localStorage.getItem('uri_card_ck') || ''; } catch (e) { return ''; } }
  function box() { var b = $('lfPick'); if (!b) { b = document.createElement('main'); b.id = 'lfPick'; document.body.insertBefore(b, document.body.firstChild); } return b; }
  function kgo() { location.href = 'https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=' + KREST + '&redirect_uri=' + encodeURIComponent(KREDIR) + '&state=card_pick&scope=profile_nickname'; }
  function close2() { try { window.close(); } catch (e) {} }

  function start(msg) {
    box().innerHTML = '<h1>불러올 명함을 골라 주세요</h1><p class="sub">카카오 로그인하면 내가 만든 디지털 명함이 보여요.</p>' +
      (msg ? '<p class="msg">' + esc(msg) + '</p>' : '') +
      '<button type="button" class="kk" id="pkK"><span aria-hidden="true">💬</span>카카오 로그인</button>';
    $('pkK').onclick = kgo;
  }
  function none(t, p) {
    box().innerHTML = '<h1>' + esc(t) + '</h1><p class="sub">' + esc(p) + '</p><button type="button" class="ln" id="pkX">창 닫기</button>';
    $('pkX').onclick = close2;
  }
  function list(cards, who) {
    var open = cards.filter(function (c) { return c.state === '열림'; }), shut = cards.length - open.length;
    if (!open.length) { none('아직 고를 수 있는 명함이 없어요', shut ? '내려 둔 명함은 고를 수 없어요. 「내 명함 관리」에서 다시 연 뒤 해 주세요.' : '디지털 명함을 만든 뒤 다시 해 주세요. 지금 화면에서는 직접 적어 넣으셔도 돼요.'); return; }
    box().innerHTML = '<h1>불러올 명함을 골라 주세요</h1><p class="sub">' + (who ? esc(who) + '님 · ' : '') + '고른 명함의 상호 · 이름 · 전화 · 주소가 채워져요.</p>' +
      open.map(function (c, i) {
        var pic = c.face || c.front || '';
        return '<div class="row">' + (pic ? '<img src="' + esc(pic) + '" alt="">' : '<span class="ph" aria-hidden="true">👤</span>') +
          '<div class="tx"><b>' + esc(c.co || c.name || c.no) + '</b><small>' + esc([c.co && c.name && c.co !== c.name ? c.name : '', c.title || ''].filter(Boolean).join(' · ') || c.no) + '</small></div></div>' +
          '<button type="button" class="go" data-i="' + i + '">이 명함 정보로 채우기</button>';
      }).join('') + (shut ? '<p class="note">내려 둔 명함 ' + shut + '장은 고를 수 없어요</p>' : '');
    [].forEach.call(box().querySelectorAll('.go'), function (b) {
      b.onclick = function () {
        var c = open[+b.getAttribute('data-i')]; [].forEach.call(box().querySelectorAll('.go'), function (x) { x.disabled = true; }); b.textContent = '보내는 중…';
        post({ action: 'recBizTok', ck: ck(), no: c.no }, function (r) {
          if (r.status !== 'ok' || !r.tok) { if (r.reason === 'NO_KEY') { try { localStorage.removeItem('uri_card_ck'); } catch (e) {} start('카카오로 다시 시작해 주세요.'); return; } list(cards, who); var m = document.createElement('p'); m.className = 'msg'; m.textContent = r.msg || '보내지 못했어요. 다시 눌러 주세요.'; box().insertBefore(m, box().children[2]); return; }
          send(r.no || c.no, r.tok);
        });
      };
    });
  }
  function send(no, tok) {
    var d = { lf: 'biz', no: no, tok: tok }, op = null;
    try { op = window.opener && !window.opener.closed ? window.opener : null; } catch (e) { op = null; }
    if (op) {
      /* 허락한 주소 넷에만 · 주소가 맞지 않는 곳에는 브라우저가 건네지 않음 */
      ALLOW.forEach(function (o) { try { op.postMessage(d, o); } catch (e) {} });
      box().innerHTML = '<p class="ok">✓ 보냈어요</p><p class="note">이 창은 저절로 닫혀요</p><button type="button" class="ln" id="pkX">창 닫기</button>';
      $('pkX').onclick = close2; setTimeout(close2, 1200); return;
    }
    var back = ''; try { back = sessionStorage.getItem('lfPickBack') || ''; } catch (e) {}
    if (back) { location.replace(back + '#lfbiz=' + encodeURIComponent(no) + '.' + tok); return; }
    none('원래 화면으로 돌아가 주세요', '처음 화면을 찾지 못했어요. 원래 화면에서 「카카오 로그인」을 한 번 더 눌러 주세요.');
  }
  function load() {
    box().innerHTML = '<p class="sub" style="text-align:center;margin-top:40px">내 명함을 불러오는 중…</p>';
    post({ action: 'recCardMine', ck: ck() }, function (r) {
      if (r.status !== 'ok') { if (r.reason === 'NO_KEY') try { localStorage.removeItem('uri_card_ck'); } catch (e) {} start(r.msg ? '카카오로 다시 시작해 주세요.' : ''); return; }
      list((r.cards || []).filter(function (c) { return c.state !== '지움'; }), r.name || '');
    });
  }
  function go() {
    if (Q.get('code')) {
      var code = Q.get('code'); history.replaceState(null, '', location.pathname + '?pick=1');
      box().innerHTML = '<p class="sub" style="text-align:center;margin-top:40px">카카오로 들어오는 중…</p>';
      post({ action: 'recCardIn', code: code, redirect: KREDIR }, function (r) { if (r.status !== 'ok' || !r.ck) { start('카카오로 다시 시작해 주세요.'); return; } try { localStorage.setItem('uri_card_ck', r.ck); } catch (e) {} load(); });
      return;
    }
    if (Q.get('kerr')) { history.replaceState(null, '', location.pathname + '?pick=1'); start('카카오로 들어오지 못했어요. 다시 해 주세요.'); return; }
    if (ck()) { load(); } else { start(''); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();
