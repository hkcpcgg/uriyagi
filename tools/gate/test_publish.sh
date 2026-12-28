#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/test_publish.sh · v0.1 · 261228 · 쓰는 법: bash tools/gate/test_publish.sh (uriyagi 안에서) · 복사본에서 진짜 프로그램(명함 · 방 소개)을 돌려 「짓기 › 담기 › 합치기」를 봄 · 서버에서 읽기만 함 · 실제 저장소와 사이트 안 건드림 · 손님 내용은 안 찍음(수만)
set -uo pipefail; R=$(cd "$(dirname "$0")/../.." && pwd); T=$(mktemp -d); ok=0; ng=0; G=tools/gate; J=$G/rules.json
say() { if [ "$2" = 0 ]; then ok=$((ok+1)); echo "된다    · $1"; else ng=$((ng+1)); echo "안 된다 · $1"; fi; }
git clone -q --bare "$R" $T/o.git; git -C $T/o.git update-ref refs/heads/main "$(git -C "$R" rev-parse HEAD)"; M0=$(git -C $T/o.git rev-parse main)
job() { rm -rf $T/w; git clone -q -b main $T/o.git $T/w; cd $T/w; git config user.name a; git config user.email a@a; bash $G/save_auto.sh start $J > /dev/null; eval "$1" > $T/make 2>&1; e=$?; git status --porcelain -uall > $T/chg; shift; bash $G/save_auto.sh save $J 시험 "$@" > $T/log 2>&1; r=$?; cd /; [ $e = 0 ] || { tail -3 $T/make; return $e; }; [ $r = 0 ] || tail -3 $T/log; return $r; }
card() { job 'python3 .github/selfcheck/build_cards.py' card home g sitemap-home.xml; }
room() { job 'python3 .github/selfcheck/fetch_rooms.py && python3 .github/selfcheck/build_pages.py' room seed/rooms sitemap.xml guide/index.html story/index.html; }
pub() { rm -rf $T/site; (cd $T/w && git fetch -q origin '+refs/heads/*:refs/remotes/origin/*' && python3 -I $G/compose.py . origin/main origin/auto-pages $J $T/site history) > $T/pub 2>&1; r=$?; sed -E 's/C-[0-9]+|g\/[0-9]+/○/g' $T/pub | sort | uniq -c | sort -rn | head -12; return $r; }
card; say "진짜 명함 프로그램으로 짓고 담음" $?; echo "  바뀐 파일 $(wc -l < $T/chg)"; pub; say "명함 뒤 합치기" $?; grep -q "붙듦 0 " $T/pub; say "명함: 붙든 장 0" $?
room; say "진짜 방 소개 프로그램으로 짓고 담음" $?; echo "  바뀐 파일 $(wc -l < $T/chg)"; pub; say "방 소개 뒤 합치기" $?; grep -q "붙듦 0 " $T/pub; say "방 소개: 붙든 장 0" $?
card; say "명함을 다시 돌려도 됨" $?; pub; say "다시 합치기" $?
# 지금 방식(main 에 바로 씀)으로 지은 것과 견줌
rm -rf $T/n; git clone -q -b main $T/o.git $T/n; (cd $T/n; python3 .github/selfcheck/build_cards.py; python3 .github/selfcheck/fetch_rooms.py; python3 .github/selfcheck/build_pages.py) > /dev/null 2>&1; rm -rf $T/n/.git $T/n/.github; find $T/n $T/site -name __pycache__ -prune -exec rm -rf {} + ; diff -rq $T/n $T/site > $T/d; echo "  지금 방식과 다른 파일 $(wc -l < $T/d)"; sed -E "s#$T/##g; s/C-[0-9]+|g\/[0-9]+/○/g" $T/d | sort | uniq -c | head -8; [ ! -s $T/d ]; say "지금 방식으로 지은 사이트와 같음" $?
[ "$(git -C $T/o.git rev-parse main)" = "$M0" ]; say "main 은 한 번도 안 바뀜" $?
echo "된다 $ok · 안 된다 $ng"; rm -rf $T; [ $ng = 0 ]
