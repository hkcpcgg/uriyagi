/* 사랑흐름 공통 부품 · 카카오 로그인 하나 (lf/kakao.js) · v1 · 261212
   [우리이야기 → 총괄 공통 부품 · 대표 OK 12:35 · 운영-1212-02 · 안 v1.0]
   총괄께: 이 파일을 loveflow 저장소 lf/kakao.js 로 옮겨 원본으로 쓰십시오(우리 이야기는 그 주소를 부름).
   + 카카오 앱 하나 「사랑흐름」(1483391) · 키는 REST 키(화면에 보여도 되는 공개 값 · 비밀 값은 서버에만)
   + 돌아올 주소는 카카오 개발자 화면과 우리 이야기 서버(REC_KAKAO_REDIRECT) 두 곳에 같은 것이 있어야 함
     카카오 화면(앱 › 플랫폼 키 › Default Rest API Key › 카카오 로그인 리다이렉트 URI)은 열 칸까지 · /mine/ 은 www 하나만 등록 → loveflow.ai.kr 로 열린 화면도 www 로 돌아오게 바꿔 보냄
   + 카카오가 준 code 는 한 번만 쓰임 → 받은 화면이 우리 이야기 서버 recLfMine 에 넘기면 회원번호로 내 명함 · 내 이야기방과 30일 열쇠(mk)를 돌려줌
   쓰는 법:
     LFKakao.login({ back: 'https://www.loveflow.ai.kr/mine/', state: 'mine' })   ← 카카오 로그인 화면으로
     var got = LFKakao.take()   ← 돌아온 화면에서 { code, state, redirect } (주소창의 code 는 곧바로 지움) · 없으면 null
     LFKakao.mine(cb)           ← 돌아온 code 또는 이 휴대폰에 둔 열쇠로 recLfMine 을 불러 cb({status, id, name, cards, rooms}) · 열쇠는 이 휴대폰에 30일
     LFKakao.out()              ← 이 휴대폰에서 열쇠 지움
   돌려주는 꼴(recLfMine): cards[{no,name,co,grade,state,view,manage,edit,home}] · rooms[{com,name,role,view,manage}]
   다른 서버가 회원번호를 확인할 때: 우리 이야기 서버에 { action:'recLfMineWho', mk } → { status:'ok', id }
   서버끼리: { action:'recLfMineById', id, secret } (secret = 우리 이야기 서버 스크립트 속성 LF_MINE_SECRET · 대장에 쓰지 않음 · 대표님이 총괄 서버 속성에 같은 값을 넣음) */
(function () {
  var REST = 'fe792945db813c2a38cacfbe273cba8d', MKK = 'lf_mine_mk';
  var GAS = 'https://script.google.com/macros/s/AKfycbyxGWMrhY9Ffihk56ve-8s_S87fdkg_WEMpJO7q3FZRkdlBZWwkWo8m2Gs-fBbrhoVMOg/exec';   /* 우리 이야기 서버 */
  function here() { return location.origin + location.pathname; }
  function ls(k, v) { try { if (v === undefined) { return localStorage.getItem(k) || ''; } if (v === null) { localStorage.removeItem(k); } else { localStorage.setItem(k, v); } } catch (e) { return ''; } }
  function login(o) {
    o = o || {}; var back = (o.back || here()).replace(/^https:\/\/loveflow\.ai\.kr\//, 'https://www.loveflow.ai.kr/');   /* 카카오 돌아올 주소 칸이 열 개까지라 www 하나만 등록(대표 14:01) */
    try { sessionStorage.setItem('lf_kk_back', back); } catch (e) {}
    location.href = 'https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=' + REST + '&redirect_uri=' + encodeURIComponent(back) + '&state=' + encodeURIComponent(o.state || 'lf') + '&scope=profile_nickname';
  }
  function take() {
    var q = new URLSearchParams(location.search), code = q.get('code'); if (!code) { return null; }
    var st = q.get('state') || '', back = ''; try { back = sessionStorage.getItem('lf_kk_back') || ''; sessionStorage.removeItem('lf_kk_back'); } catch (e) {}
    q.delete('code'); q.delete('state'); try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q.toString() : '') + location.hash); } catch (e) {}
    return { code: code, state: st, redirect: back || here() };
  }
  function post(o, cb) { fetch(GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }).then(cb)['catch'](function () { cb({ status: 'err', msg: '지금은 연결되지 않아요. 잠시 후 다시 해 주세요.' }); }); }
  function mine(cb) {
    var g = take(), mk = ls(MKK);
    if (!g && !mk) { return cb({ status: 'err', reason: 'NO_KEY', msg: '카카오로 들어와 주세요.' }); }
    post(g ? { action: 'recLfMine', code: g.code, redirect: g.redirect } : { action: 'recLfMine', mk: mk }, function (r) {
      if (r && r.status === 'ok' && r.mk) { ls(MKK, r.mk); } else if (r && r.reason === 'NO_KEY') { ls(MKK, null); }
      cb(r || { status: 'err' });
    });
  }
  window.LFKakao = { login: login, take: take, mine: mine, out: function () { ls(MKK, null); }, key: function () { return ls(MKK); }, server: GAS };
})();
