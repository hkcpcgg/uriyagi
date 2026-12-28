/* [우리이야기] card/pay.js · v3.6 · 261228 · 2번 상품창 · 결제 단추 바로 위에 환불이 제한되는 때 한 줄 · 동의 글에 그 때를 넣음 · 값 옆 「부가세 포함」(AI-1228-02 ③ · AI-1228-03 ⑤) · (이전) v3.5 · 261228 · 1번 우리창 · 결제 창 상품 이름이 「사랑흐름 사랑흐름 …」으로 겹치던 것 고침(pay-name-1227 을 합침) · v3.4 · 261227 · 2번 상품창 · 결제 상자의 환불 안내를 환불정책으로(전에는 환불 글이 없는 약관으로 감) · (이전) v3.3 · 261225 · 결제 뒤 확인이 늦을 때 결제 상자를 다시 내지 않고 안내를 그 자리에 남김 · UriPay.pend() 로 다시 열어도 이어서 확인(시험표 결제-3) · v3.2 · 261219 · 결제 상자 그리기 전 공통 부품 「길」 lf/route.js 판정(총괄-1219-36) · v3.1 · 261212 · 법인 한 줄 걷고 「기타 문의 ›」(총괄-1212-20 · 대표 12:01) · v3 · 총괄-1212-01 ⑦ 결제 방법 「카드 결제」 · 「계좌이체」 두 단추(토스 결제 창 계좌이체 · 바로 승인 · 법인 계좌 안 됨 한 줄) · (v2) 261203 · 463 · 466번: 상자를 못 그린 까닭(oid · price0:상품 · timeout)을 gtag 「bpay_fail」로 남김 · 손님 문장은 그대로 · UriPay.prices(cb) 값표 한 번에 · (v1) 261125 — 디지털 명함 주문 제작 결제 상자(대표 21:37 시안 v1 OK)
   사랑흐름 lf/pay-one.js(마음 카드 결제 상자)의 꼴 · 말을 그대로 옮김. 다른 것은 셋:
   + 주문번호는 우리 서버(recCardOrder · ①Code v131)가 만든 것(LF-BCARD|BHOME|BSHOW-12자리)을 씀
   + 승인 뒤 「결제 끝」은 우리 서버 recCardPaid 가 결제 서버에 다시 물어 정함(손님 화면 말을 믿지 않음)
   + 값은 결제 서버 op=price 의 bcard · bhome · bshow · 0(값을 넣기 전)이면 상자를 그리지 않음 = 판매 꺼짐
   쓰는 법: UriPay.render(상자, { item:'bhome', no:'O-0001', oid:'LF-BHOME-…', goods:'주문 제작 명함 · 모바일 홈페이지', ck, rec })
           UriPay.resume({ ck, rec }, function(r){ r.state = 'paid' | 'fail' | 'wait' · r.msg · r.no })
   [원칙] 백틱 금지 · 문자열 연결(+)만 */
(function(){
  var PAY = 'https://script.google.com/macros/s/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip_UurBfQ-53bxgq2T63dSre6YO9j4hxBZM1A/exec';   /* 결제 서버 · lf/pay-one.js PAY 와 같음 */
  var CK = 'live_ck_nRQoOaPz8LEovWPx0WGN3y47BMw6';   /* 토스 손님 키 · lf/pay-one.js CK 와 같음 */
  var PEND = 'uri_bpay_pend', AG = 'b17-0.1';
  var WAYS = { invite: '초대장', guide: '안내 받아보기', partner: '안내자', org: '기관', ad: '광고', direct: '직접' };

  function ls(k, v){ try{ if (v === undefined) { return localStorage.getItem(k) || ''; } if (v === '') { localStorage.removeItem(k); } else { localStorage.setItem(k, v); } }catch(e){ return ''; } }
  function esc(x){ return String(x == null ? '' : x).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function won(n){ return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  (function pick(){
    try{
      var q = new URLSearchParams(location.search), now = (new Date()).getTime(), w = (q.get('way') || '').toLowerCase();
      if (w) { localStorage.setItem('lf_way', (WAYS[w] || '그 밖') + '|' + now); }
      else if (q.get('utm_source') || q.get('utm_medium')) { localStorage.setItem('lf_way', '광고|' + now); }
      var o = /^ORG-[A-Za-z0-9]+$/i.exec(q.get('lf') || ''); if (o) { localStorage.setItem('lf_org', o[0].toUpperCase() + '|' + now); }
    }catch(e){}
  })();
  function org(){ var v = ls('lf_org').split('|')[0] || ''; return /^ORG-[A-Za-z0-9]+$/i.test(v) ? v.toUpperCase() : ''; }
  function way(){ var raw = ls('lf_way'), a = raw.split('|'); if (raw && (new Date()).getTime() - Number(a[1] || 0) <= 30 * 24 * 3600 * 1000 && a[0]) { return a[0]; } return org() ? '안내자' : '직접'; }

  function jsonp(base, params, done){
    var cb = 'uripay' + Date.now() + Math.floor(Math.random() * 1000), fin = false, sc = document.createElement('script');
    var tm = setTimeout(function(){ if (fin) { return; } fin = true; cl(); done(null); }, 25000);
    function cl(){ try{ delete window[cb]; }catch(e){ window[cb] = undefined; } if (sc.parentNode) { sc.parentNode.removeChild(sc); } }
    window[cb] = function(r){ if (fin) { return; } fin = true; clearTimeout(tm); cl(); done(r); };
    var u = base + '?callback=' + cb;
    for (var k in params) { if (params[k] !== '' && params[k] != null) { u += '&' + k + '=' + encodeURIComponent(params[k]); } }
    sc.src = u; sc.onerror = function(){ if (fin) { return; } fin = true; clearTimeout(tm); cl(); done(null); };
    document.body.appendChild(sc);
  }
  function prices(cb){
    jsonp(PAY, { action: 'tossConfirm', op: 'price' }, function(r){ cb(r && r.status === 'ok' ? r : null); });
  }
  function price(item, cb){
    prices(function(r){ if (!r) { return cb(0, 'timeout'); } var n = Number(r[item]) || 0; cb(n, n > 0 ? '' : 'price0:' + item); });
  }
  function fail(why, o){ try{ if (window.gtag) { gtag('event', 'bpay_fail', { reason: why, order: (o && o.no) || '' }); } }catch(e){} }
  function rec(base, body, cb){
    fetch(base, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); }).then(cb)['catch'](function(){ cb(null); });
  }

  var CSS = '.lfpo{background:#fff;border:1px solid #E4E0D8;border-radius:16px;padding:16px 16px 14px;margin:14px 16px;text-align:left;color:#1D2433}'
    + '.lfpo h4{margin:0 0 4px;font-size:16px;font-weight:800}'
    + '.lfpo .sum{font-size:15px;margin:2px 0 6px}.lfpo .sum b{font-size:18px}'
    + '.lfpo label{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.5;cursor:pointer;min-height:44px;padding-top:6px}'
    + '.lfpo label input{width:20px;height:20px;flex:0 0 20px;margin:1px 0 0;accent-color:#1E4A76}'
    + '.lfpo .s{font-size:12.5px;color:#667085;line-height:1.6;margin:2px 0 10px}.lfpo .s a{color:#667085}'
    + '.lfpo .lim{font-size:14.5px;line-height:1.55;margin:8px 0 2px;word-break:keep-all}'
    + '.lfpo button.go{width:100%;min-height:50px;border:0;border-radius:14px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;font-size:16px;cursor:pointer}'
    + '.lfpo .pw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.lfpo button.go2{background:#fff;color:#1E4A76;border:2px solid #1E4A76}'
    + '.lfpo button.go:disabled{opacity:.5;cursor:default}'
    + '.lfpo .msg{font-size:14px;color:#667085;line-height:1.6;margin:6px 0 0}'
    + '.lfpo-lv{position:fixed;inset:0;z-index:3000;background:rgba(15,20,30,.55);display:none;align-items:flex-end;justify-content:center}'
    + '.lfpo-lv.on{display:flex}'
    + '.lfpo-lv .bx{width:100%;max-width:480px;background:#fff;border-radius:20px 20px 0 0;padding:22px 20px 26px;text-align:center;color:#1D2433}'
    + '.lfpo-lv h3{font-size:17px;margin:0 0 8px}.lfpo-lv p{font-size:14px;color:#667085;line-height:1.7;margin:0 0 16px}'
    + '.lfpo-lv .row{display:flex;gap:8px}.lfpo-lv .row button{flex:1;border:0;border-radius:14px;padding:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;min-height:48px}'
    + '.lfpo-lv .no{background:#F1EEE8;color:#1D2433}.lfpo-lv .yes{background:#1E4A76;color:#fff}';
  function css(){ if (document.getElementById('lfpoCss')) { return; } var s = document.createElement('style'); s.id = 'lfpoCss'; s.textContent = CSS; document.head.appendChild(s); }
  function toss(cb, fail){ if (window.TossPayments) { return cb(); } var sc = document.createElement('script'); sc.src = 'https://js.tosspayments.com/v2/standard'; sc.onload = cb; sc.onerror = fail; document.head.appendChild(sc); }
  function tip(el, m){ var t = el.querySelector('.msg'); if (!t) { t = document.createElement('p'); t.className = 'msg'; (el.querySelector('.lfpo') || el).appendChild(t); } t.textContent = m; }

  function leave(go){
    css();
    var lv = document.getElementById('lfpoLv');
    if (!lv) {
      lv = document.createElement('div'); lv.className = 'lfpo-lv'; lv.id = 'lfpoLv';
      lv.innerHTML = '<div class="bx"><h3>결제 창으로 잠시 이동해요</h3><p>카드 결제는 토스 결제 창에서 해요.<br>적으신 주문은 그대로 있어요.<br>결제를 마치시면 이 자리로 돌아와요.</p><div class="row"><button type="button" class="no" id="lfpoNo">취소</button><button type="button" class="yes" id="lfpoGo">결제하러 가기</button></div></div>';
      document.body.appendChild(lv);
    }
    lv.classList.add('on');
    var g = document.getElementById('lfpoGo'); g.disabled = false; g.textContent = '결제하러 가기';
    document.getElementById('lfpoNo').onclick = function(){ lv.classList.remove('on'); };
    g.onclick = function(){ g.disabled = true; g.textContent = '결제 창을 여는 중이에요…'; go(function(){ g.disabled = false; g.textContent = '결제하러 가기'; lv.classList.remove('on'); }); };
  }

  /* ★v3.2 261219 공통 부품 「길」 lf/route.js(총괄-1219-36) — 결제 상자를 그리기 전에 무료 · 유료 판정 한 곳
     상품 열쇠: CARD · PKG = namecard / HOME · PKGH = home / SHOW = poster · 판매용 주소(?sale=)는 부품이 늘 유료로 판정
     무료로 판정되면 o.free(el, 판정) 를 부름 — 상품 화면이 무료 길(서버 무료 발급)을 줄 때만 · 없으면 결제 그대로(무료 발급 서버는 그 상품 첫 행사 때 잇기 · 총괄-1219-36 ⑥)
     부품을 못 불러오면 결제 그대로 · 방에서 따로 무료 · 유료 장치를 두지 않음 */
  var ROUTE = 'https://www.loveflow.ai.kr/lf/route.js';
  function rkey(item){ var t = String(item || '').toUpperCase(); return /PKGH|HOME/.test(t) ? 'home' : /SHOW/.test(t) ? 'poster' : 'namecard'; }
  function route(item, cb){
    var done = false, fin = function(r){ if (done) { return; } done = true; cb(r || { free: false }); };
    function ask(){ try{ var r = window.LFRoute.decide(rkey(item)); if (r && typeof r.then === 'function') { r.then(fin, function(){ fin(null); }); } else { fin(r); } }catch(e){ fin(null); } }
    if (window.LFRoute && window.LFRoute.decide) { return ask(); }
    var sc = document.createElement('script'); sc.src = ROUTE; sc.onload = function(){ if (window.LFRoute && window.LFRoute.decide) { ask(); } else { fin(null); } }; sc.onerror = function(){ fin(null); };
    setTimeout(function(){ fin(null); }, 4000); document.head.appendChild(sc);
  }

  /* ★v3.3 결제 창을 마치고 돌아왔으나 아직 확인이 안 끝난 것(사흘 안) — 그동안 같은 주문의 결제 상자를 다시 내지 않음 */
  var LATE = '결제 확인이 늦어지고 있어요. 잠시 뒤 이 화면을 다시 열면 이어서 확인해요.', ASK = 0, WAITING = [];
  function pendGet(){ var p = null; try{ p = JSON.parse(ls(PEND) || 'null'); }catch(e){} return p && (p.pk || p.confirmed) && Date.now() - Number(p.at || 0) < 3 * 24 * 3600 * 1000 ? p : null; }
  function lateBox(w){ w.el.innerHTML = '<div class="lfpo"><h4>' + esc(w.o.goods) + '</h4><p class="msg" role="status">' + (ASK ? '결제를 확인하는 중이에요' : LATE) + '</p></div>'; }
  function settle(cb){ return function(r){ ASK = 0; var L = WAITING; WAITING = []; cb(r); if (r.state === 'paid') { return; }
    L.forEach(function(w){ if (!document.body.contains(w.el)) { return; } if (r.state === 'fail') { render(w.el, w.o, w.cb); } else { lateBox(w); } }); }; }

  /* 주문 넣기 뒤 — 결제 상자. cb(그렸는지) */
  function render(el, o, cb){
    cb = cb || function(){};
    if (o && !o._routed) { return route(o.item, function(r){ o._routed = 1; if (r && r.free === true && typeof o.free === 'function') { o.free(el, r); return cb(true); } render(el, o, cb); }); }
    if (!el || !o || !/^LF-B(CARD|HOME|SHOW|PKG|PKGH)-[A-Z0-9]{12}$/.test(o.oid || '')) { fail('oid', o); return cb(false); }
    css();
    var late = pendGet(); if (late && late.oid === o.oid) { var w = { el: el, o: o, cb: cb }; if (ASK) { WAITING.push(w); } lateBox(w); return cb(true); }   /* ★v3.3 */
    price(o.item, function(n, why){
      if (!(n > 0)) { el.innerHTML = ''; fail(why, o); return cb(false); }   /* 값을 넣기 전 = 판매 꺼짐 */
      el.innerHTML = '<div class="lfpo"><h4>' + esc(o.goods) + '</h4>'
        + '<div class="sum">주문 번호 ' + esc(o.no) + ' · 1년 <b>' + won(n) + '</b> <span style="white-space:nowrap">(부가세 포함)</span></div>'
        + '<p class="s">디지털 콘텐츠 · 1년 · 환불은 <a href="https://www.loveflow.ai.kr/trust.html#refund" target="_blank" rel="noopener">환불정책</a>을 따라요</p>'
        + '<p class="lim">결제하면 바로 열려 환불이 제한돼요. 결제 전에 미리 보기로 확인해 주세요.</p>'
        + '<label><input type="checkbox" class="ag"> 결제 내용과 환불이 제한되는 때를 확인했고 결제에 동의해요</label>'
        + '<div class="pw"><button type="button" class="go" data-m="CARD">카드 결제</button><button type="button" class="go go2" data-m="TRANSFER">계좌이체</button></div>'
        + '<p class="s">계좌이체는 결제 창에서 내 은행 계좌로 바로 결제돼요 · <a href="https://pf.kakao.com/_ExndxfX/chat" target="_blank" rel="noopener">기타 문의 ›</a></p></div>';
      var ag = el.querySelector('.ag'), bts = el.querySelectorAll('.go');
      ag.onchange = function(){ var t = el.querySelector('.msg'); if (t) { t.textContent = ''; } };
      [].forEach.call(bts, function(bt){ bt.onclick = function(){
        var M = bt.getAttribute('data-m') === 'TRANSFER' ? 'TRANSFER' : 'CARD';
        if (!ag.checked) { ag.focus(); tip(el, '결제 내용을 확인하고 동의에 체크해 주세요'); return; }
        leave(function(back){
          ls(PEND, JSON.stringify({ no: o.no, oid: o.oid, item: o.item, amount: n, goods: o.goods, at: Date.now() }));
          var to = location.origin + location.pathname + '?';
          toss(function(){
            try{
              window.TossPayments(CK).payment({ customerKey: 'LFC-' + o.oid.slice(-12) }).requestPayment(Object.assign({
                method: M, amount: { currency: 'KRW', value: n }, orderId: o.oid,
                orderName: (/^사랑흐름/.test(o.goods || '') ? '' : '사랑흐름 ') + (o.goods || ''), successUrl: to + 'bpay=1', failUrl: to + 'bpay=0'
              }, M === 'CARD' ? { card: { useEscrow: false, flowMode: 'DEFAULT' } } : { transfer: { cashReceipt: { type: '소득공제' }, useEscrow: false } }))['catch'](function(){ back(); });
            }catch(e){ back(); tip(el, '결제 창을 열지 못했어요'); }
          }, function(){ back(); tip(el, '결제 창을 불러오지 못했어요'); });
        });
      }; });
      cb(true);
    });
  }

  /* 우리 서버에 「결제 끝」 — 서버가 결제 서버에 다시 물어 정함 */
  function paid(pend, o, cb){
    rec(o.rec, { action: 'recCardPaid', ck: o.ck, no: pend.no }, function(d){
      if (d && d.status === 'ok') { ls(PEND, ''); return cb({ state: 'paid', no: pend.no, goods: pend.goods }); }
      pend.confirmed = true; ls(PEND, JSON.stringify(pend));
      cb({ state: 'wait', no: pend.no, msg: (d && d.msg) || LATE });
    });
  }
  function confirm(pend, o, cb){
    jsonp(PAY, { action: 'tossConfirm', paymentKey: pend.pk, orderId: pend.oid, amount: pend.am, ag: AG, way: way(), org: org() }, function(r){
      if (!r) { return cb({ state: 'wait', no: pend.no, msg: LATE }); }
      if (r.status !== 'ok') { ls(PEND, ''); return cb({ state: 'fail', no: pend.no, msg: r.msg || '결제가 끝나지 않았어요. 돈은 나가지 않았어요.' }); }
      pend.confirmed = true; ls(PEND, JSON.stringify(pend));
      paid(pend, o, cb);
    });
  }
  /* 토스에서 돌아왔을 때 · 지난번에 못 끝낸 것 이어서 */
  function resume(o, cb){
    var q = new URLSearchParams(location.search), c = q.get('bpay'), pend = null;
    try{ pend = JSON.parse(ls(PEND) || 'null'); }catch(e){ pend = null; }
    if (!c) {
      if (!pendGet()) { return; }
      if (pend.confirmed && o.ck) { ASK = 1; return paid(pend, o, settle(cb)); }
      if (pend.pk) { ASK = 1; return confirm(pend, o, settle(cb)); }
      return;
    }
    try{ history.replaceState(null, '', location.pathname); }catch(e){}
    if (c !== '1') { if (pend) { ls(PEND, ''); } return cb({ state: 'fail', msg: '결제가 끝나지 않았어요. 돈은 나가지 않았어요.' }); }
    if (!pend) { return cb({ state: 'fail', msg: '결제 정보를 찾지 못했어요. 카드에서 돈이 나갔다면 카카오톡으로 알려 주세요.' }); }
    if ((q.get('orderId') || '') !== pend.oid) { return cb({ state: 'fail', msg: '결제 정보가 맞지 않아요. 카카오톡으로 알려 주세요.' }); }
    pend.pk = q.get('paymentKey') || ''; pend.am = Number(q.get('amount') || 0); ls(PEND, JSON.stringify(pend));
    ASK = 1; confirm(pend, o, settle(cb));
  }

  window.UriPay = { render: render, resume: resume, prices: prices, pend: pendGet };
})();
