#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/who.py · v0.1 · 261229 · 0번 총괄창 · [대표 12/29 10:54 「담당이 정해지면 시스템화」] 고치기 앞에 담당 창과, 같은 파일을 지금 고치고 있는 가지를 보여 줌
#   쓰는 법: python3 tools/gate/who.py <내 창 번호> <고칠 파일> [파일 …]     내 몫이 아니면 1 로 끝남
#   같은 표(owners.json)를 자물쇠(intake.py)도 봄
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
import json, os, subprocess, sys, time
D = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'owners.json'), encoding='utf-8'))
WIN = {'0': '0번 총괄창', '1': '1번 우리창', '2': '2번 상품창', '3': '3번 놀이창', '4': '4번 협업창', '5': '5번 운영창', '6': '6번 마케창'}


def owner(p):
    return next((w for a, w in D['files'] if p == a or (p.startswith(a) and a[-1] in '/_')), None)


def git(*a):
    r = subprocess.run(['git', '-c', 'core.quotePath=false', *a], capture_output=True, text=True); return r.stdout.strip() if r.returncode == 0 else ''


if __name__ == '__main__':
    me, files, no = sys.argv[1], sys.argv[2:], 0
    if me not in WIN or not files:
        sys.exit('쓰는 법: who.py <내 창 번호 0 ~ 6> <고칠 파일> …')
    git('fetch', '-q', 'origin')
    live = git('for-each-ref', '--no-merged', 'origin/main', '--sort=-committerdate', '--count=40', '--format=%(refname:short) %(committerdate:unix)', 'refs/remotes/origin').split('\n')
    live = [x.split()[0] for x in live if x and time.time() - int(x.split()[1]) < 2 * 86400]   # 이틀 안에 만진 가지만
    busy = {b: set(git('diff', '--name-only', 'origin/main...' + b).split('\n')) for b in live}
    for f in files:
        w = owner(f)
        if w is None: print('?', f, '· 담당 안 적힘 · 0번 총괄창에 물을 것')
        elif w == me: print('○', f, '· 내 몫')
        else: no = 1; print('✗', f, '· %s 몫 · 고치지 말고 대장에 적어 넘길 것' % WIN[w])
        for b in live:
            if f in busy[b]: print('    같은 파일을 고친 가지 ·', b.replace('origin/', '', 1))
    sys.exit(no)
