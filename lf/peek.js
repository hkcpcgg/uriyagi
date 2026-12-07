/* [우리이야기 → 공통 부품 후보] lf/peek.js · v0.1 · 261203
 * 견본 보기를 누르면 밖으로 내보내지 않고 그 화면 안에서 열고, 「닫기」로 그 자리에 돌아옴
 * (대표님 12월 3일 15시 39분 「견본 보기를 누르면 그 안에서 끝나야 · 밖으로 튕겨내지 말고 · 닫기를 누르면 그 자리가 닫히고」)
 *
 * 쓰는 법: <script src="/lf/peek.js?v=0.1" defer></script>
 *   LFPeek.watch('#lfIntro .swr a, a[data-peek]')   ← 누르면 안에서 열 링크(같은 사이트 주소만 · 다른 사이트는 그대로)
 *   LFPeek.open('/card/sample-v3/florist/', '꽃집 견본')  ← 직접 열기
 * 하는 일: 화면 위에 휴대폰 한 장 크기 창을 띄워 그 견본을 보여 줌 · 맨 위 「‹ 닫기」 · 뒤로 가기 단추도 닫기로 · 닫으면 보던 자리 그대로
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var box = null, y = 0;
  function css() {
    if (document.getElementById('lfpCss')) return;
    var s = document.createElement('style'); s.id = 'lfpCss';
    s.textContent = ''
      + '.lfp{position:fixed;inset:0;z-index:9000;background:rgba(20,28,40,.55);display:flex;align-items:stretch;justify-content:center}'
      + '.lfp .w{position:relative;width:100%;max-width:480px;background:#fff;display:flex;flex-direction:column;box-shadow:0 0 40px rgba(0,0,0,.3)}'
      + '.lfp .t{flex:none;display:flex;align-items:center;gap:8px;height:52px;padding:0 10px;background:#1E4A76;color:#fff;font:800 15px/1 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}'
      + '.lfp .t b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}'
      + '.lfp .t button{flex:none;height:38px;min-width:78px;border:0;border-radius:10px;background:#fff;color:#1E4A76;font:800 14.5px/1 inherit;cursor:pointer}'
      + '.lfp .t i{flex:none;width:78px}'
      + '.lfp iframe{flex:1;width:100%;border:0;background:#fff}';
    document.head.appendChild(s);
  }
  function close(fromBack) {
    if (!box) return;
    box.parentNode.removeChild(box); box = null;
    document.documentElement.style.overflow = ''; window.scrollTo(0, y);
    if (!fromBack && history.state && history.state.lfp) { history.back(); }
  }
  function open(url, name) {
    css(); if (box) close(true);
    y = window.scrollY;
    box = document.createElement('div'); box.className = 'lfp'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', name || '견본');
    box.innerHTML = '<div class="w"><div class="t"><button type="button">‹ 닫기</button><b>' + esc(name || '견본') + '</b><i></i></div><iframe title="' + esc(name || '견본') + '" src="' + esc(url) + '"></iframe></div>';
    document.body.appendChild(box); document.documentElement.style.overflow = 'hidden';
    box.querySelector('button').onclick = function () { close(false); };
    box.onclick = function (e) { if (e.target === box) close(false); };
    try { history.pushState({ lfp: 1 }, ''); } catch (x) {}
  }
  window.addEventListener('popstate', function () { if (box) close(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box) close(false); });
  function nameOf(a) {
    var b = a.querySelector('b'); var t = (b ? b.textContent : a.textContent || '').replace(/\s*›\s*$/, '').trim();
    return t ? t + ' · 견본' : '견본';
  }
  function watch(sel) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest(sel) : null; if (!a || !a.getAttribute('href')) return;
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
      if (u.origin !== location.origin) return;   /* 다른 사이트는 그대로 */
      e.preventDefault(); open(u.pathname + u.search + u.hash, a.getAttribute('data-peek-name') || nameOf(a));
    });
  }
  window.LFPeek = { open: open, close: close, watch: watch, ver: '0.1' };
})();
