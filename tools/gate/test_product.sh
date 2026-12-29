#!/usr/bin/env bash
# ★ tools/gate/test_product.sh · v0.1 · 261229 · 우리 이야기 짝 · [계획 2번 · 0번 총괄창] 이미 겪은 실수를 일부러 넣은 변경안이 막히는지 진짜 상품 시험으로 봄 · 돌리기: NODE_PATH=$(npm root -g) bash tools/gate/test_product.sh
#   실제 저장소는 안 건드림(복사본에서만)
set -uo pipefail
R="$(cd "$(dirname "$0")/../.." && pwd)"; W="$(mktemp -d)"; ok=0; ng=0
t(){ if [[ "$3" == $2 ]]; then ok=$((ok+1)); echo "된다    · $1 · $3"; else ng=$((ng+1)); echo "안 된다 · $1 (바람 $2 · 나옴 $3)"; fi; }
export GIT_AUTHOR_NAME=t GIT_AUTHOR_EMAIL=t@t GIT_COMMITTER_NAME=t GIT_COMMITTER_EMAIL=t@t
cat > "$W/sub.py" <<'P'
import sys
f,a,b=sys.argv[1:]; s=open(f,encoding='utf-8').read()
if a not in s: sys.exit('바꿀 글이 없음: '+a)
open(f,'w',encoding='utf-8').write(s.replace(a,b,1))
P
git clone -q --bare "$R" "$W/o.git"; git -C "$W/o.git" config uploadpack.allowAnySHA1InWant true; git -C "$W/o.git" update-ref refs/heads/main "$(git -C "$R" rev-parse HEAD)"
git clone -q -b main "$W/o.git" "$W/w"; cd "$W/w" || exit 1
declare -A H
mk(){ # 이름 · 파일 · 앞 글 · 뒤 글
  git checkout -q -B "$1" origin/main
  if [ "${3:-}" ]; then python3 -I "$W/sub.py" "$2" "$3" "$4" || { echo "안 된다 · $1 준비"; ng=$((ng+1)); }; elif [ "${2:-}" ]; then git rm -q "$2"; fi
  git commit -qam "$1" --allow-empty; git push -qf origin "$1"; H[$1]="$(git rev-parse HEAD)"; printf '7\tbot/release-%s\t%s\n' "$1" "${H[$1]}" >> "$W/list"; }
mk good
mk name card/env.js "return !!c.nn&&!c.line;" "return false;"
mk save card/send.js "!/KAKAOTALK/i.test(ua)" "true"
mk clip card/bar.js "if (!ok) { window.prompt(" "if (0) { window.prompt("
mk seen card/my/index.html "</body>" "<b>미열람</b></body>"
mk gone tools/check/env-name.js
printf '8\tgate-1\t%s\n' "${H[name]}" >> "$W/list"
GITHUB_STEP_SUMMARY="$W/sum" GH_TOKEN=secret bash tools/gate/product.sh "$W/list" "$W/out"
g(){ cat "$W/out/${H[$1]}" 2>/dev/null || echo 없음; }
t "안 바꾼 것은 통과" "ok" "$(g good)"
t "이름 없는 카드가 「사랑흐름 님이 보낸」으로 나가면 막힘(12/28 일)" "상품 시험 틀림*" "$(g name)"
t "카카오톡 안에서 연락처 저장이 안 되면 막힘(12/29 일)" "상품 시험 틀림*" "$(g save)"
t "링크 복사가 조용히 안 되면 막힘" "상품 시험 틀림*" "$(g clip)"
t "「열람 · 미열람」이 다시 들어오면 막힘" "상품 시험 틀림*" "$(g seen)"
t "시험을 지우면 막힘" "시험이 없어짐*" "$(g gone)"
t "묶음만 봄" 6 "$(ls "$W/out" | wc -l)"
t "돌던 자리를 안 남김" 1 "$(git worktree list | wc -l)"
echo "된다 $ok · 안 된다 $ng"; rm -rf "$W"; [ $ng = 0 ]
