#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/intake.sh · v0.2 시험판 · 261228 · [5운영-1228-10] 멈출 때 앞 목록의 열린 요청을 거둠 · 닫은 요청을 못 물으면 멈춤 · 0번 총괄창 · intake.yml 이 부름(앞에는 yml 안에 있던 것) · 묶어서 승인 요청 하나를 냄 · 261228 · 우리 이야기 짝 · 0번 총괄창 · 5번 운영창 검수 전
# main 에 쓰지 않음 · 승인과 합치기는 대표만
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -euo pipefail
SUM="${GITHUB_STEP_SUMMARY:-/dev/stdout}"; PY="$(dirname "$0")/intake.py"; T="$(mktemp -d)"
say() { echo "$1" >> "$SUM"; }
stop() { say "$(cat "$T/err")"; echo "::warning::묶기 멈춤 · $(tr '\n' ' ' < "$T/err")"; [ -z "${ID:-}" ] || closestale; exit 0; }   # 20분마다 실패 메일이 가지 않게 실행은 끝난 것으로 둠
closeold() { # $1 = 남길 가지(빈칸이면 모두) · $2 = 적을 말
  local n; for n in $(KEEP="$1" gh pr list --state open --limit 100 --json number,headRefName --jq '.[]|select((.headRefName|startswith("bot/release-")) and .headRefName!=env.KEEP)|.number'); do gh pr close "$n" --comment "$2"; say "닫음 · 요청 $n · $2"; done
}
closestale() { # 지금 목록이 아닌 목록으로 낸 열린 요청을 거둠: 목록에서 뺀 것이 열린 채 남지 않게
  local n; ID="$ID" gh pr list --state open --limit 100 --json number,headRefName,body --jq '.[]|select((.headRefName|startswith("bot/release-")) and ((.body//"")|contains("목록 지문: "+env.ID)|not))|.number' > "$T/stale"
  while read -r n; do gh pr close "$n" --comment "지금 낼 것 목록과 달라 거둠"; say "닫음 · 요청 $n · 지금 목록과 다름"; done < "$T/stale"
}
git config user.name "github-actions[bot]"; git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
ID="$(python3 -I "$PY" id . "$SRC" 2> "$T/err")" || stop
if [ "$ID" = NOTHING ]; then closeold "" "낼 것 목록이 비어 거둠"; say "낼 것 없음"; exit 0; fi
# 이 목록으로 전에 낸 요청을 봄: 합쳤거나 사람이 닫았으면 다시 안 냄 · 자동 작업이 새 묶음으로 갈며 닫은 것은 상관없음
ID="$ID" gh api --paginate "repos/$GH_REPO/pulls?state=closed&per_page=100" --jq '.[]|select((.head.ref|startswith("bot/release-")) and .user.login=="github-actions[bot]" and ((.body//"")|contains("목록 지문: "+env.ID)))|"\(.number) \(if .merged_at then "yes" else "no" end)"' > "$T/closed" 2> "$T/err" || stop   # 못 물으면 닫으신 것을 새로 낼 수 있으므로 멈춤
while read -r n merged; do
  [ -n "$n" ] || continue
  if [ "$merged" = yes ]; then closeold "" "이미 합친 목록"; say "이미 합친 목록 · 요청 $n"; exit 0; fi
  who="$(gh api "repos/$GH_REPO/issues/$n" --jq '.closed_by.login // empty' 2> "$T/err")" || stop
  if [ "$who" != "github-actions[bot]" ]; then closeold "" "대표가 닫으신 목록"; say "닫으신 목록 · 요청 $n · 다시 안 냄"; exit 0; fi
done < "$T/closed"
BR="$(python3 -I "$PY" . "$SRC" "$T/body.md" 2> "$T/err")" || stop
[ "$BR" != NOTHING ] || { say "낼 것 없음"; exit 0; }
N="$(gh pr list --state open --head "$BR" --json number --jq '.[0].number // empty')"
if [ -n "$N" ]; then gh api -X PATCH "repos/$GH_REPO/pulls/$N" -F "body=@$T/body.md" > /dev/null 2> "$T/err" || stop; closeold "$BR" "새 묶음으로 갈음: $BR"; say "이미 열려 있음 · 요청 $N"; exit 0; fi
[ -n "$(git ls-remote origin "refs/heads/$BR")" ] || git push -q origin "$BR"
U="$(gh pr create --base main --head "$BR" --title "올릴 것 $(TZ=Asia/Seoul date '+%m월 %d일 %H:%M')" --body-file "$T/body.md")"
closeold "$BR" "새 묶음으로 갈음: $BR"
say "냄 · $U"; cat "$T/body.md" >> "$SUM"
