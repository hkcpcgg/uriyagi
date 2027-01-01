/* look.js v17 · 270101 · 1번 우리창 · [대표 1/1 18:05 지적 245번 「나를 소개하는 건데 왜 갑자기 …」 · 18:51 「ok」] 「받은 명함 연락처에 저장」을 소개와 연락처 아래로 되돌림(12/2 정하신 차례) · v16 의 저장한 다음 내 연락처 보내기는 그대로 */
/* look.js v16 · 261231 · 1번 우리창 · [대표 12/31 12:40 「먼저 지어서 보여줘 봐」] 「받은 명함 연락처에 저장」을 아이콘 줄 바로 밑으로(명함을 열면 첫 화면에 보임) · 소개와 연락처는 그 밑 */
/* look.js v15 · 261230 · 1번 우리창 · [대표 12/30 18:23 OK] 판이 t-업종-색 이면 업종별 디자인(card/look/job.js · trades.js 를 그때만 부름) · 나머지 판은 앞과 같음 · 말(한국어 · English · 中文)을 바꾸면 바탕색이 남색으로 돌아가던 것 고침 */
/* look.js v14 · 261229 · 1번 우리창 · [대표 12/29 11:21 · 12:23 · 13:26 OK] QR 을 연락처 칸 안으로(펼치면 보임 · 제목 「연락처 · QR」) · 명함 주소 글 뺌 · 주인 화면(d.own)은 「명함 드릴 분에게 이 QR을 보여주세요.」 · 주인 화면에서 겹치던 두 단추(연락처에 저장 · 내 명함 보내기)와 설명 줄 안 냄 · [무손] v13.3 전부 */
/* look.js v13.3 · 261220 연락처 펼치면 줄마다 「복사」 — 누르면 번호 · 이메일 · 주소가 복사됨 · 걸기 · 메일 · 길찾기는 위 아이콘(대표 16:44 · 16:48 OK) · 총괄 v13.2 아이콘 한 줄 위에 */
/* look.js v13.2 · 261220 총괄 · 대표 16:47 아이콘 여섯(전화 ~ 내비)이 한 줄을 넘쳐 내비가 밑줄로 — 한 줄 고정 · 칸 나눠 가짐(최대 56) */
/* look.js v13.1 · 261220 언어 단추 늘 셋(한국어 · English · 中文) — 칸이 비면 한국어로 보임 · 빈 칸은 서버가 채움(대표 15:55 · 15:59) */
/* look.js v13.0 · 261220 주인 사진기를 내 명함 관리 · 선물 주인 화면에도(camFn · 대표 15:22) · v12.9 · 261220 바탕 다섯 그라데이션 · 소개 칸 진하게 · 주인 사진기(d.camUrl) · v12.8 · 261220 명함 전체 모서리 둥글게 22(대표 13:58 「정사각형이 너무 날카로워」) · v12.7 · 261220 아이콘 밑 이름 글자(운영 · 대표 13:44) · v12.6 · 261220 얼굴 동그라미 116 · 맨 위 기준(대표 13:40 「안쪽 테두리 크기 · 머리 안 잘리게」) · v12.5 · 261220 얼굴 둘레 흐림 · 번짐 · 그림자 걷음 · 사진이 동그라미 꽉 채움(대표 12:36) · v12.4 · 261219 얼굴 작게 · 동그라미 140(대표 19:08) · v12.3 · 261219 얼굴 동그라미 둘레 옅게(그림자 .08 · 바탕 비움 · 대표 17:12) · v12.2 · 261218 얼굴 사진 머리가 잘리지 않게 맨 위 기준(대표 21:26 · 21:34) · v12.1 · 접기 부품 안에서는 안쪽 「연락처」 제목 숨김(두 번 보임 · 대표 16:58) · [우리이야기] 완성 명함 틀 v12 · 261218 · 대표 12:57 ~ 13:23 OK: 짙은 바탕을 사랑흐름 남색 #173757 로(검정처럼 보이지 않게) · 바탕색 여섯(dk 남색 · ink 먹색 · grn 초록 · wine 와인 · brn 갈색 · lt 밝게 · 서버 v161) · 얼굴 사진 둘레 굵은 테두리 걷음 · 「짙게 · 밝게」 단추 걷음
   (이전) [우리이야기] 완성 명함 틀 v11 · 261217 · 대표 16:27: 기본 다섯(전화 · 팩스 · 이메일 · 홈페이지 · 내비)은 명함에 있으면 모두 단추로 · 없는 것은 단추를 안 냄(홈페이지 없는 홈 단추가 아무 데도 안 가던 것 고침) · 번호 둘이면 고름 · 팩스는 번호 복사 · 연락처 줄도 누름 · 디지털 명함(무료)도 같은 단추(LookCard.nav) · (v10) · card/look/look.js · 261214 · 아래 단추 줄 사전 v1.3 4장 6(전화 · 문자 · 홈 · 내비 · 예약 · 카톡 주소 있으면 문자 자리 · 지도 뺌 · 아이콘만 · 얇은 선 · 총괄-1214-59 ⑤) · v9.1 · 261201 · 「디지털 명함 만들기」(나도 뺌 · 총괄 312번) · v9 · 중국어 화면 이름은 한자(中文 이름 칸에 한자가 없으면 한자 이름 · 대표 12:44) · 「받은 명함 연락처에 저장」 · 저장 설명 한 줄(대표 13:07) · (v8) 261130 · 차례: 이름 · 단추 줄 · 소개 · 연락처 · 연락처 저장 | 내 명함 보내기(대표 23:29 「소개 · 연락처가 명함의 본 역할」) · (v7) 261130 · 한자 이름(이름 아래) · 팩스 · 번호 앞 표시 한 벌(d.pre mt · ht · hp · ko · 비면 그림) · 영어 · 중국어(d.i18n · 손님이 쓴 명함에만 왼쪽 위 한국어 · English · 中文 단추 · 짙게 · 밝게와 같은 줄) · 대표 22:40 · 24회차 · (v6) 261130 · 단추 차례 전화 · 문자 · 홈 · 내비 · 지도(홈 가운데 · 대표 22:03) · 내비는 카카오맵(좌표 오면 바로 길안내) · (v5) 261130 · 단추 이름 「홈페이지」 을 「홈」 · 「길찾기」 을 「지도」(대표 15:11 짧은 이름) · (v4) 261127 · 보는 분이 짙은 판 · 밝은 판을 골라 봄(d.pick · 맨 위 오른쪽 작은 단추 둘 · 고른 것은 이 휴대폰에 기억) · 대표 17:46
   (v3) 261127 · 연락처 저장: 서버 연락처 파일 주소(vcfUrl · ①Code v146 recCardVcf)로 엶 · 카카오톡 안에서는 휴대폰 기본 브라우저로 넘겨 엶(전처럼 연락처 앱으로) · 대표 17:30 「파일 다운로드만 됨」
   (v2) 261127 · 대표 17:23 지적: 다른 화면 칸 이름과 겹쳐 이름이 잘리고 상호가 흐림 · 안쪽 칸 이름을 모두 lk- 로 바꿈 · 맨 위 배경 사진(cover · 매장 사진) · 배경 사진이 있으면 머리 높이 키우고 아래로 어둡게 · 홈페이지 아이콘 겹침 걷음 · 맨 아래 글에 링크(나도 만들기 · 사랑흐름 · 우리 이야기)
   (v1) 261127 · 대표 15:40 OK(시안 v2)
   + 하나의 틀로 무료 명함 · 주문 제작 명함 · 신청 화면 「완성 시안 확인」 · 단체 명함이 함께 씀
   + 판: dk(짙은 판) · lt(밝은 판) · 손님이 고름 · 내용은 같고 색만 다름
   + 공유는 표준 공유 그림 svg(card/C-1002 · 404.html 과 같은 것) · 화면 글자에 화살표 쓰지 않음
   + 아이콘은 tpl/home/build.py IC 와 같은 그림
   쓰는 법: LookCard.render(놓을자리, 자료, '판') · LookCard.theme(놓을자리, '판')
   자료 칸: cover(맨 위 배경 사진) · name · title · brand · intro · face · mobile · tel · mail · web · addr · mapUrl · links[{k,u,label}] · url(명함 주소 · /card/qrcode.js 를 먼저 부르면 QR을 그 자리에서 그림) · vcfUrl(서버 연락처 파일 주소 · 있으면 이것을 엶) · vcf(연락처 파일 주소 · 없으면 그 자리에서 만듦) · no(명함 번호) · qr(QR 그림 주소) */
(function(){
var IC={
 call:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
 sms:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8M8 14h5"/>',
 navi:'<path d="M12 18.5l7.3 2.5c.4.1.8-.3.7-.7L12 3 4 20.3c-.1.4.3.8.7.7z"/>',
 map:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 web:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>',
 fax:'<rect x="6" y="3" width="12" height="6" rx="1"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 insta:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/>',
 blog:'<path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3"/>',
 kakao:'<path d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9L6.4 20.5l4-2.7c.5.1 1 .1 1.6.1 5 0 9-3.1 9-6.9S17 4 12 4z"/><text x="12" y="12.9" text-anchor="middle" font-size="4.6" font-weight="700" font-family="Arial,sans-serif" stroke="none" fill="currentColor">TALK</text>',
 home:'<path d="M5 12H3l9-9 9 9h-2M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/>',
 youtube:'<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/>',
 book:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M9 14l2 2 4-4"/>',
 mobile:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
 save:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/>',
 share:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
var LBL={call:'전화',sms:'문자',map:'지도',navi:'내비',web:'홈',mail:'이메일',insta:'인스타',blog:'블로그',kakao:'카카오',youtube:'유튜브',book:'예약'};
var PRE={mt:['M','T','F','E','H','A'],hp:['HP','TEL','FAX','E-mail'],ko:['휴대폰','전화','팩스','이메일','홈페이지','주소']};   /* H 는 홈페이지(대표 22:53) */
var LB2={en:{call:'Call',sms:'SMS',web:'Home',navi:'Navi',map:'Map',mail:'Email',save:'Save to my contacts',send:'Send my card',hp:'Saves this card\'s name, phone and email to your phone contacts',intro:'About',contact:'Contact',qr:'Scan this QR to open this card',qrs:'Show this QR to the person receiving your card.',mk:'Make my digital card'},zh:{call:'电话',sms:'短信',web:'主页',navi:'导航',map:'地图',mail:'邮件',save:'存入我的通讯录',send:'发送名片',hp:'将此名片的姓名、电话、邮箱存入手机通讯录',intro:'介绍',contact:'联系方式',qr:'扫描二维码即可打开此名片',qrs:'请向对方出示此二维码。',mk:'制作我的数字名片'}};
var CSS='.lk .lk-lg{position:absolute;top:10px;left:10px;display:flex;background:rgba(0,0,0,.35);border-radius:20px;padding:3px;gap:2px;z-index:2}.lk .lk-lg button{border:0;background:transparent;color:#fff;font:inherit;font-size:12.5px;font-weight:700;padding:5px 9px;border-radius:16px;cursor:pointer}.lk .lk-lg button.on{background:#fff;color:#1E4A76}.lk .lk-hj{font-family:"Noto Serif KR","Nanum Myeongjo",serif;font-size:17px;color:var(--sub);letter-spacing:6px;margin-top:2px}.lk .lk-pf{display:inline-block;min-width:28px;font-weight:800;color:var(--ic);font-size:14px;flex:0 0 auto}'+'.lk{--or:#C9A96E;--navy:#1E4A76;max-width:480px;margin:0 auto;overflow:hidden;background:var(--bg);color:var(--fg);font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;line-height:1.5;transition:background .25s,color .25s}'+
'.lk.dk{--bg:#2A5C95;--fg:#FFFFFF;--sub:#DCE6F2;--box:rgba(0,0,0,.18);--ln:rgba(255,255,255,.14);--ic:#F1D79A;background:linear-gradient(165deg,#1F4E86 0%,#3B7FC0 100%)!important}.lk.dk.th-ink{--bg:#55637A;--sub:#E1E6EE;background:linear-gradient(165deg,#3E4A5E 0%,#7D8CA3 100%)!important}.lk.dk.th-grn{--bg:#247F7A;--sub:#D6EEEB;background:linear-gradient(165deg,#16706F 0%,#3AA6A0 100%)!important}.lk.dk.th-wine{--bg:#8A58B4;--sub:#F1E2F1;background:linear-gradient(165deg,#6A5AC9 0%,#C2569B 100%)!important}.lk.dk.th-brn{--bg:#B9873A;--sub:#FFF6E6;--or:#FFF1C9;--ic:#FFFFFF;background:linear-gradient(165deg,#9C6A24 0%,#D6A548 100%)!important}.lk.dk .lk-in{background:rgba(0,0,0,.26)!important;border-color:rgba(255,255,255,.10)!important}.lk.dk .lk-in h2{color:#F1D79A!important}.lk.dk.th-brn .lk-in h2,.lk.dk.th-brn .lk-ti b{color:#FFF1C9!important}.lk .lk-in p{font-weight:600;font-size:16.5px;line-height:1.55}.lk .lk-cam{position:absolute;right:10px;top:10px;z-index:3;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.34);text-decoration:none}.lk .lk-cam svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2}.lk.dk.th-ink{--bg:#2B2F36;--box:#373C45;--ln:#454B55;--sub:#C5C9CF}.lk.dk.th-grn{--bg:#1E4B3C;--box:#28594A;--ln:#356858;--sub:#C7D8D0}.lk.dk.th-wine{--bg:#5A2333;--box:#682D3E;--ln:#78394B;--sub:#E2C9CF}.lk.dk.th-brn{--bg:#4A3628;--box:#574233;--ln:#664F3F;--sub:#DDCFC3}'+
'.lk.lt{--bg:#FFFFFF;--fg:#222;--sub:#5C636B;--box:#F6F2EB;--ln:#ECE4D8;--ic:#1E4A76}'+
'.lk *{box-sizing:border-box}.lk a{color:inherit;text-decoration:none}'+
'.lk .lk-pk{position:absolute;top:10px;right:10px;display:flex;background:rgba(0,0,0,.35);border-radius:20px;padding:3px;gap:2px;z-index:2}.lk .lk-pk button{border:0;background:transparent;color:#fff;font:inherit;font-size:12.5px;font-weight:700;padding:5px 11px;border-radius:16px;cursor:pointer}.lk .lk-pk button.on{background:#fff;color:#1E4A76}.lk{position:relative;border-radius:22px;-webkit-mask-image:-webkit-radial-gradient(white,black)}@media(min-width:500px){.lk{margin-top:14px!important;margin-bottom:14px!important;box-shadow:0 6px 24px rgba(20,30,50,.12)}}.lk .lk-sc,.lk .lk-bt,.lk-ics .lk-ci{border-radius:16px}'+
'.lk .lk-cv{position:relative;height:118px;background:linear-gradient(135deg,#1E4A76,#C9A96E);background-size:cover;background-position:center}.lk .lk-cv.ph{height:190px}'+
'.lk .lk-who{text-align:center;margin-top:-62px;padding:0 20px}'+
'.lk .lk-av{width:124px;height:124px;border-radius:50%;object-fit:cover;object-position:50% 0%;padding-top:10px;box-sizing:border-box;border:0;box-shadow:0 1px 5px rgba(0,0,0,.08);background:transparent;display:inline-block;vertical-align:top}'+
'.lk .lk-avw{position:relative;display:inline-block;width:116px;height:116px;border-radius:50%;overflow:hidden;vertical-align:top;box-shadow:none;border:0;background:transparent}.lk .lk-avb{display:none}.lk .lk-avw .lk-av{position:absolute;left:0;top:0;width:100%;height:100%;padding:0;border:0;border-radius:50%;box-shadow:none;object-fit:cover;object-position:50% 0%}'+   /* ★v12.6 261220 동그라미를 예전 안쪽 크기(116)로 · 사진 맨 위 기준(머리 안 잘림 · 어깨까지 · 대표 13:40) · ★v12.5 261220 흐린 둘레 · 번짐 · 그림자 다 걷음 · 사진이 동그라미를 꽉 채움(대표 12:36 「테두리 음영 없애야 사진이 살지」) */
'.lk .lk-av.lk-no{position:relative;display:inline-grid;place-items:center;font-size:44px;font-weight:900;color:var(--ic);font-family:"Noto Serif KR",serif}'+
'.lk .lk-nm{font-family:"Noto Serif KR","Nanum Myeongjo",serif;font-size:32px;font-weight:900;letter-spacing:4px;margin:10px 0 0;line-height:1.2;word-break:keep-all}'+
'.lk .lk-ti{font-size:16px;color:var(--sub);margin-top:4px;word-break:keep-all}.lk .lk-ti b{color:var(--or);font-weight:700}'+
'.lk .lk-ics{display:flex;justify-content:center;flex-wrap:nowrap;gap:2px 2px;padding:20px 6px 4px}'+
'.lk .lk-ics a{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1 1 0;min-width:0;max-width:56px;text-decoration:none}.lk-ics .lk-cl{display:block;margin-top:2px;font-size:11.5px;line-height:1.2;color:inherit;opacity:.85;white-space:nowrap}'+
'.lk .lk-ci{width:46px;height:46px;display:grid;place-items:center;color:var(--ic)}.lk .lk-ci svg.lk-g{width:27px;height:27px;stroke-width:1.5}'+
'.lk svg.lk-g{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;flex:0 0 auto}'+
'.lk .lk-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:18px 16px 6px}'+
'.lk .lk-two.lk-up{grid-template-columns:1fr;padding-bottom:0}.lk .lk-two:empty{padding:8px 0 0}'+
'.lk .lk-bt{display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:14px;padding:16px 8px;font:inherit;font-size:17px;font-weight:700;cursor:pointer;width:100%}'+
'.lk .lk-sv{background:#1E4A76;color:#fff}.lk .lk-sd{background:#C9A96E;color:#2E3A46}'+
'.lk .lk-hp{padding:0 16px;margin:0;font-size:13px;color:var(--sub);text-align:center;word-break:keep-all}'+
'.lk .lk-sc{margin:16px 16px 0;background:var(--box);border:1px solid var(--ln);border-radius:16px;padding:16px}'+
'.lk .lk-sc h2{margin:0 0 8px;font-size:13px;letter-spacing:3px;color:var(--or)}.lk .lff .lk-sc>h2{display:none}.lk .lk-sc p{margin:0;font-size:16px;white-space:pre-line;word-break:keep-all}'+
'.lk .lk-rw{display:flex;gap:10px;align-items:flex-start;padding:8px 0;font-size:15.5px;border-top:1px solid var(--ln);word-break:break-all}.lk .lk-rw:first-of-type{border-top:0}.lk .lk-rw svg.lk-g{color:var(--ic);margin-top:1px}.lk .lk-rw span{flex:1 1 auto;min-width:0}.lk .lk-rw .lk-cpy{flex:0 0 auto;align-self:center;font-style:normal;font-size:12.5px;font-weight:700;line-height:1;padding:6px 10px;border-radius:999px;border:1px solid var(--ln);opacity:.9}.lk .lk-rw:active{opacity:.6}'+
'.lk .lk-qr{display:flex;gap:14px;align-items:center;margin:12px 0 2px;padding:14px 0 0;border-top:1px solid var(--ln)}.lk .lk-qr img,.lk .lk-qr i,.lk .lk-qr .lk-qv{width:96px;height:96px;border-radius:10px;background:#fff;padding:4px;flex:0 0 auto}'+
'.lk .lk-qr i{display:grid;place-items:center;font-style:normal;font-size:12px;color:#888;text-align:center}'+
'.lk .lk-qr .lk-qv svg{width:100%;height:100%;display:block}.lk .lk-qr p{font-size:14.5px;min-width:0;overflow-wrap:anywhere}.lk .lk-qr b{color:var(--or)}'+
'.lk .lk-ft{margin-top:18px;padding:14px 16px 22px;font-size:13px;color:var(--sub);text-align:center;border-top:1px solid var(--ln);line-height:1.9}.lk .lk-ft a{color:var(--or);font-weight:700;text-decoration:underline;text-underline-offset:3px}.lk .lk-ft a.mk{display:inline-block;text-decoration:none;border:1.5px solid var(--or);border-radius:20px;padding:4px 14px;margin-bottom:6px}'+
'.lk-t{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2E3A46;color:#fff;border-radius:12px;padding:12px 16px;font-size:15px;opacity:0;transition:opacity .2s;pointer-events:none;max-width:90vw;z-index:50;text-align:center}.lk-t.on{opacity:1}';
function css(){ if(document.getElementById('lkCss')) return; var s=document.createElement('style'); s.id='lkCss'; s.textContent=CSS; document.head.appendChild(s); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function g(k){ return '<svg class="lk-g" viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||IC.web)+'</svg>'; }
function digits(s){ return String(s||'').replace(/[^0-9+]/g,''); }
function toast(m){ var t=document.querySelector('.lk-t'); if(!t){ t=document.createElement('div'); t.className='lk-t'; document.body.appendChild(t); } t.textContent=m; t.className='lk-t on'; clearTimeout(toast.h); toast.h=setTimeout(function(){ t.className='lk-t'; },2600); }
function vcf(d){ var L=['BEGIN:VCARD','VERSION:3.0','N:'+(d.name||'').slice(0,1)+';'+(d.name||'').slice(1)+';;;','FN:'+(d.name||'')];
  if(d.brand) L.push('ORG:'+d.brand); if(d.title) L.push('TITLE:'+d.title);
  if(d.mobile) L.push('TEL;TYPE=CELL:'+d.mobile); if(d.tel) L.push('TEL;TYPE=WORK:'+d.tel); if(d.fax) L.push('TEL;TYPE=WORK,FAX:'+d.fax);
  if(d.mail) L.push('EMAIL:'+d.mail); if(d.web) L.push('URL:'+d.web); if(d.addr) L.push('ADR;TYPE=WORK:;;'+d.addr+';;;;');
  if(d.url) L.push('NOTE:디지털 명함 '+d.url); L.push('END:VCARD'); return L.join('\r\n'); }
function qrSvg(u){ try{ var q=qrcode(0,'M'); q.addData(u); q.make(); return q.createSvgTag({cellSize:4,margin:0}); }catch(x){ return ''; } }
function acts(d){ var a=[], K={'유튜브':'youtube','카카오 채널':'kakao','카카오톡 채널':'kakao','카톡 문의':'kakao','예약':'book','인스타그램':'insta','인스타':'insta','블로그':'blog'};   /* v10 아래 단추 줄 = 사전 4장 6(전화 · 문자 · 홈 · 내비 · 예약 · 카톡 주소 있으면 문자 자리에 카톡 · 지도 뺌 · 아이콘만) */
  function nu(u){ return String(u||'').toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,''); }
  var L=(d.links||[]).filter(function(x){ return x&&x.u; }).map(function(x){ var k=x.k||K[x.label]||(/pf\.kakao\.com|open\.kakao\.com/.test(x.u)?'kakao':(/booking|예약/.test(String(x.u)+String(x.label||''))?'book':'')); return {k:k,u:x.u,label:x.label}; });
  function fk(k){ for(var i=0;i<L.length;i++){ if(L[i].k===k) return L[i].u; } return ''; }
  var KK=d.kakao||fk('kakao'), BK=d.book||fk('book'), T=d.mobile||d.tel;
  var T2=d.mobile&&d.tel&&digits(d.mobile)!==digits(d.tel)?d.tel:'';
  if(T) a.push({k:'call',u:'tel:'+digits(T),label:'전화',two:T2?[['휴대폰',d.mobile],['전화',d.tel]]:null});
  if(KK) a.push({k:'kakao',u:KK,label:'카톡 문의'}); else if(d.mobile) a.push({k:'sms',u:'sms:'+digits(d.mobile),label:'문자'});
  if(d.fax) a.push({k:'fax',u:'#fax',label:'팩스',cp:d.fax});
  if(d.mail) a.push({k:'mail',u:'mailto:'+d.mail,label:'이메일',cp:d.mail});
  if(d.web) a.push({k:'home',u:/^https?:/i.test(d.web)?d.web:'https://'+d.web,label:'홈페이지'});   /* 없으면 안 냄 */
  if(d.addr) a.push({k:'navi',u:d.naviUrl||('https://map.kakao.com/link/search/'+encodeURIComponent(String(d.addr).split(',')[0].trim())),label:'내비'});
  if(BK) a.push({k:'book',u:BK,label:'예약'});
  L.forEach(function(x){ if(x.k==='kakao'||x.k==='book') return; if(d.addr&&(x.k==='map'||/지도|플레이스|map\./.test(String(x.label||'')+String(x.u||'')))) return;   /* 내비 있으면 지도 · 플레이스 빼 */ if(a.some(function(y){ return nu(y.u)===nu(x.u); })) return; a.push(x); });   /* 그 밖 링크(유튜브 · 블로그 …)는 뒤에 아이콘으로 */
  return a.slice(0,9); }
function nav(d,T){ var A=acts(d); return A.length?'<nav class="lk-ics">'+A.map(function(x){ var ext=/^https?:/.test(x.u); return '<a href="'+esc(x.u)+'"'+(ext?' target="_blank" rel="noopener"':'')+(x.two?' data-two="'+esc(JSON.stringify(x.two))+'"':'')+(x.k==='fax'?' data-cp="'+esc(x.cp)+'"':'')+' aria-label="'+esc(x.label||LBL[x.k]||'링크')+'"><span class="lk-ci">'+g(x.k)+'</span><small class="lk-cl">'+esc((T&&x.k!=='home'&&T[x.k])||(T===LB2.en?{fax:'Fax',home:'Website',kakao:'KakaoTalk',book:'Book'}:T===LB2.zh?{fax:'传真',home:'网站',kakao:'KakaoTalk',book:'预约'}:{})[x.k]||x.label||LBL[x.k]||'')+'</small></a>'; }).join('')+'</nav>':''; }
function copy(t,m){ try{ navigator.clipboard.writeText(t).then(function(){ toast(m); },function(){ toast(t); }); }catch(x){ toast(t); } }
function wire(el){ [].forEach.call(el.querySelectorAll('[data-cp]'),function(a){ a.onclick=function(e){ e.preventDefault(); var ck=a.getAttribute('data-ck')||'fax', v=a.getAttribute('data-cp'), en=/^en/.test(el.__lg||''), zh=/^zh/.test(el.__lg||''); copy(v,(en?'Copied · ':zh?'已复制 · ':({mobile:'휴대폰 번호를',call:'전화번호를',mail:'이메일을',map:'주소를',web:'홈페이지 주소를'}[ck]||'팩스 번호를')+' 복사했어요 · ')+v); }; });
  [].forEach.call(el.querySelectorAll('[data-two]'),function(a){ a.onclick=function(e){ e.preventDefault(); var L=JSON.parse(a.getAttribute('data-two')), o=document.createElement('div'); o.setAttribute('style','position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:95;display:flex;align-items:flex-end;justify-content:center'); o.innerHTML='<div style="background:#fff;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));color:#1D2433"><b style="display:block;font-size:18px;color:#1E4A76;margin-bottom:8px">전화</b>'+L.map(function(x){ return '<a href="tel:'+digits(x[1])+'" style="display:flex;justify-content:space-between;align-items:center;min-height:52px;border-top:1px solid #EEE7DB;color:#1D2433;text-decoration:none;font-size:17px"><span>'+esc(x[0])+'</span><b>'+esc(x[1])+'</b></a>'; }).join('')+'<button type="button" style="width:100%;margin-top:10px;border:0;border-radius:12px;background:#f3f3f3;color:#555;font:inherit;font-size:16px;padding:13px">닫기</button></div>'; o.onclick=function(v){ if(v.target===o||v.target.tagName==='BUTTON'){ o.remove(); } }; document.body.appendChild(o); }; }); }
var LJQ=0;
function lj(cb){ if(window.LFTrades&&window.LFJob){ cb(); return; } function js(u,n){ var s=document.createElement('script'); s.src=(/(^|\.)uriyagi\.kr$|^localhost$|^127\./.test(location.hostname)?'':'https://uriyagi.kr')+u; s.onload=n; s.onerror=n; document.head.appendChild(s); } js('/card/look/trades.js?v=4',function(){ js('/card/look/job.js?v=5',cb); }); }   /* ★v15 */
function render(el,d,th){ css(); if(/^t-/.test(th||'')&&!window.LFJob&&!el.__ljn){ var q=el.__ljq=++LJQ; if(!el.firstChild){ el.innerHTML='<div class="lk" style="min-height:420px"></div>'; } lj(function(){ if(el.__ljq!==q){ return; } el.__ljn=1; render(el,d,th); el.__ljn=0; if(el.__after){ el.__after(el.__lg||'ko'); } }); return el; } el.__ljq=0; el.__th=th; d=d||{}; var d0=d, I=d.i18n||{}, has=['en','zh'], LG=el.__lg||'ko';
  if(has.indexOf(LG)<0) LG='ko';
  if(LG!=='ko'){ I[LG]=I[LG]||{}; var o={}; Object.keys(d).forEach(function(k){ o[k]=d[k]; }); ['name','title','addr','intro'].forEach(function(k){ if(String(I[LG][k]||'').trim()) o[k]=I[LG][k]; }); if(String(I[LG].co||'').trim()) o.brand=I[LG].co; if(LG==='zh'&&d0.hanja&&!/[\u4e00-\u9fff]/.test(String(I.zh.name||''))){ o.name=d0.hanja; } o.hanja=''; d=o; }   /* ★v9 중국어는 한자 이름 */
  var T=LG==='ko'?null:LB2[LG];
  var no=!!d.preview;
  var cvs=d.cover?' ph" style="background-image:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.45)),url(\''+esc(d.cover)+'\')':'';
  d.pick=0;   /* v12 「짙게 · 밝게」 단추 걷음 · 바탕색은 주인이 명함 수정에서 고름(대표 261218 13:21) */
  var JB=window.LFJob&&/^t-/.test(th||'')?LFJob.th(th):null; if(JB){ LFJob.css(); }
  var h='<div class="lk '+thc(th)+'">'+(d.pick?'<div class="lk-pk"><button type="button" data-pk="dk" class="'+(th!=='lt'?'on':'')+'">'+(T?(LG==='en'?'Dark':'深色'):'짙게')+'</button><button type="button" data-pk="lt" class="'+(th==='lt'?'on':'')+'">'+(T?(LG==='en'?'Light':'浅色'):'밝게')+'</button></div>':'')+(JB?((d.camUrl||d.camFn)?'<a class="lk-cam" href="'+esc(d.camUrl||'#')+'" aria-label="사진 바꾸기" title="사진 바꾸기"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.4"/></svg></a>':'')+LFJob.head(d,th)+LFJob.name(d,th):'<div class="lk-cv'+cvs+'">'+((d.camUrl||d.camFn)?'<a class="lk-cam" href="'+esc(d.camUrl||'#')+'" aria-label="사진 바꾸기" title="사진 바꾸기"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.4"/></svg></a>':'')+'</div><div class="lk-who">'+
   (d.face?'<span class="lk-avw"><img class="lk-av" src="'+esc(d.face)+'" alt="'+esc(d.name)+' 사진"></span>':'<span class="lk-av lk-no">'+esc((d.name||'').slice(0,1))+'</span>')+
   '<div class="lk-nm">'+esc(d.name||'이름')+'</div>'+(d.hanja?'<div class="lk-hj">'+esc(d.hanja)+'</div>':'')+
   '<div class="lk-ti">'+(d.brand?'<b>'+esc(d.brand)+'</b>':'')+(d.brand&&d.title?' · ':'')+esc(d.title||'')+'</div></div>');
  h+=nav(d,T);
  if(d.intro) h+='<div class="lk-sc lk-in"><h2>'+(T?T.intro:'소개')+'</h2><p>'+esc(d.intro)+'</p></div>';
  var PF=PRE[d.pre]||null, R=[]; if(d.mobile) R.push(['mobile',d.mobile,PF&&PF[0]]); if(d.tel) R.push(['call',d.tel,PF&&PF[1]]); if(d.fax) R.push(['fax',d.fax,PF&&PF[2]]); if(d.mail) R.push(['mail',d.mail,PF&&PF[3]]);
  if(d.web) R.push(['web',String(d.web).replace(/^https?:\/\//,'').replace(/\/$/,''),PF&&PF[4]]); if(d.addr) R.push(['map',d.addr,PF&&PF[5]]);
  var QG=d.noqr?'':d.qr?'<img src="'+esc(d.qr)+'" alt="명함 QR">':(d.url&&window.qrcode?'<span class="lk-qv">'+qrSvg(d.url)+'</span>':(d.preview?'<i>확정하면<br>QR이<br>나옵니다</i>':'')),
      QT=QG?'<div class="lk-qr"'+(R.length?'':' style="margin:0;padding:0;border:0"')+'>'+QG+'<p>'+(T?(d.own?T.qrs:T.qr):(d.own?'명함 드릴 분에게 이 QR을 보여주세요.':'이 QR을 찍으면 이 명함이 열립니다'))+'</p></div>':'',
      CT=[R.length?(T?T.contact:'연락처'):'',QT?(T===LB2.zh?'二维码':'QR'):''].filter(Boolean).join(' · ');
  if(CT) h+='<div class="lk-sc" data-fold="'+CT+'"><h2>'+CT+'</h2>'+R.map(function(r){ var u=r[0]==='mobile'||r[0]==='call'?'tel:'+digits(r[1]):r[0]==='mail'?'mailto:'+r[1]:r[0]==='web'?(/^https?:/i.test(d.web)?d.web:'https://'+d.web):r[0]==='map'?'https://map.kakao.com/link/search/'+encodeURIComponent(String(d0.addr||r[1]).split(',')[0].trim()):'#fax'; return '<a class="lk-rw" href="#" data-cp="'+esc(r[1])+'" data-ck="'+esc(r[0])+'" style="color:inherit;text-decoration:none">'+(r[2]?'<b class="lk-pf">'+esc(r[2])+'</b>':g(r[0]))+'<span>'+esc(r[1])+'</span><i class="lk-cpy">'+(T===LB2.en?'Copy':T===LB2.zh?'复制':'복사')+'</i></a>'; }   /* ★v13.3 연락처 펼치면 누르면 복사(대표 16:44 · 16:48 OK) */).join('')+QT+'</div>';
  if(!d.own) h+='<div class="lk-two lk-up"><a class="lk-bt lk-sv" data-lk="save" href="'+esc(d.vcfUrl||d.vcf||'#')+'"'+(d.vcf&&!d.vcfUrl?' download':'')+'>'+g('save')+(T?T.save:'받은 명함 연락처에 저장')+'</a></div>';   /* ★v17 정하신 차례: 소개 › 연락처 › 저장 › 보내기 */
  if(!d.own) h+='<div class="lk-two"><button class="lk-bt lk-sd" type="button" data-lk="send">'+g('share')+(T?T.send:'내 명함 보내기')+'</button></div>'+
     '<p class="lk-hp">'+(T?T.hp:'누르면 이 명함의 이름 · 전화 · 이메일이 내 휴대폰 연락처에 들어갑니다')+'</p>';
  h+='</div>';   /* ★261213 고객 결과물(총괄-1213-17): 「디지털 명함 만들기」 · 사랑흐름 · 우리 이야기 줄 걷음 · 맨 아래 두 줄은 공통 틀 */
  if(has.length){ h=h.replace('<div class="lk '+thc(th)+'">','<div class="lk '+thc(th)+'"><div class="lk-lg">'+['ko'].concat(has).map(function(l){ return '<button type="button" data-lg="'+l+'" class="'+(l===LG?'on':'')+'">'+({ko:'한국어',en:'English',zh:'中文'})[l]+'</button>'; }).join('')+'</div>'); }   /* v7 */
  el.innerHTML=h; wire(el); try{ var cm=el.querySelector('.lk-cam'); if(cm&&typeof d0.camFn==='function'){ cm.onclick=function(e){ e.preventDefault(); d0.camFn(); }; } }catch(eC){} (function(){ function go(){ try{ window.LFFold.run(); }catch(e){} } if(window.LFFold){ go(); } else if(!window.__lkFold){ window.__lkFold=1; var sc=document.createElement('script'); sc.src='https://www.loveflow.ai.kr/lf/fold.js?v=0.3'; sc.onload=go; document.head.appendChild(sc); } else { setTimeout(go,600); } })();   /* v10 연락처는 아래 단추에 있으니 「연락처」 한 줄로 접음(사전 4장 7) */ [].forEach.call(el.querySelectorAll('[data-lg]'),function(b){ b.onclick=function(){ el.__lg=b.getAttribute('data-lg'); render(el,d0,el.__th||'dk'); if(el.__after){ el.__after(el.__lg||'ko'); } }; });
  [].forEach.call(el.querySelectorAll('[data-pk]'),function(b){ b.onclick=function(){ var t=b.getAttribute('data-pk'); theme(el,t); [].forEach.call(el.querySelectorAll('[data-pk]'),function(x){ x.className=x===b?'on':''; }); try{ localStorage.setItem('lk_th',t); }catch(e1){} }; });
  var sv=el.querySelector('[data-lk=save]'), sd=el.querySelector('[data-lk=send]');
  if(sv) sv.addEventListener('click',function(e){ if(no){ e.preventDefault(); toast('미리 보기입니다 · 발급되면 이 단추로 연락처가 저장됩니다'); return; }
    var vu=d.vcfUrl||d.vcf; if(vu){ var ua=navigator.userAgent||''; if(/KAKAOTALK/i.test(ua)){ e.preventDefault(); var abs=/^https?:/.test(vu)?vu:location.origin+vu; if(/Android/i.test(ua)){ location.href='intent://'+abs.replace(/^https:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end'; } else { location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(abs); } return; } if(d.vcfUrl){ e.preventDefault(); location.href=d.vcfUrl; } return; }   /* v3 */
    e.preventDefault();
    try{ var b=new Blob([vcf(d)],{type:'text/vcard;charset=utf-8'}), u=URL.createObjectURL(b), a=document.createElement('a'); a.href=u; a.download=(d.name||'명함')+'.vcf'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },4000); }catch(x){ toast('연락처를 만들지 못했습니다'); } });
  if(sd) sd.addEventListener('click',function(){ if(no||!d.url){ toast('미리 보기입니다 · 발급되면 카카오톡 · 문자로 이 명함을 보냅니다'); return; }
    var s={title:(d.brand?d.brand+' ':'')+(d.title?d.title+' ':'')+(d.name||'')+' · 디지털 명함',url:d.url};
    if(navigator.share){ navigator.share(s).catch(function(){}); return; }
    try{ navigator.clipboard.writeText(d.url).then(function(){ toast('링크를 복사했습니다 · 카카오톡이나 문자 창에 붙여넣기 하세요'); }); }catch(x){ toast(d.url); } });
  return el; }
function thc(th){ var o=window.LFJob&&/^t-/.test(th||'')?LFJob.th(th):null; if(o){ return LFJob.cls(o)+'" style="'+LFJob.vars(o); } return 'dk'+(/^(ink|grn|wine|brn)$/.test(th||'')?' th-'+th:''); }   /* ★v12.9 261220 바탕 다섯 그라데이션(대표 14:13 OK): dk 남색(기본) · ink 은회색 · grn 청록 · wine 새벽 · brn 금빛 · lt(밝게)는 남색으로 */
function theme(el,th){ var c=el.querySelector('.lk'); if(/^t-/.test(th||'')){ return; } if(c) c.className='lk '+thc(th); }
function ready(th,cb){ if(/^t-/.test(th||'')){ lj(cb); } else { cb(); } }   /* ★v15 업종 디자인을 먼저 불러 둠 */
window.LookCard={ready:ready,nav:nav,wire:wire,css:css,render:render,theme:theme,vcf:vcf,IC:IC};
})();
