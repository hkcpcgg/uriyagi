/* [우리이야기] v3.js · 사랑흐름 길 설계도 v3 스위치 · 261212 밤 · 총괄-1212-46 · 48
 * 이 판(가지 v3-1212)이 올라가면 새 모양(설계도 v3)이 기본 · 주소 끝 ?v3=0 이면 이 기기에서만 옛 모양(되돌려 보기) · ?v3=1 이면 다시 새 모양 */
(function () {
  var q = location.search, on = true;
  try {
    if (/[?&]v3=0/.test(q)) { sessionStorage.setItem('uri_v3', '0'); }
    else if (/[?&]v3=1/.test(q)) { sessionStorage.removeItem('uri_v3'); }
    on = sessionStorage.getItem('uri_v3') !== '0';
  } catch (e) { on = !/[?&]v3=0/.test(q); }
  window.URI_V3 = on;
})();
