/* 네이버 사진 묶기 — scripts/ncp-photos.mjs · v1.0 · 2026-12-15 · 우리 이야기 (소통 739 · 741 · 794번 · 대표 OK 12월 15일 15:57)
 * 무엇: 네이버 버킷 uriyagi-photo 를 읽기 열쇠로 내려받아 파일 하나(tar)로 묶음 → AI 협업 부품 scripts/drive-backup.mjs 가 운영 계정 드라이브에 올림
 *   all  = 전부 한 벌(매주 일요일) · 4벌 남김
 *   new  = 지난 일요일 0시(서울) 뒤로 새로 생기거나 바뀐 것만(날마다) · 7벌 남김
 *   되살리기 = 가장 새 「전부」를 풀고 그 위에 가장 새 「새것」을 풂
 * 손님이 지운 사진: 지운 뒤 뜨는 「전부」에는 없음 → 4주면 모든 벌에서 사라짐(741번 ② · 30일 안)
 * 공개 저장소라 파일 이름 · 열쇠 · 사진은 기록에 찍지 않음(수와 크기만) · 묶은 것을 GitHub 에 남기지 않음
 * 실행: node scripts/ncp-photos.mjs <all|new> <놓을 폴더> → 마지막 줄 「지문=…」 「수=…」 을 GITHUB_OUTPUT 에 */
import { createHash, createHmac } from 'node:crypto';
import { mkdir, writeFile, appendFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';

const BUCKET = 'uriyagi-photo', HOST = 'kr.object.ncloudstorage.com', REGION = 'kr-standard';
const KEY = (process.env.NCP_READ_KEY || '').trim(), SECRET = (process.env.NCP_READ_SECRET || '').trim();
const die = (m) => { console.log(`::error title=사진 백업::${m}`); process.exit(1); };
const sha = (x) => createHash('sha256').update(x).digest('hex'), mac = (k, x) => createHmac('sha256', k).update(x).digest();
const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

async function ask(path, q = {}) {
  const t = new Date().toISOString().replace(/[-:]|\.\d{3}/g, ''), d = t.slice(0, 8), empty = sha('');
  const qs = Object.keys(q).sort().map((k) => `${enc(k)}=${enc(q[k])}`).join('&');
  const h = { host: HOST, 'x-amz-content-sha256': empty, 'x-amz-date': t }, names = Object.keys(h).sort();
  const req = ['GET', path, qs, ...names.map((k) => `${k}:${h[k]}`), '', names.join(';'), empty].join('\n'), scope = `${d}/${REGION}/s3/aws4_request`;
  const k = mac(mac(mac(mac('AWS4' + SECRET, d), REGION), 's3'), 'aws4_request');
  const sig = createHmac('sha256', k).update(['AWS4-HMAC-SHA256', t, scope, sha(req)].join('\n')).digest('hex');
  return fetch(`https://${HOST}${path}${qs ? '?' + qs : ''}`, { headers: { 'x-amz-content-sha256': empty, 'x-amz-date': t, authorization: `AWS4-HMAC-SHA256 Credential=${KEY}/${scope}, SignedHeaders=${names.join(';')}, Signature=${sig}` } });
}
const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&amp;/g, '&');

export function parse(xml) {
  return [...xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)].map((m) => { const g = (n) => (new RegExp(`<${n}>([\\s\\S]*?)</${n}>`).exec(m[1]) || [])[1] || ''; return { key: plain(g('Key')), size: Number(g('Size')), at: g('LastModified'), tag: plain(g('ETag')).replace(/"/g, '') }; });
}
/** 지난 일요일 0시(서울) — 일요일이면 오늘 0시가 아니라 이레 전(그날 「전부」가 실패해도 빈틈이 없게) */
export function since(now = new Date()) {
  const s = new Date(now.getTime() + 9 * 3600e3), day = s.getUTCDay() || 7;
  return new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate() - day) - 9 * 3600e3);
}

async function main() {
  const [mode, out] = process.argv.slice(2);
  if (!['all', 'new'].includes(mode) || !out) { die('쓰는 법: all 또는 new · 폴더'); }
  if (!KEY || !SECRET) { die('네이버 읽기 열쇠가 없음'); }
  let list = [], token = '';
  do {
    const r = await ask(`/${BUCKET}`, { 'list-type': '2', 'max-keys': '1000', ...(token ? { 'continuation-token': token } : {}) }), x = await r.text();
    if (!r.ok) { die(`목록 HTTP ${r.status}`); }
    list.push(...parse(x)); token = /<IsTruncated>true/.test(x) ? plain((/<NextContinuationToken>([\s\S]*?)</.exec(x) || [])[1] || '') : '';
    if (/<IsTruncated>true/.test(x) && !token) { die('목록이 중간에 끊김'); }
  } while (token);
  const whole = list.length; if (!whole) { die('버킷이 비어 보임 — 올리지 않음'); }
  list = list.filter((f) => f.size > 0 && !f.key.endsWith('/'));
  if (mode === 'new') { const from = since(); list = list.filter((f) => new Date(f.at) >= from); }
  const root = resolve(out, 'photos'); await mkdir(root, { recursive: true });
  let i = 0, done = 0, bytes = 0; const bad = [];
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (i < list.length) {
      const f = list[i++], to = resolve(root, f.key); if (!to.startsWith(root + sep)) { bad.push(1); continue; }
      let ok = false;
      for (let n = 0; n < 3 && !ok; n++) {
        try { const r = await ask(`/${BUCKET}/` + f.key.split('/').map(enc).join('/')); const b = Buffer.from(await r.arrayBuffer()); if (r.ok && b.length === f.size) { await mkdir(dirname(to), { recursive: true }); await writeFile(to, b); ok = true; done++; bytes += b.length; } } catch { /* 다시 */ }
      }
      if (!ok) { bad.push(1); }
    }
  }));
  if (bad.length) { die(`못 받은 파일 ${bad.length}개(세 번씩 다시 해 봄) — 올리지 않음`); }
  const sig = sha(list.map((f) => `${f.key}\t${f.size}\t${f.tag}`).sort().join('\n'));
  if (list.length) { execFileSync('tar', ['-cf', resolve(out, 'photos.tar'), '-C', resolve(out), 'photos']); }
  const back = list.length ? execFileSync('tar', ['-tf', resolve(out, 'photos.tar')], { maxBuffer: 1e9 }).toString().split('\n').filter((x) => x && !x.endsWith('/')).length : 0;
  if (back !== list.length) { die(`묶은 수가 다름 ${back} / ${list.length}`); }
  console.log(`::notice title=사진 백업::${mode === 'all' ? '전부' : '새것'} · ${done}개 · ${(bytes / 1048576).toFixed(1)}MB · 버킷 전체 ${whole}개 · 묶은 뒤 다시 센 수 ${back}`);
  if (process.env.GITHUB_OUTPUT) { await appendFile(process.env.GITHUB_OUTPUT, `sig=${sig}\ncount=${list.length}\n`); }
}
if (import.meta.url === `file://${process.argv[1]}`) { main().catch((e) => die(String(e && e.message || e).slice(0, 120))); }
