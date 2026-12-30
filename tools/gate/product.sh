#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/product.sh · v0.1 · 261229 · 우리 이야기 짝 · [계획 2번 · 대표 12/28 23:18 ok · 0번 총괄창] 올릴 변경안마다 상품 시험을 저절로 돌려 결과를 적음 · 5번 운영창 검수 전
#   쓰는 법: product.sh <변경안 목록 파일> <결과 폴더>     목록 한 줄 = 번호<탭>가지<탭>판   · 묶음(bot/release-)만 봄
#   결과: <결과 폴더>/<판> 파일 첫 글자가 「ok」면 통과 · 그 밖이면 틀린 것 · check.sh 가 이것을 보고 통과를 붙임
#   변경안 안의 프로그램이 도는 자리라 열쇠를 넘기지 않음 · 이 자리에서는 통과를 붙일 수 없음
#   시험은 변경안에 든 것으로 돌림(날짜를 정식으로 바꿀 때 시험도 함께 바뀌므로) · 시험 파일이 바뀌었으면 그렇다고 적음 · 없앴으면 실패
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -uo pipefail
LIST="$1"; OUT="$(mkdir -p "$2" && cd "$2" && pwd)"; SUM="${GITHUB_STEP_SUMMARY:-/dev/stdout}"; T="$(mktemp -d)"
TESTS="${TESTS:-tools/check/env-name.js tools/check/card-kakao.js}"
while IFS=$'\t' read -r num b h _; do
  [[ "$b" =~ ^bot/release-[A-Za-z0-9-]+$ ]] && [[ "$h" =~ ^[0-9a-f]{40}$ ]] || continue
  w="$T/$h"; r=ok; note=""
  if ! git fetch -q origin "$h" || ! git worktree add -q --detach "$w" "$h"; then echo "변경안을 못 가져옴" > "$OUT/$h"; continue; fi
  for t in $TESTS; do
    if [ ! -f "$w/$t" ]; then r="시험이 없어짐 · $(basename "$t")"; break; fi
    if git cat-file -e "origin/main:$t" 2>/dev/null && ! git diff --quiet origin/main "$h" -- "$t"; then note=" · 시험도 바뀜"; fi
    if (cd "$w" && env -i PATH="$PATH" HOME="$HOME" LANG=C.UTF-8 NODE_PATH="${NODE_PATH:-}" ${PLAYWRIGHT_BROWSERS_PATH:+PLAYWRIGHT_BROWSERS_PATH="$PLAYWRIGHT_BROWSERS_PATH"} ${LF_REPO:+LF_REPO="$LF_REPO"} LF_ROOT="$w" timeout 420 node "$t") > "$T/log" 2>&1 < /dev/null; then echo "- 요청 $num · $(basename "$t") · 통과" >> "$SUM"
    else r="상품 시험 틀림 · $(basename "$t") · $(grep -m1 '✗\|Error' "$T/log" | sed 's/^✗ 틀림 | //' | cut -c1-70 || true)"; { echo "- 요청 $num · $r"; echo '```'; grep '✗\|틀림\|Error' "$T/log" | head -20; echo '```'; } >> "$SUM"; break; fi
  done
  echo "$r$([ "$r" = ok ] && echo "$note")" > "$OUT/$h"
  git worktree remove --force "$w"
done < "$LIST"
