#!/bin/bash
# ★ tools/gate/test_auto.sh · v0.1 · 261227 · 쓰는 법: test_auto.sh <uriyagi 폴더> · 복사본에서 자동 작업 › 담기 › 합치기를 차례로 돌려 봄(실제 저장소 안 건드림)
set -uo pipefail; G=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d); ok=0; ng=0; R=$G/rules.json
say() { if [ "$2" = 0 ]; then ok=$((ok+1)); echo "된다    · $1"; else ng=$((ng+1)); echo "안 된다 · $1"; fi; }
git clone -q --bare "$1" $T/o.git; git -C $T/o.git update-ref refs/heads/main "$(git -C "$1" rev-parse origin/main)"; M0=$(git -C $T/o.git rev-parse main)
job() { rm -rf $T/w; git clone -q -b main $T/o.git $T/w; cd $T/w; git config user.name a; git config user.email a@a; bash $G/save_auto.sh start $R >/dev/null; eval "$1"; bash $G/save_auto.sh save $R "시험" card home g room seed/rooms sitemap.xml sitemap-home.xml guide/index.html story/index.html >$T/log 2>&1; r=$?; cd /; return $r; }
pub() { rm -rf $T/site; git -C $T/o.git show-ref >/dev/null; python3 -I $G/compose.py $T/o.git main auto-pages $R $T/site history > $T/pub 2>&1; }
job :; say "첫 담기" $?; pub; mkdir $T/ref; git -C $T/o.git archive main | tar -x -C $T/ref; rm -rf $T/ref/.github; diff -rq $T/ref $T/site >/dev/null; say "첫 내보내기 = 지금 사이트와 다른 파일 0" $?
job :; grep -q "바뀐 낱장 없음" $T/log; say "바뀐 것 없으면 안 담음" $?
job 'mkdir -p card/C-2001; sed s/C-1010/C-2001/g card/C-1010/index.html > card/C-2001/index.html'; pub; [ -f $T/site/card/C-2001/index.html ]; say "새 명함 미리보기가 main 안 거치고 나감" $?
job 'rm -rf room/C-1002 card/C-2001 "$(ls -d room/C-* | head -1)"; ls -d room/C-* | wc -l > '$T'/n'; pub; [ ! -e $T/site/card/C-2001 ] && [ "$(ls -d $T/site/room/C-* | wc -l)" = "$(cat $T/n)" ]; say "닫은 방 · 내린 명함이 사이트에서 없어짐" $?
job 'echo x > index.html; echo x > card/pay.js'; pub; cmp -s $T/site/index.html $T/ref/index.html && cmp -s $T/site/card/pay.js $T/ref/card/pay.js; say "자동 작업이 첫 화면 · 결제 부품을 바꿔도 안 나감" $?
for k in 1 2 3; do job "sed -i 's#</body>#<script>steal($k)</script></body>#' card/C-1010/index.html"; done; pub; cmp -s $T/site/card/C-1010/index.html $T/ref/card/C-1010/index.html && grep -q "붙듦 1 " $T/pub; say "낯선 명령이 세 번 거듭 들어와도 앞 장 그대로 · 나머지는 나감" $?
job 'git show HEAD:card/C-1010/index.html > card/C-1010/index.html'; pub; grep -q "붙듦 0 " $T/pub; say "고치면 다시 나감" $?
# 두 작업이 한꺼번에: 방 작업이 일하는 사이 명함 작업이 먼저 담음
rm -rf $T/a $T/b; for x in a b; do git clone -q -b main $T/o.git $T/$x; (cd $T/$x; git config user.name a; git config user.email a@a; bash $G/save_auto.sh start $R >/dev/null); done
(cd $T/a; mkdir -p card/C-2002; sed s/C-1010/C-2002/g card/C-1010/index.html > card/C-2002/index.html; bash $G/save_auto.sh save $R 명함 card home g sitemap-home.xml >/dev/null 2>&1)
(cd $T/b; D=$(ls -d room/C-* | head -1); echo $D > $T/d; rm -rf $D; bash $G/save_auto.sh save $R 방 room seed/rooms sitemap.xml guide/index.html story/index.html >/dev/null 2>&1); pub
[ -f $T/site/card/C-2002/index.html ] && [ ! -e $T/site/$(cat $T/d) ]; say "두 자동 작업이 겹쳐도 서로의 것을 안 되돌림" $?
rm -rf $T/a; git clone -q -b main $T/o.git $T/a; (cd $T/a; git config user.name a; git config user.email a@a; bash $G/save_auto.sh start $R >/dev/null; echo '<x>' > card/C-1001/index.html; bash $G/save_auto.sh save $R x card >/dev/null 2>&1); pub; cmp -s $T/site/card/C-1001/index.html $T/ref/card/C-1001/index.html; say "손으로 지은 명함은 자동 작업이 못 바꿈" $?
[ "$(git -C $T/o.git rev-parse main)" = "$M0" ]; say "그동안 main 은 한 번도 안 바뀜" $?
echo "된다 $ok · 안 된다 $ng"; rm -rf $T; [ $ng = 0 ]
