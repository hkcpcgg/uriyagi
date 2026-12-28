#!/usr/bin/env python3
# tools/gate/intake.py 시험 · 임시 폴더에서만 돔 · 261227 · 0번 총괄창      python3 tools/gate/test_intake.py
import subprocess, tempfile, os, json, shutil, sys
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'intake.py'); D = tempfile.mkdtemp(); good = bad = 0
E = {**os.environ, 'GIT_AUTHOR_NAME': 't', 'GIT_AUTHOR_EMAIL': 't@t', 'GIT_COMMITTER_NAME': 't', 'GIT_COMMITTER_EMAIL': 't@t'}
def sh(c, d=None, **k): return subprocess.run(c, cwd=d, env=E, capture_output=True, text=True, **k)
def g(d, *a, **k):
    r = sh(['git', *a], d, **k); assert r.returncode == 0, (a, r.stderr); return r.stdout.strip()
def w(d, p, t):
    p = os.path.join(d, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(t if isinstance(t, bytes) else t.encode())
H = '<!doctype html><html><body>\n%s\n</body></html>\n'
M, S, C = D + '/main.git', D + '/work.git', D + '/w'
for b in (M, S): g(D, 'init', '-q', '--bare', '-b', 'main', b)
g(D, 'init', '-q', '-b', 'main', C); w(C, 'index.html', H % '1\n2\n3\n4\n5\n6\n7\n8\n9'); w(C, 'a/note.txt', 'x\n' * 9); w(C, 'd.json', '{}'); w(C, '.github/workflows/x.yml', 'a'); w(C, 'old.txt', 'o')
g(C, 'add', '-A'); g(C, 'commit', '-qm', '0'); g(C, 'push', '-q', M, 'main'); g(C, 'push', '-q', S, 'main'); BASE = g(C, 'rev-parse', 'HEAD')
def br(n, f, base='main'):
    g(C, 'checkout', '-qfB', n, base); g(C, 'clean', '-fdq'); f(); g(C, 'add', '-A'); g(C, 'commit', '-qm', n, '--allow-empty'); g(C, 'push', '-qf', S, n); return g(C, 'rev-parse', 'HEAD')
def it(b, s, r='5운영-1227-38', t='시험'): return {'branch': b, 'sha': s, 'review': r, 'title': t}
def q(items, rawt=None):
    g(C, 'checkout', '-qf', '--orphan', 'q' + os.urandom(4).hex()); g(C, 'rm', '-rfq', '--ignore-unmatch', '.'); g(C, 'clean', '-fdq'); w(C, 'queue.json', rawt or json.dumps({'items': items}, ensure_ascii=False)); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'q'); g(C, 'push', '-qf', S, 'HEAD:submit'); g(C, 'checkout', '-qf', 'main')
def run():
    R = D + '/r'; shutil.rmtree(R, ignore_errors=True); g(D, 'clone', '-q', M, R); g(R, 'config', 'user.name', 'b'); g(R, 'config', 'user.email', 'b@b')
    r = sh([sys.executable, '-I', T, R, S, D + '/body'], D); return r.returncode, r.stdout.strip(), r.stderr.strip(), R
def t(n, ok, items, word='', rawt=None, more=None):
    global good, bad
    q(items, rawt); c, o, e, R = run(); same = g(R, 'rev-parse', 'refs/remotes/origin/main') == g(M, 'rev-parse', 'main')
    y = (c == 0) == ok and (word in (o if ok else e)) and same and (not more or more(R, o)) and not (not ok and g(R, 'for-each-ref', 'refs/heads/bot'))
    good += y; bad += not y; print('된다' if y else '안 된다', '|', n, '|', (o or e)[:150])
A = br('fix-a', lambda: w(C, 'index.html', H % 'ONE\n2\n3\n4\n5\n6\n7\n8\n9')); B = br('fix-b', lambda: w(C, 'index.html', H % '1\n2\n3\n4\n5\n6\n7\n8\nNINE'))
X = br('fix-x', lambda: w(C, 'index.html', H % 'DOS\n2\n3\n4\n5\n6\n7\n8\n9'))
def many():
    for i in range(300): w(C, 'pack/f%d.txt' % i, 'f%d' % i)
    os.makedirs(C + '/b'); os.rename(C + '/a/note.txt', C + '/b/메모 1.txt'); os.remove(C + '/old.txt')
N = br('many', many); g(C, 'checkout', '-qf', 'main')
tree = lambda R, b, p: g(R, 'show', b + ':' + p)
t('한 건', True, [it('fix-a', A)], 'bot/release-', more=lambda R, b: 'ONE' in tree(R, b, 'index.html') and g(R, 'rev-parse', b + '^') == BASE)
t('두 건을 하나로 · 같은 파일 다른 줄', True, [it('fix-a', A), it('fix-b', B)], more=lambda R, b: 'ONE' in tree(R, b, 'index.html') and 'NINE' in tree(R, b, 'index.html'))
t('파일 삼백 · 이름 바꾸기 · 지우기', True, [it('many', N)], more=lambda R, b: g(R, 'rev-parse', b + '^{tree}') == g(C, 'rev-parse', N + '^{tree}') and '지워지는 파일' in open(D + '/body').read())
first = []; t('다시 돌려도 같은 이름 1', True, [it('fix-a', A)], more=lambda R, b: first.append(b) or True); t('다시 돌려도 같은 이름 2', True, [it('fix-a', A)], more=lambda R, b: b == first[0])
t('같은 줄을 고친 둘 = 부딪침', False, [it('fix-a', A), it('fix-x', X)], '부딪침')
t('낼 것 없음', True, [], 'NOTHING')
t('검수 뒤 바뀐 가지', False, [it('fix-a', B)], '검수한 판')
t('검수 번호 없음', False, [it('fix-a', A, '')], '검수 번호')
t('없는 가지', False, [it('nope', A)], 'fetch')
t('main 을 가지처럼', False, [it('main', BASE)], '이미 main')
t('두 번 적힘', False, [it('fix-a', A), it('fix-a', A)], '두 번')
t('가지 이름에 ..', False, [it('a/../b', A)], '이름'); t('가지 이름이 - 로 시작', False, [it('--upload-pack=x', A)], '이름')
t('목록이 깨짐', False, [], '목록', rawt='{'); t('목록이 다른 꼴', False, [], '목록', rawt='[1]'); t('칸이 빠짐', False, [], '빠진 칸', rawt='{"items":[{"branch":"x"}]}'); t('목록이 너무 큼', False, [], '너무 큼', rawt='{"items":[],"x":"%s"}' % ('a' * 30000)); t('열세 건', False, [it('b%d' % i, A) for i in range(13)], '12건')
for n, p in (('자동 작업 파일', '.github/workflows/x.yml'), ('대문자로 숨긴 자동 작업', '.GitHub/workflows/y.yml'), ('막는 도구', 'tools/gate/intake.py'), ('주소 파일', 'CNAME'), ('딸린 저장소 설정', '.gitmodules'), ('속성 파일', '.gitattributes')):
    t(n, False, [it('lock', br('lock', lambda p=p: w(C, p, 'zz')))], '대표만')
t('낱장을 짓는 프로그램은 됨', True, [it('sc', br('sc', lambda: w(C, '.github/selfcheck/b.py', 'x')))], 'bot/release-')
for n, p in (('짓는 자리인 척 1', '.github/selfcheck.yml'), ('짓는 자리인 척 2', '.GitHub/selfcheck/b.py'), ('짓는 자리인 척 3', '.github/selfcheckx/b.py')):
    t(n, False, [it('lk', br('lk', lambda p=p: w(C, p, 'zz')))], '대표만')
t('짓는 프로그램에 자동 작업을 섞음', False, [it('mx', br('mx', lambda: (w(C, '.github/selfcheck/b.py', 'x'), w(C, '.github/workflows/z.yml', 'x'))))], '대표만')
t('자동 작업 지우기', False, [it('lock', br('lock', lambda: os.remove(C + '/.github/workflows/x.yml')))], '대표만')
t('바로 가기 파일', False, [it('ln', br('ln', lambda: os.symlink('/etc/passwd', C + '/p')))], '보통 파일')
def sub(): g(C, 'update-index', '--add', '--cacheinfo', '160000,%s,sub' % A)
g(C, 'checkout', '-qfB', 'sm', 'main'); sub(); g(C, 'commit', '-qm', 's'); g(C, 'push', '-qf', S, 'sm'); t('딸린 저장소', False, [it('sm', g(C, 'rev-parse', 'HEAD'))], '보통 파일')
t('이름에 거꾸로 읽는 글자', False, [it('rl', br('rl', lambda: w(C, 'a\u202egpj.html', 'x')))], '파일 이름')
t('화면 끝이 잘림', False, [it('cut', br('cut', lambda: w(C, 'index.html', '<html><body>')))], '끝이 잘림')
t('부딪친 자국', False, [it('mk', br('mk', lambda: w(C, 'n.txt', 'a\n<<<<<<< HEAD\nb\n')))], '자국')
t('json 깨짐', False, [it('js', br('js', lambda: w(C, 'd.json', '{')))], 'json')
t('너무 큰 파일', False, [it('big', br('big', lambda: w(C, 'v.mp4', b'0' * (26 * 1024 * 1024))))], '너무 큼')
g(C, 'checkout', '-qf', '--orphan', 'alien'); g(C, 'commit', '-qm', 'x'); g(C, 'push', '-qf', S, 'alien'); t('main 과 남남인 가지', False, [it('alien', g(C, 'rev-parse', 'HEAD'))], '나온 가지')
t('바뀐 것 없음', False, [it('emp', br('emp', lambda: None))], '바뀐 것')
t('나쁜 것 하나가 섞이면 모두 멈춤', False, [it('fix-a', A), it('mk', g(S, 'rev-parse', 'mk'))], '자국')
t('제목에 꾸밈과 부름', True, [it('fix-a', A, t='@hkcpcgg [x](http://a) <img> `| |` \n# 큰 글')], more=lambda R, b: not any(z in open(D + '/body').read().split('시작한')[0].replace('|---|---|---|---|---|', '') for z in '@[]<>`#'))
hk = D + '/hook'; t('가져온 파일을 실행하지 않음', True, [it('ex', br('ex', lambda: (w(C, 'setup.py', 'open(%r,"w")' % hk), w(C, 'json.py', 'open(%r,"w")' % hk))))], more=lambda R, b: not os.path.exists(hk))
def lid(items):
    q(items); R = D + '/r2'; shutil.rmtree(R, ignore_errors=True); g(D, 'clone', '-q', M, R); r = sh([sys.executable, '-I', T, 'id', R, S], D); return r.stdout.strip() if r.returncode == 0 else 'X'
def same(n, y):
    global good, bad
    good += y; bad += not y; print('된다' if y else '안 된다', '|', n)
ID = lid([it('fix-a', A)]); same('목록 지문: 비면 NOTHING', lid([]) == 'NOTHING'); same('목록 지문: 제목만 바꾸면 그대로', len(ID) == 16 and lid([it('fix-a', A, t='다른 제목')]) == ID); same('목록 지문: 검수 번호가 바뀌면 새것', lid([it('fix-a', A, '5운영-1228-01')]) != ID)
# main 이 앞서 간 뒤
g(C, 'checkout', '-qf', 'main'); w(C, 'new.txt', 'n'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'm2'); g(C, 'push', '-q', M, 'main')
t('main 이 앞서 갔어도 그 위에 얹음', True, [it('fix-a', A)], more=lambda R, b: tree(R, b, 'new.txt') == 'n' and 'ONE' in tree(R, b, 'index.html') and '목록 지문: ' + ID in open(D + '/body').read())
same('목록 지문: main 이 바뀌어도 그대로', lid([it('fix-a', A)]) == ID)
g(C, 'checkout', '-qf', 'main'); w(C, 'index.html', H % 'UNO\n2\n3\n4\n5\n6\n7\n8\n9'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'm3'); g(C, 'push', '-q', M, 'main')
t('main 이 같은 줄을 바꿨으면 멈춤', False, [it('fix-a', A)], '부딪침')
shutil.rmtree(D); print('된다', good, '· 안 된다', bad); sys.exit(bool(bad))
