# 선물 받는 길 점검 · 261220 · 대표 21:00 「시스템으로 · 같은 망신 되풀이 금지」
# 짧은 주소로 ① 처음 열기 ② 같은 휴대폰에서 다시 열기 ③ 이미 받은 뒤 열기 ④ 틀린 열쇠 ⑤ 아직 안 지어진 번호(404 → /g/) ⑥ 본부 미리 보기(view=1)
# 서버는 가짜 답(이 파일 안 견본 명함) · 화면 파일은 이 저장소 것 · 한 곳이라도 틀리면 실패(빨간 불)
import asyncio, json, os, sys
from playwright.async_api import async_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
GK = 'a1b2c3d4' + 'e5f6' * 6
CARD = {'status': 'ok', 'no': 'C-1999', 'kind': '주문 제작', 'name': '견본', 'co': '견본 상회', 'title': '대표', 'to': '견본', 'hand': '1', 'pre': '',
        'front': 'https://uriyagi.kr/og-image.png', 'back': '', 'face': '', 'cover': '', 'th': 'dk', 'st': '010-0000-0000', 'tel': '', 'fax': '', 'mail': '', 'web': '',
        'addr': '', 'intro': '견본 소개', 'links': [], 'i18n': {}, 'hanja': '', 'way': 'gift', 'paid': 1}
USED_NO = '1998'
MIME = {'.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg'}
def gpage(no):
    p = os.path.join(R, 'g', '1016', 'index.html')   # 지어진 짧은 주소 화면 하나를 본으로(번호만 바꿈)
    src = open(p, encoding='utf-8').read() if os.path.exists(p) else None
    return src.replace('1016', no) if src else None
async def site(route):
    u = route.request.url.split('#')[0]; path = u.split('uriyagi.kr', 1)[1].split('?')[0]
    if path.startswith('/g/') and path.strip('/') not in ('g', 'g/index.html'):
        no = path.strip('/').split('/')[1]
        body = gpage(no) if no in ('1999', USED_NO) else open(os.path.join(R, 'g', no, 'index.html'), encoding='utf-8').read() if os.path.exists(os.path.join(R, 'g', no, 'index.html')) else None
        if body is None: body = open(os.path.join(R, '404.html'), encoding='utf-8').read(); return await route.fulfill(status=404, content_type=MIME['.html'], body=body)
        return await route.fulfill(status=200, content_type=MIME['.html'], body=body)
    f = os.path.join(R, path.lstrip('/'))
    if os.path.isdir(f): f = os.path.join(f, 'index.html')
    if not os.path.exists(f): return await route.fulfill(status=404, content_type=MIME['.html'], body=open(os.path.join(R, '404.html'), encoding='utf-8').read())
    await route.fulfill(status=200, content_type=MIME.get(os.path.splitext(f)[1], 'application/octet-stream'), body=open(f, 'rb').read())
async def gas(route):
    try: q = json.loads(route.request.post_data or '{}')
    except Exception: q = {}
    a = q.get('action'); s = str(q.get('s', ''))
    if a == 'recGiftShort':
        n, k = s[:4], s[4:]
        if n == USED_NO: d = {'status': 'err', 'reason': 'USED', 'url': 'https://uriyagi.kr/card/C-' + n + '/'}
        elif n in ('1999', '1997') and GK.startswith(k): d = {'status': 'ok', 'url': 'https://uriyagi.kr/card/gift/?c=C-' + n + '&g=' + GK, 'g': GK, 'card': dict(CARD, no='C-' + n)}
        else: d = {'status': 'err', 'reason': 'NONE'}
    elif a == 'recCardGet': d = dict(CARD, no=q.get('no', 'C-1999')) if q.get('g') == GK else {'status': 'err'}
    else: d = {'status': 'ok'}
    await route.fulfill(status=200, content_type='application/json', body=json.dumps(d, ensure_ascii=False))
async def main():
    bad = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        async def ctx():
            c = await b.new_context(viewport={'width': 412, 'height': 860}, is_mobile=True, has_touch=True)
            await c.route('https://uriyagi.kr/**', site); await c.route('https://script.google.com/**', gas); await c.route('https://script.googleusercontent.com/**', gas)
            return c
        async def card_ok(pg, label, view=False):
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
            try: await pg.wait_for_function("document.getElementById('cd')&&document.getElementById('cd').innerHTML.length>200", timeout=25000)
            except Exception: bad.append(label + ' · 명함이 안 그려짐'); return
            if errs: bad.append(label + ' · 화면 오류 ' + errs[0])
            if not view:
                try:
                    if await pg.query_selector('#cenv'): await pg.tap('text=바로 보기', timeout=5000); await pg.wait_for_timeout(1200)
                    t = await pg.query_selector_all('.vs button')
                    if t:
                        await t[1].tap(timeout=5000); await pg.wait_for_timeout(1200); await t[0].tap(timeout=5000); await pg.wait_for_timeout(1500)
                        if not await pg.evaluate("document.getElementById('cd').innerHTML.length>200"): bad.append(label + ' · 단추 누른 뒤 명함이 사라짐')
                except Exception as e: bad.append(label + ' · 단추가 안 눌림 ' + str(e)[:60])
        async def env_first(pg, label):   # v2 · 261223 봉투 먼저(build_cards v7.9) — 서버 답과 상관없이 봉투가 뜨고, 누르면 받는 화면으로 넘어감
            try: await pg.wait_for_selector('#cenv .env .back', timeout=8000); await pg.wait_for_timeout(300); await pg.tap('#cenv .sk', timeout=5000)
            except Exception as e: bad.append(label + ' · 봉투가 안 뜸 ' + str(e)[:60])
        async def text_has(pg, label, want):
            try: await pg.wait_for_function('document.body.innerText.indexOf(%s)>=0' % json.dumps(want), timeout=20000)
            except Exception: bad.append(label + ' · 「' + want + '」 안 나옴 · 보인 것: ' + (await pg.inner_text('body'))[:40].replace('\n', ' '))
        c = await ctx(); pg = await c.new_page()
        await pg.goto('https://uriyagi.kr/g/1999/?' + GK[:8]); await env_first(pg, '① 처음 열기'); await card_ok(pg, '① 처음 열기')
        await pg.goto('https://uriyagi.kr/g/1999/?' + GK[:8]); await env_first(pg, '② 같은 휴대폰 다시 열기'); await card_ok(pg, '② 같은 휴대폰 다시 열기')
        await pg.goto('https://uriyagi.kr/card/gift/'); await card_ok(pg, '②-2 받은 링크 없이 다시 열기')
        await c.close()
        c = await ctx(); pg = await c.new_page(); await pg.goto('https://uriyagi.kr/g/' + USED_NO + '/?' + GK[:8]); await text_has(pg, '③ 받은 뒤 열기', '이미 받으신 명함입니다'); await c.close()
        c = await ctx(); pg = await c.new_page(); await pg.goto('https://uriyagi.kr/g/1999/?deadbeef'); await text_has(pg, '④ 틀린 열쇠', '아직 준비 중'); await c.close()
        # ⑦ 261228 · 총괄-1228-13 ⑧ 열쇠 없이 열기 — 지어진 짧은 주소 화면 모두 · 안내가 나오고 화면 오류가 없어야 함
        for no in ['index.html', '1999'] + sorted(x for x in os.listdir(os.path.join(R, 'g')) if x.isdigit()):
            c = await ctx(); pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
            await pg.goto('https://uriyagi.kr/g/' + no + ('' if no == 'index.html' else '/')); await text_has(pg, '⑦ 열쇠 없이 열기 ' + no, '아직 준비 중')
            if errs: bad.append('⑦ 열쇠 없이 열기 ' + no + ' · 화면 오류 ' + errs[0])
            await c.close()
        c = await ctx(); pg = await c.new_page(); await pg.goto('https://uriyagi.kr/g/1997/?' + GK[:8]); await card_ok(pg, '⑤ 아직 안 지어진 번호'); await c.close()
        c = await ctx(); pg = await c.new_page(); await pg.goto('https://uriyagi.kr/g/1999/?' + GK[:8] + '&view=1'); await env_first(pg, '⑥ 본부 미리 보기'); await card_ok(pg, '⑥ 본부 미리 보기', view=True)
        if 'view=1' not in pg.url: bad.append('⑥ 본부 미리 보기 · 보기 전용으로 안 열림')
        await c.close(); await b.close()
    print('선물 받는 길 점검 ·', '이상 없음 (일곱 길)' if not bad else '틀린 곳 %d' % len(bad))
    for x in bad: print('  ✕', x)
    sys.exit(1 if bad else 0)
asyncio.run(main())
