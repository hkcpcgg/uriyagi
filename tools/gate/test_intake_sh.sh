#!/usr/bin/env bash
# tools/gate/intake.sh 시험 · 임시 폴더에서만 · gh 는 흉내 · 261228 · 0번 총괄창
set -u; H="$(cd "$(dirname "$0")" && pwd)"; D="$(mktemp -d)"; good=0; bad=0; cd "$D"
export GIT_AUTHOR_NAME=t GIT_AUTHOR_EMAIL=t@t GIT_COMMITTER_NAME=t GIT_COMMITTER_EMAIL=t@t DB="$D/db" GH_REPO=x/y
mkdir bin tool; cp "$H/intake.sh" "$H/intake.py" "$H/owners.json" "$H/wide.py" tool/
cat > bin/gh <<'P'
#!/usr/bin/env python3
import json, os, subprocess, sys
a, db = sys.argv[1:], os.environ['DB']; L = json.load(open(db)) if os.path.exists(db) else []
def opt(k): return a[a.index(k) + 1] if k in a else None
def jq(o): r = subprocess.run(['jq', '-r', opt('--jq')], input=json.dumps(o), text=True, capture_output=True); sys.stderr.write(r.stderr); sys.stdout.write(r.stdout); sys.exit(r.returncode)
if a[0] == 'api':
    if os.environ.get('GH_DOWN'): sys.stderr.write('HTTP 502\n'); sys.exit(1)
    u = [x for x in a if x.startswith('repos/')][0]
    if 'PATCH' in a: L[int(u.split('/')[-1]) - 1]['body'] = open(opt('-F')[6:]).read(); json.dump(L, open(db, 'w')); sys.exit()
    if '/issues/' in u: jq({'closed_by': {'login': L[int(u.split('/')[-1]) - 1]['by']}})
    jq([{'number': p['n'], 'head': {'ref': p['b']}, 'user': {'login': 'github-actions[bot]'}, 'body': p['body'], 'merged_at': p.get('m')} for p in L if p['s'] != 'open'])
if a[1] == 'list': jq([{'number': p['n'], 'headRefName': p['b'], 'body': p['body']} for p in L if p['s'] == 'open' and opt('--head') in (None, p['b'])])
if a[1] == 'create': L.append({'n': len(L) + 1, 'b': opt('--head'), 'body': open(opt('--body-file')).read(), 's': 'open'}); print('#%d' % len(L))
if a[1] == 'close': L[int(a[2]) - 1].update(s='closed', by='github-actions[bot]')
json.dump(L, open(db, 'w'))
P
chmod +x bin/gh; export PATH="$D/bin:$PATH"
git init -q --bare -b main m.git; git init -q --bare -b main s.git; git init -q -b main w
cd w; echo 1 > a.txt; echo '{}' > d.json; git add -A; git commit -qm 0; git push -q ../m.git main
mk() { git switch -qC "$1" main; printf '%s\n' "$3" > "$2"; git add -A; git commit -qm "$1"; git push -qf ../s.git "$1"; git rev-parse HEAD; }
A=$(mk a a.txt A); B=$(mk b b.txt B); C=$(mk c d.json '{')
q() { local i s=; for i in "$@"; do s="$s${s:+,}{\"branch\":\"${i%%:*}\",\"sha\":\"${i##*:}\",\"review\":\"${R:-5운영-1228-01}\",\"by\":\"0\",\"title\":\"t\"}"; done; b=$(printf '{"items":[%s]}' "$s" | git hash-object -w --stdin); t=$(printf '100644 blob %s\tqueue.json\n' "$b" | git mktree); git push -qf ../s.git "$(git commit-tree "$t" -m q):refs/heads/submit"
  rm -rf ../f; git clone -q ../m.git ../f; python3 -I ../tool/intake.py ways ../f ../s.git > ../form 2>/dev/null || return 0; [ "$(cat ../form)" != NOTHING ] || return 0   # 넓은 검토를 적어 함께 둠
  v=$(jq -c '.by="6"|.no="마케-1229-50"|.ways|=with_entries(.value+={result:"ok",saw:(.key+" 눌러 보니 앞과 같음")})' ../form | git hash-object -w --stdin); t=$(printf '100644 blob %s\tqueue.json\n100644 blob %s\twide.json\n' "$b" "$v" | git mktree); git push -qf ../s.git "$(git commit-tree "$t" -m q):refs/heads/submit"; }
run() { rm -rf ../r; git clone -q ../m.git ../r; (cd ../r; SRC=../s.git GITHUB_STEP_SUMMARY="$D/sum" bash ../tool/intake.sh > "$D/out" 2>&1; echo $? > "$D/rc"); }
st() { jq -r 'map("\(.n)\(.s[0:1])")|join(" ")' "$DB"; }
t() { if [ "$(st)" = "$2" ] && [ "$(cat "$D/rc")" = 0 ]; then good=$((good+1)); echo "된다 | $1"; else bad=$((bad+1)); echo "안 된다 | $1 | 바란 $2 · 나온 $(st) · 끝값 $(cat "$D/rc") · $(tail -2 "$D/out")"; fi; }
setp() { jq "$1" "$DB" > "$DB.t" && mv "$DB.t" "$DB"; }
q a:$A; run; t "요청을 냄" "1o"; run; t "다시 돌려도 하나" "1o"
R=5운영-1228-02 q a:$A; run; t "검수 번호만 바뀌면 같은 요청에 새 지문" "1o"; [ "$(jq -r ".[0].body" "$DB" | grep -c "5운영-1228-02")" = 1 ] || { bad=$((bad+1)); echo "안 된다 | 글이 안 바뀜"; }
q a:$A b:$B; run; t "목록이 늘면 새 묶음 · 앞것 거둠" "1c 2o"
q c:$C; run; t "흠 뺀 뒤 새 묶기가 멈추면 앞 요청을 거둠" "1c 2c"
q b:$B; run; t "다시 냄" "1c 2c 3o"; setp '.[2].s="closed"|.[2].by="hkcpcgg"'; run; t "대표가 닫은 것은 다시 안 냄" "1c 2c 3c"
export GH_DOWN=1; run; t "닫은 요청을 못 물으면 안 냄" "1c 2c 3c"; unset GH_DOWN
git switch -q main; echo z > z.txt; git add -A; git commit -qm m; git push -q ../m.git main; run; t "본판이 바뀐 뒤에도 닫은 것은 안 냄" "1c 2c 3c"
q a:$A; run; t "다른 목록은 냄" "1c 2c 3c 4o"; export GH_DOWN=1; run; t "못 물어도 지금 목록의 열린 요청은 그대로" "1c 2c 3c 4o"; unset GH_DOWN
setp '.[3].s="closed"|.[3].m="x"|.[3].by="hkcpcgg"'; run; t "합친 목록은 조용히 지나감" "1c 2c 3c 4c"
q b:$B a:$A; run; t "새 목록" "1c 2c 3c 4c 5o"; q; run; t "목록이 비면 거둠" "1c 2c 3c 4c 5c"
rm -rf "$D"; echo "된다 $good · 안 된다 $bad"; [ "$bad" = 0 ]
