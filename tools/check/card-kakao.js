/* ★ 현재 버전 ▶ tools/check/card-kakao.js · v0.1 · 261229 · 0번 총괄창 · 명함과 모바일 홈을 카카오톡 이름으로 열어 봄 · 이미 겪은 실수 셋
   ① 카카오톡 안에서 「연락처 저장」을 눌러도 아무 일이 없던 것(우리-1229-01 ②) ② 링크 복사가 막히면 조용히 넘어가던 것(③) ③ 받는 분마다의 「열람 · 미열람」(대표 12/28 21:42 「빼버려」)
   돌리기: node tools/check/card-kakao.js · 「틀림 0」이어야 함 · 서버와 바깥으로는 안 나감
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
const { run, t, KA, ROOT } = require('./lib.js'), fs = require('fs'), path = require('path');
run(async open => {
  for (const [nm, ua] of Object.entries(KA)) for (const no of ['C-1001', 'C-1003']) {
    const { p, c, went, err } = await open(ua);
    await p.goto(`https://uriyagi.kr/card/${no}/?env=0`); await p.waitForTimeout(1800);
    t(`${nm} · ${no} · 화면이 열림`, (await p.evaluate(() => document.body.innerText.length)) > 100); t(`${nm} · ${no} · 화면 오류 0`, !err.length, err[0] || 0);
    went.length = 0; await p.evaluate(() => { const k = document.getElementById('lfKkOut'); if (k) k.remove(); const s = document.getElementById('save'); if (s) s.click(); }); await p.waitForTimeout(700);
    t(`${nm} · ${no} · 연락처 저장을 누르면 휴대폰 기본 앱으로 넘김`, went.some(u => /^intent:\/\/|^kakaotalk:\/\/web\/openExternal/.test(u)), went[0] || '아무 일 없음'); await c.close();
  }
  for (const f of ['card/bar.js', 'card/pkg.js']) {   /* 복사가 막힌 자리 */
    const { p, c } = await open(KA.안드로이드); let asked = ''; p.on('dialog', d => { asked = d.defaultValue(); d.dismiss(); });
    await p.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('막힘')) }, configurable: true }); document.execCommand = () => false; });
    await p.goto('https://uriyagi.kr/terms/').catch(() => {}); await p.addScriptTag({ url: 'https://uriyagi.kr/' + f });
    await p.evaluate(() => { navigator.clipboard.writeText('https://uriyagi.kr/card/C-1001/').catch(() => {}); }); await p.waitForTimeout(500);
    t(`링크 복사가 막히면 주소 칸을 보임 · ${f}`, asked === 'https://uriyagi.kr/card/C-1001/', asked || '조용히 넘어감'); await c.close();
  }
  const hit = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (!/^(\.git|node_modules|tools|\.github)$/.test(e.name)) walk(f); } else if (/\.(html|js)$/.test(e.name)) { const s = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, ''); if (/미열람/.test(s)) hit.push(path.relative(ROOT, f)); } } })(ROOT);
  t('손님 화면 파일에 「미열람」이 없음', !hit.length, hit[0] || 0);
});
