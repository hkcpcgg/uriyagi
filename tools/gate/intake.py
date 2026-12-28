#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/intake.py · v0.2 시험판 · 261228 · 0번 총괄창 · 막는 시험 3 · 5단계 · 목록 지문 더함(본판이 바뀌어도 닫은 것 · 합친 것을 알아보게) · 261228 · 우리 이야기 짝 · 0번 총괄창 · 5번 운영창 검수 전
# 하는 일: 작업용 저장소에 올라온 것 가운데 「낼 것 목록」에 적힌 가지만 가져와, 지금 main 위에 하나로 묶어 변경안 가지를 만듦.
# 안 하는 일: main 에 올리지 않음 · 가져온 파일을 실행하지 않음 · 허락 안 된 자리는 하나라도 있으면 통째로 멈춤.
# 쓰는 법: intake.py <저장소 폴더> <작업용 저장소 주소> <내용 글을 적을 파일>     끝낸 뒤 가지 이름을 한 줄로 찍음
#          intake.py id <저장소 폴더> <작업용 저장소 주소>     목록 지문만 찍음(비었으면 NOTHING)
import sys, subprocess, json, re, os, hashlib
ONLY_ID = sys.argv[1] == 'id'
REPO, SRC, BODY = (sys.argv[2:4] + [None]) if ONLY_ID else sys.argv[1:4]
MAXF, MAXB, MAXQ = 2000, 25 * 1024 * 1024, 12
LOCK = ('.github/', 'tools/gate/', 'CNAME', '.gitmodules', '.gitattributes')   # 대표만 손으로 바꾸는 자리
OPEN = ('.github/selfcheck/',)   # 우리 이야기만: 명함 · 방 소개를 짓는 프로그램과 점검 도구 자리 › 다른 것처럼 검수와 대표 승인을 거쳐 바꿀 수 있음(글자까지 똑같을 때만)
ENV = {**os.environ, 'GIT_CONFIG_NOSYSTEM': '1', 'GIT_TERMINAL_PROMPT': '0', 'LC_ALL': 'C.UTF-8'}


class Stop(Exception):
    pass


def git(*a, inp=None, ok=(0,), raw=False):
    r = subprocess.run(['git', '-C', REPO, '-c', 'core.hooksPath=/dev/null', '-c', 'core.quotePath=false', *a], input=inp, capture_output=True, env=ENV)
    if r.returncode not in ok:
        raise Stop('git %s 안 됨: %s' % (a[0], r.stderr.decode('utf-8', 'replace')[-300:].strip()))
    return r.stdout if raw else r.stdout.decode('utf-8', 'replace').strip()


def clean(t, n):   # 변경안 글에 넣을 말: 꾸밈 · 부름 · 줄바꿈을 못 넣게
    return re.sub(r'\s+', ' ', re.sub(r'[^0-9A-Za-z가-힣 ·.,()「」+/_-]', ' ', str(t))).strip()[:n]


def queue():
    git('fetch', '-q', '--no-tags', '--no-recurse-submodules', SRC, 'refs/heads/submit')
    q = git('rev-parse', 'FETCH_HEAD')
    if int(git('cat-file', '-s', q + ':queue.json')) > 20000:
        raise Stop('낼 것 목록이 너무 큼')
    try:
        L = json.loads(git('show', q + ':queue.json'))['items']
        assert isinstance(L, list) and all(isinstance(i, dict) for i in L)
    except (ValueError, KeyError, TypeError, AssertionError):
        raise Stop('낼 것 목록을 못 읽음')
    if not L:
        return []
    if len(L) > MAXQ:
        raise Stop('한 번에 %d건까지' % MAXQ)
    seen = set()
    for i in L:
        b, s, r, t = (i.get(k) for k in ('branch', 'sha', 'review', 'title'))
        if not all(isinstance(v, str) for v in (b, s, r, t)):
            raise Stop('목록 한 줄에 빠진 칸이 있음')
        if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]*(/[A-Za-z0-9][A-Za-z0-9._-]*)*', b) or '..' in b or b.endswith('.lock') or len(b) > 80:
            raise Stop('가지 이름이 이상함')
        if not re.fullmatch(r'[0-9a-f]{40}', s):
            raise Stop('%s: 번호가 마흔 글자가 아님' % b)
        if not re.fullmatch(r'[0-9]?[가-힣A-Za-z]{2,6}-[0-9]{4}-[0-9]{2,3}', r):
            raise Stop('%s: 검수 번호가 없음' % b)
        if b in seen:
            raise Stop('%s: 두 번 적힘' % b)
        seen.add(b)
    return L


def list_id(L):   # 가지 · 판 · 검수 번호로만 정함. 본판이 바뀌거나 제목만 고쳐도 그대로임
    return hashlib.sha256(json.dumps(sorted([i['branch'], i['sha'], i['review']] for i in L)).encode()).hexdigest()[:16]


def look(base, sha, name):   # 바뀐 파일만 봄
    out = git('diff-tree', '-r', '-z', '--no-renames', base, sha, raw=True).split(b'\0')
    ch = []
    for k in range(0, len(out) - 1, 2):
        om, nm, _, blob, st = out[k].decode()[1:].split(' ')
        try:
            p = out[k + 1].decode('utf-8')
        except UnicodeDecodeError:
            raise Stop('%s: 파일 이름을 못 읽음' % name)
        low = p.lower()
        if any(low == x.lower() or low.startswith(x.lower()) for x in LOCK) and not p.startswith(OPEN):
            raise Stop('%s: 대표만 바꾸는 자리 · %s' % (name, clean(p, 120)))
        if re.search(r'[\x00-\x1f\x7f\\:*?"<>|\u200b-\u200f\u202a-\u202e\u2066-\u2069]', p) or any(q in ('', '.', '..') or q.lower() == '.git' or q != q.strip() for q in p.split('/')):
            raise Stop('%s: 파일 이름이 이상함' % name)
        if st != 'D':
            if nm not in ('100644', '100755'):
                raise Stop('%s: 보통 파일이 아님 · %s' % (name, clean(p, 120)))
            if int(git('cat-file', '-s', blob)) > MAXB:
                raise Stop('%s: 파일이 너무 큼 · %s' % (name, clean(p, 120)))
        ch.append((st, p))
    if not ch:
        raise Stop('%s: 바뀐 것이 없음' % name)
    if len(ch) > MAXF:
        raise Stop('%s: 한 번에 바뀐 파일이 %d개를 넘음' % (name, MAXF))
    return ch


def check(tree, ch):   # 묶은 뒤의 글을 봄 · 실행하지 않음
    for p in ch:
        e = p.rsplit('.', 1)[-1].lower()
        if e not in ('html', 'js', 'css', 'json', 'xml', 'md', 'txt', 'py', 'gs', 'svg'):
            continue
        t = git('show', '%s:%s' % (tree, p), raw=True).decode('utf-8', 'replace')
        if re.search(r'^(<{7} |>{7} |\|{7} )', t, re.M):
            raise Stop('부딪친 자국이 남음 · ' + clean(p, 120))
        if e == 'json':
            try:
                json.loads(t)
            except ValueError:
                raise Stop('json 이 깨짐 · ' + clean(p, 120))
        if e == 'html' and re.search(r'<html[\s>]', t, re.I) and not re.search(r'</html>\s*(<!--.*?-->\s*)*$', t, re.I | re.S):
            raise Stop('화면 끝이 잘림 · ' + clean(p, 120))


def main():
    main_sha = git('rev-parse', 'refs/remotes/origin/main')
    L = queue()
    if not L:
        print('NOTHING'); return
    if ONLY_ID:
        print(list_id(L)); return
    head, rows, allp = main_sha, [], {}
    for i in L:
        b, s = i['branch'], i['sha']
        git('fetch', '-q', '--no-tags', '--no-recurse-submodules', SRC, 'refs/heads/' + b)
        tip = git('rev-parse', 'FETCH_HEAD')
        if tip != s:
            raise Stop('%s: 검수한 판(%s)과 지금 판(%s)이 다름' % (b, s[:8], tip[:8]))
        bases = git('merge-base', '--all', main_sha, s, ok=(0, 1)).split()
        if len(bases) != 1:
            raise Stop('%s: main 에서 나온 가지가 아님' % b)
        if bases[0] == s:
            raise Stop('%s: 이미 main 에 있음' % b)
        ch = look(bases[0], s, b)
        r = subprocess.run(['git', '-C', REPO, 'merge-tree', '--write-tree', '--name-only', '--no-messages', '--merge-base', bases[0], head, s], capture_output=True, env=ENV)
        if r.returncode == 1:
            raise Stop('%s: 다른 것과 부딪침 · %s' % (b, ', '.join(clean(x, 80) for x in r.stdout.decode('utf-8', 'replace').split('\n')[1:6] if x)))
        if r.returncode:
            raise Stop('%s: 합치기 안 됨' % b)
        tree = r.stdout.decode().split('\n')[0]
        if tree == git('rev-parse', head + '^{tree}'):
            raise Stop('%s: 합쳐도 바뀌는 것이 없음' % b)
        msg = '%s · %s · %s · %s' % (clean(i['title'], 80), clean(b, 80), s[:8], clean(i['review'], 24))
        head = git('commit-tree', tree, '-p', head, '-F', '-', inp=msg.encode())
        allp.update({p: st for st, p in ch})
        rows.append((i, len(ch), sum(1 for st, _ in ch if st == 'D')))
    live = set(git('ls-tree', '-r', '-z', '--name-only', head, raw=True).decode('utf-8', 'replace').split('\0'))
    check(head, [p for p in allp if p in live])
    n = len(git('ls-tree', '-r', '--name-only', main_sha).split('\n'))
    if n - len(live) + 1 > max(50, n // 20):
        raise Stop('지워지는 파일이 너무 많음')
    # 이름은 내용으로 정함: 같은 것을 다시 돌려도 새로 안 만듦
    br = 'bot/release-%s' % git('rev-parse', head + '^{tree}')[:12]
    with open(BODY, 'w', encoding='utf-8') as f:
        f.write('| 무엇 | 가지 | 판 | 검수 | 바뀐 파일 |\n|---|---|---|---|---|\n')
        for i, c, d in rows:
            f.write('| %s | %s | %s | %s | %d%s |\n' % (clean(i['title'], 80), clean(i['branch'], 80), i['sha'][:8], clean(i['review'], 24), c, ' (지움 %d)' % d if d else ''))
        f.write('\n시작한 main: %s\n묶은 내용 지문: %s\n목록 지문: %s\n' % (main_sha[:12], git('rev-parse', head + '^{tree}')[:12], list_id(L)))
        gone = [p for p, st in sorted(allp.items()) if st == 'D']
        if gone:
            f.write('\n지워지는 파일: %s\n' % ', '.join(clean(p, 100) for p in gone[:30]))
    git('update-ref', 'refs/heads/' + br, head)
    print(br)


try:
    main()
except Stop as e:
    print('REFUSED: %s' % e, file=sys.stderr); sys.exit(1)
