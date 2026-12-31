/* ★ tools/check/lib.js · v0.1 · 261229 · 0번 총괄창 · 우리 이야기 상품 시험이 함께 쓰는 자리 · 저장소 파일로 uriyagi.kr 을 흉내 냄 · 서버와 바깥으로는 안 나감
   loveflow 부품(lf/ · card/pack.js 들)은 LF_REPO 폴더 › 없으면 실제 사이트에서 읽기만
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..'), LF = process.env.LF_REPO || '';
const TY = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', jpg: 'image/jpeg', png: 'image/png', json: 'application/json', svg: 'image/svg+xml' };
const KA = { 안드로이드: 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36 KAKAOTALK 10.5.0', 아이폰: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 KAKAOTALK 10.5.0' };
function file(root, p) { p = decodeURIComponent(p); if (p.endsWith('/')) p += 'index.html'; const f = path.join(root, p); return f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile() ? { status: 200, contentType: TY[f.split('.').pop()] || 'application/octet-stream', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } } : null; }
let n = 0, bad = 0;
exports.t = (nm, ok, got) => { n++; if (!ok) bad++; console.log((ok ? '통과 | ' : '✗ 틀림 | ') + nm + (got !== undefined ? ' | ' + String(got).slice(0, 90) : '')); };
exports.KA = KA; exports.ROOT = ROOT;
exports.run = async f => { const b = await chromium.launch(); try { await f(async (ua, w = 390) => {
  const c = await b.newContext({ viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true, ...(ua ? { userAgent: ua } : {}) }), went = [], err = [];
  await c.route('**/*', async r => { const u = new URL(r.request().url()); let x = null;
    if (u.hostname === 'uriyagi.kr') x = file(ROOT, u.pathname);
    else if (/(^|\.)loveflow\.ai\.kr$/.test(u.hostname) && LF) x = file(LF, u.pathname);
    else if (/(^|\.)loveflow\.ai\.kr$/.test(u.hostname)) return r.continue();
    else { return r.abort(); }
    return r.fulfill(x || { status: 404, body: '' }); });
  const p = await c.newPage(); p.on('pageerror', e => err.push(e.message)); p.on('request', q => { if (q.isNavigationRequest()) went.push(q.url()); });
  const cdp = await c.newCDPSession(p); await cdp.send('Page.enable'); cdp.on('Page.frameRequestedNavigation', e => went.push(e.url)); cdp.on('Page.frameScheduledNavigation', e => went.push(e.url));
  return { p, c, went, err }; }); } catch (e) { bad++; console.log('✗ 틀림 | 시험이 멈춤 | ' + e.message.split('\n')[0]); } finally { await b.close(); }
  console.log('본 것 ' + n + ' · 틀림 ' + bad); process.exit(bad ? 1 : 0); };
