#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/compose.py · v0.2 시험판 · 261227 · [0번 총괄창] 사람이 고친 것(main · 대표 OK)과 자동 작업이 만든 낱장(auto-pages 가지)을 내보내기 직전에 합침
#   까닭: main 을 잠가도 새 명함 미리보기 · 닫은 방 지우기가 멈추지 않게 · 자동 작업은 main 에 쓰지 않음(설계1호 1-4)
#   사용: compose.py <저장소 폴더> <main 판> <자동 판> <규칙 json> <내보낼 폴더> [history = 자동 판 가지의 지난 기록에서 앞 장을 찾음]     (어긋나면 1 로 끝나고 폴더를 만들지 않음 → 사이트는 앞 판 그대로)
#   막는 것: 규칙에 없는 자리 · 사람이 지은 파일 덮기 · 표시 줄 없는 화면 · 그림이 아닌 그림 · 너무 큰 파일 · 갑자기 너무 많이 줄어듦
#   붙드는 것: 처음 보는 명령(스크립트 · 창틀 · 보내는 칸 · 다른 곳으로 넘기기 · 그림 속 명령)이 든 장 → 그 한 장만 앞 장 그대로 두고 나머지는 나감 (v0.2 · 5운영-1227-07 · 모두 멈추면 대표 OK 받은 것까지 못 나가서)
#   안 보는 것: 밖으로 가는 링크 · 꾸밈(style) · 글 내용
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
import hashlib, html, io, json, os, re, shutil, subprocess, sys, tarfile

def git(repo, *a, inp=None): return subprocess.run(['git', '-C', repo, *a], input=inp, stdout=subprocess.PIPE, check=True).stdout
def tree(repo, ref):
    out = {}
    for ln in git(repo, 'ls-tree', '-r', '-z', ref).split(b'\0'):
        if ln:
            h, p = ln.split(b'\t', 1); mode, typ, sha = h.decode().split(); out[p.decode('utf-8')] = (mode, typ, sha)
    return out
def blobs(repo, shas):
    shas = sorted(set(shas)); raw = io.BytesIO(git(repo, 'cat-file', '--batch', inp=('\n'.join(shas) + '\n').encode())); d = {}
    for s in shas:
        h = raw.readline().split(); n = int(h[2]); d[s] = raw.read(n); raw.read(1)
    return d
NUM = lambda x: re.sub(r'(?<=/g/)\d{4,6}', 'N', re.sub(r'C-\d{1,6}', 'C-N', x))
H = lambda *x: hashlib.sha256(NUM('|'.join(x)).encode()).hexdigest()
ATTR = re.compile(r'[\t\n\f\r /]*(=?[^\t\n\f\r />=]+|=)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:"([^"]*)"|\'([^\']*)\'|([^\t\n\f\r >"\'][^\t\n\f\r >]*|(?=>))))?')
TAGS = {'script', 'iframe', 'frame', 'object', 'embed', 'base', 'form', 'applet', 'portal'}
BODY = {'script', 'svg', 'math'}   # 속까지 통째로 봄
def tag_at(t, i):   # i 의 「<이름」 부터 브라우저가 읽는 차례대로 한 칸을 읽음 → (이름, 속성, 끝 자리)
    m = re.compile(r'<([a-zA-Z][^\t\n\f\r />]*)').match(t, i); at = {}; j = m.end()
    while True:
        j = re.compile(r'[\t\n\f\r /]*').match(t, j).end()
        if j >= len(t): return m[1].lower(), at, None      # 닫히지 않음
        if t[j] == '>': return m[1].lower(), at, j + 1
        a = ATTR.match(t, j)
        if not a or a.end() == j: return m[1].lower(), at, None
        at.setdefault(a[1].lower(), html.unescape(next((x for x in a.groups()[1:] if x is not None), ''))); j = a.end()
        if t[j:j + 1] == '=': return m[1].lower(), at, None   # 따옴표가 닫히지 않음
def scripts(t):   # 화면이 「하는 일」만 모음. 주석 · noscript · CDATA · 글상자 속인지 따지지 않고, 「<글자」가 나오는 자리는 모두 살아 있다고 보고 읽음 → 읽는 법 차이로 숨길 자리가 없음
    s = set(); skip = 0
    if '\0' in t or 'CDATA[' in t.upper(): s.add(H('숨기는 꼴'))
    for m in re.finditer(r'<[a-zA-Z]', t):
        i = m.start(); tag, d, e = tag_at(t, i); full = ' '.join('%s=%s' % (k, v) for k, v in sorted(d.items()))
        if i < skip and e is not None and e <= skip and tag not in TAGS: continue   # 이미 통째로 본 덩어리 속
        if i < skip and e is None and tag not in TAGS: continue
        if e is None: s.add(H('닫히지 않은 칸', tag)); continue
        if i < skip and tag not in TAGS: s.add(H('덩어리를 넘는 칸', tag, *sorted(d))); 
        for k, v in d.items():
            if k.startswith('on') or k == 'srcdoc': s.add(H('명령', tag, k, v))
            if re.sub(r'[\s\x00-\x1f]', '', v).lower().startswith(('javascript:', 'vbscript:', 'data:text/html')): s.add(H('주소', tag, k, v))
            if k == 'formaction': s.add(H('보냄', v))
        data = tag == 'script' and d.get('type', '').strip().lower() == 'application/ld+json'
        if tag in TAGS and not data: s.add(H(tag, full))
        if tag == 'meta' and ('http-equiv' in d or 'charset' in d): s.add(H('meta', full))
        if tag == 'link' and not re.fullmatch(r'(icon|canonical|apple-touch-icon|shortcut icon|alternate|manifest)', d.get('rel', '').lower()): s.add(H('link', full))
        if tag in BODY and i >= skip:
            z = re.compile(r'</%s(?=[\t\n\f\r />])' % tag, re.I | re.A).search(t, e)
            if not z: s.add(H('닫히지 않은 덩어리', tag)); continue
            x = t[e:z.start()]; skip = z.end()
            if tag != 'script': s.add(H(tag, full, x)); continue
            v = re.fullmatch(r'\s*window\.(CARD_SEED|CARD_DATA|HOME_NO)\s*=\s*(.*?);?\s*', x, re.S)   # 손님 자료만 담은 줄 — 자료(JSON) 하나이고 「<」 가 없을 때만 이름으로 봄
            if data or v:
                try: json.loads(x if data else v[2]); ok = '<' not in x
                except ValueError: ok = False
                if ok: x = '자료:' + ('ld' if data else v[1])
            k = re.match(r'window\.EF=\(function\(\)\{var U="",T=0,X=0,D=', x)   # 선물 짧은 주소 화면(g/): 받는 분 이름이 명령 속에 든 자리 — 자료 하나이고 바로 뒤가 정해진 글일 때만 이름으로 봄
            if k:
                try:
                    d2, n = json.JSONDecoder().raw_decode(x[k.end():])
                    if isinstance(d2, dict) and all(isinstance(y, str) for y in d2.values()) and '<' not in x[k.end():k.end() + n]: x = x[:k.end()] + '자료' + x[k.end() + n:]
                except ValueError: pass
            s.add(H('글', x))
    return s

def main(repo, mref, aref, rules, out, prev=None):
    R = json.load(open(rules, encoding='utf-8')); M = tree(repo, mref); A = tree(repo, aref); bad = []; hold = {}
    Q = tree(repo, prev) if prev and prev != 'history' else {}
    allow = [(re.compile(r['path']), r) for r in R['allow']]
    rule = lambda p: next((r for x, r in allow if x.fullmatch(p)), None)
    B = blobs(repo, [v[2] for v in A.values()] + [v[2] for v in Q.values()] + [v[2] for p, v in M.items() if rule(p)])
    def auto_made(p, v):   # main 에 있는 것이 자동으로 지은 낱장인가
        r = rule(p)
        return bool(r) and (r.get('own') or not r.get('mark') or any(B[v[2]].decode('utf-8', 'replace').startswith(k) for k in r['mark']))
    known = set(R.get('shapes', []))   # 틀을 고칠 때 함께 검수받아 적어 둔 모양
    for f in R['script_from']:
        if f in M: known |= scripts(git(repo, 'cat-file', 'blob', M[f][2]).decode('utf-8', 'replace'))
    if R.get('script_from_main_auto'):   # 지금 main 에 있는(대표 OK 받은) 자동 낱장의 스크립트는 아는 것으로 봄
        for p, v in M.items():
            if p.endswith('.html') and auto_made(p, v): known |= scripts(B[v[2]].decode('utf-8', 'replace'))
    for p, (mode, typ, sha) in A.items():
        r = rule(p); b = B[sha]
        if not r: bad.append((p, '규칙에 없는 자리')); continue
        if mode != '100644' or typ != 'blob': bad.append((p, '보통 파일이 아님')); continue
        if p in M and not auto_made(p, M[p]): bad.append((p, '사람이 지은 파일을 덮음')); continue
        if len(b) > r.get('max', 400000): bad.append((p, '너무 큼 %d' % len(b))); continue
        if p.endswith('.png') and b[:8] != b'\x89PNG\r\n\x1a\n': bad.append((p, '그림이 아님')); continue
        if p.endswith('.html'):
            try: t = b.decode('utf-8')
            except UnicodeDecodeError: bad.append((p, '글자가 깨짐')); continue
            if r.get('mark') and not any(t.startswith(k) for k in r['mark']): bad.append((p, '표시 줄 없음')); continue
            if scripts(t) - known: hold[p] = Q.get(p) or (M.get(p) if not prev else None); continue   # 처음 보는 명령 → 이 한 장만 붙들어 둠(앞에 내보낸 장 그대로 · 없으면 안 내보냄)
    if prev == 'history':   # 자동 판 가지의 지난 기록에서, 같은 잣대를 통과하는 가장 가까운 장을 찾음(붙든 채 여러 번 돌아도 앞 장이 안 사라짐)
        for p in hold:
            for c in git(repo, 'log', '-n', '40', '--format=%H', aref, '--', p).decode().split():
                v = tree(repo, c).get(p)
                if v and v[2] not in B: B.update(blobs(repo, [v[2]]))
                if v and v[0] == '100644' and not scripts(B[v[2]].decode('utf-8', 'replace')) - known: hold[p] = v; break
    for p, v in hold.items():   # 붙든 장의 앞 판도 같은 잣대로 봄
        if v and (v[0] != '100644' or scripts(B[v[2]].decode('utf-8', 'replace')) - known): hold[p] = None
    A = {p: hold.get(p, v) for p, v in A.items() if hold.get(p, v)}
    old = [p for p, v in M.items() if auto_made(p, v)]
    if len(A) + sum(1 for v in hold.values() if not v) < max(1, len(old) * R.get('min_keep', 0.5)): bad.append(('(모두)', '자동 낱장이 갑자기 줄어듦 %d → %d' % (len(old), len(A) + sum(1 for v in hold.values() if not v))))
    if bad:
        print('멈춤 · 내보내지 않음 · 어긋남', len(bad))
        for p, w in bad[:20]: print(' ', p, '·', w)
        return 1
    if os.path.exists(out): print('멈춤 · 폴더가 이미 있음'); return 1
    os.makedirs(out); tarfile.open(fileobj=io.BytesIO(git(repo, 'archive', mref))).extractall(out, filter='data')
    gone = [p for p in old if p not in A]
    for p in gone:
        q = os.path.join(out, p); os.remove(q)
        while not os.listdir(os.path.dirname(q)): q = os.path.dirname(q); os.rmdir(q)   # 빈 폴더도 지움
    for p, v in A.items():
        q = os.path.join(out, p); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(B[v[2]])
    for d in ('.github',): shutil.rmtree(os.path.join(out, d), ignore_errors=True)
    for p, v in hold.items(): print('붙듦 · 처음 보는 명령 ·', p, '· 앞 장 그대로' if v else '· 아직 안 내보냄')
    print('합침 · 붙듦 %d ·' % len(hold), ' 사람 것 %d · 자동 %d · 지운 자동 낱장 %d' % (len(M) - len(old), len(A), len(gone))); return 0
def shapes(repo, aref, rules):   # 틀을 고쳤을 때: 새 틀로 지은 판에서 아직 모르는 모양을 뽑아 줌 → 규칙 json 의 shapes 에 적어 틀과 함께 검수받음
    R = json.load(open(rules, encoding='utf-8')); A = tree(repo, aref); P = [p for p in A if p.endswith('.html') and any(re.fullmatch(r['path'], p) for r in R['allow'])]
    B = blobs(repo, [A[p][2] for p in P]); n = set()
    for p in P: n |= scripts(B[A[p][2]].decode('utf-8', 'replace'))
    print(json.dumps(sorted(n - set(R.get('shapes', []))))); return 0
if __name__ == '__main__': sys.exit(shapes(*sys.argv[2:5]) if sys.argv[1:2] == ['shapes'] else main(*sys.argv[1:7]))
