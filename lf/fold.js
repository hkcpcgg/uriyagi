/* [우리이야기 → 공통 부품 후보] lf/fold.js · v0.3 · 261212 (펼치면 그 칸이 화면 안으로 부드럽게 · 손님 길 표준 v1 단추 규칙 1 · 총괄 지침 3-1 ④) · v0.2 · 261210 (하나씩 펼침 · 펼치면 재생) · v0.1 · 261203
 * 받는 분 화면 「대표 창 하나 + 나머지는 누르면 펼침」 (대표님 12월 3일 13시 46분 · 소통 대장 510 · 512번)
 *   명함 · 모바일 홈 · 받는 카드 · 놀이 · 전단지 어디서나 같은 꼴로 쓰게 지음 · 각 방은 표시만 붙임(부품 안은 고치지 않음)
 *
 * 쓰는 법:
 *   펼칠 칸 겉에  data-fold="칸 이름"  (덧붙임 data-fold-sub="한 줄 설명" · 처음부터 펼침은 data-fold-open)
 *   <script src="/lf/fold.js?v=0.1" defer></script>   (사랑흐름 쪽은 총괄이 옮긴 뒤 절대 주소)
 *   대표 창(늘 보이는 것)에는 아무것도 붙이지 않음 → 그대로 보임
 *   칸 안 글자색은 그 화면 글자색을 따름(currentColor) · 바탕은 옅은 겹침
 *
 * 하는 일: data-fold 칸을 「이름 한 줄 단추」로 접음 · 누르면 그 칸만 펼침 · 다시 누르면 접음
 *          펼칠 때 칸 안 그림 · 영상이 data-src 를 쓰면 그때 불러옴(가벼움)
 * 바꾸지 않는 것: 값 없음 · 한 화면에 펼침 칸이 몇 개든 처음엔 모두 접힘(data-fold-open 만 예외)
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.getElementById('lffCss')) return;
    var s = document.createElement('style'); s.id = 'lffCss';
    s.textContent = ''
      + '.lff{margin:10px 14px 0;border-radius:14px;background:rgba(127,127,127,.10);overflow:hidden}'
      + '.lff>button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:inherit;font:inherit;text-align:left;padding:14px 16px;cursor:pointer;-webkit-tap-highlight-color:transparent}'
      + '.lff>button b{flex:1;font-size:15.5px}.lff>button small{display:block;font-weight:400;font-size:12.5px;opacity:.75;margin-top:2px}'
      + '.lff>button i{font-style:normal;font-size:12.5px;font-weight:700;opacity:.8;white-space:nowrap}'
      + '.lff{scroll-margin-top:70px}.lff>div{display:none;padding:0 0 12px}.lff.on>div{display:block}'
      + '.lff>div>.sec:first-child,.lff>div>*:first-child{margin-top:0}';
    document.head.appendChild(s);
  }
  function wake(box) {
    [].forEach.call(box.querySelectorAll('[data-src]'), function (e) { e.setAttribute('src', e.getAttribute('data-src')); e.removeAttribute('data-src'); });
    try { window.dispatchEvent(new Event('resize')); } catch (x) {}
  }
  /* v0.2 · 261210 · 대표 「하나씩 펼치고 닫고」: body 에 data-fold-one 이 있으면 하나를 펼칠 때 나머지는 닫힘 · data-fold-play 칸은 펼치는 순간 영상 재생 · 닫히면 영상 멈춤 */
  function stop(box) { [].forEach.call(box.querySelectorAll('video'), function (v) { try { v.pause(); } catch (x) {} }); }
  function shut(o) { o.classList.remove('on'); var bb = o.firstChild; bb.setAttribute('aria-expanded', 'false'); bb.lastChild.textContent = '펼치기 ▾'; stop(o); }
  function fold(el) {
    if (el.getAttribute('data-fold-done')) return;
    el.setAttribute('data-fold-done', '1');
    var t = el.getAttribute('data-fold') || '더 보기', sub = el.getAttribute('data-fold-sub') || '', open = el.hasAttribute('data-fold-open');
    var w = document.createElement('section'); w.className = 'lff' + (open ? ' on' : '');
    w.innerHTML = '<button type="button" aria-expanded="' + (open ? 'true' : 'false') + '"><b>' + esc(t) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</b><i>' + (open ? '접기 ▴' : '펼치기 ▾') + '</i></button><div></div>';
    el.parentNode.insertBefore(w, el); w.lastChild.appendChild(el);
    var b = w.firstChild;
    b.onclick = function () { var on = !w.classList.contains('on');
      if (on && document.body.hasAttribute('data-fold-one')) { [].forEach.call(document.querySelectorAll('.lff.on'), function (o) { if (o !== w) shut(o); }); }
      w.classList.toggle('on', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.lastChild.textContent = on ? '접기 ▴' : '펼치기 ▾';
      if (on) { wake(w); setTimeout(function () { var r = w.getBoundingClientRect(), H = window.innerHeight || 700; if (r.top < 60 || r.bottom > H) { try { w.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { w.scrollIntoView(); } } }, 60); if (el.hasAttribute('data-fold-play')) { var p = w.querySelector('.play'); if (p) { try { p.click(); } catch (x) {} } } } else { stop(w); } };
    if (open) wake(w);
  }
  function run() { css(); [].forEach.call(document.querySelectorAll('[data-fold]'), fold); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.LFFold = { run: run, ver: '0.3' };
})();
