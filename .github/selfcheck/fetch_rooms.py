# -*- coding: utf-8 -*-
# 261121 검색 엔진 재료 — 서버가 고른 공개 방(recSeoRooms: 열린 모임 · 열림 · 시험 방 아님 · 「누구나」 사진 3장 이상)마다
# 게시물을 받아 seed/rooms/C-xxxx.json 으로. 닫힌 방 · 사람 이름 · 댓글 · 열쇠는 담지 않음.
# 261228 [0번 총괄창 · 5운영-1228-29 ②] 잠깐 못 받은 방은 세 번까지 다시 받고, 그래도 안 되면 앞 재료를 그대로 둠(방 소개가 지워지지 않게) · 닫혔다고 서버가 분명히 답한 방만 지움
# 쓰는 법: python3 .github/selfcheck/fetch_rooms.py (저장소 맨 위) → 이어서 build_pages.py
import json, os, glob, time, urllib.request
G = 'https://script.google.com/macros/s/AKfycbyxGWMrhY9Ffihk56ve-8s_S87fdkg_WEMpJO7q3FZRkdlBZWwkWo8m2Gs-fBbrhoVMOg/exec'
NCP = 'https://kr.object.ncloudstorage.com/uriyagi-photo/'
SKIP = {'C-0295'}   # 안내 방은 /guide/ 가 맡음
out_dir = os.path.join(os.getcwd(), 'seed', 'rooms'); os.makedirs(out_dir, exist_ok=True)


def call(body):
    req = urllib.request.Request(G, data=json.dumps(body).encode(), headers={'Content-Type': 'text/plain;charset=utf-8'})
    return json.loads(urllib.request.urlopen(req, timeout=60).read().decode())


END = time.time() + float(os.environ.get('ROOMS_MAX', '600'))   # 이 시간이 지나면 더 안 부르고 남은 방은 앞 재료 그대로(작업이 시간에 걸려 통째로 끊기지 않게)
CLOSED = {'NO_KEY', 'ROOM'}   # 서버가 「열린 방이 아님」으로 답하는 까닭


def ask(body):   # 답이 분명할 때까지 세 번 → (답, 까닭) · 답이 None 이면 잠깐 못 받은 것
    why = ''
    for n in range(3):
        if time.time() > END: return None, why or '시간이 다 됨'
        try:
            a = call(body)
            if isinstance(a, dict) and (a.get('status') == 'ok' or a.get('reason') in CLOSED): return a, ''
            why = str(a)[:80]
        except Exception as e: why = str(e)[:80]
        if n < 2: time.sleep(float(os.environ.get('ROOMS_WAIT', '4')) * (n + 1))
    return None, why


def img(n):
    if isinstance(n, dict):
        k = n.get('s') or n.get('m')
        if k: return NCP + k
    return ''


lst, _w = ask({'action': 'recSeoRooms'})
if lst is None or lst.get('status') != 'ok': raise SystemExit('방 목록을 못 받음 · 멈춤 · 아무것도 안 바꿈 · ' + _w)
rooms = [r for r in (lst.get('rooms') or []) if r.get('com') not in SKIP]
print('공개 방', len(rooms))
keep = set(); held = []
for meta in rooms:
    c = meta['com']
    d, w1 = ask({'action': 'recHome', 'c': c, 'lite': '1', 'n': '60', 'mode': 'new'})
    f, w2 = ask({'action': 'recSeoRoom', 'c': c})
    if (d and (d.get('status') != 'ok' or d.get('room') != '열린 모임')) or (f and f.get('status') != 'ok'):   # 둘 가운데 하나라도 닫혔다고 하면 지움
        print(c, '건너뜀 · 열린 방이 아님'); continue
    if d is None or f is None:
        keep.add(c); held.append(c); print('::warning::%s 잠깐 못 받음 · 앞 재료 그대로 · %s' % (c, w1 or w2)); continue
    items = []
    for it in (f.get('items') or []):
        ims = [NCP + k for k in (it.get('imgs') or []) if k]
        if ims: items.append({'id': it.get('id'), 'title': (it.get('title') or '').strip(), 'text': str(it.get('text') or '').strip()[:400], 'when': it.get('when') or '', 'cat': it.get('cat') or '', 'imgs': ims})
    ups = [{'c': u.get('com'), 'name': u.get('name')} for u in (d.get('ups') or []) if u.get('com')]
    downs = [{'c': u.get('com'), 'name': u.get('name')} for u in (d.get('subs') or []) if isinstance(u, dict) and u.get('com')]
    o = {'com': c, 'name': d.get('comName') or meta.get('name') or c, 'intro': d.get('intro') or meta.get('intro') or '', 'frame': meta.get('frame') or '',
         'frameName': meta.get('frameName') or '', 'gos': meta.get('gos') or [], 'cats': [x.get('name') for x in (d.get('cats') or []) if isinstance(x, dict)],
         'ups': ups, 'downs': downs, 'items': items}
    json.dump(o, open(os.path.join(out_dir, c + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    keep.add(c)
    print(c, o['name'], '게시물', len(items), '그림', sum(len(i['imgs']) for i in items))
# 더는 공개가 아닌 방(닫혔거나 숨김)의 재료는 지움 → 페이지도 다음 build 에서 빠짐
for f in glob.glob(os.path.join(out_dir, 'C-*.json')):
    if os.path.basename(f)[:-5] not in keep and lst.get('status') == 'ok':
        os.remove(f); print('지움', os.path.basename(f))
print('받은 방', len(keep) - len(held), '· 앞 재료 그대로 둔 방', len(held))
