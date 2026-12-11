/* [우리이야기] card/can.js · v1 · 261211 · 「이런 게 돼요」 자세히 설명 창
 * 대표 261211 12:06 「헤드라인만 있고 눌러도 설명이 없다 · 초등학생도 알게 · 누르면 상세 설명」 · 소통 756 › 총괄 771번 「우리 화면 안 설명 창을 오늘 먼저 · 꼴은 상품 공사 /card/gift/ v1.3(아이콘 = 단추 · 글 밑 「자세히 ›」 · 아래에서 올라오는 설명 창 · 실물 예시)」
 * 말은 771번 고침대로(「끝」 › 「바로 건네져요」 · 「고치기」 › 「수정」) · 총괄 표준(lf/intro.js can 칸 d · ex)이 나오면 이 파일을 걷고 그 표준으로 바꿈
 * 쓰는 법: lf/intro.js 를 부르는 화면에 <script src="/card/can.js?v=1" defer></script> · 글이 맞는 칸만 단추가 됨(다른 칸은 그대로)
 */
(function () {
  var D = {
    '카톡 · 문자 · QR로 그 자리에서 건넵니다': ['내 명함 주소를 카톡이나 문자로 보내거나, 휴대폰 화면의 QR을 상대가 찍으면 바로 건네져요', '종이 명함처럼 따로 챙겨 다니지 않아도 돼요', '/card/sample/k/car/', '국민명함 견본 · 자동차 영업'],
    '받는 분은 한 번 눌러 연락처에 저장': ['받은 분이 「받은 명함 연락처에 저장」을 한 번 누르면 이름 · 전화 · 상호가 휴대폰 연락처에 바로 들어가요', '하나하나 입력하지 않아도 돼요', '/card/sample/k/car/', '국민명함 견본 · 자동차 영업'],
    '전화번호 · 링크 · 유튜브를 언제든 수정하면 건넨 명함도 바로 바뀝니다': ['전화번호나 링크가 바뀌면 내 명함에서 수정하면 돼요', '이미 건넨 명함도 다시 열면 수정한 내용으로 보여요 · 다시 보낼 필요가 없어요', '/card/C-1003/', '패키지 명함 · 복요리 맛집 다복'],
    '사진 · 영상 · 지도 · 홈페이지까지 한 장에': ['사업장 사진, 소개 영상, 찾아오는 길, 홈페이지를 명함 한 장에 담아요', '받은 분이 눌러서 바로 보고, 바로 길을 찾아요', '/card/C-1003/', '패키지 명함 · 복요리 맛집 다복'],
    '봉투에 담아 보냅니다': ['명함이 봉투에 담겨 가요', '받은 분이 봉투를 열면 소리와 함께 명함이 펼쳐져요', '/card/C-1003/', '패키지 명함 · 복요리 맛집 다복'],
    '종류를 올려도 주소 · QR은 그대로': ['디지털 명함(무료)에서 국민명함 · 패키지 명함으로 올려도 명함 주소와 QR은 바뀌지 않아요', '이미 돌린 명함과 인쇄한 QR을 그대로 쓸 수 있어요', '/card/sample/k/car/', '국민명함 견본 · 자동차 영업']
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.getElementById('canCss')) return;
    var s = document.createElement('style'); s.id = 'canCss';
    s.textContent = '.cn div.cnb{cursor:pointer;position:relative;transition:box-shadow .15s}.cn div.cnb:active{box-shadow:0 0 0 2px #1E4A76 inset}'
      + '.cn div.cnb .cnm{display:block;margin-top:6px;font-size:13px;font-weight:800;color:#1E4A76}'
      + '.cnS{position:fixed;inset:0;z-index:8800;background:rgba(20,28,40,.45);display:flex;align-items:flex-end;justify-content:center}'
      + '.cnS .w{width:100%;max-width:480px;background:#fff;border-radius:20px 20px 0 0;padding:14px 20px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -6px 30px rgba(0,0,0,.2);animation:cnUp .22s ease-out}'
      + '@keyframes cnUp{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}'
      + '.cnS .bar{width:44px;height:5px;border-radius:3px;background:#D5DAE2;margin:0 auto 14px}'
      + '.cnS .i{font-size:34px;line-height:1}.cnS h3{margin:8px 0 10px;font-size:19px;line-height:1.4;color:#1F2733;word-break:keep-all}'
      + '.cnS p{margin:0 0 8px;font-size:16px;line-height:1.6;color:#3A4350;word-break:keep-all}'
      + '.cnS a.ex{display:block;margin-top:14px;padding:14px;border-radius:12px;background:#F1F5FA;color:#1E4A76;font-weight:800;font-size:15px;text-decoration:none}'
      + '.cnS button{display:block;width:100%;margin-top:10px;padding:14px;border:1px solid #D5DAE2;border-radius:12px;background:#fff;font:800 15px inherit;color:#5A6472;cursor:pointer}';
    document.head.appendChild(s);
  }
  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  function open(ic, t, d) {
    css(); close();
    box = document.createElement('div'); box.className = 'cnS';
    box.innerHTML = '<div class="w" role="dialog" aria-modal="true"><div class="bar"></div><div class="i">' + ic + '</div><h3>' + esc(t) + '</h3>'
      + '<p>' + esc(d[0]) + '</p><p>' + esc(d[1]) + '</p>'
      + (d[2] ? '<a class="ex" href="' + d[2] + '" data-peek>▶ 실제 명함 보기 · ' + esc(d[3]) + '</a>' : '')
      + '<button type="button">닫기</button></div>';
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.tagName === 'BUTTON') { close(); return; }
      var a = e.target.closest('a.ex');
      if (a && window.LFPeek && LFPeek.open) { e.preventDefault(); var h = a.getAttribute('href'), n = d[3]; close(); LFPeek.open(h, n); }
    });
    document.body.appendChild(box);
  }
  function wire() {
    var cn = document.querySelectorAll('.cn > div'), n = 0;
    [].forEach.call(cn, function (el) {
      if (el.getAttribute('data-cn')) { n++; return; }
      var b = el.querySelector('b'), ic = b ? b.innerHTML : '';
      var t = (el.textContent || '').replace(b ? b.textContent : '', '').trim();
      var d = D[t]; if (!d) return;
      el.setAttribute('data-cn', '1'); el.className += ' cnb'; el.setAttribute('role', 'button'); el.tabIndex = 0;
      var m = document.createElement('span'); m.className = 'cnm'; m.textContent = '자세히 ›'; el.appendChild(m);
      el.addEventListener('click', function () { open(ic, t, d); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(ic, t, d); });
      n++;
    });
    return n;
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  css();
  var k = 0, iv = setInterval(function () { if (wire() || ++k > 40) clearInterval(iv); }, 150);
})();
