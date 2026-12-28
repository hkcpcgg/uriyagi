#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/auto_list.py · v0.1 · 261228 · 0번 총괄창 · 되돌리기 도구가 부름 · 어느 판에 있는 「자동으로 지은 낱장」 목록을 update-index 꼴로 찍음 · 5번 운영창 검수 전
#   사용: auto_list.py <판> <규칙 json>          손으로 지은 화면(표시 줄 없음)은 같은 자리에 있어도 안 넣음 · compose.py 의 auto_made 와 같은 잣대
import json, re, subprocess, sys
def git(*a, inp=None): return subprocess.run(['git', *a], input=inp, stdout=subprocess.PIPE, check=True).stdout
R = [(re.compile(r['path']), r) for r in json.load(open(sys.argv[2], encoding='utf-8'))['allow']]
for ln in git('ls-tree', '-r', '-z', sys.argv[1]).split(b'\0'):
    if not ln: continue
    h, p = ln.split(b'\t', 1); r = next((r for x, r in R if x.fullmatch(p.decode('utf-8'))), None)
    if not r: continue
    if not r.get('own') and r.get('mark'):
        t = git('cat-file', 'blob', h.split()[2].decode()).decode('utf-8', 'replace')
        if not any(t.startswith(k) for k in r['mark']): continue
    sys.stdout.buffer.write(h + b'\t' + p + b'\0')
