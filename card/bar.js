/* [우리이야기] card/bar.js · v4 · 261212 · [총괄-1212-01 ① 「틀 하나」 · 대표 OK 11:35]
   우리 이야기 손님 화면의 위 · 아래 띠를 사랑흐름 공통 틀 하나(https://www.loveflow.ai.kr/lf/frame.js?v=49)로 바꿈.
   이 파일은 이제 띠를 그리지 않음 · 화면 이름(data-lf-title)만 정해 주고 공통 틀을 부름.
   (v3.4) 우리 이야기 자체 위 띠(#cbar) · 돌아가는 길 lf/back.js — 공통 틀 v47 이 back.js 를 저절로 부르므로 걷음.
   쓰는 법: 그대로 <script src="/card/bar.js?v=4" defer></script> 한 줄 */
(function () {
  try {
    if (window.LF_FRAME_ASKED) { return; } window.LF_FRAME_ASKED = 1;
    var P = location.pathname, Q = location.search;
    var T = [
      [/^\/card\/my\//, /[?&](m=1|code=|kerr=)/.test(Q) ? '내 명함 관리' : '디지털 명함'],
      [/^\/card\/new\//, '디지털 명함(무료) 만들기'],
      [/^\/card\/order\//, /gift=1/.test(Q) ? '선물 명함' : /pkg=1/.test(Q) ? '패키지 명함 만들기' : '국민명함 만들기'],
      [/^\/card\/pkg\/edit\//, '패키지 명함 꾸미기'],
      [/^\/home\/v\//, '모바일 홈페이지'],
      [/^\/card\/hall\//, '견본 전시관'],
      [/^\/card\/package\/make\//, '패키지 명함 만들기'],
      [/^\/card\/package\//, '패키지 명함'],
      [/^\/card\/kook\//, '국민명함'],
      [/^\/card\/free\//, '디지털 명함(무료)'],
      [/^\/card\/guide\//, '사용 안내'],
      [/^\/card\/scan\//, '종이 명함 찍어 저장'],
      [/^\/card\/tier\//, '명함 고르기'],
      [/^\/card\/sample/, '명함 견본'],
      [/^\/card\/C-\d+/i, '디지털 명함'],
      [/^\/home\/hall\//, '모바일 홈페이지 견본'],
      [/^\/home\/sample-/, '모바일 홈페이지 견본'],
      [/^\/home\//, '모바일 홈페이지'],
      [/^\/room\/about\//, '우리 이야기방'],
      [/^\/room\//, '우리 이야기방']
    ];
    var title = '';
    for (var i = 0; i < T.length; i++) { if (T[i][0].test(P)) { title = T[i][1]; break; } }
    function setTitle() { try { if (title && document.body && !document.body.getAttribute('data-lf-title')) { document.body.setAttribute('data-lf-title', title); } } catch (e) {} }
    setTitle(); if (!document.body) { document.addEventListener('DOMContentLoaded', setTitle); }
    if (document.querySelector('script[src*="lf/frame.js"]')) { return; }
    window.LF_SITE = 'uriyagi';
    var s = document.createElement('script'); s.src = 'https://www.loveflow.ai.kr/lf/frame.js?v=49'; s.defer = true;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
