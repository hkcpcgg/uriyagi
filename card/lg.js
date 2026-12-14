/* [우리이야기] card/lg.js · v1 · 261214 · 총괄-1214-11 · 명함 쪽 로그인 묶음 붙이기
   + 단추 모양 · 차례 · 말은 공통 부품 lf/login.js 그대로(카카오 › 네이버 › Google · 명함은 pass:false)
   + 돌아오는 주소는 지금처럼 https://uriyagi.kr/ 하나(카카오 · 구글 · 네이버 모두 등록된 주소)
     카카오는 지금 state(card · card_o · card_my) 그대로 · 구글 · 네이버는 첫 화면이 uri_lg_to 로 넘겨 줌
   + 서버 recCardIn 이 prov · state 를 받는 것은 ①Code v161(login3-1214) · 그 전에는 구글 · 네이버가 「다시 해 주세요」로 끝남
   쓰는 법: UriLg.mount('상자 id', { to:'/card/order/', state:'card_o', before:function(prov){} })
           post(UriLg.body(code, 주소창 state), …)  */
(function () {
  if (window.UriLg) { return; }
  var BACK = 'https://uriyagi.kr/';
  function ss(k, v) { try { if (v === undefined) { return sessionStorage.getItem(k); } if (v === null) { sessionStorage.removeItem(k); } else { sessionStorage.setItem(k, v); } } catch (e) { } return null; }
  function mount(id, o) {
    o = o || {};
    var box = typeof id === 'string' ? document.getElementById(id) : id;
    if (!box || !window.LFLogin) { return false; }
    LFLogin.mount(box, { back: BACK, state: o.state || 'card', pass: false });
    box.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-p]') : null; if (!b) { return; }
      ss('uri_lg_to', o.to || location.pathname);
      if (typeof o.before === 'function') { try { o.before(b.getAttribute('data-p')); } catch (x) { } }
    }, true);
    return true;
  }
  function body(code, state) {
    var prov = ss('lf_kk_prov'), mySt = ss('lf_kk_st'), b = { action: 'recCardIn', code: code, redirect: BACK };
    if ((prov === 'google' || prov === 'naver') && mySt && state === mySt) { b.prov = prov; b.state = state; }
    ss('lf_kk_prov', null); ss('lf_kk_st', null); ss('lf_kk_back', null); ss('uri_lg_to', null);
    return b;
  }
  function who(prov) { return prov === 'google' ? 'Google' : prov === 'naver' ? '네이버' : '카카오'; }
  window.UriLg = { mount: mount, body: body, who: who, ver: '1' };
})();
