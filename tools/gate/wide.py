#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/wide.py · v0.3 시험판 · 우리 이야기 짝 · 261230 · 0번 총괄창 · 5번 운영창 검수 전 · 다른 것 둘: 사랑흐름이 불러 쓰는 부품이면 「사랑흐름」 줄 · 낱장을 짓는 프로그램이면 「짓는 도구」 줄 · [5번 운영창 운영-1229-16 ④ ~ ⑧] 우리 이야기가 함께 쓰는 부품이면 그 줄 · 조건 세 줄 · r/ 자리도 봄 · 상관없음은 같은 까닭으로 묶어 적음 · 앞 판은 갈라진 자리로 · (이전) [대표 12/29 16:35 「검수 끝난 거를 포괄적 개념에서 한 번 더 확인하고 승인을 내는 장치 · 시스템으로」] 고친 것이 닿는 길을 프로그램이 모두 찾아 적음 › 넓은 검토 창이 길마다 답을 적음 › 빈 길이 있으면 자물쇠(intake.py)가 멈춤
#   까닭: 12/28 「이름 꼭 적기」는 새로 만들기 화면(make-one.js)만 고치고, 카드 수정 · 사업용이 쓰는 make-wiz.js 를 빠뜨린 채 검수를 통과해 올라감
#   쓰는 법: python3 tools/gate/wide.py <앞 판> <고친 판>        길 목록을 찍음(답을 적을 칸이 빈 json)
#            python3 tools/gate/wide.py <앞 판> <고친 판> 답.json   빈 길이 있으면 1 로 끝남(자물쇠를 켜기 앞에 손으로 올릴 때)
#   못 잡는 것: 프로그램이 못 읽는 길(서버가 만드는 주소 · 말을 이어 붙여 만든 주소) · 답을 거짓으로 적는 것
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
import hashlib, json, os, posixpath, re, subprocess, sys
SKIP = re.compile(r'^(tools/|backup/|\.github/|seed/|.*(_v\d|_old|-v\d)[^/]*\.html$)')   # 손님이 안 보는 자리 · 옛 판
REF = re.compile(r'''["'`(=]\s*((?:https?://(?:www\.)?uriyagi\.kr)?/?[A-Za-z0-9_./-]*)((?:\?[^"'`)\s<>#]*)?)''')
KEY = re.compile(r'''(?:\.get\(\s*|\bq\(\s*|\bqs\(\s*|\bparam\(\s*)["']([A-Za-z_]{1,16})["']|\[\?&\]\)?\(?([A-Za-z_]{1,16})=''')
OUT = re.compile(r'^(tools/|backup/|\.github/|std/)')   # 고쳐도 손님과 상관없는 자리
OWN = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'owners.json'), encoding='utf-8')); URI, MAKE = OWN.get('mate', []), OWN.get('make', {})   # 사랑흐름(loveflow)이 주소로 불러 쓰는 부품 · 낱장을 짓는 프로그램
MANY = 12


def git(repo, *a):
    r = subprocess.run(['git', '-C', repo, '-c', 'core.quotePath=false', *a], capture_output=True)
    if r.returncode: raise RuntimeError(r.stderr.decode('utf-8', 'replace')[-200:])
    return r.stdout


def texts(repo, tree):   # 그 판의 화면과 프로그램 글을 한 번에 읽음(실행하지 않음)
    names, want = {}, []
    for x in git(repo, 'ls-tree', '-r', '-z', tree).split(b'\0'):
        if x:
            h, p = x.split(b'\t', 1); p = p.decode('utf-8', 'replace'); names[p] = h.split()[2].decode()
            if p.endswith(('.html', '.js')) and not SKIP.match(p): want.append(p)
    out = subprocess.run(['git', '-C', repo, 'cat-file', '--batch'], input=''.join(names[p] + '\n' for p in want).encode(), capture_output=True).stdout
    T, k = {}, 0
    for p in want:
        e = out.index(b'\n', k); n = int(out[k:e].split()[2]); T[p] = out[e + 1:e + 1 + n].decode('utf-8', 'replace'); k = e + n + 2
    return names, T


def refs(p, t, names, dirs):   # 이 글이 부르는 파일과 그때 붙인 주소 꼬리 · 폴더까지만 적고 뒤를 이어 붙이는 것은 폴더로
    for m in REF.finditer(t):
        u, q = re.sub(r'^https?://(www\.)?uriyagi\.kr/?', '/', m[1]), m[2]
        if len(u) < 2 or not ('/' in u or '.' in u): continue
        for c in ([u[1:]] if u[0] == '/' else [posixpath.normpath(posixpath.join(posixpath.dirname(p), u)), u]):
            f = next((x for x in (c, c.rstrip('/') + '/index.html', c + '.html') if x in names), None)
            if f: yield f, re.findall(r'[?&]([A-Za-z_]{1,16})=', q); break
            if u[-1] == '/' and c.rstrip('/') in dirs: yield c.rstrip('/') + '/', []; break


def ways(repo, base, head):   # ({길: 까닭}, 본 파일들의 지문)
    names, T = texts(repo, head)
    old = {p.decode('utf-8', 'replace') for p in git(repo, 'ls-tree', '-r', '-z', '--name-only', base).split(b'\0') if p}
    ch = {p.decode('utf-8', 'replace') for p in git(repo, 'diff-tree', '-r', '-z', '--name-only', '--no-renames', base, head).split(b'\0') if p}
    every = old | set(names); dirs = {posixpath.dirname(p) for p in every} - {''}; D = posixpath.dirname
    use, by, tail = {}, {}, {}
    for p, t in T.items():
        for f, ks in refs(p, t, every, dirs):
            if f == p: continue
            use.setdefault(p, set()).add(f); by.setdefault(f, set()).add(p)
            for k in ks: tail.setdefault(f, set()).add(k)
    call = lambda f: by.get(f, set()) | (set() if f.endswith(('.html', '.js')) else by.get(D(f) + '/', set()))
    W, saw, lost = {}, set(), {}
    for f in sorted(ch):
        if f in MAKE: W['짓는 도구 ' + f] = '%s 낱장을 지음 · 새로 지어 한 장 이상 열어 볼 것' % MAKE[f]
        if OUT.match(f): continue
        pages, seen, go = set(), {f}, [f]
        if f.endswith('.html') and not SKIP.match(f): pages.add(f)
        while go and not f.endswith('.html'):   # 이 파일을 부르는 화면까지 거슬러 올라감(프로그램이 프로그램을 부르는 것 포함)
            for p in call(go.pop()):
                if p.endswith('.html'): pages.add(p)
                elif p not in seen: seen.add(p); go.append(p)
        saw |= seen | pages
        for u in sorted(seen & set(URI)): W.setdefault('사랑흐름 ' + u, '%s 를 고침 · 사랑흐름의 마음 카드가 이 부품을 씀' % f)
        if not pages: lost.setdefault(D(f), []).append(f); continue
        if f not in names:
            for p in call(f): W['끊긴 연결 %s › %s' % (p, f)] = '지운 파일을 아직 부름'
        elif f.endswith('.html') and by.get(f): W['여는 곳 ' + f] = '이 화면으로 잇는 파일 %d개: %s' % (len(by[f]), ', '.join(sorted(by[f])[:8]))
        many = len(pages) > MANY
        if many:
            top = lambda p: p.split('/')[0] if '/' in p else '첫 화면 자리'
            for d in sorted({top(p) for p in pages}): W.setdefault('묶음 ' + d, '%s 를 쓰는 화면 %d개' % (f, sum(top(p) == d for p in pages)))
        for p in sorted(pages):
            if not many: W.setdefault('화면 ' + p, f + (' 를 고침' if f == p else ' 를 씀'))
            js = {s for s in use.get(p, ()) if s.endswith('.js') and D(s) == D(p)}; saw |= js
            if f.endswith(('.html', '.js')) and D(p) == D(f) != 'lf':   # 같은 화면이 부르는 같은 폴더의 다른 프로그램 = 같은 일을 하는 다른 길일 수 있음 · lf/ 는 함께 쓰는 부품이라 아님
                for s in js - {f}:
                    if s in ch: W.setdefault('함께 고친 짝 ' + s, '같은 화면(%s)이 씀 · 같은 뜻으로 고쳤는지' % p)
                    else: W.setdefault('안 고친 짝 ' + s, '%s 와 같은 화면(%s)이 씀 · 여기도 고쳐야 하는지' % (f, p))
            if many and D(p) != D(f): continue
            ks = set(tail.get(p, ()))
            for s in [p, *js]: ks |= {a or b for a, b in KEY.findall(T.get(s, ''))}
            for k in ks - {'v', 'from', 'utm_source', 'utm_medium', 'utm_campaign', 't', 'ts', 'lf_go'}: W.setdefault('들어오는 길 %s?%s=' % (p, k), '이 꼬리로 열리는 화면')
    if any(w.startswith(('화면 ', '묶음 ')) for w in W):
        for c, y in (('카카오톡 안에서 열 때', '손님 대부분이 이 길로 옴'), ('두 번째로 열 때', '처음과 다르게 보이거나 비지 않나'), ('철이나 행사가 끝난 뒤', '지난 철의 글 · 그림 · 창이 다시 나오지 않나')): W['조건 ' + c] = y
    for d, fs in lost.items():
        for f in (fs if len(fs) <= 5 else [d + '/ 안의 %d개' % len(fs)]): W['길 못 찾음 ' + f] = '어느 화면이 쓰는지 프로그램이 못 찾음 · 사람이 볼 것: ' + ', '.join(fs[:5])
    return W, hashlib.sha256(json.dumps(sorted((f, names.get(f, '')) for f in saw | ch)).encode()).hexdigest()[:16]


def missing(W, ans):   # 답이 빈 길 · 흠이 있다고 적은 길 · 같은 말을 되풀이한 길
    bad, n = [], {}
    for w in sorted(W):
        a = ans.get(w) if isinstance(ans, dict) else None
        t = re.sub(r'[^가-힣A-Za-z0-9]', '', str(a.get('saw', ''))) if isinstance(a, dict) else ''
        free = isinstance(a, dict) and a.get('result') == 'none' and w.startswith(('들어오는 길 ', '여는 곳 ', '묶음 '))   # 상관없는 길은 한 까닭으로 묶어 적어도 됨 · 화면과 짝은 하나씩
        n[t] = n.get(t, 0) + (not free)
        if not t or a.get('result') not in ('ok', 'none') or len(t) < 8 or len(set(t)) < 5 or n[t] > 3: bad.append(w)
    return bad


def form(W, seal, lid=''): return {'by': '', 'no': '', 'list': lid, 'seal': seal, 'ways': {w: {'why': y, 'result': '', 'saw': ''} for w, y in sorted(W.items())}}


if __name__ == '__main__':
    base = git('.', 'merge-base', sys.argv[1], sys.argv[2]).decode().strip()   # 앞 판에 지금 main 을 주어도 갈라진 자리부터 봄
    W, seal = ways('.', base, sys.argv[2])
    if len(sys.argv) > 3:
        A = json.load(open(sys.argv[3], encoding='utf-8')); m = missing(W, A.get('ways')); same = A.get('seal') == seal
        print('안 본 길 %d개 · 모두 %d개%s' % (len(m), len(W), '' if same else ' · 본 뒤에 파일이 바뀜'), *m, sep='\n'); sys.exit(bool(m) or not same)
    print(json.dumps(form(W, seal), ensure_ascii=False, indent=1))
