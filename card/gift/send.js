/* [우리이야기] card/gift/send.js · v1 · 261217 · 선물 명함 보내기 — 봉투 겉면 「○○ 님께」 · 카톡이 안 되면 휴대폰 공유 › 링크 복사 (card/env.js 필요) */
function GiftEnv(c,to,way){ var gf=!way||way==='gift'; return {kind:c&&c.kind,pk:c&&c.pk,name:to,line:to+' 님께',ct:gf?'명함 선물이 도착했습니다':'명함이 도착했습니다',kt:to+' 님께 명함'+(gf?' 선물':'')+'이 도착했습니다'}; }
function giftSend(url,to,kind,say,way){ function plain(){ if(navigator.share){ navigator.share({title:to+' 님께 명함'+(!way||way==='gift'?' 선물':'')+'이 도착했습니다',url:url}).catch(function(){}); return; } giftCopy(url,say); }
  if(window.CardEnv){ CardEnv.kakao(GiftEnv({kind:kind},to,way),url,plain,'https://uriyagi.kr/og-image.png'); } else { plain(); } }
function giftCopy(url,say){ try{ navigator.clipboard.writeText(url).then(function(){ say('링크를 복사했습니다','받으실 분 대화창에 붙여 넣어 주세요'); },function(){ say('이 링크를 보내 주세요',url); }); }catch(e){ say('이 링크를 보내 주세요',url); } }
