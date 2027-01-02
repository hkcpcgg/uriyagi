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
def it(b, s, r='5운영-1227-38', t='시험', by='1', **k): return {'branch': b, 'sha': s, 'review': r, 'title': t, 'by': by, **k}
def form(items):   # 넓은 검토 빈 표를 받음(못 받으면 None)
    put({'queue.json': json.dumps({'items': items}, ensure_ascii=False)}); R = D + '/f'; shutil.rmtree(R, ignore_errors=True); g(D, 'clone', '-q', M, R)
    r = sh([sys.executable, '-I', T, 'ways', R, S], D); return json.loads(r.stdout) if r.returncode == 0 and r.stdout.startswith('{') else None
NO = {'0': '총괄', '1': '우리', '2': '상품', '4': 'AI', '5': '운영', '6': '마케'}
def fill(F, by=None, no=None):
    by = by or F['by']; no = no or NO.get(by if isinstance(by, str) else '6', '마케') + '-1229-50'
    F.update(by=by, no=no); [v.update(result='ok', saw='%d 눌러 보니 앞과 같음' % k) for k, v in enumerate(F['ways'].values())]; return F
def q(items, rawt=None, wide=0):
    F = form(items) if wide == 0 and items else wide
    put({'queue.json': rawt or json.dumps({'items': items}, ensure_ascii=False), **({'wide.json': json.dumps(fill(F) if wide == 0 else F, ensure_ascii=False)} if F else {})})
def put(files):
    g(C, 'checkout', '-qf', '--orphan', 'q' + os.urandom(4).hex()); g(C, 'rm', '-rfq', '--ignore-unmatch', '.'); g(C, 'clean', '-fdq'); [w(C, k, v) for k, v in files.items()]; g(C, 'add', '-A'); g(C, 'commit', '-qm', 'q'); g(C, 'push', '-qf', S, 'HEAD:submit'); g(C, 'checkout', '-qf', 'main')
def run():
    R = D + '/r'; shutil.rmtree(R, ignore_errors=True); g(D, 'clone', '-q', M, R); g(R, 'config', 'user.name', 'b'); g(R, 'config', 'user.email', 'b@b')
    r = sh([sys.executable, '-I', T, R, S, D + '/body'], D); return r.returncode, r.stdout.strip(), r.stderr.strip(), R
def t(n, ok, items, word='', rawt=None, more=None, wide=0):
    global good, bad
    q(items, rawt, wide); c, o, e, R = run(); same = g(R, 'rev-parse', 'refs/remotes/origin/main') == g(M, 'rev-parse', 'main')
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
# 처리방침과 약관 원문도 검수 둘과 대표 승인을 거쳐 바꿈 (270102 · 5번 운영창)
LG = br('lg', lambda: w(C, '.github/legal/privacy.md', 'x')); t('처리방침 원문을 한 창만 보면 막힘', False, [it('lg', LG)], 'review2'); t('처리방침 원문을 두 창이 보면 됨', True, [it('lg', LG, review2='마케-1229-08')], 'bot/release-')
for n, p in (('처리방침 자리인 척 1', '.github/legal.yml'), ('처리방침 자리인 척 2', '.GitHub/legal/privacy.md'), ('처리방침 자리인 척 3', '.github/legalx/a.md')):
    t(n, False, [it('ll', br('ll', lambda p=p: w(C, p, 'zz')), review2='마케-1229-08')], '대표만')
t('처리방침에 자동 작업을 섞음', False, [it('lm', br('lm', lambda: (w(C, '.github/legal/privacy.md', 'x'), w(C, '.github/workflows/z.yml', 'x'))), review2='마케-1229-08')], '대표만')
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
t('제목에 꾸밈과 부름', True, [it('fix-a', A, t='@hkcpcgg [x](http://a) <img> `| |` \n# 큰 글')], more=lambda R, b: not any(z in open(D + '/body').read().split('시작한')[0].replace('|---|---|---|---|---|---|', '') for z in '@[]<>`#'))
hk = D + '/hook'; t('가져온 파일을 실행하지 않음', True, [it('ex', br('ex', lambda: (w(C, 'setup.py', 'open(%r,"w")' % hk), w(C, 'json.py', 'open(%r,"w")' % hk))))], more=lambda R, b: not os.path.exists(hk))
def lid(items):
    q(items); R = D + '/r2'; shutil.rmtree(R, ignore_errors=True); g(D, 'clone', '-q', M, R); r = sh([sys.executable, '-I', T, 'id', R, S], D); return r.stdout.strip() if r.returncode == 0 else 'X'
def same(n, y):
    global good, bad
    good += y; bad += not y; print('된다' if y else '안 된다', '|', n)
ID = lid([it('fix-a', A)]); same('목록 지문: 비면 NOTHING', lid([]) == 'NOTHING'); same('목록 지문: 제목만 바꾸면 그대로', len(ID) == 16 and lid([it('fix-a', A, t='다른 제목')]) == ID); same('목록 지문: 검수 번호가 바뀌면 새것', lid([it('fix-a', A, '5운영-1228-01')]) != ID)
# 담당 창 (대표 12/29 10:54)
g(C, 'checkout', '-qf', 'main'); CA = br('own-card', lambda: w(C, 'card/make.js', '1')); EN = br('own-env', lambda: w(C, 'card/env.js', '1')); SC = br('own-sc', lambda: w(C, '.github/selfcheck/build_cards.py', '1')); FK = br('own-fake', lambda: w(C, 'privacy2/a.txt', '1')); MIX = br('own-mix', lambda: (w(C, 'card/x.js', '1'), w(C, 'card/env.js', '2')))
body = lambda s: s in open(D + '/body').read()
t('0번이 명함 화면을 고치면 막힘', False, [it('own-card', CA, by='0')], '1번 창 몫'); t('1번이 명함 화면을 고치면 됨', True, [it('own-card', CA)]); t('1번이 낱장 짓는 프로그램을 고치면 두 창', False, [it('own-sc', SC)], 'review2'); t('두 창이 보면 됨 · 낱장 짓는 프로그램', True, [it('own-sc', SC, review2='마케-1230-15')]); t('2번이 낱장 짓는 프로그램을 고치면 막힘', False, [it('own-sc', SC, by='2')], '1번 창 몫')
t('1번이 봉투 공통 부품을 고치면 막힘', False, [it('own-env', EN)], '0번 창 몫'); t('0번이 봉투 공통 부품을 고치면 됨', True, [it('own-env', EN, by='0')])
t('담당 창 확인 번호가 있으면 됨 · 요청 글에 보임', True, [it('own-env', EN, ok=['총괄-1229-09'])], more=lambda R, b: body('담당 창 확인 총괄-1229-09')); t('다른 창 번호로는 안 됨', False, [it('own-env', EN, ok=['그때-1229-09'])], '0번 창 몫')
t('여러 창 몫 가운데 하나라도 확인이 없으면 막힘', False, [it('own-mix', MIX, by='2', ok=['총괄-1229-09'])], '1번 창 몫'); t('모두 확인이 있으면 됨', True, [it('own-mix', MIX, by='2', ok=['총괄-1229-09', '우리-1229-02'])])
t('만든 창 번호가 없으면 막힘', False, [{k: v for k, v in it('own-card', CA).items() if k != 'by'}], '만든 창'); t('없는 창 번호', False, [it('own-card', CA, by='9')], '만든 창'); t('확인 번호가 이상함', False, [it('own-card', CA, ok=['아무거나'])], '대장 번호')
t('담당 안 적힌 자리는 막지 않고 보임', True, [it('own-fake', FK)], more=lambda R, b: body('담당 안 적힌 파일 1개'))
g(C, 'checkout', '-qf', 'main')
# 넓은 검토 (대표 12/29 16:35) · 12/28 「이름 꼭 적기」 꼴: 한 화면이 두 프로그램을 쓰는데 하나만 고침
def two(): w(C, 'card/make.html', H % '<script src="make-one.js"></script><script src="make-wiz.js"></script>'); w(C, 'card/make-one.js', '1'); w(C, 'card/make-wiz.js', 'var e=p.get("edit")'); w(C, 'card/mine.html', H % '<a href="/card/make.html?biz=1">a</a>')
two(); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'two'); g(C, 'push', '-q', M, 'main'); BASE = g(C, 'rev-parse', 'HEAD')
ONE = br('name', lambda: w(C, 'card/make-one.js', '2')); I = [it('name', ONE, by='1')]; F = form(I)
same('안 고친 짝과 들어오는 길을 스스로 찾음', set(F['ways']) == {'화면 card/make.html', '안 고친 짝 card/make-wiz.js', '들어오는 길 card/make.html?edit=', '들어오는 길 card/make.html?biz=', '조건 카카오톡 안에서 열 때', '조건 두 번째로 열 때', '조건 철이나 행사가 끝난 뒤'})
def F2(f=lambda F: None, **k): x = fill(json.loads(json.dumps(F)), **k); f(x); return x
t('넓은 검토가 없으면 막힘', False, I, '넓은 검토가 없음', wide=None); t('다 보면 됨 · 요청 글에 보임', True, I, wide=F2(), more=lambda R, b: body('넓은 검토: 0번 창 · 총괄-1229-50 · 닿는 길 7개'))
t('안 고친 짝을 안 봤으면 막힘(12/28 일)', False, I, 'make-wiz.js', wide=F2(lambda x: x['ways'].pop('안 고친 짝 card/make-wiz.js')))
t('빈 표 그대로는 막힘', False, I, '안 본 길 7개', wide={**F, 'by': '0', 'no': '총괄-1229-50'}); t('흠이 있다고 적으면 막힘', False, I, '안 본 길 1개', wide=F2(lambda x: x['ways']['화면 card/make.html'].update(result='bad')))
t('본 것을 안 적으면 막힘', False, I, '안 본 길 1개', wide=F2(lambda x: x['ways']['화면 card/make.html'].update(saw='봄')))
t('만든 창이 넓게 보면 막힘', False, I, '만든 창', wide=F2(by='1', no='우리-1229-50')); t('검수한 창이 넓게 보면 막힘', False, I, '검수한 창', wide=F2(by='5', no='운영-1229-50')); t('남의 대장 번호로는 안 됨', False, I, '맞지 않음', wide=F2(no='그때-1229-50'))
t('만든 창이 스스로 검수하면 막힘', False, [it('name', ONE, by='1', r='우리-1229-08')], '스스로 검수'); t('모르는 창의 검수 번호', False, [it('name', ONE, by='1', r='아무-1229-08')], '어느 창')
NEW = br('name', lambda: w(C, 'card/make-one.js', '3')); t('넓게 본 뒤 내용이 바뀌면 막힘', False, [it('name', NEW, by='1')], '바뀜', wide=F2()); t('넓은 검토 글이 깨짐', False, [it('name', NEW, by='1')], '못 읽음', wide=[1])
g(C, 'checkout', '-qf', 'main')
def has(n, f, *want, no=None):
    F = form([it('h', br('h', f), by='1', ok=['총괄-1229-09'])]); same(n + ' · ' + ', '.join(want), bool(F) and all(x in F['ways'] for x in want) and no not in F['ways'])
has('화면만 고쳐도 짝이 나옴', lambda: w(C, 'card/make.html', open(C + '/card/make.html').read() + ' '), '안 고친 짝 card/make-wiz.js', '안 고친 짝 card/make-one.js', '여는 곳 card/make.html')
has('짝에 빈칸만 더해도 나옴', lambda: (w(C, 'card/make-one.js', '9'), w(C, 'card/make-wiz.js', 'var e=p.get("edit") ')), '함께 고친 짝 card/make-wiz.js')
has('쓰는 화면이 많아도 짝이 나옴', lambda: [w(C, 'card/p%d.html' % k, H % '<script src="make-one.js"></script>') for k in range(15)] + [w(C, 'card/make-one.js', '9')], '묶음 card', '안 고친 짝 card/make-wiz.js')
has('길 못 찾은 파일은 따로 나옴', lambda: (w(C, 'card/make-one.js', '9'), w(C, 'card/z.css', 'z')), '길 못 찾음 card/z.css')
has('폴더 주소로 부르는 그림', lambda: (w(C, 'card/make-wiz.js', 'var D="/card/img/"'), w(C, 'card/img/a.png', 'z')), '안 고친 짝 card/make-one.js', no='길 못 찾음 card/img/a.png')
has('지운 화면을 부르는 곳', lambda: os.remove(C + '/card/make.html'), '끊긴 연결 card/mine.html › card/make.html')
g(C, 'checkout', '-qf', 'main')
ONE = br('name', lambda: w(C, 'card/make-one.js', '2')); g(C, 'checkout', '-qf', 'main'); I = [it('name', ONE, by='1')]; F = form(I)
t('점만 찍으면 막힘', False, I, '안 본 길', wide=F2(lambda x: [v.update(result='none', saw='........') for v in x['ways'].values()])); t('모두 같은 말이면 막힘', False, I, '안 본 길', wide=F2(lambda x: [v.update(saw='눌러 보니 앞과 같음') for v in x['ways'].values()]))
t('창 번호가 목록 꼴이어도 죽지 않고 막힘', False, I, '맞지 않음', wide=F2(by=['6'])); w(C, 'z.md', 'z'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'md'); g(C, 'push', '-q', M, 'main'); t('상관없는 main 바뀜은 그대로 통과', True, I, wide=F2())
w(C, 'card/make-wiz.js', 'broken'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'wz'); g(C, 'push', '-q', M, 'main'); t('본 뒤 main 의 짝이 바뀌면 막힘', False, I, '같은 화면의 파일이 바뀜', wide=F2())
# 정한 창만 (대표 12/29 17:38 · 운영-1229-16 ② ③ ④ ⑤)
g(C, 'checkout', '-qf', 'main'); K = br('duty', lambda: w(C, 'card/k.html', H % '1')); N3 = br('n3', lambda: w(C, 'nori/n.html', H % '1')); Z = br('z0', lambda: w(C, 'card/env.js', '1')); PY = br('pay', lambda: w(C, 'card/pp.js', 'TossPayments(1)')); P0 = br('p0', lambda: w(C, 'privacy/index.html', H % '1'))
t('정한 검수 창이 아니면 막힘', False, [it('duty', K, by='1', r='AI-1229-09')], '검수는 5번 창 몫'); t('3번 것은 6번이 검수', True, [it('n3', N3, by='3', r='마케-1229-09')]); t('3번 것을 5번이 검수하면 막힘', False, [it('n3', N3, by='3')], '검수는 6번 창 몫')
t('정한 창이 아닌 창이 넓게 보면 막힘', False, [it('duty', K, by='1')], '넓게 볼 창은 0번', wide=fill(form([it('duty', K, by='1')]), '2'))
t('1번 것과 3번 것은 함께 묶임', True, [it('duty', K, by='1'), it('n3', N3, by='3', r='마케-1229-09')]); t('0번 것과 1번 것은 한 묶음에 못 넣고 까닭을 말함', False, [it('duty', K, by='1'), it('z0', Z, by='0')], '나눠 낼 것')
t('결제를 한 창만 보면 막힘(바뀐 줄)', False, [it('pay', PY, by='1')], 'review2'); t('결제를 두 창이 보면 됨', True, [it('pay', PY, by='1', review2='마케-1229-08')], more=lambda R, b: body('운영-1227-38 + 마케-1229-08')); t('두 번째가 다른 창이면 막힘', False, [it('pay', PY, by='1', review2='그때-1229-08')], '6번 창 번호')
t('0번이 만든 결제 화면은 4번이 넓게 봄', True, [it('p0', P0, by='0', review2='마케-1229-08')], more=lambda R, b: body('넓은 검토: 4번 창')); t('결제 화면 자리만으로도 두 창', False, [it('p0', P0, by='0')], 'review2')
# 손님 이름 · 전화를 적는 화면은 검수 둘 (운영-1230-20 ②)
for n, f in enumerate(['card/new/index.html', 'card/my/pick.js', 'card/pkg/edit/index.html', 'card/gift/index.html', 'card/keep.js', 'home/make/index.html', 'home/my/index.html', 'send/index.html']):
    g(C, 'checkout', '-qf', 'main'); Q = br('priv%d' % n, lambda: w(C, f, H % '1' if f.endswith('html') else 'var a=1')); t('개인정보 자리는 두 창 · ' + f, False, [it('priv%d' % n, Q, by='1')], 'review2')
t('두 창이 보면 됨', True, [it('priv7', Q, by='1', review2='마케-1229-08')])
L0 = 'a ' * 15000
g(C, 'checkout', '-qf', 'main'); I0 = open(C + '/index.html').read()
Q = br('body1', lambda: w(C, 'index.html', I0.replace('5\n', '5 색\n'))); t('이야기방 본체의 색만 고치면 검수 하나', True, [it('body1', Q, by='1')])
Q = br('body2', lambda: w(C, 'index.html', I0.replace('5\n', '5 휴대폰\n'))); t('이야기방 본체의 휴대폰 줄이면 두 창', False, [it('body2', Q, by='1')], 'review2')
Q = br('body3', lambda: w(C, 'index.html', I0.replace('5\n', L0 + ' 전화 ' + L0 + '\n'))); t('아주 긴 줄 속이어도 두 창', False, [it('body3', Q, by='1')], 'review2')
Q = br('body4', lambda: w(C, 'index.html', I0.replace('5\n', '++ 전화\n'))); t('더하기로 시작하는 줄도 놓치지 않음', False, [it('body4', Q, by='1')], 'review2')
# 6번이 넣어 본 흠 (마케-1230-15 ③ ~ ⑦)
def one(n, k, f, ok, word='review2'):
    g(C, 'checkout', '-qf', 'main'); Q = br(k, f); t(n, ok, [it(k, Q, by='1')], '' if ok else word)
one('손님 명함의 틀은 두 창', 'six0', lambda: w(C, '404.html', H % '1'), False); one('모바일 홈의 틀은 두 창', 'six1', lambda: w(C, 'home/v/index.html', H % '1'), False)
one('본체에서 주인 열쇠를 쓰면 두 창', 'six2', lambda: w(C, 'index.html', I0.replace('5\n', "5 localStorage.getItem('uri_card_ck')\n")), False)
for n, x in enumerate(["fetch('https://x.y/?a='+v)", "navigator.sendBeacon(u,v)", "new XMLHttpRequest()", '<input type="tel">', "<input type=tel>", "'<input type=\\'tel\\'>'", '++ paymentKey']):
    one('새로 더한 줄이면 두 창 · ' + x, 'send%d' % n, lambda: w(C, 'card/bar2.html', H % x), False)
one('밖으로 보내지 않는 부품은 검수 하나', 'send9', lambda: w(C, 'card/bar2.js', "var a='prefetch 안내';\n"), True)
one('본체에서 비슷한 낱말만 있으면 검수 하나', 'six3', lambda: w(C, 'index.html', I0.replace('5\n', '5 back ckeck lock\n')), True)
g(C, 'checkout', '-qf', 'main'); w(C, 'card/old.js', "fetch('/a');\nvar c=1;\n"); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'oldf'); g(C, 'push', '-q', M, 'main')
one('앞부터 있던 보내는 줄은 안 건드렸으면 검수 하나', 'send10', lambda: w(C, 'card/old.js', "fetch('/a');\nvar c=2;\n"), True)
has('손님 명함의 틀이면 짓는 도구 줄', lambda: w(C, '404.html', H % '2'), '짓는 도구 404.html'); has('모바일 홈의 틀이면 짓는 도구 줄', lambda: w(C, 'home/v/index.html', H % '2'), '짓는 도구 home/v/index.html'); has('낱장의 서버 주소면 짓는 도구 줄', lambda: w(C, 'lf/config.js', '2'), '짓는 도구 lf/config.js')
g(C, 'checkout', '-qf', 'main')
has('함께 쓰는 부품이면 사랑흐름 줄', lambda: w(C, 'card/env.js', '1'), '사랑흐름 card/env.js'); has('낱장을 짓는 프로그램이면 그 줄', lambda: w(C, '.github/selfcheck/build_cards.py', 'zz'), '짓는 도구 .github/selfcheck/build_cards.py'); has('안 부르는 자료를 고쳐도 보임', lambda: w(C, 'seed/zz.json', '{}'), '길 못 찾음 seed/zz.json')
g(C, 'checkout', '-qf', 'main'); w(C, 'card/dm.html', H % ''.join('<a href="/card/mk.html?a%s=1">x</a>' % c for c in 'bcdefg')); w(C, 'card/mk.html', H % '1'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'mk'); g(C, 'push', '-q', M, 'main'); MK = br('mk2', lambda: w(C, 'card/mk.html', H % '2'))
def nn(x, pre): [v.update(result='none', saw='글자만 고쳐서 상관없음') for k, v in x['ways'].items() if k.startswith(pre)]; return x
IM = [it('mk2', MK, by='1')]; t('상관없는 길은 한 까닭으로 묶어 적어도 됨', True, IM, wide=nn(fill(form(IM)), '들어오는 길')); t('화면과 조건까지 한 까닭으로는 안 됨', False, IM, '안 본 길', wide=nn(fill(form(IM)), ''))
g(C, 'checkout', '-qf', 'main')
# main 이 앞서 간 뒤
g(C, 'checkout', '-qf', 'main'); w(C, 'new.txt', 'n'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'm2'); g(C, 'push', '-q', M, 'main')
t('main 이 앞서 갔어도 그 위에 얹음', True, [it('fix-a', A)], more=lambda R, b: tree(R, b, 'new.txt') == 'n' and 'ONE' in tree(R, b, 'index.html') and '목록 지문: ' + ID in open(D + '/body').read())
same('목록 지문: main 이 바뀌어도 그대로', lid([it('fix-a', A)]) == ID)
g(C, 'checkout', '-qf', 'main'); w(C, 'index.html', H % 'UNO\n2\n3\n4\n5\n6\n7\n8\n9'); g(C, 'add', '-A'); g(C, 'commit', '-qm', 'm3'); g(C, 'push', '-q', M, 'main')
t('main 이 같은 줄을 바꿨으면 멈춤', False, [it('fix-a', A)], '부딪침')
shutil.rmtree(D); print('된다', good, '· 안 된다', bad); sys.exit(bool(bad))
