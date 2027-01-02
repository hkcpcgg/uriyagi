# [우리이야기] 명함 주소 미리보기 페이지 · build_cards.py · v7.11 · 261230 · 1번 우리창 · [대표 12/30 22:33 OK 명함 시안 2] 선물 링크(/card/gift/C-번호/ · /g/번호넷/)의 카톡 그림은 「사랑흐름에서 보낸 디지털 명함 선물입니다」 · 봉투에 「○○ 님께 · 사랑흐름 드림」(og-gift.png) · 두 그림 모두 봉투와 바탕이 명함 색을 따라감(23:41 「ok」) · 주인이 돌리는 명함 주소의 그림은 「○○ 드림」(og.png) 그대로 · (이전) v7.8 · 261221 · 짧은 주소가 있는 명함은 명함 주소 · 짧은 주소 미리보기 그림 = 봉투 하나(총괄-1221-07 ㄴ) · v7.6 · 261220 · 선물 카톡 미리보기 그림 = 봉투(대표 22:03 OK · 1우리) · v7.4 · 261220 · 선물 짧은 주소 /g/번호넷/ · v7.3 · 261220 · 받기 전 명함도 몸은 늘 새 404 · 얼굴 그림(og)은 지킴(우리-1220-16) · v7 · 261220 · 총괄-1220-02 · 전달 대기 선물 명함은 /card/gift/C-번호/ 선물 링크 미리보기(이름 · 상호 · 직함)를 받기 전에 지어 둠 · 열면 받는 화면으로 넘김 · (이전) build_cards.py · v6 · 261218 견본 두 장은 noindex 걷고 설명 넣음(실수 목록 46) · v5 · 261212 · 모바일 홈페이지 정적 페이지 /home/C-번호/ · sitemap-home.xml 더함 · (v4) 261130 · 견본 두 장 card/sample/ · card/sample/free/ 도 404 로 새로 · (v3) 261130 · 머리에 CARD_SEED(이름 · 사진)를 넣어 서버 답 전에 명함 모습부터(대표 「두세 바퀴」) · (v2) 서버를 POST 로 부름(GET 은 JSON 이 안 옴)
# 왜: 새 명함 주소(/card/C-번호/)는 404.html 로 열려(상태 404) 카톡 · 문자가 미리보기 그림을 못 만듦 · 링크만 감(대표 21:26)
# 무엇: 열린 명함마다 /card/C-번호/index.html 을 404.html 그대로 복사하고 머리의 제목 · og 그림만 그 명함 것으로 바꿈
#   + 그림: 무료는 앞면 사진 · 주문 제작은 배경 · 얼굴 사진 · 없으면 이름 · 상호 · 직함을 그린 og.png(브랜드 색)
#   + 검색에는 안 올림(noindex 그대로) · 전화 · 메일은 머리에 안 넣음
#   + 내리거나 가린 명함은 페이지를 이름 · 사진 없는 빈 판으로 덮음(미리보기로 남지 않게 · 폴더는 지우지 않음)
#   + 손으로 지은 견본(C-1001 ~ 1003 처럼 표시 줄이 없는 폴더)은 건드리지 않음
# 명함 목록은 공개 recCardGet 을 번호 차례로 부름(og=1 이면 서버가 열림 수를 세지 않음 · 서버 ①Code v147)
import json, os, re, sys, hashlib, shutil, urllib.request, urllib.parse
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MARK = '<!-- card-pages 자동 · build_cards.py -->'
cfg = open(os.path.join(ROOT, 'lf', 'config.js'), encoding='utf-8').read()
GAS = re.search(r"rec:\s*'([^']+)'", cfg).group(1)
TPL = open(os.path.join(ROOT, '404.html'), encoding='utf-8').read()
BASE = 'https://uriyagi.kr/card/'

def get(no):
    body = json.dumps({'action': 'recCardGet', 'no': no, 'og': '1'}).encode()   # v2 · 방 소개 페이지(fetch_rooms.py)처럼 POST
    for _ in range(3):
        raw = b''
        try:
            req = urllib.request.Request(GAS, data=body, headers={'Content-Type': 'text/plain;charset=utf-8'})
            raw = urllib.request.urlopen(req, timeout=60).read()
            return json.loads(raw.decode('utf-8'))
        except Exception as e:
            err = str(e) + ' · ' + raw[:80].decode('utf-8', 'replace')
    print(no, '못 받음', str(err)[:100]); return None

def esc(s):
    return str(s or '').replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;').replace('>', '&gt;')

def draw(path, c):
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:   # v7.1 그림 도구가 없으면 공통 그림으로(멈추지 않음)
        return False
    fp = None
    for f in ['/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc', '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc']:
        if os.path.exists(f): fp = f; break
    if not fp:
        open('/tmp/card_needfont', 'w').write('1'); return False
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), '#F4EEE4'); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 14], fill='#1E4A76'); d.rectangle([0, H - 14, W, H], fill='#C9A96E')
    nm = c.get('name') or c.get('co') or ''
    sub = ' · '.join([x for x in [c.get('co') if c.get('co') != nm else '', c.get('title')] if x])
    f1 = ImageFont.truetype(fp, 96); f2 = ImageFont.truetype(fp, 44); f3 = ImageFont.truetype(fp, 30)
    d.text((W / 2, 260), nm, font=f1, fill='#2E3A46', anchor='mm')
    if sub: d.text((W / 2, 370), sub, font=f2, fill='#7A3520', anchor='mm')
    d.text((W / 2, 520), '디지털 명함 · uriyagi.kr', font=f3, fill='#1E4A76', anchor='mm')
    im.save(path, 'PNG', optimize=True); return True

# ★v7.11 봉투 색 = 명함 색(대표 12/30 23:41 「ok」) — 색은 여기 적지 않고 화면이 쓰는 표를 읽음: 업종 card/look/trades.js · job.js / 나머지 바탕색 card/env.js BASE / 손님이 따로 고른 봉투 사랑흐름 card/pack.js
def _rd(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
def _tones():
    H = r"'(#[0-9A-Fa-f]{3,6})'"; T = {}
    for m in re.finditer(r"\{k:'(\w+)',g:.*?c:\[(.*?)\]\}", _rd('card/look/trades.js'), re.S):
        T[m.group(1)] = {q[0]: q[1:] for q in re.findall(r"P\(\d,'([^']+)'," + ','.join([H] * 6), m.group(2))}   # 이름: 바탕 · 칸 · 글자 · 버튼 · 버튼 글자 · 무늬
    J = {m.group(1): (m.group(2), re.findall(r"'([^']+)'", m.group(3))) for m in re.finditer(r"\{k:'(\w+)',n:.*?tr:'(\w+)',c:\[(.*?)\]", _rd('card/look/job.js'))}
    B = {k: v for k, *v in re.findall(r"(\w+):\[" + ','.join([H] * 3) + r"\]", re.search(r'var BASE=\{(.*?)\};', _rd('card/env.js')).group(1))}
    return T, J, B
TONES = None; PACK = None
def pack_env(k):   # 따로 고른 봉투 [바탕, 무늬, 글자] · 못 읽으면 명함 색으로
    global PACK
    if PACK is None:
        PACK = {}
        try:
            t = urllib.request.urlopen('https://www.loveflow.ai.kr/card/pack.js', timeout=20).read().decode('utf-8')
            for m in re.finditer(r"\{ ?k: ?'(\w+)'[^\n]*?v: ?\[(\[.*?\])\] ?\}", t):
                for n, q in enumerate(re.findall(r"\[([^\[\]]+)\]", m.group(2))): PACK[m.group(1) + '-%d' % (n + 1)] = re.findall(r"'(#[0-9A-Fa-f]{3,6})'", q)[:3]
        except Exception as e: print('봉투 표 못 읽음', str(e)[:60])
    v = PACK.get(k); return v if v and len(v) == 3 else None
def tone(c):   # (봉투 바탕, 봉투 글자, 그림 바탕, 큰 글자, 첫 줄)
    global TONES
    if TONES is None: TONES = _tones()
    T, J, B = TONES; th = str(c.get('th') or ''); m = re.match(r'^t-([a-z]+)-([1-3])$', th); e = str((c.get('pk') or {}).get('env') or '')
    if c.get('kind') and c.get('kind') != '주문 제작': e = 'hanji-1'   # 무료 명함은 기본 봉투
    out = None
    if m and m.group(1) in J:
        t, ns = J[m.group(1)]; q = T.get(t, {}).get(ns[min(int(m.group(2)), len(ns)) - 1])
        if q:
            dk = sum(int(q[0][i:i + 2], 16) * w for i, w in ((1, .299), (3, .587), (5, .114))) < 70   # 아주 짙은 바탕은 무늬 색으로(job.js dark 와 같음)
            out = (q[5], q[2], '#F5EFE6', '#283040', q[5]) if dk else (q[0], q[2], q[1], q[2], q[3])
    if not out: b = B.get(th) or B['dk']; out = (b[0], b[2], '#F5EFE6', '#283040', b[0])
    p = pack_env(e) if e and not e.startswith('trade') else None
    return (p[0], p[2]) + ((out[2:]) if m else ('#F5EFE6', '#283040', '#1E4A76')) if p else out
def to_nm(s):   # 받는 분 뒤에 「님께」 · env.js rcv() 와 같은 규칙(이미 적혀 있으면 두 번 안 붙임)
    s = str(s).strip(); k = re.sub(r'[\s~!.,^♡♥❤\uFE0F…]+$', '', s) or s
    return s if re.search(r'(께|에게|귀하|외 \d+분)$', k) else k + ('께' if k.endswith('님') else ' 님께')
def draw_env(path, c, gift=False):   # 카톡 미리보기 = 봉투 · gift 는 선물 링크(○○ 님께 · 사랑흐름 드림) · 아니면 주인이 돌리는 것(○○ 드림)
    try:
        from PIL import Image, ImageDraw, ImageFont, ImageFilter
    except ImportError:
        return False
    import math, datetime
    fb = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'; fr = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
    if not os.path.exists(fb) or not os.path.exists(fr):
        open('/tmp/card_needfont', 'w').write('1'); return False
    bg, ink, pan, big, top = tone(c); S = 2; F = lambda p, n: ImageFont.truetype(p, int(n), index=1)
    rgb = lambda h: tuple(int((h if len(h) == 7 else '#' + ''.join(x * 2 for x in h[1:]))[i:i + 2], 16) for i in (1, 3, 5))
    mix = lambda a, b, k: tuple(round(x * (1 - k) + y * k) for x, y in zip(rgb(a), rgb(b)))
    lit = sum(x * y for x, y in zip(rgb(bg), (.299, .587, .114))) > 150
    nm = c.get('name') or c.get('co') or ''; sub = ' · '.join([x for x in [c.get('co') if c.get('co') != nm else '', c.get('title')] if x])
    W, H, ew, eh = 1200 * S, 630 * S, 600 * S, 450 * S; ex, ey = 540 * S, 90 * S
    im = Image.new('RGB', (W, H), pan); sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).rounded_rectangle([ex, ey + 14 * S, ex + ew, ey + eh + 14 * S], 22 * S, fill=80)
    im.paste((40, 34, 30), (0, 0), sh.filter(ImageFilter.GaussianBlur(16 * S)))
    e = Image.new('RGB', (ew, eh), bg); g = ImageDraw.Draw(e); P = lambda v: v * S
    def fit(p, t, n, w):   # 긴 이름은 글자를 줄이고, 그래도 길면 끝을 줄임
        while n > 20 and F(p, n * S).getlength(t) > w * S: n -= 1
        while len(t) > 2 and F(p, n * S).getlength(t) > w * S: t = t[:-2] + '…'
        return F(p, n * S), t
    fold = mix(bg, '#000000', .2)
    g.line([(0, 0), (ew // 2, int(eh * .483)), (ew, 0)], fill=fold, width=P(2), joint='curve')
    cx, cy = ew // 2, int(eh * .483); r = P(43)
    for k in range(r * 2):   # 봉인 둘레 초록에서 금빛
        x = cx - r + k; hh = int(math.sqrt(max(0, r * r - (k - r) ** 2))); u = k / (r * 2); g.line([(x, cy - hh), (x, cy + hh)], fill=mix('#2E8B57', '#C9B43A', u * 2) if u < .5 else mix('#C9B43A', '#C9A96E', u * 2 - 1))
    g.ellipse([cx - P(38), cy - P(38), cx + P(38), cy + P(38)], fill='#FFFDF8'); g.ellipse([cx - P(33), cy - P(33), cx + P(33), cy + P(33)], outline='#E9DFCF', width=S)
    ht = [(cx + 16 * math.sin(a) ** 3 * 1.38 * S, cy - (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) * 1.38 * S - P(1)) for a in [math.pi * 2 * k / 120 for k in range(121)]]
    g.polygon(ht, fill='#FFD0BC'); g.line(ht, fill='#B79A45', width=P(3), joint='curve')
    st = Image.new('RGBA', (P(82), P(98)), (0, 0, 0, 0)); q = ImageDraw.Draw(st); q.rectangle([0, 0, P(81), P(97)], fill='#FFFDF6', outline='#CFC6B2', width=S); q.rectangle([P(5), P(5), P(76), P(92)], fill='#E3EEDC', outline='#C9A15D', width=S)
    for a, b, w in ((14, 36, 15), (27, 50, 20), (40, 64, 25)): q.polygon([(P(41), P(a)), (P(41 - w), P(b)), (P(41 + w), P(b))], fill='#1F6B45')
    q.rectangle([P(37), P(64), P(45), P(72)], fill='#6B4A2E'); q.text((P(41), P(82)), '사랑흐름', font=F(fb, P(12)), fill='#5B5140', anchor='mm')
    st = st.rotate(-3, expand=True, resample=Image.BICUBIC); e.paste(st, (P(423), P(18)), st)
    pc = '#5B5F6E' if lit else '#E9E2D2'; px, py = P(308), P(90)   # 소인
    g.ellipse([px - P(46), py - P(46), px + P(46), py + P(46)], outline=pc, width=P(3)); g.text((px, py + P(8)), datetime.date.today().strftime('%Y. %m. %d'), font=F(fb, P(13)), fill=pc, anchor='mm'); g.text((px, py - P(17)), '사랑흐름', font=F(fb, P(12)), fill=pc, anchor='mm')
    for k in range(3):
        g.line([(px + P(52) + P(x), py + P(-20 + k * 19) + math.sin(x / 9.5) * P(5)) for x in range(0, 62)], fill=pc, width=P(3))
    rx, by = P(503), P(395)
    who = '사랑흐름' if gift or not nm else nm
    if gift and nm:
        f, t = fit(fb, to_nm(nm), 30, 200); g.text((P(248), P(254)), t, font=f, fill=ink, anchor='rm')
    if gift or not nm:   # 사랑흐름 둥근 도장
        g.ellipse([rx - P(56), by - P(28), rx, by + P(28)], fill='#C02A32'); g.ellipse([rx - P(51), by - P(23), rx - P(5), by + P(23)], outline='#F6D9D6', width=S)
        g.text((rx - P(28), by - P(8)), '사랑', font=F(fb, P(14)), fill='#fff', anchor='mm'); g.text((rx - P(28), by + P(8)), '흐름', font=F(fb, P(14)), fill='#fff', anchor='mm')
    else:   # 이름 도장
        rc = '#B3262B' if lit else ink; ch = Image.new('RGBA', (P(62), P(62)), (0, 0, 0, 0)); q = ImageDraw.Draw(ch); q.rounded_rectangle([P(2), P(2), P(59), P(59)], P(6), outline=rc, width=P(3))
        for n, x in enumerate((nm[:3] + '印')[:4]): q.text((P(44 - (n // 2) * 27), P(18 + (n % 2) * 26)), x, font=F(fb, P(21)), fill=rc, anchor='mm')
        ch = ch.rotate(-5, expand=True, resample=Image.BICUBIC); e.paste(ch, (rx - P(62), by - P(33)), ch)
        if sub: f, t = fit(fr, sub, 21, 400); g.text((rx, by - P(58)), t, font=f, fill=ink, anchor='rm')
    f, t = fit(fb, who + ' 드림', 33, 330); g.text((rx - P(72), by), t, font=f, fill=ink, anchor='rm')
    mk = Image.new('L', (ew, eh), 0); ImageDraw.Draw(mk).rounded_rectangle([0, 0, ew - 1, eh - 1], P(22), fill=255); im.paste(e, (ex, ey), mk)
    d = ImageDraw.Draw(im); lx = P(60)
    if gift:   # 보낸 곳을 먼저 · 주문을 전해 드리는 것(way link · cash)은 받는 화면(card/gift/send.js GiftEnv)과 같은 말
        G = ['주문하신', '디지털 명함이', '완성되었습니다'] if c.get('way') in ('link', 'cash') else ['사랑흐름에서 보낸', '디지털 명함', '선물입니다']
    else: G = ([nm + ' 님의'] if nm else []) + ['디지털 명함이', '도착했어요']
    for n, x in enumerate(G): f, x = fit(fb, x, 50, 445); d.text((lx, P(168 + n * 70)), x, font=f, fill=top if n == 0 else big)
    d.text((lx, P(398)), '봉투를 눌러 열어 보세요', font=F(fr, P(27)), fill=big); d.text((lx, P(458)), '사랑흐름 · uriyagi.kr', font=F(fr, P(24)), fill=big)
    im.resize((1200, 630), Image.LANCZOS).save(path, 'PNG', optimize=True); return True

def env_img(no, c):   # v7.8 · 261221 · 총괄-1221-07 ㄴ 【확정】 — 짧은 주소가 있는 명함은 명함 주소 · 짧은 주소 미리보기 그림을 봉투 하나로(경로 하나 = card/gift/C-번호/og.png)
    d = os.path.join(ROOT, 'card', 'gift', no); os.makedirs(d, exist_ok=True)
    nm = c.get('name') or c.get('co') or ''
    sub = ' · '.join([x for x in [c.get('co') if c.get('co') != nm else '', c.get('title')] if x])
    key = hashlib.md5(json.dumps(['env2', nm, sub, tone(c)], ensure_ascii=False).encode()).hexdigest()[:10]
    og = os.path.join(d, 'og.png'); kf = os.path.join(d, 'og.key')
    if not (os.path.exists(og) and os.path.exists(kf) and open(kf).read() == key):
        if draw_env(og, c): open(kf, 'w').write(key)
    return BASE + 'gift/' + no + '/og.png?' + key if os.path.exists(og) and os.path.exists(kf) and open(kf).read() == key else 'https://uriyagi.kr/card/gift/og.jpg?v=3'

def gift_img(no, c):   # v7.11 선물 링크 그림 — 받는 분이 보는 것 · 보낸 곳은 사랑흐름
    d = os.path.join(ROOT, 'card', 'gift', no); os.makedirs(d, exist_ok=True)
    og = os.path.join(d, 'og-gift.png'); kf = os.path.join(d, 'og-gift.key'); old = open(kf).read().split() if os.path.exists(kf) else []
    if not c.get('way') and len(old) > 1: c = dict(c, way=old[1])   # 받으신 뒤에는 서버가 way 를 안 주니 앞에 적어 둔 것을 씀
    key = hashlib.md5(json.dumps(['gift2', c.get('name') or c.get('co') or '', c.get('way') if c.get('way') in ('link', 'cash') else '', tone(c)], ensure_ascii=False).encode()).hexdigest()[:10]
    ok = lambda: os.path.exists(og) and os.path.exists(kf) and open(kf).read().split()[:1] == [key]
    if not ok() and draw_env(og, c, True): open(kf, 'w').write(key + ' ' + (c.get('way') or 'gift'))
    return BASE + 'gift/' + no + '/og-gift.png?' + key if ok() else 'https://uriyagi.kr/card/gift/og.jpg?v=3'

def g_og(no, img):   # v7.8 · 이미 받은 선물의 짧은 주소 화면(/g/번호넷/)도 같은 그림 주소로
  for gp in (os.path.join(ROOT, 'g', no[2:], 'index.html'), os.path.join(ROOT, 'card', 'gift', no, 'index.html')):   # v7.11 긴 선물 링크도
    if not os.path.exists(gp): continue
    g0 = open(gp, encoding='utf-8').read()
    g1 = re.sub(r'(<meta property="og:image" content=")[^"]*(")', lambda m: m.group(1) + img + m.group(2), g0, 1)
    if g1 != g0: open(gp, 'w', encoding='utf-8').write(g1); print('짧은 주소 그림', no)

def page(c, img):
    nm = c.get('name') or c.get('co') or '디지털 명함'
    sub = ' · '.join([x for x in [c.get('co') if c.get('co') != nm else '', c.get('title')] if x]) or '디지털 명함'
    url = BASE + c['no'] + '/'
    h = TPL.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n' + MARK, 1)
    h = re.sub(r'<title>[^<]*</title>', '<title>' + esc(nm) + ' · 디지털 명함</title>', h, 1)
    h = re.sub(r'<meta property="og:title"[^>]*>', '<meta property="og:title" content="' + esc(nm) + ' · 디지털 명함">', h, 1)
    h = re.sub(r'<meta property="og:description"[^>]*>', '<meta property="og:description" content="' + esc(sub) + '">', h, 1)
    h = re.sub(r'<meta property="og:image"[^>]*>', '<meta property="og:image" content="' + esc(img) + '">\n<meta property="og:url" content="' + url + '">\n<meta property="og:type" content="profile">', h, 1)
    seed = {'no': c['no'], 'name': nm, 'sub': sub if sub != '디지털 명함' else '', 'img': c.get('front') or c.get('cover') or ''}   # v3 빨리 열기 · 이름 · 사진만(연락처 없음 · og 와 같은 것)
    h = h.replace('<script src="https://www.loveflow.ai.kr/lf/config.js', '<script>window.CARD_SEED=' + json.dumps(seed, ensure_ascii=False).replace('</', '<\\/') + ';</script>\n<script src="https://www.loveflow.ai.kr/lf/config.js', 1)
    return h

def mine(no):
    p = os.path.join(ROOT, 'card', no, 'index.html')
    if not os.path.exists(p): return None   # 없음
    return open(p, encoding='utf-8').read().startswith('<!DOCTYPE html>\n' + MARK)

# ★v5 261212 · 모바일 홈페이지 정적 페이지 /home/C-번호/ — 등급 「홈」 · 꾸밈에서 「모바일 홈페이지 열기」를 켠 명함만 · 검색이 읽게(상호 · 주소 · 전화 · 여는 시간 · 대표 상품을 글자로 · LocalBusiness 표시 · 검색 허용) · 손으로 지은 홈(C-1001 · C-1003 처럼 표시 줄이 없는 폴더)은 건드리지 않음
HMARK = '<!-- home-pages 자동 · build_cards.py -->'
HTPL = open(os.path.join(ROOT, 'home', 'v', 'index.html'), encoding='utf-8').read()
HOMES = []
def hmine(no):
    p = os.path.join(ROOT, 'home', no, 'index.html')
    if not os.path.exists(p): return None
    return open(p, encoding='utf-8').read().startswith('<!DOCTYPE html>\n' + HMARK)
def hpage(c):
    p = c.get('pg') or {}; co = c.get('co') or c.get('name') or '모바일 홈페이지'; tag = p.get('tag') or c.get('intro') or ''
    url = 'https://uriyagi.kr/home/' + c['no'] + '/'; img = c.get('cover') or (p.get('pics') or [''])[0] or 'https://uriyagi.kr/uri-og.png'
    desc = ' · '.join([x for x in [tag, c.get('addr'), c.get('tel')] if x])[:150] or co
    ld = {'@context': 'https://schema.org', '@type': 'LocalBusiness', 'name': co, 'url': url, 'image': img}
    if c.get('tel'): ld['telephone'] = c['tel']
    if c.get('addr'): ld['address'] = c['addr']
    if tag: ld['description'] = tag
    if p.get('hours'): ld['openingHours'] = p['hours']
    txt = '<h1>' + esc(co) + '</h1>' + ('<p>' + esc(tag) + '</p>' if tag else '') + ('<p>주소 ' + esc(c.get('addr')) + '</p>' if c.get('addr') else '') + ('<p>전화 ' + esc(c.get('tel')) + '</p>' if c.get('tel') else '') + ('<p>여는 시간 ' + esc(p.get('hours')) + '</p>' if p.get('hours') else '') + ''.join('<p>' + esc(x.get('t')) + (' · ' + esc(x.get('d')) if x.get('d') else '') + '</p>' for x in (p.get('items') or []))
    h = HTPL.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n' + HMARK, 1)
    h = re.sub(r'<title>[^<]*</title>', '<title>' + esc(co + (' · ' + tag if tag else '')) + '</title>', h, 1)
    h = re.sub(r'<meta name="description"[^>]*>', '<meta name="description" content="' + esc(desc) + '">\n<link rel="canonical" href="' + url + '">\n<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>', h, 1)
    h = re.sub(r'<meta property="og:title"[^>]*>', '<meta property="og:title" content="' + esc(co) + '"><meta property="og:description" content="' + esc(desc) + '"><meta property="og:url" content="' + url + '">', h, 1)
    h = re.sub(r'<meta property="og:image"[^>]*>', '<meta property="og:image" content="' + esc(img) + '">', h, 1)
    h = h.replace('<div id="hm"><div class="ms">불러오는 중이에요</div></div>', '<div id="hm"><div class="ms">' + txt + '</div></div>', 1)
    h = h.replace('<script src="https://www.loveflow.ai.kr/lf/config.js?v=5"></script>', '<script>window.HOME_NO="' + c['no'] + '";</script>\n<script src="https://www.loveflow.ai.kr/lf/config.js?v=5"></script>', 1)
    return h
GMARK = '<!-- card-pages 선물 미리보기 · build_cards.py v7 -->'
# v7.9 봉투 먼저(짧은 주소 화면) — U = 갈 곳 · T = 봉투를 누름 · X = 걷음
EFJS = """window.EF=(function(){var U="",T=0,X=0,D=__NM__,N=D.name;function hrt(w,m){try{w.innerHTML=UriHeart.html(m);}catch(e){w.innerHTML="<p>"+m+"</p>";}}
/* 봉투가 열리면 이름 · 상호 · 직함(이 화면에 이미 있는 것)이 든 명함을 원본 부품(look.js)으로 먼저 펼침 · 사진 · 연락처는 받는 화면이 이어서 */
function wait(){var w=document.getElementById("w0");if(!w||w.getAttribute("data-on")){return;}w.setAttribute("data-on","1");if(!window.LookCard||!N){w.style.minHeight="70vh";w.style.justifyContent="center";hrt(w,"명함을 펼치는 중입니다");return;}
w.innerHTML='<div class="tt"><b></b></div><div id="w1"></div><div id="w2" style="padding:18px 0"></div>';w.querySelector("b").textContent=N+" 님의 명함입니다";
try{LookCard.render(document.getElementById("w1"),{pick:1,name:N,title:D.title,brand:D.co,links:[],i18n:{}},D.th||"dk");[].forEach.call(document.querySelectorAll("#w1 .lk-two,#w1 .lk-hp,#w1 .lk-qr"),function(x){x.style.display="none";});}catch(e){document.getElementById("w1").innerHTML="";}hrt(document.getElementById("w2"),"사진과 연락처를 불러오는 중입니다");}function run(){if(U&&T&&!X){X=1;location.replace(U);}}
function on(){function f(){if(X){return;}wait();if(!window.CardEnv||!N){T=1;run();return;}CardEnv.cover({kind:"주문 제작",paid:true,th:D.th,pk:D.pk,name:N,line:N+" 님께",ct:/^(link|cash)$/.test(D.way||"")?"주문하신 디지털 명함이 완성되었습니다":"사랑흐름에서 보낸 디지털 명함 선물입니다"});var o=document.getElementById("cenv");if(!o){T=1;run();return;}
o.addEventListener("click",function(e){var t=e.target;if(!t||!t.closest||T){return;}if(t.closest(".sk")){T=1;run();}else if(t.closest(".env")){setTimeout(function(){T=1;run();},900);}},true);
o.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&!T){setTimeout(function(){T=1;run();},900);}},true);
setTimeout(function(){if(!T&&!document.getElementById("cenv")){T=1;run();}},8000);}if(document.body){f();}else{document.addEventListener("DOMContentLoaded",f);}}
function off(){X=1;var o=document.getElementById("cenv");if(o){o.remove();}document.documentElement.style.overflow="";}
return{on:on,off:off,now:function(){T=1;if(document.body){wait();}else{document.addEventListener("DOMContentLoaded",wait);}},go:function(u,used){U=u;if(used){T=1;}run();}};})();"""
def gift_page(no, c):   # v7 · 261220 · 총괄-1220-02 · 대표 12:16 「미리보기에 이름이 나와야 · 미리 지어 둬야」 — 이름 · 상호 · 직함만(전화 · 메일 · 사진 없음) · 열면 받는 화면(/card/gift/?c=번호&g=…)으로 바로 넘김
    d = os.path.join(ROOT, 'card', 'gift', no); os.makedirs(d, exist_ok=True)
    nm = c.get('name') or c.get('co') or ''
    sub = ' · '.join([x for x in [c.get('co') if c.get('co') != nm else '', c.get('title')] if x])
    env_img(no, c); img = gift_img(no, c)   # v7.11 og.png 는 명함 주소용(드림) · 선물 링크는 og-gift.png(님께)
    t = (to_nm(nm) + ' 드리는 디지털 명함') if nm else '디지털 명함 선물'
    ds = ((sub + ' · ') if sub else '') + '눌러서 봉투를 열어 보세요'
    h = ('<!DOCTYPE html>\n' + GMARK + '\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
         '<meta name="robots" content="noindex,nofollow"><title>' + esc(t) + ' · 사랑흐름</title><link rel="icon" href="/uri-favicon-48.png">'
         '<meta property="og:type" content="website"><meta property="og:title" content="' + esc(t) + '"><meta property="og:description" content="' + esc(ds) + '">'
         '<meta property="og:image" content="' + esc(img) + '"><meta property="og:url" content="' + BASE + 'gift/' + no + '/">'
         '<script>location.replace("/card/gift/?c=' + no + '"+(location.search?"&"+location.search.slice(1):"")+location.hash)</script>'
         '</head><body style="margin:0;background:#F6F1EA"></body></html>\n')
    p = os.path.join(d, 'index.html')
    if not os.path.exists(p) or open(p, encoding='utf-8').read() != h: open(p, 'w', encoding='utf-8').write(h); print('선물 미리보기', no)
    # v7.7 · 261220 · 대표 21:00 — 본부 「미리 보기」도 짧은 주소로(&view=1 · 서버는 열어 본 횟수에 안 셈 · ①Code v176)
    # v7.6 · 261220 · 총괄 · 대표 20:28 — 이미 받으신 선물(서버 USED · ①Code v174)이면 「아직 준비 중」 대신 「이미 받으신 명함입니다」 + 내 디지털 명함 관리 · 명함 보기
    # v7.5 · 261220 · 총괄 · 대표 17:41 「이 시간이」 — 서버가 짧은 주소 답에 명함(card)까지 실어 줌(①Code v173) → 이 휴대폰에 담아 두고 넘김 → 받는 화면은 서버를 다시 기다리지 않고 바로 그림
    # v7.4 · 261220 · 마케-1220-03 · 대표 16:26 — 짧은 주소 /g/번호넷/?열쇠앞8 : 같은 이름 미리보기 · 열면 서버(recGiftShort)가 열쇠 앞 8자리를 맞춰 보고 원래 받는 링크로(번호만으로는 안 열림)
    # v7.10 · 261228 · 1번 우리창 · 총괄-1228-13 ⑧ — 열쇠 없이 열면 몸통이 생기기 전에 안내를 넣으려다 빈 화면이던 것 · 화면이 준비된 뒤 안내를 넣음
    gd = os.path.join(ROOT, 'g', no[2:]); os.makedirs(gd, exist_ok=True)
    gh = h.replace(BASE + 'gift/' + no + '/"', 'https://uriyagi.kr/g/' + no[2:] + '/"')
    gh = re.sub(r'<script>location\.replace\(.*?</script>', '<script src="https://www.loveflow.ai.kr/lf/config.js?v=5"></script><script>(function(){var k=(location.search.match(/^\\?([a-f0-9]{8})/)||[])[1]||"",G=(window.LF_CONFIG&&LF_CONFIG.gas&&LF_CONFIG.gas.rec)||"";function no(){if(!document.body){document.addEventListener("DOMContentLoaded",no);return;}document.body.innerHTML=\'<div style="max-width:420px;margin:28vh auto 0;padding:0 24px;text-align:center;font:16px/1.6 sans-serif;color:#2E3A46"><b style="font-size:19px">이 명함은 아직 준비 중이에요</b><p>보내 주신 분께 한 번 더 받아 주세요</p></div>\';}function used(u){document.body.innerHTML=\'<div style="max-width:420px;margin:28vh auto 0;padding:0 24px;text-align:center;font:16px/1.6 sans-serif;color:#2E3A46"><b style="font-size:19px">이미 받으신 명함입니다</b><p>「내 디지털 명함 관리」에서 여실 수 있습니다.</p><a href="/card/my/?m=1" style="display:block;margin:22px auto 0;max-width:300px;padding:15px 0;border-radius:14px;background:#1F4A73;color:#fff;font-weight:700;text-decoration:none">내 디지털 명함 관리</a><a href="\'+(u||"/")+\'" style="display:block;margin:12px auto 0;color:#1F4A73">명함 보기</a></div>\';}if(!k||!G){no();return;}fetch(G,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"recGiftShort",s:"' + no[2:] + '"+k,view:/[?&]view=1/.test(location.search)?1:0})}).then(function(r){return r.json();}).then(function(d){if(d&&d.status==="ok"&&d.url){try{if(d.card&&d.g){localStorage.setItem("uri_gc_' + no + '",JSON.stringify({g:d.g,c:d.card}));}}catch(e){}location.replace(d.url+location.search.slice(9));}else if(d&&d.reason==="USED"){used(d.url);}else{no();}}).catch(no);})();</script>', gh, 1, flags=re.S)
    # v7.9 · 261223 · 총괄 · 대표 18:50 OK 「열리는 속도」 — 봉투부터 바로: 이름은 이 화면에 이미 있으므로 서버(5초 안팎)를 기다리지 않고 원본 봉투(CardEnv)를 띄움
    #   서버 답은 뒤에서 받아 둠 → 봉투를 누르면 받는 화면으로(&env=0 = 봉투 두 번 안 뜸) · 아직이면 기다림 하트 · 이미 받으신 명함 · 틀린 열쇠면 봉투를 걷고 안내
    ed = json.dumps({'name': nm, 'co': c.get('co') or '', 'title': c.get('title') or '', 'th': c.get('th') or '', 'pk': c.get('pk') or {}, 'way': c.get('way') or ''}, ensure_ascii=False).replace('<', '\\u003c')
    gh = gh.replace('location.replace(d.url+location.search.slice(9));', 'EF.go(d.url+location.search.slice(9)+"&env=0",d.card&&d.card.used);', 1)
    gh = gh.replace('localStorage.setItem("uri_gc_', '(/[?&]view=1/.test(location.search)?sessionStorage:localStorage).setItem("uri_gc_', 1)   # 미리 보기는 sessionStorage 에서 읽으므로 거기에 담음(서버 두 번 부르던 것)
    gh = gh.replace('used(d.url);}else{no();}}).catch(no);', 'EF.off();used(d.url);}else{EF.off();no();}}).catch(function(){EF.off();no();});EF.on();', 1)
    gh = gh.replace('<script>(function(){var k=', '<script src="/card/heart.js?v=1"></script><script src="/card/env.js?v=3.26"></script><script src="/card/look/look.js?v=33"></script><link rel="preconnect" href="https://script.google.com"><link rel="preconnect" href="https://script.googleusercontent.com"><link rel="prefetch" href="/card/gift/"><style>#w0{max-width:480px;margin:0 auto;display:flex;flex-direction:column;text-align:center;font:16px/1.6 sans-serif;color:#5C636B}#w0 .tt{text-align:center;padding:18px 16px 12px}#w0 .tt b{display:block;font-size:20px;color:#1E4A76}#w0 svg.lfh{width:56px;height:auto}#w1 .lk{min-height:470px}#w1 .lk-cv{height:190px}#w1 .lk-av{visibility:hidden}#w1 .lk-lg{display:none}</style><script>' + EFJS.replace('__NM__', ed) + '</script><script>(function(){var k=', 1)
    gh = gh.replace('<body style="margin:0;background:#F6F1EA"></body>', '<body style="margin:0;background:#F6F1EA"><div id="w0"></div></body>')
    gp = os.path.join(gd, 'index.html')
    if not os.path.exists(gp) or open(gp, encoding='utf-8').read() != gh: open(gp, 'w', encoding='utf-8').write(gh); print('짧은 주소', no)

start = int(os.environ.get('CARD_FROM', '1004')); miss = 0; n = start; open_nos = set(); made = 0; gone = 0; pre_nos = set()
while miss < 30 and n < 1000000:
    no = 'C-%d' % n; n += 1
    c = get(no)
    if c is None: sys.exit('서버에 못 닿음 · 멈춤')   # 지우기 잘못 막음
    if c.get('status') == 'ok' and str(c.get('pre')) == '1':   # v7.9.1 pre 는 전달 대기(1)일 때만 — 열린 명함의 「앞 표시」(ko · mt) 칸도 이름이 pre 라 1008 · 1018 을 받기 전으로 잘못 봤음 · v7 전달 대기 선물 명함 — 받기 전에 선물 링크 미리보기(/card/gift/C-번호/)를 지어 둠
        miss = 0; gift_page(no, c); pre_nos.add(no)
        if mine(no) is not False:   # v7 받기 전에도 명함 주소(/card/C-번호/)에 이름 든 미리보기 — 받은 분이 바로 돌려도 이름이 뜸(운영-1220-03 ① ②) · 연락처 · 사진 · 빠른 열기(CARD_SEED)는 넣지 않음
            d = os.path.join(ROOT, 'card', no); os.makedirs(d, exist_ok=True)
            gi = os.path.join(ROOT, 'card', 'gift', no, 'og.png'); gk = os.path.join(ROOT, 'card', 'gift', no, 'og.key')
            img = (BASE + 'gift/' + no + '/og.png?' + open(gk).read().split()[0]) if os.path.exists(gi) and os.path.exists(gk) else 'https://uriyagi.kr/card/gift/og.jpg?v=3'
            h = re.sub(r'<script>window\.CARD_SEED=.*?</script>\n', '', page(c, img), 1, flags=re.S); pp = os.path.join(d, 'index.html')
            if os.path.exists(pp):   # v7.3 이미 얼굴 · 사진으로 지은 페이지(C-1018)는 그 그림(og)을 그대로 두고 몸만 새 404 로(우리-1220-16 ㄷ)
                mo = re.search(r'<meta property="og:image" content="([^"]+)"', open(pp, encoding='utf-8').read())
                pass   # v7.8 · 261221 · 얼굴 그림 지킴(v7.3) 걷음 — 총괄-1221-07 ㄴ 【확정】 봉투 하나로
            if True:
                if not os.path.exists(pp) or open(pp, encoding='utf-8').read() != h: open(pp, 'w', encoding='utf-8').write(h); made += 1
        continue
    if c.get('status') != 'ok':
        miss = miss + 1 if c.get('reason') == 'NONE' else 0
        continue
    miss = 0; open_nos.add(no)
    if mine(no) is False: continue   # 손으로 지은 견본
    d = os.path.join(ROOT, 'card', no); os.makedirs(d, exist_ok=True)
    img = c.get('front') or c.get('cover') or c.get('face') or ''
    if not img:
        key = hashlib.md5(json.dumps([c.get('name'), c.get('co'), c.get('title')], ensure_ascii=False).encode()).hexdigest()[:10]
        og = os.path.join(d, 'og.png'); kf = os.path.join(d, 'og.key')
        if not (os.path.exists(og) and os.path.exists(kf) and open(kf).read() == key):
            if draw(og, c): open(kf, 'w').write(key)
        img = BASE + no + '/og.png?' + key if os.path.exists(og) else 'https://uriyagi.kr/card/gift/og.jpg?v=2'
    if os.path.isdir(os.path.join(ROOT, 'g', no[2:])):   # v7.8 · 짧은 주소가 있는 명함 = 선물로 나간 명함 → 미리보기 그림 봉투 하나
        img = env_img(no, c); g_og(no, gift_img(no, c))
    pgx = c.get('pg') or {}
    if c.get('grade') == '홈' and pgx.get('home') and hmine(no) is not False:
        hd = os.path.join(ROOT, 'home', no); os.makedirs(hd, exist_ok=True); hh = hpage(c); hp = os.path.join(hd, 'index.html'); HOMES.append(no)
        if not os.path.exists(hp) or open(hp, encoding='utf-8').read() != hh: open(hp, 'w', encoding='utf-8').write(hh); made += 1
    h = page(c, img); p = os.path.join(d, 'index.html')
    if not os.path.exists(p) or open(p, encoding='utf-8').read() != h:
        open(p, 'w', encoding='utf-8').write(h); made += 1
# 열려 있지 않은 명함의 자동 페이지는 지우지 않고 빈 판(이름 · 사진 없는 404 그대로)으로 덮음
GEN = '<!DOCTYPE html>\n' + MARK + TPL[len('<!DOCTYPE html>'):]
for no in os.listdir(os.path.join(ROOT, 'card')):
    if re.match(r'^C-\d+$', no) and no not in open_nos and no not in pre_nos and mine(no):
        d = os.path.join(ROOT, 'card', no); p = os.path.join(d, 'index.html')
        if open(p, encoding='utf-8').read() != GEN:
            open(p, 'w', encoding='utf-8').write(GEN); gone += 1
        og = os.path.join(d, 'og.png')
        if os.path.exists(og) and os.path.exists(os.path.join(d, 'og.key')):
            shutil.copyfile(os.path.join(ROOT, 'og-image.png'), og); os.remove(os.path.join(d, 'og.key'))
# v7.6 · 이미 받은 선물(전달 대기가 아니라 gift_page 를 안 거침)의 짧은 주소 화면도 「이미 받으신 명함」 처리를 넣음(대표 20:28 · 1017 이명섭)
_USED = re.search(r"function used\(u\)\{.*?\}(?=if\(!k\|\|!G\))", open(__file__, encoding='utf-8').read().replace("\\'", "'"))
if os.path.isdir(os.path.join(ROOT, 'g')) and _USED:
    for gn in os.listdir(os.path.join(ROOT, 'g')):
        gp = os.path.join(ROOT, 'g', gn, 'index.html')
        if not (re.match(r'^\d+$', gn) and os.path.exists(gp)) or ('C-' + gn) in pre_nos: continue
        g0 = open(gp, encoding='utf-8').read()
        if 'EF.on();})();' in g0: g0 = g0.replace('EF.on();})();', 'EF.now();})();', 1); open(gp, 'w', encoding='utf-8').write(g0); print('짧은 주소 봉투 걷음(받으심)', gn)   # v7.9 받으신 뒤에는 봉투를 다시 띄우지 않음
        if 'function used(u)' in g0 or 'if(!k||!G){no();return;}' not in g0: continue
        g1 = g0.replace('if(!k||!G){no();return;}', _USED.group(0) + 'if(!k||!G){no();return;}', 1).replace('location.search.slice(9));}else{no();}})', 'location.search.slice(9));}else if(d&&d.reason==="USED"){used(d.url);}else{no();}})', 1)
        if g1 != g0: open(gp, 'w', encoding='utf-8').write(g1); print('짧은 주소 받은 뒤 처리', gn)
# 꺼진 모바일 홈은 빈 판으로(검색에서 내려가게 · noindex)
for no in os.listdir(os.path.join(ROOT, 'home')):
    if re.match(r'^C-\d+$', no) and no not in HOMES and hmine(no):
        hp = os.path.join(ROOT, 'home', no, 'index.html'); blank = '<!DOCTYPE html>\n' + HMARK + '<html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/home/"></head><body></body></html>\n'
        if open(hp, encoding='utf-8').read() != blank: open(hp, 'w', encoding='utf-8').write(blank); gone += 1
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://uriyagi.kr/home/</loc><priority>0.8</priority></url>\n' + ''.join('  <url><loc>https://uriyagi.kr/home/' + no + '/</loc><priority>0.7</priority></url>\n' for no in sorted(HOMES)) + '</urlset>\n'
smp = os.path.join(ROOT, 'sitemap-home.xml')
if not os.path.exists(smp) or open(smp, encoding='utf-8').read() != sm: open(smp, 'w', encoding='utf-8').write(sm)
print('모바일 홈 페이지', len(HOMES))
print('열린 명함', len(open_nos), '· 새로 쓴 페이지', made, '· 빈 판으로 덮은 페이지', gone)
# ★v4 견본 두 장(card/sample/ 유료 · card/sample/free/ 무료) — 404.html 이 바뀌면 같이 새로 · 서버에 묻지 않고 window.CARD_DATA 로 그림(404 v18 · 대표 261130 23:47)
SAMPLES = {
  'sample': dict(status='ok', no='C-1001', kind='주문 제작', state='열림', co='사랑흐름', name='황규찬', hanja='黃圭燦', title='대표', tel='070-4158-7786', st='010-2355-3565', fax='0303-0940-7140', mail='hkcpcgg@gmail.com', web='https://www.loveflow.ai.kr/', addr='경기도 파주시 매봉길 17-13', intro='좋은 사람들과, 좋은 이야기로 행복한 세상을 만들어가요', face='/card/C-1001/face4.jpg', cover='/card/C-1001/bg-book.jpg', links=[], th='dk', pre='mt', i18n={'en': {'name': 'Hwang KyuChan', 'title': 'CEO', 'co': 'LOVE FLOW', 'addr': '17-13 Maebong-gil, Paju-si, Gyeonggi-do, Korea'}, 'zh': {'name': 'Hwang KyuChan', 'title': '代表', 'co': 'LOVE FLOW', 'addr': '17-13 Maebong-gil, Paju-si, Gyeonggi-do, Korea'}}),
  'sample/free': dict(status='ok', no='C-1002', kind='직접 제작', state='열림', co='사랑흐름', name='황규찬', title='대표', tel='070-4158-7786', st='010-2355-3565', mail='hkcpcgg@gmail.com', web='www.loveflow.ai.kr', addr='경기도 파주시 매봉길 17-13', front='/card/C-1002/front.jpg', back='/card/C-1002/back.jpg'),
}
for path, cd in SAMPLES.items():
    d = os.path.join(ROOT, 'card', path); os.makedirs(d, exist_ok=True)
    nm = cd['name']; sub = ('유료 명함 견본' if cd['kind'] == '주문 제작' else '무료 명함 견본')
    h = TPL.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- card-pages 자동 견본 · build_cards.py -->', 1)
    h = re.sub(r'<title>[^<]*</title>', '<title>' + esc(nm) + ' · ' + sub + '</title>', h, 1)
    h = h.replace('<meta name="robots" content="noindex">\n', '', 1).replace('<meta name="robots" content="noindex">', '', 1)   # ★v6 261218 견본은 검색에 냄(실수 목록 46 · 총괄-1218-32)
    h = h.replace('</title>', '</title>\n<meta name="description" content="' + ('사랑흐름 국민명함 견본 · 본인 사진 · 사업장 사진으로 새로 꾸민 디지털 명함' if cd['kind'] == '주문 제작' else '디지털 명함(무료) 견본 · 지금 쓰는 종이 명함을 그대로 디지털 명함으로') + '">', 1)
    h = re.sub(r'<meta property="og:title"[^>]*>', '<meta property="og:title" content="' + esc(nm) + ' · ' + sub + '">', h, 1)
    h = re.sub(r'<meta property="og:image"[^>]*>', '<meta property="og:image" content="https://uriyagi.kr' + (cd.get('face') or cd.get('front')) + '">', h, 1)
    h = h.replace('<script src="https://www.loveflow.ai.kr/lf/config.js', '<script>window.CARD_DATA=' + json.dumps(cd, ensure_ascii=False).replace('</', '<\\/') + ';</script>\n<script src="https://www.loveflow.ai.kr/lf/config.js', 1)
    p = os.path.join(d, 'index.html')
    if not os.path.exists(p) or open(p, encoding='utf-8').read() != h: open(p, 'w', encoding='utf-8').write(h); print('견본', path)
