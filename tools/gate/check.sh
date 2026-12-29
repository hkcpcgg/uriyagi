#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/check.sh · v0.2 · 261229 · 묶음은 상품 시험(product.sh)까지 맞아야 통과(사랑흐름과 같음) · (이전) v0.1 · 261228 · [공정표 9-1 · 0번 총괄창] 자동 작업이 낸 변경안을 처음부터 다시 만들어 보고, 똑같을 때만 점검(gate-check) 통과를 붙임 · 5번 운영창 검수 전 · 261228 · 우리 이야기 짝 · 0번 총괄창 · 5번 운영창 검수 전
#   둘만 봄: 묶음(bot/release-) · 되돌리기(bot/rollback-) · 그 밖의 변경안에는 아무것도 안 붙임 = 합치기가 막힌 채로 있음
#   지금 main 바로 위에 있어야 하고(아니면 실패), 다시 만든 내용과 한 글자라도 다르면 실패
#   도구는 늘 main 것을 씀 · 변경안 안의 파일은 실행하지 않음 · main 에 쓰지 않음
#   받는 값: GH_TOKEN(점검 붙이기) · GH_REPO · SRC(작업용 저장소) · PRODUCT(상품 시험 결과 폴더 · 없으면 묶음은 실패)
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -euo pipefail
G="$(cd "$(dirname "$0")" && pwd)"; SUM="${GITHUB_STEP_SUMMARY:-/dev/stdout}"; T="$(mktemp -d)"; export MAIN_REF=origin/main
M="$(git rev-parse origin/main)"
export GIT_AUTHOR_NAME="github-actions[bot]" GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"   # 다시 묶을 때 필요함(GitHub 에는 이름표가 없음 · 실행 27번에서 봄)
quiet() { env -u GH_TOKEN -u GITHUB_TOKEN "$@"; }   # 다시 만드는 일에는 열쇠를 안 넘김
judge() { # $1 = 가지 · $2 = 판 → 맞으면 0 · 까닭 한 줄을 찍음
  local b="$1" h="$2" r w p
  git fetch -q origin "$h" || { echo "변경안을 못 가져옴"; return 1; }
  git merge-base --is-ancestor "$M" "$h" || { echo "main 이 그 뒤에 바뀜 · 다시 내야 함"; return 1; }
  case "$b" in
    bot/rollback-*) quiet bash "$G/rollback.sh" --check "$h" 2>&1 | tail -1; return "${PIPESTATUS[0]}" ;;
    bot/release-*)
      r="$(quiet python3 -I "$G/intake.py" . "$SRC" "$T/body" 2> "$T/err")" || { echo "다시 묶기가 멈춤 · $(tr '\n' ' ' < "$T/err")"; return 1; }
      [ "$r" = "$b" ] || { echo "지금 낼 것 목록과 다름"; return 1; }
      [ "$(git rev-parse "$r^{tree}")" = "$(git rev-parse "$h^{tree}")" ] || { echo "검수한 것과 내용이 다름"; return 1; }
      p="$(head -c 300 "${PRODUCT:-/없음}/$h" 2>/dev/null | head -1)" || true
      case "$p" in
        ok*) echo "검수한 것 그대로 · 상품 시험 통과${p#ok}" ;;
        '') echo "상품 시험 결과가 없음 · 다시 돌릴 것"; return 1 ;;
        *) echo "$p"; return 1 ;;
      esac ;;
  esac
}
gh pr list --state open --base main --limit 100 --json number,headRefName,headRefOid,author,isCrossRepository --jq '.[]|[.number,.headRefName,.headRefOid,.author.login,.author.is_bot,.isCrossRepository]|@tsv' > "$T/list"
n=0
while IFS=$'\t' read -r num b h who bot fork; do
  if [[ ! "$b" =~ ^bot/(release|rollback)-[A-Za-z0-9-]+$ ]] || [ "$who" != "app/github-actions" ] || [ "$bot" != true ] || [ "$fork" != false ] || [[ ! "$h" =~ ^[0-9a-f]{40}$ ]]; then echo "- 요청 $num · 안 붙임(자동 작업이 낸 것이 아님)" >> "$SUM"; continue; fi
  if d="$(judge "$b" "$h" < /dev/null)"; then st=success; else st=failure; fi
  d="$(printf '%s' "$d" | tail -1 | cut -c1-120)"
  gh api "repos/$GH_REPO/statuses/$h" -f state="$st" -f context=gate-check -f description="$d" > /dev/null
  echo "- 요청 $num · $st · $d" >> "$SUM"; n=$((n+1))
done < "$T/list"
echo "점검 붙임 $n" >> "$SUM"
