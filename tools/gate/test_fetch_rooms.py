# ★ 현재 버전 ▶ tools/gate/test_fetch_rooms.py · v0.1 · 261228 · 쓰는 법: python3 tools/gate/test_fetch_rooms.py (uriyagi 안에서) · 가짜 서버 답으로 방 재료 받기를 봄 · 실제 서버 안 부름
import io, json, os, runpy, sys, tempfile, contextlib, urllib.request
S = os.path.abspath('.github/selfcheck/fetch_rooms.py'); os.environ.update(ROOMS_WAIT='0'); ok = ng = 0
def t(n, w):
    global ok, ng; ok += bool(w); ng += not w; print('된다   ' if w else '안 된다', '·', n)
def run(rooms, home={}, seo={}, lst=None, old=('C-0001', 'C-0002', 'C-0003')):   # home · seo: 방 → 답 차례(예외도 됨) · 마지막 답이 되풀이됨
    d = tempfile.mkdtemp(); os.makedirs(d + '/seed/rooms'); cnt = {}
    for c in old: open('%s/seed/rooms/%s.json' % (d, c), 'w').write('앞 재료')
    def fake(req, timeout=0):
        b = json.loads(req.data); a = b['action']; c = b.get('c'); k = (a, c); n = cnt[k] = cnt.get(k, 0) + 1
        if a == 'recSeoRooms': r = lst or [{'status': 'ok', 'rooms': [{'com': x} for x in rooms]}]
        elif a == 'recHome': r = home.get(c) or [{'status': 'ok', 'room': '열린 모임', 'comName': c}]
        else: r = seo.get(c) or [{'status': 'ok', 'items': [{'id': '1', 'imgs': ['a']}]}]
        r = r[min(n, len(r)) - 1]
        if isinstance(r, Exception): raise r
        return io.BytesIO(r if isinstance(r, bytes) else json.dumps(r).encode())
    old_u, cw, e = urllib.request.urlopen, os.getcwd(), 0; urllib.request.urlopen = fake; os.chdir(d); o = io.StringIO()
    try:
        with contextlib.redirect_stdout(o): runpy.run_path(S)
    except SystemExit as x: e = x.code
    finally: urllib.request.urlopen = old_u; os.chdir(cw)
    return {f[:-5]: ('앞' if open(d + '/seed/rooms/' + f).read() == '앞 재료' else '새') for f in os.listdir(d + '/seed/rooms')}, e, cnt, o.getvalue()
A = ['C-0001', 'C-0002', 'C-0003']; X = OSError('끊김'); new = {c: '새' for c in A}
t('모두 받으면 모두 새것', run(A)[0] == new)
t('한 번 끊겼다 되면 새것', run(A, {'C-0002': [X, {'status': 'ok', 'room': '열린 모임'}]})[0] == new)
t('방 하나를 끝내 못 받으면 그 방만 앞 재료', run(A, {'C-0002': [X]})[0] == {**new, 'C-0002': '앞'})
t('사진 목록만 못 받아도 앞 재료(빈 소개로 덮지 않음)', run(A, seo={'C-0002': [X]})[0] == {**new, 'C-0002': '앞'})
t('서버가 바쁘다고 답해도 앞 재료', run(A, {'C-0002': [{'status': 'err', 'reason': 'BUSY'}]})[0] == {**new, 'C-0002': '앞'})
t('깨진 답이 와도 앞 재료', run(A, seo={'C-0002': [b'<html>']})[0] == {**new, 'C-0002': '앞'})
G = {'C-0001': '새', 'C-0003': '새'}
t('목록에서 빠진 방은 지움', run(['C-0001', 'C-0003'])[0] == G)
t('닫힌 방으로 답하면 지움', run(A, {'C-0002': [{'status': 'ok', 'room': '닫힌 모임'}]})[0] == G)
t('열쇠가 있어야 하는 방이면 지움', run(A, {'C-0002': [{'status': 'err', 'reason': 'NO_KEY'}]})[0] == G)
t('한쪽은 못 받고 한쪽이 닫혔다고 하면 지움', run(A, {'C-0002': [X]}, {'C-0002': [{'status': 'err', 'reason': 'ROOM'}]})[0] == G)
r = run(A, lst=[X]); t('방 목록을 못 받으면 멈추고 아무것도 안 바꿈', r[1] and r[0] == {c: '앞' for c in A})
r = run(['C-0001', 'C-0009'], {'C-0009': [X]}); t('처음 보는 방을 못 받으면 만들지 않음', 'C-0009' not in r[0])
os.environ['ROOMS_MAX'] = '-1'; r = run(A); t('시간이 다 되면 부르지 않고 앞 재료 그대로', r[0] == {c: '앞' for c in A} and not r[2])
print('된다', ok, '· 안 된다', ng); sys.exit(ng > 0)
