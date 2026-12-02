/* 사랑흐름 우리 이야기 · sw.js · v7 · 261203 · ★v7 늘 새것 먼저 — 남겨 둔 옛 화면을 먼저 보여 주던 것(v2~v6)을 「서버 먼저 · 4초 넘게 걸릴 때만 남겨 둔 것」으로 바꿈 · 대표님 폰에서 「올렸는데 반영 안 됨」의 한 까닭(보고서 261202_2355) · 총괄
   (이전) v6 · 261123 · ★v6 카카오가 state=card 로 돌려보낸 첫 화면은 남겨 둔 것을 쓰지 않음(디지털 명함 만들기) · (이전) v5 · 261114 · ★v5 674 사진첩 · 캡처 「공유」 → 「우리 이야기」 — 공유로 받은 사진(POST /rec/?share=1 · media)을 이 기기 담음칸 lf-rec-share 에 잠깐 담고 /rec/?share=1 로 넘김(화면이 꺼내 새 게시물로 · 서버는 그대로)
   (이전) v4 · 261114 · ★v4 남겨 둔 화면이 없을 때(처음 · 지운 뒤) 휴대폰 신호가 잠깐 끊기면 실패를 그대로 넘겨 「사이트에 연결할 수 없음 · ERR_FAILED」가 뜨던 것 → 1.5초 뒤 한 번 더 받고, 그래도 안 되면 「연결이 잠시 고르지 않습니다」(3초마다 다시 엶)
   (이전) v3 · 261015 · [대표 OK 261015 22:35 · 375 · 화면 rec v62 와 짝]
   다시 오는 분은 화면 파일(우리 이야기 화면 · 설정 · 꾸밈)을 이 기기에 남겨 둔 것으로 바로 열고, 뒤에서 새것을 받아 둠.
   ★v3 받아 온 우리 이야기 화면(/rec/)이 남겨 둔 것과 다르면 열린 화면에 「새 화면」을 알림 → 화면이 첫 화면 · 광장에서 한 번 바꿔 엶.
   서버(구글) 요청 · 사진 · 다른 페이지는 가로채지 않음. 처음 오는 분은 지금과 같음.
   (이전) v2 · 261012 — 남겨 둔 것으로 먼저 열기(335) · 새것은 다음에 열 때. v1 · 261011 — 바탕화면 두기(309) */
var OFF = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>우리 이야기 · 사랑흐름</title>' +
  '<style>body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;background:#FFFBF4;color:#1F3A5F;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center}' +
  'b{display:block;font-size:20px;margin-bottom:8px}p{color:#666;font-size:15px;margin:0 0 18px}button{border:0;border-radius:12px;background:#1F3A5F;color:#fff;font-size:16px;padding:12px 26px}</style></head>' +
  '<body><div><b>연결이 잠시 고르지 않습니다</b><p>곧 다시 엽니다</p><button onclick="location.reload()">다시 열기</button></div>' +
  '<script>setTimeout(function(){location.reload()},3000)</script></body></html>';
function offPage() { return new Response(OFF, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }); }
var SHELL = 'lf-rec-shell-v2';   /* 이름은 그대로 — 바꾸면 남겨 둔 것을 지워 처음 오는 분처럼 느려짐 */
function isShell(u) {
  if (u.origin !== self.location.origin) { return false; }
  if (u.pathname === '/' || u.pathname === '/index.html') { return true; }
  return /^\/lf\/(config|flow|frame)\.js$/.test(u.pathname);
}
function keyOf(u) { return (u.pathname === '/' || u.pathname === '/index.html') ? '/' : u.pathname + u.search; }
function tell() {
  return self.clients.matchAll({ type: 'window' }).then(function (cs) { cs.forEach(function (c) { try { c.postMessage({ t: 'lf-new' }); } catch (x) { } }); });
}
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^lf-rec-shell-/.test(k) && k !== SHELL; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
var SHARE = 'lf-rec-share';
function shareIn(r) {
  return r.formData().then(function (fd) {
    var fs = fd.getAll('media').filter(function (f) { return f && f.size && /^image\//.test(f.type || 'image/'); });
    return caches.delete(SHARE).then(function () { return caches.open(SHARE); }).then(function (c) {
      return Promise.all(fs.slice(0, 60).map(function (f, i) { return c.put('/__share/' + i, new Response(f, { headers: { 'Content-Type': f.type || 'image/jpeg', 'X-Name': encodeURIComponent(f.name || ('photo' + i + '.jpg')) } })); }));
    }).then(function () { return Response.redirect('/?share=1&n=' + fs.length, 303); });
  }).catch(function () { return Response.redirect('/?share=1&n=0', 303); });
}
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method === 'POST') { try { var pu = new URL(r.url); if (pu.origin === self.location.origin && pu.pathname === '/' && pu.searchParams.get('share') === '1') { e.respondWith(shareIn(r)); } } catch (x) { } return; }   /* ★v5 674 */
  if (r.method !== 'GET') { return; }
  var u; try { u = new URL(r.url); } catch (x) { return; }
  if (!isShell(u)) { return; }
  if (u.searchParams.get('state') === 'card') { return; }   /* ★v6 디지털 명함 카카오 돌아옴은 늘 새 화면(남겨 둔 옛 화면이 받으면 길을 모름) */
  var k = keyOf(u), page = (k === '/');
  /* ★v7 늘 새것 먼저(총괄 · 대표 OK 12월 3일 00시 23분 · 보고서 261202_2355 해결 2번) — 서버에서 먼저 받음(바뀐 것이 없으면 짧은 확인만 · 304)
     · 4초 안에 안 오면(신호 약함) 남겨 둔 것을 보여 주고 새것은 뒤에서 받아 둠 · 서버가 안 되면 남겨 둔 것 · 그것도 없으면 한 번 더 받고 「연결이 잠시 고르지 않습니다」 */
  e.respondWith(caches.open(SHELL).then(function (c) {
    return c.match(k).then(function (hit) {
      var net = fetch(r.mode === 'navigate' ? '/' : r, { cache: 'no-cache' }).then(function (res) {
        if (res && res.ok && res.type === 'basic') { c.put(k, res.clone()); }
        return res;
      });
      if (hit) {
        var slow = new Promise(function (ok) { setTimeout(function () { ok(null); }, 4000); });
        return Promise.race([net.catch(function () { return null; }), slow]).then(function (res) {
          if (res && res.ok) { return res; }
          e.waitUntil(net.catch(function () {}));
          return hit;
        });
      }
      if (r.mode !== 'navigate') { return net; }
      return net.catch(function () { return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return fetch('/' + u.search, { cache: 'no-cache' }); }).catch(offPage); });   /* ★v4 */
    });
  }));
});
