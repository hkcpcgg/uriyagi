/* ★ 현재 버전 ▶ tools/check/card-walk.js · v0.4 · 270101 · ★v0.4 「얼굴」 말과 로그인 안내(지적 249번) · 소개 마지막 장 버튼(전수-28) · (이전) v0.3 · ★v0.3 [1번 우리창 · 대표 1/1 18:05 지적 245번 · 총괄-0101-13 ③ · 18:51 「ok」] 「저장 버튼이 첫 화면 안」을 「정하신 차례대로인가」로 바꿈 · 업종 디자인 명함과 견본도 봄 · (이전) ★v0.2 [1번 우리창 · 마케-0101-07 ⑤ ⑥ · 대표 1/1 17:40 「ok」] 저장 버튼을 실제로 눌러 그 명함의 연락처로 가는지 · 전화와 문자는 눈에 보이고 눌리는 것만 셈 · (이전) v0.1 · 1번 우리창 · 명함 걷기 [총괄-0101-01 공정표 17번 · 대표 12/31 23:59 「시스템으로 막을 수 있는 거 최대한 다 막아서」]
   명함을 받은 분처럼 봉투를 열고 버튼을 눌러 봄. 통과와 틀림은 프로그램이 정함
   막는 것: ① 받는 분 앞에서 명함이 안 열림(12/18 ~ 20) ② 다시 열 때 봉투가 또 뜸(12/30 22:33) ③ 정하신 차례가 어긋남: 이름 › 소개하는 칸 › 연락처 › 저장과 보내기(대표 12/2 18:47 · 19:17). 종이 명함 그대로인 무료 명함은 명함 › 아이콘 › 저장 › 뒷면(대표 11/25 19:15) ④ 전화와 문자 번호가 틀림 ⑤ 같은 이름의 버튼이 다른 화면으로 감(지적 234) ⑥ 봉인이 이름을 가림 ⑦ 옆으로 넘침과 화면 오류 ⑧ 저장 버튼을 눌러도 아무 일이 없거나 다른 명함이 저장됨 ⑨ 전화와 문자 버튼이 숨거나 덮임(1/1 10:07) ⑩ 저장된 연락처에 번호가 빠짐(1/1 17:50 무료 명함에서 찾음)
   돌리기: node tools/check/card-walk.js · 「틀림 0」이어야 함 · 서버는 가짜 답 · 바깥으로는 안 나감(사랑흐름 부품은 LF_REPO 폴더, 없으면 실제 사이트에서 읽기만)
   못 보는 것: 실제 휴대폰 · 실제 카카오톡 · 실제 서버
   새 흠이 나오면: 고치기 앞에 여기에 한 줄을 더해 「틀림」을 먼저 봄 › 고친 뒤 「통과」
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { run, t, KA, ROOT } = require('./lib.js'), fs = require('fs'), path = require('path');
const U = 'https://uriyagi.kr', GK = 'a1b2c3d4' + 'e5f6'.repeat(6);
const BASE = { status: 'ok', kind: '주문 제작', name: '한나래', co: '꽃담 플라워', title: '대표', to: '한나래', front: U + '/og-image.png', back: '', face: '', cover: '', th: 'dk', st: '010-0000-0000', mobile: '010-0000-0000', tel: '031-000-0000', fax: '', mail: 'hello@example.com', web: '', addr: '경기도 파주시 꽃길 1', intro: '꽃다발과 화분을 만듭니다', links: [], i18n: {}, hanja: '', pk: {}, state: '열림', hall: 0 };
const CARDS = { 'C-9901': { ...BASE, no: 'C-9901', url: U + '/card/C-9901/', grade: '국민' }, 'C-9902': { ...BASE, no: 'C-9902', url: U + '/card/C-9902/', grade: '무료', kind: '무료' }, 'C-9903': { ...BASE, no: 'C-9903', url: U + '/card/C-9903/', grade: '국민', th: 't-florist-1' } };
const GIFT = { way: 'gift', paid: 1, state: '', hand: '1', pre: '' };   /* 아직 안 받은 선물 */
const html = f => ({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(path.join(ROOT, f)) });
async function wire(c) {   /* 가짜 서버 · 아직 안 지어진 명함 주소는 404.html 로 열림(실제와 같음) */
  await c.route(/^https:\/\/uriyagi\.kr\/(card\/C-99\d\d|g\/\d{4}\w*)\/?(\?|#|$)/, r => r.fulfill({ status: 404, ...html('404.html') }));
  await c.route(/script\.google(usercontent)?\.com/, r => { const q = r.request(), u = new URL(q.url()); let a = Object.fromEntries(u.searchParams); try { Object.assign(a, JSON.parse(q.postData() || '{}')); } catch (e) {}
    const no = String(a.no || a.c || '').replace(/^(?=\d)/, 'C-'); let d = { status: 'ok' };
    if (a.action === 'recGiftShort') d = { status: 'ok', url: U + '/card/gift/?c=C-9901&g=' + GK, g: GK, card: { ...CARDS['C-9901'], ...GIFT } };
    else if (/^recCard(Get|View|Open|Read)?$/.test(a.action || '')) d = CARDS[no] ? { ...CARDS[no], ...(a.g ? GIFT : {}) } : { status: 'err', reason: 'NONE' };
    const s = JSON.stringify(d), cb = a.callback || a.cb; return r.fulfill({ contentType: (cb ? 'text/javascript' : 'application/json') + '; charset=utf-8', headers: { 'access-control-allow-origin': '*' }, body: cb ? cb + '(' + s + ')' : s }); });
}
const see = (p, s) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.checkVisibility(); }, s);
const len = p => p.evaluate(() => { const e = document.getElementById('cenv'); return document.body.innerText.replace(e ? e.innerText : '', '').trim().length; });
const hideOut = p => p.evaluate(() => { const k = document.getElementById('lfKkOut'); if (k) k.remove(); });
/* 차례: 나를 소개하는 칸과 연락처가 모두 저장보다 위, 보내기와 공유는 저장과 같은 줄이거나 아래 */
const order = p => p.evaluate(() => { const top = e => Math.round(e.getBoundingClientRect().top + scrollY), vis = e => e.checkVisibility() && e.getBoundingClientRect().height > 4, txt = e => (e.innerText || '').replace(/\s+/g, ' ').trim();
  const sv = [...document.querySelectorAll('a,button')].find(e => vis(e) && /연락처에 저장/.test(txt(e))), nm = [...document.querySelectorAll('h1,.lk-nm,.lj-hd,[class*="lj-n"]')].find(vis); if (!sv || !nm) return [false, sv ? '이름을 못 찾음' : '저장을 못 찾음'];
  const me = [...document.querySelectorAll('.lk-sc,.lff,.sec,a.go')].filter(e => vis(e) && !e.contains(sv)), give = [...document.querySelectorAll('a,button')].filter(e => vis(e) && /^(내 명함도 드리기|내 명함 보내기|공유하기)/.test(txt(e))), y = top(sv);
  const over = me.filter(e => top(e) >= y), up = give.filter(e => top(e) < y - 4); return [me.length > 0 && top(nm) < y && !over.length && !up.length, over.length ? '저장 아래에 있음: ' + txt(over[0]).slice(0, 20) : up.length ? '저장 위에 있음: ' + txt(up[0]).slice(0, 20) : '소개하는 칸 ' + me.length + ' › 저장']; });
/* 전화와 문자: 눈에 보이고(숨김 · 투명 · 크기 0 아님) 가운데를 누르면 그 버튼이 눌리는 것만 */
const calls = p => p.evaluate(() => { const y = scrollY, a = [...document.querySelectorAll('a[href^="tel:"],a[href^="sms:"]')].filter(e => { if (!e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const b = e.getBoundingClientRect(), h = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return b.width > 9 && b.height > 9 && !!h && (e === h || e.contains(h)); }).map(e => e.getAttribute('href')); scrollTo({ top: y, behavior: 'instant' }); return a; });
/* 저장: 눌러서 파일이 내려받아지거나 주소가 움직여야 함. 간 곳이 이 명함의 연락처인지까지 봄 */
async function save(p, went, no, ua) {
  let file = null; p.on('download', d => { file = d; }); const w = went.length;
  const no1 = await p.locator('a:visible,button:visible', { hasText: '연락처에 저장' }).first().click({ timeout: 4000 }).then(() => '', () => '버튼이 안 눌림'); if (no1) return [false, no1];
  for (let i = 0; i < 25 && !file && went.length === w; i++) await p.waitForTimeout(200);
  if (file) { const v = fs.readFileSync(await file.path(), 'utf8'); return [!ua && /^BEGIN:VCARD/.test(v) && (file.url() + v).includes('/card/' + no + '/'), '파일 ' + file.suggestedFilename(), v.replace(/\D/g, '')]; }
  if (went.length === w) return [false, '눌러도 아무 일이 없음'];
  const u = went[w], a = u.startsWith('kakaotalk:') ? new URL(u).searchParams.get('url') || '' : u.replace(/^intent:/, 'https:').split('#')[0];
  const way = !ua ? /^https:/ : ua === KA.안드로이드 ? /^intent:/ : /^kakaotalk:\/\/web\/openExternal/;   /* 카카오톡 안에서는 밖의 브라우저로 넘김 */
  const mine = new RegExp('action=recCardVcf&no=' + no + '(&|$)|/card/' + no + '/[^/]+\\.vcf$' + (ua && no === 'C-9902' ? '|/card/' + no + '/$' : ''));   /* 무료 명함은 밖의 브라우저에서 명함을 다시 열어 저장 */
  return [way.test(u) && mine.test(a), u.split(':')[0] + ' ' + a.slice(-40)];
}
run(async open => {
  const WHO = [['보통 360', undefined, 360], ['카카오톡 안드로이드', KA.안드로이드, 390], ['카카오톡 아이폰', KA.아이폰, 390]];
  const LIST = [['C-1001', '황규찬'], ['C-1003', ''], ['C-1005', ''], ['C-9901', '한나래'], ['C-9902', '']];
  for (const [who, ua, w] of WHO) for (const [no, name] of LIST) {
    const N = who + ' · ' + no, { p, c, went, err } = await open(ua, w); await wire(c);
    await p.goto(U + '/card/' + no + '/', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#cenv', { timeout: 9000 }).catch(() => {}); await p.waitForTimeout(900); await hideOut(p);
    const has = await see(p, '#cenv'); t(N + ' · 처음 열면 봉투가 보임', has);
    if (has) {
      const hit = await p.evaluate(() => { const s = document.querySelector('#cenv .seal').getBoundingClientRect(); return [...document.querySelectorAll('#cenv .esT,#cenv .whom .wnm b')].filter(e => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()].some(b => b.width > 2 && b.left < s.right - 4 && b.right > s.left + 4 && b.top < s.bottom - 4 && b.bottom > s.top + 4); }).map(e => e.innerText); });
      t(N + ' · 봉인이 이름을 안 가림', !hit.length, hit[0]);
      const q = await p.locator('#cenv .env').boundingBox(); await p.touchscreen.tap(q.x + q.width / 2, q.y + q.height * .7); await p.waitForSelector('#cenv', { state: 'detached', timeout: 9000 }).catch(() => {});
      t(N + ' · 봉투를 누르면 열림', !(await see(p, '#cenv')));
    }
    await p.waitForTimeout(900); const n = await len(p), body = await p.evaluate(() => document.body.innerText);
    t(N + ' · 봉투 뒤에 명함이 보임', n > 80 && (no === 'C-9902' ? await p.evaluate(() => [...document.images].some(i => /og-image/.test(i.src) && i.naturalWidth > 100 && i.checkVisibility())) : !name || body.replace(/\s/g, '').includes(name)), n + '자');
    const S = await p.evaluate(() => { const a = [...document.querySelectorAll('button,a')].filter(e => /연락처\s*저장|휴대폰에 저장|저장/.test(e.innerText) && e.checkVisibility()); return a.length ? Math.round(Math.min(...a.map(e => e.getBoundingClientRect().bottom + scrollY))) : 0; });
    t(N + ' · 저장 버튼이 있음', S > 0); if (no === 'C-9902') t(N + ' · 저장 버튼이 첫 화면 안', S > 0 && S <= 800, S); else t(N + ' · 정하신 차례대로(소개 › 연락처 › 저장 › 보내기)', ...(await order(p)));
    const T = await calls(p); t(N + ' · 전화와 문자 버튼이 보이고 눌림', T.length > 0, T.length + '개');
    if (/^C-99/.test(no)) t(N + ' · 전화와 문자 번호가 명함과 같음', T.length > 0 && T.every(h => /^(tel|sms):(010-?0000-?0000|031-?000-?0000)/.test(h)), T.slice(0, 3).join(' '));
    t(N + ' · 옆으로 안 넘침', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 1);
    const tels = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href').replace(/\D/g, '')))]), [ok, got, num] = await save(p, went, no, ua); t(N + ' · 저장 버튼을 누르면 이 명함이 저장됨', ok, got);
    if (num) { const no2 = tels.filter(x => !num.includes(x)); t(N + ' · 저장된 연락처에 전화 버튼의 번호가 들어 있음', tels.length > 0 && !no2.length, no2.length ? '빠진 번호 ' + no2.join(' ') : ''); }   /* 서버가 짓는 파일은 가짜 서버라 못 봄 */
    t(N + ' · 화면 오류 0', !err.length, err[0]);
    await p.goto(U + '/card/' + no + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3200); t(N + ' · 다시 열면 봉투 없이 바로 명함', !(await see(p, '#cenv')) && (await len(p)) > 80);
    await c.close();
  }
  for (const [nm, u] of [['업종 디자인', '/card/C-9903/'], ['견본 카페', '/card/sample/k/cafe/'], ['견본 지역 리더', '/card/sample/k/leader/'], ['견본', '/card/sample/']]) { const { p, c, err } = await open(undefined, 360); await wire(c); await p.goto(U + u); await p.waitForTimeout(3000); await hideOut(p); if (await see(p, '#cenv')) await p.locator('#cenv button', { hasText: '바로 보기' }).click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1500); t(nm + ' · 정하신 차례대로(소개 › 연락처 › 저장 › 보내기)', ...(await order(p))); t(nm + ' · 화면 오류 0', !err.length, err[0]); await c.close(); }
  for (const [who, ua, w] of WHO) {   /* 선물로 받은 명함 · 12월 20일에 빈칸이 나오던 길 */
    const { p, c, err } = await open(ua, w); await wire(c); const ok = async nm => { await p.waitForTimeout(4500); await hideOut(p); if (await see(p, '#cenv')) { await p.locator('#cenv button', { hasText: '바로 보기' }).click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1500); }
      t(who + ' · 선물 명함 · ' + nm, await p.evaluate(() => { const e = document.getElementById('cd'); return !!e && e.innerHTML.length > 200 && e.checkVisibility(); }), new URL(p.url()).pathname); };
    await p.goto(U + '/card/gift/?c=C-9901&g=' + GK); await ok('받은 링크로 열림'); await p.goto(U + '/card/gift/?c=C-9901&g=' + GK); await ok('같은 휴대폰에서 다시 열림'); await p.goto(U + '/g/9901/?' + GK.slice(0, 8)); await ok('짧은 주소로 열림'); t(who + ' · 선물 명함 · 화면 오류 0', !err.length, err[0]); await c.close();
  }
  { const { p, c } = await open(undefined, 360); await wire(c); await p.goto(U + '/card/C-9999/'); await p.waitForTimeout(6000); const a = p.locator('a:visible', { hasText: '디지털 명함 만들기' }); t('없는 명함 · 빈 화면이 아니라 갈 곳이 있음', await a.count() > 0); await c.close(); }
  const D = {}, NAME = /(사랑흐름 국민명함|국민명함|내 명함|무료 디지털 명함|디지털 명함\(무료\)|디지털 명함|모바일 홈페이지|이야기방) ?만들기/;   /* 같은 이름 = 같은 화면 · card/C-번호 는 404.html 로 다시 지어지므로 뺌 */
  (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name), r = path.relative(ROOT, f); if (e.isDirectory()) { if (!/^(\.git|node_modules|tools|\.github|card\/C-\d+|g)$/.test(r)) walk(f); } else if (/\.(html|js)$/.test(e.name)) { const s = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, ''); for (const m of s.matchAll(/<a\b[^>]*?href=\\?["']([^"'\\#?]+)[^>]*>([\s\S]{0,160}?)<\/a>/g)) { const w = NAME.exec(m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')); if (w) { const u = m[1].replace(/^https?:\/\/(www\.)?uriyagi\.kr/, ''); ((D[w[0]] = D[w[0]] || {})[u] = D[w[0]][u] || []).push(r); } } } } })(ROOT);
  for (const k in D) { const u = Object.keys(D[k]); t('같은 이름은 같은 화면 · ' + k, u.length === 1, u.map(x => x + '(' + D[k][x][0] + ')').join(' ')); }
  { const bad = []; for (const d of ['card', 'home']) (function walk(x) { for (const n of fs.readdirSync(x)) { const q = path.join(x, n); if (/^C-\d+$/.test(n)) continue; if (fs.statSync(q).isDirectory()) { walk(q); continue; } if (!/\.(html|js)$/.test(n)) continue;
      const z = fs.readFileSync(q, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, ''), m = /얼굴(?= 사진| 또는| · (사업장|로고|배경))/.exec(z); if (m) bad.push(path.relative(ROOT, q) + ': ' + z.slice(m.index, m.index + 16)); } })(path.join(ROOT, d)); t('손님께 사진을 청할 때 「얼굴」이라고 안 씀 (지적 249번)', !bad.length, bad.join(' | ')); const g = fs.readFileSync(path.join(ROOT, 'card/guide/index.html'), 'utf8'); t('명함 사용법의 로그인 말이 소개 화면과 같음(맨 마지막에 한 번)', /카카오 로그인은 맨 마지막에 한 번/.test(g) && !/고른 다음에 카카오/.test(g)); }
  for (const w of [320, 360, 1280]) { const { p, c, err } = await open(undefined, w); await p.goto('https://uriyagi.kr/card/my/'); await p.waitForTimeout(2500); for (let i = 0; i < 3; i++) { await p.locator('.pgx').click({ timeout: 5000 }).catch(() => {}); await p.waitForTimeout(700); }
    const r = await p.evaluate(() => { const k = document.getElementById('mkLogin'), a = [...document.querySelectorAll('#lfIntro .pgs')].filter(g => g.checkVisibility()).map(g => [...g.querySelectorAll('a')].filter(x => /만들기$/.test(x.innerText.trim())))[0] || [], b = a.map(x => x.getBoundingClientRect()), q = k && k.getBoundingClientRect(); return { box: !!k && k.checkVisibility(), up: !!q && b.length > 1 && q.bottom <= b[0].top, even: !!q && b.length > 1 && b.every(x => Math.abs(x.left - q.left) < 2 && Math.abs(x.right - q.right) < 2), wide: document.documentElement.scrollWidth - innerWidth }; });
    t('명함 소개 마지막 장 폭 ' + w + ' · 로그인은 언제 하나요가 만들기 버튼 위 · 버튼 둘이 칸에 꽉 참', r.box && r.up && r.even && r.wide <= 1 && !err.length, JSON.stringify(r) + ' ' + (err[0] || '')); await c.close(); }
});
