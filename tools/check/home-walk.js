/* ★ 현재 버전 ▶ tools/check/home-walk.js · v0.1 · 270101 · 1번 우리창 · 모바일 홈 걷기 [대표 1/1 17:40 「ok」 · 18:51 · 총괄-0101-01 공정표 17번]
   모바일 홈을 받은 손님처럼 열고 눌러 봄. 통과와 틀림은 프로그램이 정함
   막는 것: ① 홈이 빈 화면 ② 정하신 차례가 어긋남: 이름 › 대표 상품 › 접힌 칸 › 저장과 공유(대표 12/14) ③ 접힌 칸이 둘 함께 열림 · 뒤로나 홈으로 안 닫힘(12/10 · 12/14 17:52) ④ 아래 단추가 숨거나 덮임 · 글자가 붙음 · 홈이 가운데가 아님 · 내비와 지도가 함께 있음(12/14 17:09 · 17:37) ⑤ 전화와 문자 번호가 틀림 ⑥ 메뉴에 안 쓰는 상품이 나옴(12/30 17:11) ⑦ 저장을 눌러도 아무 일이 없거나 번호가 빠짐 ⑧ 공유가 이 홈의 주소가 아님 ⑨ 같은 사진을 두 번 씀(12/14 15:31) ⑩ 언어를 바꿔도 안 바뀜 ⑪ 갈 곳 없는 링크 ⑫ 옆으로 넘침과 화면 오류 ⑬ 사랑흐름 서비스 줄이 처음부터 펼쳐짐(12/18)
   돌리기: LF_REPO=<loveflow 폴더> node tools/check/home-walk.js · 「틀림 0」이어야 함 · 서버는 가짜 답 · 바깥으로는 안 나감
   못 보는 것: 실제 휴대폰 · 실제 카카오톡 · 실제 서버 · 만들기와 수정 화면(로그인 뒤)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { run, t, KA, ROOT } = require('./lib.js'), fs = require('fs'), path = require('path');
const U = 'https://uriyagi.kr', IMG = n => U + '/card/C-1003/p/' + n + '.jpg';
const BASE = { status: 'ok', grade: '홈', kind: '주문 제작', state: '열림', name: '한나래', co: '꽃담 플라워', title: '대표', front: '', back: '', face: '', cover: IMG('cover'), st: '010-1111-2222', mobile: '010-1111-2222', tel: '031-333-4444', mail: 'hello@example.com', web: 'https://example.com/', addr: '경기도 파주시 꽃길 1', intro: '꽃다발과 화분을 만듭니다', links: [], i18n: { en: { co: 'Kkotdam Flower', addr: '1 Kkot-gil, Paju-si' }, zh: { co: 'Kkotdam Flower', addr: '1 Kkot-gil, Paju-si' } } };
const PG = { home: 1, tag: '오늘 마음을 꽃으로', hours: '오전 10시 ~ 오후 7시', about: '주문 뒤에 꽃을 고릅니다', items: [{ t: '꽃다발', d: '계절 꽃', img: IMG('set1') }, { t: '화분', d: '관엽 식물', img: IMG('set2') }], pics: [IMG('g1'), IMG('g2'), IMG('g3')], faq: [{ q: '배달이 되나요?', a: '네, 파주 안에서 됩니다' }], sns: { insta: 'https://www.instagram.com/example' } };
const HOMES = {
  'C-9911': { ...BASE, no: 'C-9911', pg: { ...PG, book: 'https://booking.example.com/', room: 'C-0031', rm: 1 } },   /* 예약 · 이야기방을 이은 홈 */
  'C-9912': { ...BASE, no: 'C-9912', pg: { ...PG, kakao: 'https://pf.kakao.com/_example/chat' } },   /* 카톡 문의 · 이야기방 없음 */
  'C-9913': { ...BASE, no: 'C-9913', grade: '국민', pg: {} }, 'C-9914': { status: 'err', reason: 'OFF', msg: '' } };
const NEWS = [4, 5].map(i => ({ id: 'R-' + i, title: '새로 들어온 꽃 ' + i, when: '2027-01-0' + i, imgs: ['s/C-0031/R-00000' + i + '.jpg'] }));
const jpg = n => ({ contentType: 'image/jpeg', body: fs.readFileSync(path.join(ROOT, 'card/C-1003/p/' + n)) });
async function wire(c) {
  await c.addInitScript(() => { window.__sh = []; Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__sh.push(d); return Promise.resolve(); } }); });
  await c.route(/kr\.object\.ncloudstorage\.com/, r => r.fulfill(jpg('fry.jpg')));
  await c.route(/script\.google(usercontent)?\.com/, r => { const q = r.request(), u = new URL(q.url()); let a = Object.fromEntries(u.searchParams); try { Object.assign(a, JSON.parse(q.postData() || '{}')); } catch (e) {}
    const d = a.action === 'recCardGet' ? HOMES[a.no] || (/^C-10/.test(a.no) ? { ...BASE, no: a.no, pg: {} } : { status: 'err', reason: 'NONE' }) : a.action === 'recSeoRoom' ? { status: 'ok', items: NEWS } : { status: 'ok' };
    const s = JSON.stringify(d), cb = a.callback || a.cb; return r.fulfill({ contentType: (cb ? 'text/javascript' : 'application/json') + '; charset=utf-8', headers: { 'access-control-allow-origin': '*' }, body: cb ? cb + '(' + s + ')' : s }); });
}
const say = p => p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
const openN = p => p.evaluate(() => document.querySelectorAll('.lff.on').length);
const wide = p => p.evaluate(() => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth));
/* 차례: 이름 › 대표 상품 › 접힌 칸 › 저장과 공유 */
const order = p => p.evaluate(() => { const y = e => e.getBoundingClientRect().top + scrollY, h = document.querySelector('.h2x h1'), b = document.querySelector('.h2x .best'), f = [...document.querySelectorAll('.h2x .lff')], s = document.getElementById('hmSave'), g = document.getElementById('hmShare'); if (!h || !f.length || !s || !g) return [false, '빠진 것이 있음']; const L = [h, b, ...f, s].filter(Boolean).map(y); return [L.every((v, i) => !i || v > L[i - 1]) && Math.abs(y(s) - y(g)) < 4, '접힌 칸 ' + f.length]; });
/* 아래 단추(그림 속 글자는 아이콘이라 안 셈): 보이고 가운데를 눌렀을 때 그 단추가 눌리는지 */
const dock = p => p.evaluate(() => [...document.querySelectorAll('.h2x .dock a')].map(e => { const b = e.getBoundingClientRect(), h = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { n: e.getAttribute('aria-label') || '', u: e.getAttribute('href') || '', tx: [...e.childNodes].filter(x => x.nodeName.toLowerCase() !== 'svg').map(x => x.textContent).join('').trim(), ok: e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && b.height >= 40 && b.width > 30 && !!h && (e === h || e.contains(h)) }; }));
/* 같은 사진 두 번: 그림 주소와 배경 그림 */
const twice = p => p.evaluate(() => { const n = {}, d = []; for (const e of document.querySelectorAll('.h2x img,.h2x .sg')) { let u = e.tagName === 'IMG' ? e.getAttribute('src') : (/url\("?([^")]+)/.exec(getComputedStyle(e).backgroundImage) || [])[1]; if (!u) continue; u = new URL(u, location.href).pathname; if (n[u]) d.push(u.split('/').pop()); n[u] = 1; } return d; });
/* 갈 곳 없는 링크(홈 단추 · 저장 · 공유는 눌러서 따로 봄) */
const dead = p => p.evaluate(() => [...document.querySelectorAll('.h2x a')].filter(a => !/^hm(Home|Save|Share)$/.test(a.id) && !/^(https?:|tel:|sms:|mailto:|\/)/.test(a.getAttribute('href') || '')).map(a => a.innerText.trim() || a.getAttribute('aria-label')));
async function folds(p, N) {
  const B = p.locator('.h2x .lff>button'), n = await B.count(), bad = []; t(N + ' · 접힌 칸은 모두 닫힌 채 시작', n > 0 && !(await openN(p)), n + '칸');
  for (let i = 0; i < n; i++) { const nm = (await B.nth(i).innerText()).split('\n')[0]; await B.nth(i).click({ timeout: 4000 }).catch(() => bad.push(nm + ' 안 눌림')); await p.waitForTimeout(450); const s = await p.evaluate(i => { const f = document.querySelectorAll('.h2x .lff')[i], x = f.querySelector('[data-fold]'); return [document.querySelectorAll('.lff.on').length, f.classList.contains('on'), !!x && x.checkVisibility() && x.getBoundingClientRect().height > 20]; }, i); if (s[0] !== 1 || !s[1] || !s[2]) bad.push(nm + ' ' + s.join('/')); }
  t(N + ' · 칸을 누르면 그 칸만 열림', !bad.length, bad.join(' · '));
  const at = p.url(); await p.goBack({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(500); t(N + ' · 뒤로를 누르면 칸만 닫힘', !(await openN(p)) && p.url() === at);
  await B.first().click().catch(() => {}); await p.waitForTimeout(450); const was = await openN(p); await p.locator('#hmHome').click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1200); t(N + ' · 홈 단추는 칸을 닫고 맨 위로', was === 1 && !(await openN(p)) && (await p.evaluate(() => scrollY)) < 5);
}
async function save(p, went, no, ua) {
  let file = null; p.on('download', d => { file = d; }); const w = went.length; if (!(await p.locator('#hmSave').click({ timeout: 4000 }).then(() => 1, () => 0))) return [false, '버튼이 안 눌림'];
  for (let i = 0; i < 25 && !file && went.length === w; i++) await p.waitForTimeout(200);
  if (file) { const v = fs.readFileSync(await file.path(), 'utf8'), d = v.replace(/\D/g, ''); return [!ua && /^BEGIN:VCARD/.test(v) && v.includes('꽃담 플라워') && d.includes('01011112222') && d.includes('0313334444'), '파일 ' + file.suggestedFilename()]; }
  if (went.length === w) return [false, '눌러도 아무 일이 없음'];
  const u = went[w], a = u.startsWith('kakaotalk:') ? new URL(u).searchParams.get('url') || '' : u.replace(/^intent:/, 'https:').split('#')[0];
  return [!!ua && (ua === KA.안드로이드 ? /^intent:/ : /^kakaotalk:\/\/web\/openExternal/).test(u) && new RegExp('action=recCardVcf&no=' + no).test(a), u.split(':')[0]];
}
run(async open => {
  const WHO = [['보통 360', undefined, 360], ['카카오톡 안드로이드', KA.안드로이드, 390], ['카카오톡 아이폰', KA.아이폰, 390]];
  for (const [who, ua, w] of WHO) for (const no of ['C-9911', 'C-9912']) {
    const N = who + ' · ' + no, { p, c, went, err } = await open(ua, w); await wire(c); await p.goto(U + '/home/v/?c=' + no, { waitUntil: 'domcontentloaded' }); await p.waitForSelector('.h2x .lff>button', { timeout: 9000 }).catch(() => {}); await p.waitForTimeout(1500);
    t(N + ' · 홈이 열리고 이름이 보임', (await p.locator('.h2x h1').innerText().catch(() => '')) === '꽃담 플라워'); t(N + ' · 정하신 차례대로(이름 › 대표 상품 › 접힌 칸 › 저장과 공유)', ...(await order(p)));
    const D = await dock(p), nm = D.map(x => x.n), want = no === 'C-9911' ? '전화 문자 홈 내비 예약' : '전화 카톡 문의 홈 내비';
    t(N + ' · 아래 단추가 정한 차례이고 지도가 따로 없음', nm.join(' ') === want, nm.join(' ')); t(N + ' · 아래 단추가 모두 보이고 눌림', D.length > 0 && D.every(x => x.ok), D.filter(x => !x.ok).map(x => x.n).join(' ')); t(N + ' · 아래 단추에 글자가 없음', D.every(x => !x.tx));
    t(N + ' · 전화와 문자 번호가 같음', D.filter(x => /^(tel|sms):/.test(x.u)).length > 0 && D.filter(x => /^(tel|sms):/.test(x.u)).every(x => /^(tel|sms):01011112222$/.test(x.u))); t(N + ' · 내비에 주소가 들어 있음', D.some(x => x.n === '내비' && decodeURIComponent(x.u).includes('경기도 파주시 꽃길 1')));
    const d2 = await twice(p); t(N + ' · 같은 사진을 두 번 쓰지 않음', !d2.length, d2.join(' ')); const no2 = await dead(p); t(N + ' · 갈 곳 없는 링크 0', !no2.length, no2.join(' · '));
    await folds(p, N);
    await p.locator('.h2x .mn').click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(300); const M = await p.evaluate(() => [...document.querySelectorAll('.h2x .dd.on a')].filter(e => e.checkVisibility()).map(a => a.querySelector('b').innerText + '>' + a.getAttribute('href'))); const ok = no === 'C-9911' ? ['디지털 명함>' + U + '/card/C-9911/', '우리 이야기방>' + U + '/?c=C-0031'] : ['디지털 명함>' + U + '/card/C-9912/']; t(N + ' · 메뉴에는 이어진 상품만', M.join() === ok.join(), M.map(x => x.split('>')[0]).join(' · ')); await p.mouse.click(20, 400); await p.waitForTimeout(300);
    for (const [b, want] of [['English', 'Kkotdam Flower'], ['한국어', '꽃담 플라워']]) { await p.locator('.h2x button', { hasText: b }).first().click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(600); const h = await p.locator('.h2x h1').innerText().catch(() => ''); t(N + ' · ' + b + ' 를 누르면 그 말로 바뀜', h === want, h); }
    await p.locator('#hmShare').click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(300); const S = await p.evaluate(() => window.__sh.map(x => x.url)); t(N + ' · 공유하면 이 홈의 주소', S.length === 1 && S[0].includes('/home/v/') && S[0].includes(no), S[0]);
    t(N + ' · 사랑흐름 서비스 줄은 닫혀 있음', await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(e => /^사랑흐름 서비스/.test(e.innerText.trim())); return !!b && b.checkVisibility() && !/국민명함|모바일 홍보/.test(document.body.innerText.split('사랑흐름 서비스').pop()); }));
    t(N + ' · 옆으로 안 넘침', (await wide(p)) <= 1); t(N + ' · 저장을 누르면 이 홈의 연락처', ...(await save(p, went, no, ua))); t(N + ' · 화면 오류 0', !err.length, err[0]); await c.close();
  }
  for (const [nm, no, ok] of [['명함만 있는 번호', 'C-9913', async p => p.url().includes('/card/C-9913/')], ['닫힌 홈', 'C-9914', async p => /지금은 볼 수 없는/.test(await say(p))], ['없는 번호', 'C-9999', async p => /볼 수 없는|찾지 못했/.test(await say(p))], ['번호 없이', '', async p => /찾지 못했/.test(await say(p))]]) { const { p, c } = await open(undefined, 360); await wire(c); await p.goto(U + '/home/v/?c=' + no).catch(() => {}); await p.waitForTimeout(2500); t(nm + ' · 빈 화면이 아니라 알맞은 곳이나 안내', await ok(p), p.url().replace(U, '')); await c.close(); }
  for (const f of fs.readdirSync(path.join(ROOT, 'home/t/data')).filter(x => /\.json$/.test(x))) {   /* 견본 모두 */
    const d = f.replace('.json', ''), N = '견본 ' + d, { p, c, err } = await open(undefined, 360); await wire(c); await p.goto(U + '/home/t/?d=' + d); await p.waitForSelector('.h2x .lff>button', { timeout: 9000 }).catch(() => {}); await p.waitForTimeout(900); const D = await dock(p), d2 = await twice(p);
    t(N + ' · 차례와 아래 단추', (await order(p))[0] && D.length >= 3 && D.every(x => x.ok && !x.tx) && !D.some(x => x.n === '지도'), D.map(x => x.n).join(' ')); t(N + ' · 같은 사진을 두 번 쓰지 않음', !d2.length, d2.join(' ')); t(N + ' · 넘침 0 · 오류 0', (await wide(p)) <= 1 && !err.length, err[0]); await c.close();
  }
  { const { p, c, err } = await open(undefined, 360); await wire(c); await p.goto(U + '/home/hall/'); await p.waitForTimeout(2500); const n = () => p.evaluate(() => [...document.querySelectorAll('a[href*="/home/"]')].filter(e => e.checkVisibility() && e.querySelector('img') && /\/home\/(t\/\?d=|sample|C-)/.test(e.getAttribute('href'))).length), a = await n(); await p.locator('#more').click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(500); const b = await n(); t('견본 모음 · 처음 넷, 더 보기로 둘씩', a === 4 && b === 6, a + ' › ' + b); t('견본 모음 · 화면 오류 0', !err.length, err[0]); await c.close(); }
});
