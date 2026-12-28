#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/rollback.sh · v1.1 · 261226 · [5운영-1226-26] 판이 많은 저장소에서 앞 판을 거절하던 것 고침 · [0번 총괄창 · 대표 12/26 23:33 ok] 앞 판으로 되돌리는 변경안 하나를 냄 · 261228 · 우리 이야기 짝 · 0번 총괄창 · 5번 운영창 검수 전
#   사용: rollback.sh <되돌릴 판 번호>          변경안(bot/rollback-…) 가지를 냄
#         rollback.sh --check <변경안 판 번호>   그 변경안이 「전에 main 에 있던 판 그대로」인지 봄(맞으면 0 · 아니면 1)
#   고를 수 있는 판: main 의 큰 줄(first-parent)에 있던 판만 · 가지에만 있던 판 · 지금 판은 거절
#   그대로 두는 것: .github(자동 작업) · tools/gate(이 도구) — 지금 main 것을 씀 · 다만 .github/selfcheck(낱장을 짓는 프로그램)는 앞 판으로 · 자동으로 지은 손님 낱장은 지금 것 그대로
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -euo pipefail; shopt -s inherit_errexit
KEEP=(.github tools/gate)   # 우리 이야기: 자동 낱장(명함 · 방)은 아래에서 따로 지금 것을 둠
G="$(cd "$(dirname "$0")" && pwd)"
BACK=.github/selfcheck      # 낱장을 짓는 프로그램은 화면과 함께 앞 판으로
OUT="${GITHUB_OUTPUT:-/dev/null}"; MAIN="${MAIN_REF:-origin/main}"
on_main() { git rev-list --first-parent "$MAIN" | grep -x "$1" >/dev/null; }   # -q 를 쓰면 판이 많을 때 앞 명령이 끊겨 멀쩡한 판도 거절함(5운영-1226-26)
compose() { # $1 = 앞 판 · $2 = 남길 것을 가져올 판 → 트리 번호
  local ix; ix="$(mktemp -u)"
  GIT_INDEX_FILE="$ix" git read-tree "$1"
  local k
  for k in "${KEEP[@]}"; do
    GIT_INDEX_FILE="$ix" git rm -rfq --cached --ignore-unmatch -- "$k" >/dev/null
    if git rev-parse -q --verify "$2:$k" >/dev/null; then GIT_INDEX_FILE="$ix" git read-tree --prefix="$k/" "$2:$k"; fi
  done
  GIT_INDEX_FILE="$ix" git rm -rfq --cached --ignore-unmatch -- "$BACK" >/dev/null
  if git rev-parse -q --verify "$1:$BACK" >/dev/null; then GIT_INDEX_FILE="$ix" git read-tree --prefix="$BACK/" "$1:$BACK"; fi
  # 자동으로 지은 낱장(손님 명함 · 선물 · 방 소개)은 지금 것 그대로: 앞 판 것으로 두면 그 뒤 모양의 낱장을 「처음 보는 것」으로 붙들어 손님 주소가 안 열림
  python3 -I "$G/auto_list.py" "$1" "$G/rules.json" | cut -z -f2- | GIT_INDEX_FILE="$ix" git update-index -z --force-remove --stdin
  python3 -I "$G/auto_list.py" "$2" "$G/rules.json" | GIT_INDEX_FILE="$ix" git update-index -z --index-info
  GIT_INDEX_FILE="$ix" git write-tree; rm -f "$ix"
}
if [ "${1:-}" = "--check" ]; then
  C="$(git rev-parse --verify "$2^{commit}")"; P="$(git rev-parse --verify "$C^")"
  on_main "$P" || { echo "거절 · 변경안이 main 위에 있지 않음"; exit 1; }
  S="$(git log -1 --format=%B "$C" | sed -n 's/^되돌릴 판: \([0-9a-f]\{40\}\)$/\1/p')"
  [ -n "$S" ] && on_main "$S" || { echo "거절 · 되돌릴 판이 main 에 있던 판이 아님"; exit 1; }
  [ "$(compose "$S" "$P")" = "$(git rev-parse "$C^{tree}")" ] || { echo "거절 · 앞 판과 내용이 다름"; exit 1; }
  echo "맞음 · ${S:0:7} 그대로"; exit 0
fi
[[ "${1:-}" =~ ^[0-9a-f]{7,40}$ ]] || { echo "판 번호를 적어야 함"; exit 1; }
S="$(git rev-parse --verify "$1^{commit}")"; H="$(git rev-parse "$MAIN")"
on_main "$S" || { echo "거절 · main 에 있던 판이 아님: $1"; exit 1; }
[ "$S" != "$H" ] || { echo "거절 · 지금 판임"; exit 1; }
T="$(compose "$S" "$H")"
[ "$T" != "$(git rev-parse "$H^{tree}")" ] || { echo "거절 · 되돌려도 바뀌는 것이 없음"; exit 1; }
B="bot/rollback-${S:0:10}-${H:0:10}"
echo "branch=$B" >> "$OUT"
if git ls-remote --exit-code --heads origin "refs/heads/$B" >/dev/null 2>&1; then echo "이미 낸 변경안: $B"; exit 0; fi
export GIT_AUTHOR_NAME="github-actions[bot]" GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
C="$(printf '되돌리기 · %s\n\n되돌릴 판: %s\n지금 판: %s\n' "${S:0:7}" "$S" "$H" | git commit-tree "$T" -p "$H")"
git push -q origin "$C:refs/heads/$B"
echo "변경안 냄: $B · 바뀌는 파일 $(git diff --name-only "$H" "$C" | wc -l)"
