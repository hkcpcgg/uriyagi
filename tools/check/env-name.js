/* ★ 현재 버전 ▶ tools/check/env-name.js · v0.1 · 261229 · 0번 총괄창 · 봉투 글 시험(이미 겪은 실수: 서명만 한 카드가 「사랑흐름 님이 보낸 카드」로 도착 · 대표 12/28 21:40)
   돌리기: node tools/check/env-name.js · 「틀림 0」이어야 함 · 인터넷에 안 나감(저장소 파일만 · loveflow 부품은 LF_REPO 가 있으면 그것, 없으면 실제 사이트에서 읽기만)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
const { run, t, KA } = require('./lib.js');
run(async open => {
  const { p, err } = await open(KA.안드로이드);
  await p.goto('https://uriyagi.kr/404.html').catch(() => {}); await p.setContent('<div id="h"></div>');
  await p.addScriptTag({ url: 'https://uriyagi.kr/card/env.js' });
  const see = async (fn, c) => p.evaluate(([fn, c]) => new Promise(ok => { document.querySelectorAll('body > *').forEach(e => { if (e.id !== 'h') e.remove(); }); const h = document.getElementById('h'); h.innerHTML = ''; if (fn === 'inline') CardEnv.inline(h, c, { still: 1 }); else CardEnv.cover(c); setTimeout(() => ok(document.body.innerText.replace(/\s+/g, ' ')), 2500); }), [fn, c]);
  const a = await see('cover', { nn: 1, rcv: '어머니', kind: 'card', what: '카드' });
  t('이름 없이 서명만 한 카드 · 「사랑흐름 님이」가 안 나옴', !/사랑흐름\s*님이/.test(a), a);
  t('이름 없이 서명만 한 카드 · 「도착했어요」로 나옴', /도착했어요/.test(a));
  const b = await see('cover', { name: '김민지', rcv: '어머니', kind: 'card', what: '카드' });
  t('이름 있는 카드 · 보내는 분 이름이 나옴', /김민지/.test(b), b);
  const c = await see('inline', { name: '김민지', rcv: '어머니' });
  t('화면 안 봉투 · 받는 분과 보내는 분이 나옴', /어머니께/.test(c) && /김민지 드림/.test(c), c);
  t('화면 오류 0', !err.length, err[0] || 0);
});
