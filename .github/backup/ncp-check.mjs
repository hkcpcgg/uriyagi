// 네이버 저장소 읽기 열쇠 확인 — 목록을 세기만 함 · 파일 이름과 열쇠는 절대 찍지 않음
import { createHmac, createHash } from 'node:crypto';
let K = (process.env.NCP_READ_KEY || '').trim(), S = (process.env.NCP_READ_SECRET || '').trim(), B = 'uriyagi-photo', H = 'kr.object.ncloudstorage.com', R = 'kr-standard';
if (!K || !S) { console.log('::error::열쇠 빈칸 — KEY ' + (K ? '있음' : '없음') + ' · SECRET ' + (S ? '있음' : '없음')); process.exit(1); }
const sha = x => createHash('sha256').update(x).digest('hex'), hm = (k, x) => createHmac('sha256', k).update(x).digest(), enc = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
async function get(path, q, extra = {}) {
  const t = new Date().toISOString().replace(/[-:]|\.\d{3}/g, ''), d = t.slice(0, 8), qs = Object.keys(q).sort().map(k => enc(k) + '=' + enc(q[k])).join('&'), e = sha('');
  const h = { host: H, 'x-amz-content-sha256': e, 'x-amz-date': t }, sh = Object.keys(h).sort().join(';');
  const cr = ['GET', path, qs, ...Object.keys(h).sort().map(k => k + ':' + h[k]), '', sh, e].join('\n'), sc = `${d}/${R}/s3/aws4_request`;
  const sig = createHmac('sha256', hm(hm(hm(hm('AWS4' + S, d), R), 's3'), 'aws4_request')).update(['AWS4-HMAC-SHA256', t, sc, sha(cr)].join('\n')).digest('hex');
  return fetch(`https://${H}${path}${qs ? '?' + qs : ''}`, { headers: { 'x-amz-content-sha256': e, 'x-amz-date': t, authorization: `AWS4-HMAC-SHA256 Credential=${K}/${sc}, SignedHeaders=${sh}, Signature=${sig}`, ...extra } });
}
// 짝 확인 — 값은 안 찍고 같은지 · 바뀌었는지 · 빈칸이 섞였는지만
if (K === S) { console.log('::error::두 칸에 같은 값이 들어 있음'); process.exit(1); }
const ok1 = (await get('/' + B, { 'list-type': '2', 'max-keys': '1' })).status;
if (ok1 !== 200) {
  [K, S] = [S, K]; const r2 = await get('/' + B, { 'list-type': '2', 'max-keys': '1' }), c2 = (/<Code>(\w+)/.exec(await r2.text()) || [])[1] || 'OK'; 
  const odd = v => /\s/.test(v) ? '빈칸 · 줄바꿈 섞임' : /[^A-Za-z0-9_+\/=-]/.test(v) ? '이상한 글자 섞임' : '글자 정상';
  console.log(`::notice::그대로 HTTP ${ok1} · 바꿔서 HTTP ${r2.status} ${c2} · KEY 칸 ${odd(S)} · SECRET 칸 ${odd(K)} · KEY 칸이 SECRET 칸보다 ${S.length === K.length ? '같은 길이' : S.length > K.length ? '김' : '짧음'}`);
  if (r2.status !== 200) { process.exit(1); } console.log('::warning::두 열쇠가 서로 바뀌어 들어 있음');
}
let tok = '', n = 0, sum = 0, first = '', tops = {};
do {
  const r = await get('/' + B, { 'list-type': '2', 'max-keys': '1000', ...(tok ? { 'continuation-token': tok } : {}) }), x = await r.text();
  if (!r.ok) { console.log(`::error::목록 못 읽음 HTTP ${r.status} ${(/<Code>(\w+)/.exec(x) || [])[1] || ''}`); process.exit(1); }
  for (const m of x.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) { const k = /<Key>([\s\S]*?)<\/Key>/.exec(m[1])[1], z = +/<Size>(\d+)/.exec(m[1])[1], p = k.includes('/') ? k.split('/')[0].slice(0, 12) : '(맨 위)'; first ||= z ? k : ''; n++; sum += z; (tops[p] ||= [0, 0])[0]++; tops[p][1] += z; }
  tok = /<IsTruncated>true/.test(x) ? (/<NextContinuationToken>([\s\S]*?)</.exec(x) || [])[1] || '' : '';
} while (tok);
const mb = z => (z / 1048576).toFixed(1) + 'MB';
let rd = '파일 없음'; if (first && !/&/.test(first)) { const r = await get('/' + B + '/' + first.split('/').map(enc).join('/'), {}, { range: 'bytes=0-0' }); rd = 'HTTP ' + r.status; await r.arrayBuffer(); }
console.log(`::notice::네이버 읽기 열쇠 OK · 파일 ${n}개 · ${mb(sum)} · 한 파일 읽기 ${rd} · 폴더 ${Object.entries(tops).length}곳: ${Object.entries(tops).sort((a, b) => b[1][1] - a[1][1]).slice(0, 12).map(([p, v]) => `${p} ${v[0]}개 ${mb(v[1])}`).join(' / ')}`);
