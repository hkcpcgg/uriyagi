#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/test.sh · v1.1 · 261226 · [0번 총괄창] rollback 이 막을 것을 막는지 가짜 저장소에서 봄(실제 저장소 안 건드림) · 돌리기: bash tools/gate/test.sh
G="$(cd "$(dirname "$0")" && pwd)"; W=$(mktemp -d); cd $W; ok=0; ng=0
t(){ if [ "$2" = "$3" ]; then ok=$((ok+1)); echo "된다    · $1"; else ng=$((ng+1)); echo "안 된다 · $1 (바람 $2 · 나옴 $3)"; fi; }
git init -q --bare o.git; git init -q -b main w; cd w; git remote add origin ../o.git
git config user.name t; git config user.email t@t
mkdir -p card/C-2001 card/C-2002 card/C-2003 card/C-1001; MK=$(printf "<!DOCTYPE html>\n<!-- card-pages 자동 · build_cards.py -->"); echo "$MK 옛 모양">card/C-2001/index.html; echo "$MK 닫을 명함">card/C-2002/index.html; echo 손으로1>card/C-1001/index.html; mkdir -p .github/selfcheck; echo p1>.github/selfcheck/b.py; echo o>.github/selfcheck/old.py; mkdir -p .github/workflows r/C-01 r/C-02 tools/gate 한글; echo wf1>.github/workflows/a.yml; echo 1>r/C-01/index.html; echo 닫을방>r/C-02/index.html; echo A>index.html; echo 가>한글/글.txt; cp $G/*.sh tools/gate/
git add -A; git commit -qm v1; V1=$(git rev-parse HEAD)
echo B>index.html; echo new>new.html; echo wf2>.github/workflows/a.yml; echo "$MK 새 모양">card/C-2001/index.html; git rm -rq card/C-2002; mkdir -p card/C-2003; echo "$MK 새 손님">card/C-2003/index.html; echo 손으로2>card/C-1001/index.html; echo p2>.github/selfcheck/b.py; rm .github/selfcheck/old.py; echo n>.github/selfcheck/new.py; git add -A; git commit -qm v2; V2=$(git rev-parse HEAD)
git rm -rq r/C-02; echo C>index.html; rm 한글/글.txt; git add -A; git commit -qm v3; V3=$(git rev-parse HEAD)
git checkout -q -b side $V1; echo X>index.html; git commit -qam side; SD=$(git rev-parse HEAD); git checkout -q main
git push -q origin main side; git fetch -q
fresh(){ git checkout -q main; git reset -q --hard origin/main; git clean -fdq; }
R(){ GITHUB_OUTPUT=$W/out bash $G/rollback.sh "$@" >$W/log 2>&1; echo $?; }
t "앞 판 되돌리기 변경안 냄" 0 "$(R $V1)"; RB=$(tail -1 $W/out|cut -d= -f2); git fetch -q
t "되돌린 화면이 앞 판과 같음" A "$(git show origin/$RB:index.html)"
t "지웠던 파일이 돌아옴" 가 "$(git show origin/$RB:한글/글.txt)"
t "뒤에 생긴 파일은 없어짐" 1 "$(git cat-file -e origin/$RB:new.html 2>/dev/null; [ $? -ne 0 ] && echo 1)"
t "자동 작업은 지금 것 그대로" wf2 "$(git show origin/$RB:.github/workflows/a.yml)"
t "낱장을 짓는 프로그램은 앞 판으로" "p1 b.py old.py" "$(git show origin/$RB:.github/selfcheck/b.py) $(git ls-tree --name-only origin/$RB:.github/selfcheck | tr "\n" " " | sed "s/ $//")"
t "손님 낱장은 지금 것 그대로" 1 "$(git show origin/$RB:card/C-2001/index.html | grep -c "새 모양")"
t "뒤에 온 손님 낱장이 안 사라짐" 1 "$(git show origin/$RB:card/C-2003/index.html | grep -c "새 손님")"
t "내린 명함은 안 되살아남" 1 "$(git cat-file -e origin/$RB:card/C-2002/index.html 2>/dev/null; [ $? -ne 0 ] && echo 1)"
t "손으로 지은 명함 화면은 앞 판으로" 손으로1 "$(git show origin/$RB:card/C-1001/index.html)"
t "되돌리기 뒤에도 main 은 그대로" "$V3" "$(git -C ../o.git rev-parse main)"
t "다시 견줌: 맞음" 0 "$(R --check origin/$RB)"
t "가지에만 있던 판은 거절" 1 "$(R $SD)"
t "지금 판은 거절" 1 "$(R $V3)"
t "없는 번호는 거절" 1 "$([ $(R deadbeefdeadbeef) -ne 0 ] && echo 1)"
t "명령을 섞은 글은 거절" 1 "$(R '$(touch x)')"
git checkout -q -b fake origin/$RB; echo 몰래>index.html; git commit -qa --amend --no-edit; t "변경안에 한 줄 몰래 넣으면 거절" 1 "$(R --check fake)"
git checkout -q -b fake2 origin/$RB; echo 덧>z; git add -A; git commit -qm "되돌리기

되돌릴 판: $V1"; t "변경안 위에 덧붙이면 거절" 1 "$(R --check fake2)"
# 판이 많은 저장소(2,500판) — 같은 판을 다섯 번씩 되풀이
cd $W; git init -q --bare big.git; git init -q -b main big; cd big; git remote add origin ../big.git
python3 - <<'Y' | git fast-import --quiet
import sys
for i in range(1,2501):
    d=f'v{i}\n'
    print(f'commit refs/heads/main\nmark :{i}\ncommitter t <t@t> {1700000000+i} +0900\ndata {len(d)}\n{d}'+(f'from :{i-1}\n' if i>1 else '')+f'M 100644 inline index.html\ndata {len(d)}\n{d}')
Y
git push -q origin main; git fetch -q; f=0
for n in 1 2 50 1200 2498; do for k in 1 2 3 4 5; do [ "$(R $(git rev-parse origin/main~$n))" = 0 ] || f=$((f+1)); done; done
t "판이 2,500개여도 앞 판을 거절하지 않음(25번)" 0 $f
B=$(tail -1 $W/out|cut -d= -f2); git fetch -q; t "그 되돌린 화면이 앞 판과 같음" v2 "$(git show origin/$B:index.html)"
t "그 변경안을 다시 견줌: 맞음" 0 "$(R --check origin/$B)"
echo "된다 $ok · 안 된다 $ng"; rm -rf $W; [ $ng = 0 ]
