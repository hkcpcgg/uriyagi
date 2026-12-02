/* 사랑흐름 공통 부품 · 늘 새 화면 (lf/fresh.js)
 * (uriyagi.kr 사본 · loveflow lf/fresh.js 와 같은 글자) v2 · 261203 · (앞부분 12KB만 받음 · 무거운 화면도 가볍게) · 총괄 · 대표 OK 00시 23분(전체로 넓힘) — 공통 틀 frame.js v40 이 모든 화면에 불러 씀 · 지킴 둘 더함:
 *   ① 결제 · 결제 끝 · 본부 · 관리 화면은 바꿔 열지 않음(결제 확인이 두 번 되지 않게) ② 손님이 한 번이라도 누르거나 쓰기 시작한 화면은 바꿔 열지 않음(고르던 것이 날아가지 않게)
 * (이전) v1 · 261203 · 총괄 · 대표 OK 12월 3일 00시 04분 (보고서 261202_2355 · 해결 1번)
 * 왜: 올린 화면이 휴대폰 · 카톡 안 화면에 남겨 둔 옛것으로 뜨는 일 — 대표님이 폰으로 확인할 때마다 「반영 안 됨」
 * 무엇: 화면이 열리면 같은 주소를 서버에서 새로(남겨 둔 것 없이) 한 번 받아,
 *       맨 위 「현재 버전」 표시(예: v1.5 · 261202)가 지금 화면과 다르면 그 자리에서 새 화면으로 한 번 바꿔 엶.
 *       버전 표시가 없는 화면은 올린 시각(Last-Modified)으로 견줌.
 * 지킴: 같은 버전으로는 한 번만 바꿔 엶(되풀이 없음) · 손님이 누르거나 쓰기 시작한 뒤에는 바꿔 열지 않음 ·
 *       새로 받기가 실패하면 아무것도 안 함(손님 화면은 그대로) · 주소 뒤에 붙인 표시는 열린 뒤 바로 지움
 */
(function () {
  'use strict';
  if (window.LF_FRESH) { return; } window.LF_FRESH = 1;
  var KEY = 'lfFresh:' + location.pathname;
  /* ★v2 ① 바꿔 열지 않는 화면 */
  if (/(^|\/)(pay|success|fail|confirm|admin|hq)/i.test(location.pathname) || /[?&](paymentKey|orderId|hq|door)=/.test(location.search)) { return; }
  /* ★v2 ② 손님이 손댄 뒤에는 바꿔 열지 않음 */
  var touched = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function () { touched = true; }, { capture: true, passive: true }); });
  var STAMP = /v[0-9][0-9.\-a-z]*\s*·\s*26[0-9]{4}/;

  /* 열린 뒤 주소 뒤 표시(_lf=) 지우기 */
  try {
    if (/[?&]_lf=/.test(location.search)) {
      var q = location.search.replace(/([?&])_lf=[^&]*&?/, '$1').replace(/[?&]$/, '');
      history.replaceState(history.state, '', location.pathname + q + location.hash);
    }
  } catch (e) {}

  function myStamp() {
    var t = '';
    try {
      var n = document.childNodes;
      for (var i = 0; i < n.length && t.length < 4000; i++) { if (n[i].nodeType === 8) { t += n[i].nodeValue + '\n'; } }
      t += (document.documentElement.innerHTML || '').slice(0, 6000);
    } catch (e) {}
    var m = t.match(STAMP); return m ? m[0].replace(/\s+/g, ' ') : '';
  }
  function busy() {
    try {
      var f = document.querySelectorAll('input[type=text],input:not([type]),textarea');
      for (var i = 0; i < f.length; i++) { if (f[i].value && f[i].value !== f[i].defaultValue && !f[i].readOnly) { return true; }   /* 손님이 쓴 글만(미리 채운 값은 빼고) */ }
    } catch (e) {}
    return false;
  }
  function go(tag) {
    try { if (sessionStorage.getItem(KEY) === tag) { return; } sessionStorage.setItem(KEY, tag); } catch (e) { return; }
    if (touched) { return; }   /* 손님이 누르거나 쓰기 시작했으면 그대로(써 둔 글이 저장되는 화면은 다시 열려도 되살아남) */
    var s = location.search ? location.search + '&' : '?';
    location.replace(location.pathname + s + '_lf=' + encodeURIComponent(tag).slice(0, 40) + location.hash);
  }
  function check() {
    var mine = myStamp();
    var url = location.pathname + location.search;
    /* 앞부분만 받음(버전 표시는 맨 위) — 무거운 화면도 12KB 안팎 */
    fetch(url, { cache: 'no-store', credentials: 'same-origin', headers: { Range: 'bytes=0-12287' } }).then(function (r) {
      var lm = r.headers.get('last-modified') || '';
      if (!r.body || !r.body.getReader || !window.TextDecoder) { return r.text().then(function (t) { return { t: t.slice(0, 12288), lm: lm }; }); }
      var rd = r.body.getReader(), dec = new TextDecoder('utf-8'), t = '';
      function pump() {
        return rd.read().then(function (c) {
          if (c.done) { return { t: t, lm: lm }; }
          t += dec.decode(c.value, { stream: true });
          if (t.length >= 12288) { try { rd.cancel(); } catch (e) {} return { t: t, lm: lm }; }
          return pump();
        });
      }
      return pump();
    }).then(function (x) {
      var live = (x.t.slice(0, 10000).match(STAMP) || [''])[0].replace(/\s+/g, ' ');
      if (mine && live) { if (live !== mine) { go(live); } return; }
      /* 버전 표시가 없는 화면: 올린 시각으로 */
      var a = Date.parse(document.lastModified), b = Date.parse(x.lm);
      if (a && b && b - a > 60000) { go('t' + b); }
    })['catch'](function () {});
  }
  if (document.readyState === 'complete') { setTimeout(check, 300); }
  else { window.addEventListener('load', function () { setTimeout(check, 300); }); }
  /* 휴대폰에서 다른 앱 다녀와 다시 볼 때도 한 번 */
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { check(); } });
})();
