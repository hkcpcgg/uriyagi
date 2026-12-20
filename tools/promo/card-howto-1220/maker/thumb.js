const rec=require('./rec_uri.js');
const C=(h,s,u)=>'https://uriyagi.kr/__c.html?still=1&h='+encodeURIComponent(h)+'&s='+encodeURIComponent(s)+'&u='+encodeURIComponent(u);
rec('thumb',async T=>{
  await T.go(C('종이 명함 한 장이면|디지털 명함이 됩니다','사진 한 장 찍으면 끝','무료로 만들기'),1500); await T.p.screenshot({path:__dirname+'/out/thumb.png'});
  await T.go(C('지금 쓰시는 명함 그대로|디지털 명함으로','uriyagi.kr 에서 바로 만들어요','명함 만들기 ›'),1500); await T.p.screenshot({path:__dirname+'/out/endshot.png'});
},{probe:1});
