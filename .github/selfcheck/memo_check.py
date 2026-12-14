# [우리이야기] 메모 새는 것 막기 · memo_check.py · v1 · 261214 · 총괄-1214-04 ⑥
# 13일 밤 손님 명함 셋(C-1001 · C-1003 · C-1005) 맨 위에 작업 메모가 보인 일(여는 표 「<!--」 빠짐)을 되풀이하지 않게,
# 올리기 전에 이 저장소의 html 을 모두 훑어 주석 밖에 「-->」 나 「<!--」 가 남았는지 봅니다.
# 쓰는 법: python3 .github/selfcheck/memo_check.py   (저장소 맨 위에서) · 하나라도 나오면 끝 코드 1
# 규칙: 손으로 지은 손님 결과물(card/C-* · home/C-*)에는 작업 메모를 넣지 않고 커밋 글에만 적음.
import os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
bad = []
for d, ds, fs in os.walk(ROOT):
    ds[:] = [x for x in ds if x not in ('.git', 'node_modules')]
    for f in fs:
        if not f.endswith('.html'):
            continue
        p = os.path.join(d, f)
        try:
            s = open(p, encoding='utf-8').read()
        except Exception:
            continue
        t = re.sub(r'<!--.*?-->', '', s, flags=re.S)
        t = re.sub(r'<(script|style)\b.*?</\1>', '', t, flags=re.S | re.I)
        if '-->' in t or '<!--' in t:
            i = t.find('-->') if '-->' in t else t.find('<!--')
            bad.append((os.path.relpath(p, ROOT), t[max(0, i - 60):i + 4].replace('\n', ' ')))
for p, x in bad:
    print('메모가 화면에 보일 수 있음:', p, '…' + x)
print('html 주석 밖 「-->」 · 「<!--」', len(bad))
sys.exit(1 if bad else 0)
