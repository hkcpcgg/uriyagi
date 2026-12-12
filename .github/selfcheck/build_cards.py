# [우리이야기] 명함 주소 미리보기 페이지 · build_cards.py · v4 · 261130 · 견본 두 장 card/sample/ · card/sample/free/ 도 404 로 새로 · (v3) 261130 · 머리에 CARD_SEED(이름 · 사진)를 넣어 서버 답 전에 명함 모습부터(대표 「두세 바퀴」) · (v2) 서버를 POST 로 부름(GET 은 JSON 이 안 옴)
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
    from PIL import Image, ImageDraw, ImageFont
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

start = int(os.environ.get('CARD_FROM', '1004')); miss = 0; n = start; open_nos = set(); made = 0; gone = 0
while miss < 30 and n < 1000000:
    no = 'C-%d' % n; n += 1
    c = get(no)
    if c is None: sys.exit('서버에 못 닿음 · 멈춤')   # 지우기 잘못 막음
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
        img = BASE + no + '/og.png?' + key if os.path.exists(og) else 'https://uriyagi.kr/og-image.png'
    h = page(c, img); p = os.path.join(d, 'index.html')
    if not os.path.exists(p) or open(p, encoding='utf-8').read() != h:
        open(p, 'w', encoding='utf-8').write(h); made += 1
# 열려 있지 않은 명함의 자동 페이지는 지우지 않고 빈 판(이름 · 사진 없는 404 그대로)으로 덮음
GEN = '<!DOCTYPE html>\n' + MARK + TPL[len('<!DOCTYPE html>'):]
for no in os.listdir(os.path.join(ROOT, 'card')):
    if re.match(r'^C-\d+$', no) and no not in open_nos and mine(no):
        d = os.path.join(ROOT, 'card', no); p = os.path.join(d, 'index.html')
        if open(p, encoding='utf-8').read() != GEN:
            open(p, 'w', encoding='utf-8').write(GEN); gone += 1
        og = os.path.join(d, 'og.png')
        if os.path.exists(og) and os.path.exists(os.path.join(d, 'og.key')):
            shutil.copyfile(os.path.join(ROOT, 'og-image.png'), og); os.remove(os.path.join(d, 'og.key'))
print('열린 명함', len(open_nos), '· 새로 쓴 페이지', made, '· 빈 판으로 덮은 페이지', gone)
# ★v4 견본 두 장(card/sample/ 유료 · card/sample/free/ 무료) — 404.html 이 바뀌면 같이 새로 · 서버에 묻지 않고 window.CARD_DATA 로 그림(404 v18 · 대표 261130 23:47)
SAMPLES = {
  'sample': dict(status='ok', no='C-1001', kind='주문 제작', state='열림', co='사랑흐름', name='황규찬', hanja='黃圭燦', title='대표', tel='070-4158-7786', st='010-2355-3565', fax='0303-0940-7140', mail='hkcpcgg@gmail.com', web='https://www.loveflow.ai.kr/', addr='경기도 파주시 매봉길 17-13', intro='좋은 사람들과, 좋은 이야기로 행복한 세상을 만들어가요', face='/card/C-1001/face.jpg', cover='/card/C-1001/photo.jpg', links=[], th='dk', pre='mt', i18n={'en': {'name': 'Hwang KyuChan', 'title': 'CEO', 'co': 'LOVE FLOW', 'addr': '17-13 Maebong-gil, Paju-si, Gyeonggi-do, Korea'}, 'zh': {'name': 'Hwang KyuChan', 'title': '代表', 'co': 'LOVE FLOW', 'addr': '17-13 Maebong-gil, Paju-si, Gyeonggi-do, Korea'}}),
  'sample/free': dict(status='ok', no='C-1002', kind='직접 제작', state='열림', co='사랑흐름', name='황규찬', title='대표', tel='070-4158-7786', st='010-2355-3565', mail='hkcpcgg@gmail.com', web='www.loveflow.ai.kr', addr='경기도 파주시 매봉길 17-13', front='/card/C-1002/front.jpg', back='/card/C-1002/back.jpg'),
}
for path, cd in SAMPLES.items():
    d = os.path.join(ROOT, 'card', path); os.makedirs(d, exist_ok=True)
    nm = cd['name']; sub = ('유료 명함 견본' if cd['kind'] == '주문 제작' else '무료 명함 견본')
    h = TPL.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- card-pages 자동 견본 · build_cards.py -->', 1)
    h = re.sub(r'<title>[^<]*</title>', '<title>' + esc(nm) + ' · ' + sub + '</title>', h, 1)
    h = re.sub(r'<meta property="og:title"[^>]*>', '<meta property="og:title" content="' + esc(nm) + ' · ' + sub + '">', h, 1)
    h = re.sub(r'<meta property="og:image"[^>]*>', '<meta property="og:image" content="https://uriyagi.kr' + (cd.get('face') or cd.get('front')) + '">', h, 1)
    h = h.replace('<script src="https://www.loveflow.ai.kr/lf/config.js', '<script>window.CARD_DATA=' + json.dumps(cd, ensure_ascii=False).replace('</', '<\\/') + ';</script>\n<script src="https://www.loveflow.ai.kr/lf/config.js', 1)
    p = os.path.join(d, 'index.html')
    if not os.path.exists(p) or open(p, encoding='utf-8').read() != h: open(p, 'w', encoding='utf-8').write(h); print('견본', path)
