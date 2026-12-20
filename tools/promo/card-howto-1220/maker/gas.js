module.exports=async p=>{ if(p.action==='recCardMine') return {status:'ok',name:'김민준',cards:[]};
  if(p.action==='recCardOcr'){ await new Promise(r=>setTimeout(r,1800)); return {status:'ok',fields:{co:'미래모터스 강남지점',name:'김민준',title:'카마스터 차장',tel:'02-000-0000',mobile:'010-0000-0000',mail:'minjun@sample.kr',addr:'한강시 대로동 100'}}; }
  if(p.action==='recCardNew'){ await new Promise(r=>setTimeout(r,900)); return {status:'ok',no:'C-1234',url:'https://uriyagi.kr/card/C-1234/'}; }
  return {status:'ok'}; };
