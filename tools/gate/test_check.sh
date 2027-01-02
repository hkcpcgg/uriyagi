#!/usr/bin/env bash
# ★ tools/gate/test_check.sh · v0.1 · 261228 · [0번 총괄창] check.sh 가 바른 것만 통과시키는지 가짜 저장소 · 가짜 gh 로 봄 · 돌리기: bash tools/gate/test_check.sh
G="$(cd "$(dirname "$0")" && pwd)"; W=$(mktemp -d); cd "$W"; ok=0; ng=0
t(){ if [ "$2" = "$3" ]; then ok=$((ok+1)); echo "된다    · $1"; else ng=$((ng+1)); echo "안 된다 · $1 (바람 $2 · 나옴 $3)"; fi; }
export GIT_AUTHOR_NAME=t GIT_AUTHOR_EMAIL=t@t GIT_COMMITTER_NAME=t GIT_COMMITTER_EMAIL=t@t
git init -q --bare o.git; git init -q --bare work.git; git -C o.git config uploadpack.allowAnySHA1InWant true
git init -q -b main w; cd w; git remote add origin ../o.git; git remote add work ../work.git
mkdir -p tools/gate r/C-01; cp "$G"/*.sh "$G"/*.py "$G"/*.json tools/gate/
echo 'room C-01' > r/C-01/index.html; echo A > a.txt; git add -A; git commit -qm v1; V1=$(git rev-parse HEAD)
echo B > a.txt; git commit -qam v2; git push -q origin main; git push -q work main; git fetch -q origin
mkdir "$W/bin"; cat > "$W/bin/gh" <<'P'
#!/usr/bin/env bash
if [ "$1" = pr ]; then cat "$PRS"; else shift; echo "$*" >> "$LOG"; fi
P
chmod +x "$W/bin/gh"; export PRS=$W/prs LOG=$W/log GH_TOKEN=x GH_REPO=a/b SRC=$W/work.git
run(){ # $1 가지 · $2 판 · $3 낸 이 · $4 bot · $5 다른 저장소
  printf '7\t%s\t%s\t%s\t%s\t%s\n' "$1" "$2" "${3:-app/github-actions}" "${4:-true}" "${5:-false}" > $PRS; : > $LOG
  env -u GIT_AUTHOR_NAME -u GIT_AUTHOR_EMAIL -u GIT_COMMITTER_NAME -u GIT_COMMITTER_EMAIL GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=user.useConfigOnly GIT_CONFIG_VALUE_0=true PRODUCT="$W/product" PATH="$W/bin:$PATH" GITHUB_STEP_SUMMARY=$W/sum bash tools/gate/check.sh > "$W/o" 2>&1 || echo "멈춤"
  sed -n 's/.*state=\([a-z]*\).*/\1/p' $LOG; }
push(){ git push -q origin "$1:refs/heads/$2"; }
# 묶음
git checkout -q -b fix main; echo new > n.txt; git add -A; git commit -qm fix; F=$(git rev-parse HEAD); git push -q work fix
git checkout -q --orphan sub; git rm -rfq . ; printf '{"items":[{"branch":"fix","sha":"%s","review":"5운영-1228-01","by":"0","title":"고침"}]}' $F > queue.json; git add queue.json; git commit -qm q; git push -q work sub:submit; git checkout -q -f main
python3 -I tools/gate/intake.py ways . "$SRC" | jq '.by="6"|.no="마케-1229-50"|.ways|=with_entries(.value+={result:"ok",saw:(.key+" 눌러 보니 앞과 같음")})' > "$W/wide.json"; git checkout -q -f sub; cp "$W/wide.json" .; git add wide.json; git commit -qm w; git push -q work sub:submit; git checkout -q -f main   # 넓은 검토
BR=$(python3 -I tools/gate/intake.py . "$SRC" "$W/b"); H=$(git rev-parse $BR); push $BR $BR; git branch -qD $BR
t "상품 시험 결과가 없으면 묶음은 실패" failure "$(run $BR $H)"
mkdir -p "$W/product"; echo "상품 시험 틀림 · kakao-gift.js · 끝나는 날" > "$W/product/$H"
t "상품 시험이 틀리면 묶음은 실패" failure "$(run $BR $H)"
t "까닭에 상품 시험이라고 적힘" 1 "$(grep -c '상품 시험 틀림' $LOG)"
echo ok > "$W/product/$H"
t "검수한 묶음은 통과" success "$(run $BR $H)"
git checkout -q --detach $H; echo 몰래 > x.txt; git add -A; git commit -qm x; X=$(git rev-parse HEAD); push $X bot/x1; git checkout -q main
echo ok > "$W/product/$X"
t "묶음에 한 파일 몰래 더하면 실패" failure "$(run $BR $X)"
t "다른 이름의 묶음은 실패" failure "$(run bot/release-000000000000 $H)"
t "사람이 낸 것에는 안 붙임" "" "$(run $BR $H hkcpcgg false)"
t "다른 봇이 낸 것에는 안 붙임" "" "$(run $BR $H app/other true)"
t "다른 저장소에서 온 것에는 안 붙임" "" "$(run $BR $H app/github-actions true true)"
t "이름이 다른 가지에는 안 붙임" "" "$(run gate-1 $H)"
t "이름에 명령을 섞으면 안 붙임" "" "$(run 'bot/release-$(id)' $H)"
# 되돌리기
bash tools/gate/rollback.sh $V1 > /dev/null; git fetch -q origin; RB=$(git branch -r | grep -o 'bot/rollback.*'); R=$(git rev-parse origin/$RB)
t "바른 되돌리기는 통과" success "$(run $RB $R)"
git checkout -q --detach $R; echo 몰래 > a.txt; git commit -qa --amend --no-edit; X=$(git rev-parse HEAD); push $X bot/x2; git checkout -q main
t "되돌리기에 몰래 넣으면 실패" failure "$(run $RB $X)"
t "방 미리보기 가지는 여기서는 안 붙임(auto-pages 로 나감)" "" "$(run bot/rooms-a-b $H)"
t "main 에는 안 씀" "$(git rev-parse main)" "$(git -C ../o.git rev-parse main)"
# main 이 바뀐 뒤
echo C > c.txt; git add -A; git commit -qm v3; git push -q origin main; git fetch -q origin
t "main 이 바뀌면 앞 묶음은 실패" failure "$(run $BR $H)"
t "main 이 바뀌면 앞 되돌리기도 실패" failure "$(run $RB $R)"
t "까닭이 적힘" 1 "$(grep -c 'main 이 그 뒤에 바뀜' $LOG)"
: > $PRS; : > $LOG; PATH="$W/bin:$PATH" GITHUB_STEP_SUMMARY=$W/sum bash tools/gate/check.sh; t "열린 것이 없으면 아무 일 없음" "0" "$(wc -l < $LOG)"
echo "된다 $ok · 안 된다 $ng"; rm -rf "$W"; [ $ng = 0 ]
