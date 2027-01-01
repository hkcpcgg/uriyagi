/* 261231 직함에 「한의원 · 내과의원」을 적으면 시의원 디자인을 권하던 것 고침(운영-1231-17 ⑥) */
/* [우리이야기] card/look/job.js · v1.3 · 261230 · 1번 우리창 · [대표 12/30 22:33 OK 명함 시안 4] 배경 사진이 없는 분이 준비된 그림에서 고름 LFJob.covers(상자,{th,face,open,pick}) · 고른 업종의 그림이 먼저 · 사람이 나오는 그림은 없음
   (이전) v1.2 · 261230 · 1번 우리창 · [대표 12/30 18:18 「기본적으로 제공하는 컬러가 나가고 … 바꾸고 싶은 사람은 색 바꾸기, 봉투 바꾸기」 · 18:23 OK] 업종별 명함 디자인
   업종을 고르면 명함 맨 위 그림 · 색 · 글씨가 그 업종의 것으로 나옴. 봉투는 저절로 명함과 같은 색
   명함 표의 「판」 칸에 t-업종-색(1~3)으로 적음. 예: t-florist-2 · 색은 card/look/trades.js 의 이름으로 찾음(이 파일보다 먼저 부름)
   LFJob.th('t-florist-2') → { j 업종, i 색 차례, c 색 여섯 } · 아니면 null
   LFJob.head(d, th) 명함 맨 위 그림(사진이 없으면 있는 사진이나 이름 첫 글자로) · LFJob.style(th) 색 · LFJob.guess(상호) 업종 짐작
   LFJob.env(th, LFPack) 봉투에 그 색을 더하고 봉투 이름을 돌려줌
   LFJob.jobs(상자,{th,co,pick}) 업종 고르기 · LFJob.colors(상자,{th,pick}) 색 바꾸기 · LFJob.envs(상자,{card,env,pick}) 봉투 보기와 바꾸기
   지킬 것: 뾰족한 것과 한 점에 모이는 가는 선 없음 · 사람 사진 위에 무늬 없음(지적 194번 · 대표 12/30 18:54 「목 앞에 생선가시 … 이런 디자인은 하지 마」) · 음식점은 무늬 없음(192번) · 지역 리더에 정당 색 없음 */
(function(w){
if(w.LFJob){ return; }
var BASE=/(^|\.)uriyagi\.kr$/.test(location.hostname)||/^(localhost|127\.)/.test(location.hostname)?'':'https://uriyagi.kr';
/* 차례 = 보이는 차례(대표 12/30 18:41 「지역 리더를 맨 앞에 … 활동 양이 많은 사람들이 명함도 많이 쓰잖아」) · 짐작하는 차례는 GO 에 따로(바꾸지 않음) */
var J=[
 {k:'civic',n:'지역 리더, 첫인사',t:'의원, 위원장, 협회장',g:8,tr:'civic',c:['먹과 상아','솔빛','밤색과 모래'],f:'Nanum Myeongjo',big:1,q:/의회|위원회|국회/},
 {k:'street',n:'지역 리더, 현장에서',t:'의원, 위원장, 협회장',g:8,tr:'civic',c:['밤색과 모래','먹과 상아','솔빛'],p:'meet',f:'Nanum Myeongjo',big:1},
 {k:'leader',n:'단체장',t:'종친회, 동문회, 협회',g:8,tr:'leader',c:['기와와 한지','대추','옥빛'],f:'Gowun Batang',mid:1,q:/종친회|동문회|동창회|협회|조합|연합회|향우회|부녀회|노인회|마을회/},
 {k:'insurance',n:'보험 설계',t:'보험, 금융',g:6,tr:'insurance',c:['와인','먹빛과 은빛','제비꽃'],f:'Nanum Myeongjo',q:/보험|라이프|생명|화재|금융|재무|자산/},
 {k:'realty',n:'부동산',t:'공인중개사',g:5,tr:'realty',c:['햇살과 벽돌','창밖 하늘','나무 그늘'],p:'window',f:'Gowun Dodum',q:/부동산|공인중개|중개사|분양/},
 {k:'car',n:'자동차 영업',t:'새 차, 중고차, 정비',g:6,tr:'car',c:['밤 도로와 불빛','은빛 아침','붉은 노을'],p:'road',f:'',q:/모터스|자동차|오토|카센터|정비|렌터카|중고차|타이어/},
 {k:'office',n:'회사원',t:'영업, 사무',g:6,tr:'office',c:['선명한 파랑','깊은 초록','산호'],p:'flow',f:'',q:/주식회사|\(주\)|㈜|전자|테크|메디칼|제약|산업|상사|물산|기업|무역/},
 {k:'lecture',n:'강사',t:'교육, 컨설팅',g:7,tr:'lecture',c:['잉크와 살구','레몬차','세이지'],p:'ring',f:'Hahmlet',q:/교육|학원|강사|컨설팅|연구소|아카데미|코칭|교습/},
 {k:'interior',n:'인테리어',t:'집수리, 시공',g:5,tr:'interior',c:['테라코타','올리브','모래와 월넛'],p:'arch',f:'Nanum Myeongjo',q:/인테리어|건축|시공|설비|도배|목공|건설|집수리|리모델링|가구/},
 {k:'fitness',n:'운동 코치',t:'헬스, 요가, 필라테스',g:7,tr:'fitness',c:['깊은 물','새벽 라벤더','코랄'],p:'pulse',f:'Gowun Dodum',q:/피트니스|헬스|요가|필라테스|짐$|체육|태권도|골프|수영|댄스|gym/i},
 {k:'dental',n:'병원 · 치과',t:'치과, 의원, 약국',g:4,tr:'dental',c:['물빛','맑은 하늘','라일락'],f:'Gowun Dodum',q:/치과|병원|의원$|내과|외과|안과|소아|피부과|정형|약국|클리닉/},
 {k:'hanbang',n:'한의원',t:'한약, 침',g:4,tr:'hanbang',c:['쑥과 한지','감초','오미자'],p:'herb',f:'Gowun Batang',mid:1,q:/한의원|한방|한약/},
 {k:'salon',n:'미용실',t:'헤어, 네일, 피부',g:2,tr:'salon',c:['자두와 버터','체리와 분홍','물빛과 흰색'],p:'hair',f:'Gowun Batang',mid:1,q:/헤어|미용|네일|살롱|뷰티|에스테틱|피부관리|이발|바버|hair/i},
 {k:'food',n:'음식점',t:'한식, 횟집, 고깃집',g:1,tr:'food',c:['나무 상','백자와 먹','옻칠'],f:'Gowun Batang',mid:1,q:/식당|맛집|횟집|고기|갈비|국수|국밥|냉면|분식|치킨|호프|포차|족발|보쌈|찜닭|감자탕|삼겹|한식|중식|일식|초밥|스시|반점|요리|밥상|만두|칼국수|순대|곱창|막창|장어|오리|백숙|레스토랑|피자/},
 {k:'cafe',n:'카페',t:'커피, 빵, 디저트',g:1,tr:'cafe',c:['에스프레소와 크림','살구 라떼','밀크티와 체리'],p:'latte',f:'Gowun Dodum',mid:1,q:/카페|커피|로스터|디저트|베이커리|빵|제과|찻집|다방|coffee|cafe/i},
 {k:'florist',n:'꽃집',t:'꽃다발, 화분',g:2,tr:'florist',c:['작약','유칼립투스','수국'],p:'flower',f:'Song Myung',mid:1,q:/꽃|플라워|화원|화훼|플로|flower/i},
 {k:'pension',n:'펜션',t:'민박, 숙박',g:3,tr:'pension',c:['노을','숲속 아침','별밤'],p:'ridge',f:'Hahmlet',mid:1,q:/펜션|민박|숙박|호텔|모텔|게스트|글램핑|캠핑|리조트|스테이/},
 {k:'farm',n:'농장',t:'과수원, 직거래',g:3,tr:'farm',c:['잘 익은 사과','햇귤','새순'],p:'hill',f:'Hahmlet',mid:1,q:/농장|과수원|농원|영농|목장|양봉|농업/}];
/* 배경 그림 — [이름, 주소, 어울리는 업종] · 남의 얼굴이 명함에 들어가면 안 되니 사람 없는 것만 */
var CV=[['카페','sample-v3/cafe','cafe'],['음식점','sample/k/restaurant','food'],['꽃집','','florist'],['농장','sample-v3/farm','farm'],['미용실','sample/k/salon','salon'],['네일 · 피부','sample-v3/nail','salon'],['병원','sample-v3/pharma','dental'],['치과','sample-v3/dental','dental'],['한의원','sample-v3/hanbang','hanbang'],['펜션','sample-v3/pension','pension'],['집 · 인테리어','sample-v3/interior','interior'],['사무실','sample/k/realty','realty insurance office'],['자동차','sample-v3/car','car'],['강의실','sample-v3/lecture','lecture'],['운동','sample-v3/fitness','fitness'],['공방','sample-v3/pottery',''],['한옥 · 모임','sample-v3/leader','leader'],['공원과 건물','sample-v3/politician','civic street'],['주방 · 생활','sample-v3/rental','']];
function cvu(x){ return BASE+(x[1]?'/card/'+x[1]+'/cover.jpg':'/seed/pkg/florist/m1.jpg'); }
var ONE={salon:1,office:1,insurance:1,civic:1,lecture:1,hanbang:1};   /* 얼굴이 있으면 배경이 안 나오는 업종 */
var W={'Gowun Batang':700,'Gowun Dodum':400,'Song Myung':400,'Hahmlet':600,'Nanum Myeongjo':700};
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return '&#'+c.charCodeAt(0)+';'; }); }
function job(k){ for(var i=0;i<J.length;i++){ if(J[i].k===k){ return J[i]; } } return null; }
function col(j){ var t=w.LFTrades&&LFTrades.get(j.tr), a=(t&&t.c)||[]; return j.c.map(function(n){ return a.filter(function(x){ return x.n===n; })[0]; }).filter(Boolean); }
function th(v){ var m=/^t-([a-z]{2,12})-([1-3])$/.exec(String(v||'')), j=m&&job(m[1]), c=j&&col(j); if(!c||!c.length){ return null; } var i=Math.min(+m[2],c.length); return {j:j,i:i,c:c[i-1],th:'t-'+j.k+'-'+i}; }
var GO='hanbang food cafe florist salon farm pension dental interior realty car insurance office lecture fitness civic street leader'.split(' ');
/* t=1 이면 직함: 의원 · 위원장은 병원이 아니라 지역 리더 */
function guess(s,t){ s=String(s||'').trim(); if(!s){ return ''; } if(t&&!/(한|과|한방|요양|병)의원$/.test(s)&&/의원$|의장$|위원장$|당협|도지사$|^(시장|군수|구청장)$/.test(s)){ return 'civic'; } if(t&&/^(회장|이장|통장|조합장|협회장)$/.test(s)){ return 'leader'; } for(var i=0;i<GO.length;i++){ var j=job(GO[i]); if(j.q&&j.q.test(s)){ return j.k; } } return ''; }
function R(n,f){ var s=''; for(var i=0;i<n;i++){ s+=f(i); } return s; }
function pa(d){ return '<path d="'+d+'"/>'; }
var T={
 hair:function(){ return R(26,function(j){ return pa('M-10 '+j*18+R(8,function(){ return 'q12.500-13 25 0t25 0'; })); }); },
 flower:function(){ return '<g transform="translate(44 346) scale(0.95)" fill="var(--pop)" stroke="none" opacity=".55"><circle cx="0.0" cy="-21.0" r="17"/><circle cx="20.0" cy="-6.5" r="17"/><circle cx="12.3" cy="17.0" r="17"/><circle cx="-12.3" cy="17.0" r="17"/><circle cx="-20.0" cy="-6.5" r="17"/><circle r="9" fill="var(--bg)"/></g><g transform="translate(320 336) scale(1.05)" fill="var(--pop)" stroke="none" opacity=".55"><circle cx="0.0" cy="-21.0" r="17"/><circle cx="20.0" cy="-6.5" r="17"/><circle cx="12.3" cy="17.0" r="17"/><circle cx="-12.3" cy="17.0" r="17"/><circle cx="-20.0" cy="-6.5" r="17"/><circle r="9" fill="var(--bg)"/></g><g transform="translate(88 398) scale(0.5)" fill="var(--pop)" stroke="none" opacity=".55"><circle cx="0.0" cy="-21.0" r="17"/><circle cx="20.0" cy="-6.5" r="17"/><circle cx="12.3" cy="17.0" r="17"/><circle cx="-12.3" cy="17.0" r="17"/><circle cx="-20.0" cy="-6.5" r="17"/><circle r="9" fill="var(--bg)"/></g><g transform="translate(276 402) scale(0.55)" fill="var(--pop)" stroke="none" opacity=".55"><circle cx="0.0" cy="-21.0" r="17"/><circle cx="20.0" cy="-6.5" r="17"/><circle cx="12.3" cy="17.0" r="17"/><circle cx="-12.3" cy="17.0" r="17"/><circle cx="-20.0" cy="-6.5" r="17"/><circle r="9" fill="var(--bg)"/></g>'; },
 latte:function(){ return R(13,function(i){ var r=60+i*21; return pa('M'+(180-r)+' 172C'+(180-r)+' '+(172-r*1.28)+' '+(180+r*1.04)+' '+(172-r*1.3)+' '+(180+r)+' '+(172+6*Math.sin(i))+'C'+(180+r*.97)+' '+(172+r*1.36)+' '+(180-r*1.02)+' '+(172+r*1.28)+' '+(180-r)+' 172Z'); }); },
 hill:function(){ return '<g fill="var(--pop)" stroke="none"><path opacity=".45" d="M0 262C70 214 130 226 196 262S310 300 360 246V460H0Z"/><path opacity=".6" d="M0 316C60 288 120 296 180 322S300 350 360 300V460H0Z"/><path d="M0 372C80 336 150 350 214 370S320 392 360 362V400C250 428 110 392 0 426Z"/></g>'; },
 ridge:function(){ return '<g fill="var(--pop)" stroke="none"><path opacity=".4" d="M0 268C40 232 76 214 112 246C150 208 196 200 236 244C276 214 320 220 360 254V460H0Z"/><path opacity=".6" d="M0 322C60 282 104 276 150 312C210 268 280 276 360 318V460H0Z"/><path d="M0 378C90 336 180 352 240 374S320 388 360 368V400C250 428 110 392 0 426Z"/></g>'; },
 arch:function(){ return '<g fill="var(--pop)" stroke="none" opacity=".5"><path d="M-14 460V200a66 66 0 0 1 132 0V460Z"/><path opacity=".6" d="M262 460V226a66 66 0 0 1 132 0V460Z"/></g>'; },
 flow:function(){ return '<g fill="var(--pop)" stroke="none"><path opacity=".5" d="M0 150C70 104 130 184 200 150S310 116 360 138V460H0Z"/><path opacity=".5" d="M0 196C80 170 150 226 220 194S320 172 360 186V460H0Z"/></g>'; },
 meet:function(){ return '<g fill="var(--pop)" stroke="none"><path opacity=".5" d="M0 268C70 222 130 302 200 268S310 234 360 256V460H0Z"/><path opacity=".5" d="M0 314C80 288 150 344 220 312S320 290 360 304V460H0Z"/></g>'; },
 window:function(){ return R(8,function(r){ return R(8,function(c){ return pa('M'+(8+c*48)+' '+(44+r*58)+'V'+(22+r*58)+'a15 15 0 0 1 30 0v22a5 5 0 0 1-5 5h-20a5 5 0 0 1-5-5Z'); }); }); },
 road:function(){ return '<g fill="var(--pop)" stroke="none"><path opacity=".5" d="M0 262C70 216 130 296 200 262S310 228 360 250V460H0Z"/><path opacity=".5" d="M0 308C80 282 150 338 220 306S320 284 360 298V460H0Z"/></g>'; },
 ring:function(){ return R(15,function(i){ return '<circle cx="236" cy="176" r="'+(40+i*22)+'"/>'; }); },
 herb:function(){ return '<g fill="var(--pop)" stroke="none"><circle opacity=".3" cx="180" cy="186" r="196"/><circle opacity=".5" cx="180" cy="186" r="166"/></g>'; },
 pulse:function(){ return '<g fill="var(--pop)" stroke="none"><path opacity=".5" d="M0 232C70 186 130 266 200 232S310 198 360 220V460H0Z"/><path opacity=".5" d="M0 278C80 252 150 308 220 276S320 254 360 268V460H0Z"/></g>'; }};
var U=0;
/* 맨 위 그림 — face 얼굴 · cover 배경. 한 장만 있으면 그 한 장으로, 둘 다 없으면 이름 첫 글자 */
function head(d,v){ var o=th(v); if(!o){ return ''; } var j=o.j,u='lj'+(++U)+'_',F=d.face||'',C=d.cover||'',ini=esc(String(d.name||d.brand||'').trim().charAt(0));
  function url(k,solo){ var a=k==='face'?F:C; return a||(solo?(k==='face'?C:F):''); }
  function im(k,x,y,W,H,cl,a,solo){ var s=url(k,solo); if(s){ return '<image href="'+esc(s)+'" x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'" preserveAspectRatio="'+(a||(k==='face'&&s===F?'xMidYMin':'xMidYMid'))+' slice" '+cl+'/>'; }
    return '<g '+cl+'><rect x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'" fill="var(--'+(k==='face'||solo?'pan':'pop')+')"/>'+(k==='face'||solo?'<text x="'+(x+W/2)+'" y="'+(y+H/2)+'" dy=".35em" text-anchor="middle" font-size="'+Math.round(Math.min(W,H)*.4)+'" font-weight="700" fill="var(--ink)">'+ini+'</text>':'')+'</g>'; }
  function cp(n,s){ return '<clipPath id="'+u+n+'">'+s+'</clipPath>'; } function ci(n){ return 'clip-path="url(#'+u+n+')"'; }
  var L=j.p?'<g fill="none" stroke="var(--pop)" stroke-width="1.7" stroke-linecap="round" '+(/^(hill|ridge)$/.test(j.p)?'':'mask="url(#'+u+'f)"')+'>'+T[j.p]()+'</g>':'';
  function S(h,df,b){ return '<svg class="lj-hd" viewBox="0 0 360 '+h+'" role="img" aria-label="'+esc((d.name||d.brand||'')+' 사진')+'"><defs><linearGradient id="'+u+'h" gradientUnits="userSpaceOnUse" x1="0" y1="'+(h-90)+'" x2="0" y2="'+(h-4)+'"><stop stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="'+u+'f" maskUnits="userSpaceOnUse" x="-20" y="-20" width="400" height="'+(h+40)+'"><rect x="-20" y="-20" width="400" height="'+(h+40)+'" fill="url(#'+u+'h)"/></mask>'+df+'</defs>'+b+'</svg>'; }
  function fade(h,a){ return '<linearGradient id="'+u+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="'+a+'" stop-color="#fff"/><stop offset=".99" stop-color="#000"/></linearGradient><mask id="'+u+'m"><rect width="360" height="'+h+'" fill="url(#'+u+'g)"/></mask>'; }
  var H={
  food:function(){ return S(356,cp('a','<path d="M0 0H360V262C300 306 250 312 180 312S60 306 0 262Z"/>')+cp('b','<circle cx="180" cy="306" r="44"/>'),im('cover',0,0,360,312,ci('a'))+'<circle cx="180" cy="306" r="50" fill="var(--bg)"/>'+im('face',136,262,88,88,ci('b'))); },
  salon:function(){ return S(312,cp('a','<path d="M75 312V145a105 105 0 0 1 210 0V312Z"/>'),L+im('face',75,40,210,272,ci('a'),'',1)); },
  florist:function(){ return S(424,cp('a','<path d="M0 0H360V258C310 296 250 296 180 278S50 262 0 286Z"/>')+cp('b','<circle cx="180" cy="334" r="74"/>'),L+im('cover',0,0,360,290,ci('a'))+'<circle cx="180" cy="334" r="81" fill="var(--bg)"/>'+im('face',104,258,152,152,ci('b'))); },
  cafe:function(){ return S(352,cp('a','<circle cx="180" cy="172" r="134"/>'),L+im('cover',46,38,268,268,ci('a'),'',1)); },
  dental:function(){ return S(366,cp('a','<path d="M0 0H360V214C300 292 220 176 128 236C78 268 34 268 0 242Z"/>')+cp('b','<circle cx="268" cy="276" r="74"/>'),'<path d="M0 0H360V252C296 322 216 206 132 266C84 300 36 300 0 276Z" fill="var(--pop)" opacity=".55"/>'+L+im('cover',0,0,360,272,ci('a'))+im('face',194,202,148,148,ci('b'))); },
  farm:function(){ return S(420,cp('a','<circle cx="180" cy="328" r="74"/>')+cp('b','<path d="M0 0H360V290C300 336 250 300 180 290S60 268 0 306Z"/>'),im('cover',0,0,360,330,ci('b'))+L+'<path d="M0 404C90 372 170 396 230 404S320 414 360 396V420H0Z" fill="var(--bg)"/>'+im('face',106,254,148,148,ci('a'))); },
  pension:function(){ return S(420,cp('a','<circle cx="180" cy="330" r="74"/>')+cp('b','<path d="M0 0H360V290C300 336 250 300 180 290S60 268 0 306Z"/>'),im('cover',0,0,360,330,ci('b'))+L+'<path d="M0 404C90 372 170 396 230 404S320 414 360 396V420H0Z" fill="var(--bg)"/>'+im('face',106,256,148,148,ci('a'))); },
  interior:function(){ return S(376,cp('a','<path d="M84 270V176a138 138 0 0 1 276-6V322C318 346 250 350 176 344Q84 338 84 270Z"/>')+cp('b','<path d="M24 292a58 58 0 0 1 116 0V318a50 50 0 0 1-50 50H74a50 50 0 0 1-50-50Z"/>'),L+im('cover',84,36,276,308,ci('a'))+im('face',20,234,124,134,ci('b'))); },
  office:function(){ return S(306,'<linearGradient id="'+u+'g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="var(--main)"/><stop offset="1" stop-color="var(--pop)"/></linearGradient>'+cp('a','<path d="M0 0H360V196C318 268 236 120 146 196C92 242 36 246 0 214Z"/>')+cp('b','<circle cx="250" cy="198" r="92"/>'),'<g '+ci('a')+'><rect width="360" height="306" fill="url(#'+u+'g)"/>'+L+'</g>'+im('face',158,106,184,184,ci('b'),'',1)); },
  insurance:function(){ return S(388,fade(380,.66),im('face',0,0,360,380,'mask="url(#'+u+'m)"','xMidYMin',1)); },
  civic:function(){ return S(392,fade(384,.7),im('face',0,0,360,384,'mask="url(#'+u+'m)"','xMidYMin',1)); },
  street:function(){ return S(366,cp('a','<path d="M0 0H360V232C296 300 214 196 126 246C78 272 34 268 0 246Z"/>')+cp('b','<circle cx="84" cy="282" r="76"/>'),L+im('cover',0,0,360,290,ci('a'))+im('face',6,204,156,156,ci('b'))); },
  leader:function(){ return S(400,cp('a','<path d="M0 0H360V212C312 244 262 256 180 256S48 244 0 212Z"/>')+cp('b','<circle cx="180" cy="300" r="86"/>'),L+im('cover',0,0,360,258,ci('a'))+im('face',92,212,176,176,ci('b'))); },
  realty:function(){ return S(350,cp('a','<path d="M24 256V152a74 74 0 0 1 148 0V238a74 74 0 0 1-148 0Z"/>')+cp('b','<path d="M190 284V110a73 73 0 0 1 146 0V267a73 73 0 0 1-146 0Z"/>'),L+im('face',10,76,176,240,ci('a'))+im('cover',188,34,150,308,ci('b'))); },
  car:function(){ return S(368,cp('a','<path d="M0 0H360V118C322 200 244 150 176 204C116 252 46 262 0 226Z"/>')+cp('b','<circle cx="262" cy="258" r="84"/>'),L+im('cover',0,0,360,262,ci('a'))+im('face',176,172,172,172,ci('b'))); },
  lecture:function(){ return S(344,cp('b','<path d="M236 40c74-6 124 44 124 126S320 320 232 322 98 262 102 178 158 46 236 40Z"/>'),L+im('face',92,36,276,290,ci('b'),'',1)); },
  hanbang:function(){ return S(362,cp('b','<circle cx="180" cy="186" r="142"/>'),L+im('face',38,44,284,284,ci('b'),'',1)); },
  fitness:function(){ return S(356,cp('a','<path d="M0 0H360V150C300 250 232 128 158 196C104 246 40 230 0 196Z"/>')+cp('b','<path d="M88 176c10-74 92-96 150-64s72 104 40 160-116 78-164 34-34-84-26-130Z"/>'),im('cover',0,0,360,240,ci('a'))+L+im('face',58,86,256,256,ci('b'))); }};
  return H[j.k](); }
var CSS='.lk.tr{--fg:var(--ink);--sub:var(--ink);--box:var(--pan);--ln:transparent;--ic:var(--ink);--or:var(--ink);background:var(--bg);color:var(--ink);padding-bottom:24px}.lk.tr .lj-hd{display:block;width:100%;height:auto}.lk.tr .lj-t{padding:12px 24px 0}.lk.tr.mid .lj-t{text-align:center}'+
'.lk.tr .lj-n{margin:0;font-size:39px;line-height:1.2;letter-spacing:.02em;word-break:keep-all;overflow-wrap:anywhere}.lk.tr .lj-n.m{font-size:33px}.lk.tr .lj-n.s{font-size:27px}.lk.tr .lj-c{margin:6px 0 0;font-size:16px;font-weight:500;line-height:1.5;word-break:keep-all}.lk.tr .lj-t .lk-hj{color:var(--ink);opacity:.85}'+
'.lk.tr .lk-ics{gap:4px;padding:20px 14px 0}.lk.tr .lk-ics a{max-width:70px}.lk.tr .lk-ci{width:100%;max-width:50px;height:auto;aspect-ratio:1;border-radius:50%;background:var(--pan);color:var(--ink)}.lk.tr .lk-ci svg.lk-g{width:23px;height:23px}.lk-ics .lk-cl{color:inherit}.lk.tr .lk-ics .lk-cl{opacity:1;margin-top:5px;font-size:13px}'+
'.lk.tr.lj-salon .lk-ci{background:var(--main);color:var(--on)}.lk.tr .lk-in{margin:16px 24px 0;padding:0;background:none;border:0;border-radius:0}.lk.tr.mid .lk-in{text-align:center}.lk.tr .lk-in h2{display:none}.lk.tr .lk-in p{font-weight:400;font-size:16px;line-height:1.6}'+
'.lk.tr .lff{margin:18px 22px 0;background:var(--pan);border-radius:22px}.lk.tr .lk-sc{border-radius:22px}.lk.tr .lk-sc .lk-rw{border-top-color:var(--pop)}.lk.tr .lk-qr{border-top-color:var(--pop)}.lk.tr .lk-rw .lk-cpy{border-color:currentColor}'+
'@media(max-height:700px){.lk.tr .lj-t{padding-top:4px}.lk.tr .lk-ics{padding-top:14px!important}.lk.tr .lk-two.lk-up{padding-top:12px!important}.lk.tr.lj-florist .lj-hd,.lk.tr.lj-farm .lj-hd,.lk.tr.lj-pension .lj-hd{margin-top:-20px}}'+   /* 261231 작은 휴대폰에서도 저장 버튼이 첫 화면에 */
'.lk.tr .lk-two{grid-template-columns:1fr;gap:4px;padding:18px 22px 4px}.lk.tr .lk-bt{border-radius:27px;min-height:54px;padding:12px 8px}.lk.tr .lk-sv{background:var(--main);color:var(--on)}.lk.tr .lk-sd{background:none;color:var(--ink);font-weight:500}.lk.tr .lk-hp{color:var(--ink)}.lk.tr .lk-lg{background:rgba(20,16,14,.55)}'+
'.ljx{font-size:16px;color:#1C1B1A;word-break:keep-all}.ljx *{box-sizing:border-box}.ljx button{font:inherit;color:inherit;cursor:pointer}.ljx .pk{display:grid;gap:9px}.ljx .pk button{display:flex;align-items:center;gap:13px;width:100%;padding:7px;border:2px solid #E3DED8;border-radius:20px;background:#fff;text-align:left;font-weight:700;font-size:17px;line-height:1.35}.ljx .pk img{width:84px;height:62px;object-fit:cover;border-radius:14px;flex:none}.ljx .pk span{flex:1}.ljx small{display:block;font-weight:400;font-size:14.5px;color:#55504B}.ljx .pk em{width:26px;height:26px;border-radius:50%;border:2px solid #CFC8C0;margin-right:7px;flex:none}.ljx .pk [aria-pressed=true]{border-color:#1C1B1A}.ljx .pk [aria-pressed=true] em{border:8px solid #1C1B1A}'+
'.ljx .mo{display:block;width:100%;min-height:48px;margin-top:10px;border:0;border-radius:24px;background:#F1EEEA;font-weight:700}.ljx .fi{width:100%;height:48px;margin:0 0 12px;padding:0 17px;border:2px solid #CFC8C0;border-radius:24px;font:inherit;font-size:16px;background:#fff;color:inherit}.ljx .gr{display:grid;grid-template-columns:1fr 1fr;gap:12px 10px;max-height:430px;overflow:auto;padding:3px}.ljx .gr button{border:0;background:none;padding:0;text-align:left;font-weight:700;line-height:1.35}.ljx .gr img{display:block;width:100%;height:88px;object-fit:cover;border-radius:16px;margin-bottom:5px}.ljx .gr [aria-pressed=true] img{outline:3px solid #1C1B1A;outline-offset:-3px}.ljx .gr p{grid-column:1/-1;margin:0;color:#55504B}'+
'.ljx .cvt{margin:12px 0 8px;font-weight:700;color:#1E4A76}.ljx .cve{margin:8px 0 0;color:#A12B2B}.ljx .cv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px}.ljx .cv button{padding:0;border:2px solid #E3DED8;border-radius:16px;overflow:hidden;background:#fff;font-size:15px;line-height:1.3;text-align:center}.ljx .cv img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover}.ljx .cv span{display:block;padding:9px 4px 10px}.ljx .cv [aria-pressed=true]{border-color:#1C1B1A;font-weight:700}'+
'.ljx .sw,.ljx .ec{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}.ljx .sw button,.ljx .ec button{display:flex;flex-direction:column;align-items:stretch;border:2px solid #E3DED8;border-radius:18px;background:#fff;padding:6px 6px 8px;font-size:14.5px;line-height:1.3;text-align:center}.ljx .sw i{display:flex;height:34px;border-radius:12px;overflow:hidden;margin-bottom:6px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}.ljx .sw i b{flex:1}.ljx .sw i b:first-child{flex:2}.ljx .ec i{display:block;aspect-ratio:4/3;border-radius:11px;margin-bottom:6px;background-size:cover;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}.ljx .ec.a{max-height:300px;overflow:auto;padding:3px}.ljx .sw [aria-pressed=true],.ljx .ec [aria-pressed=true]{border-color:#1C1B1A;font-weight:700}.ljx .ev{margin-top:12px}.ljx .ev.cepv{max-width:none}.ljx button:focus-visible,.ljx input:focus-visible{outline:3px solid #1C1B1A;outline-offset:2px}';
function css(){ if(document.getElementById('ljCss')){ return; } var s=document.createElement('style'); s.id='ljCss'; s.textContent=CSS; document.head.appendChild(s); }
function font(j){ var f=j.f; if(!f||document.querySelector('link[data-lj="'+f+'"]')){ return; } var l=document.createElement('link'); l.rel='stylesheet'; l.setAttribute('data-lj',f); l.href='https://fonts.googleapis.com/css2?family='+f.replace(/ /g,'+')+(W[f]===400?'':':wght@'+W[f])+'&display=swap'; document.head.appendChild(l); }
function cls(o){ return 'tr lj-'+o.j.k+(o.j.mid?' mid':''); }
function vars(o){ return LFTrades.css(o.c); }
/* 이름과 상호 줄 */
function name(d,v){ var o=th(v), n=String(d.name||d.brand||'이름'), sz=n.length>9?' s':n.length>6?' m':'', j=o.j; font(j); var co=[d.name?d.brand:'',d.title].filter(Boolean).join(' '); return '<div class="lj-t"><p class="lj-n'+sz+'" style="'+(j.f?'font-family:\''+j.f+'\',serif;font-weight:'+W[j.f]:'font-weight:600')+'">'+esc(n)+'</p>'+(d.hanja?'<div class="lk-hj">'+esc(d.hanja)+'</div>':'')+(co?'<p class="lj-c">'+esc(co)+'</p>':'')+'</div>'; }
/* 봉투 — 명함과 같은 색 한 벌을 봉투 목록에 더함 */
/* 바탕이 아주 짙은 색(검게 보임)은 그 명함의 무늬 색으로 — 대표 12/30 23:38 */
function dark(h){ var n=parseInt(h.slice(1),16); return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000<70; }
function env(v,P){ var o=th(v); if(!o||!P||!P.ENV){ return ''; } var k='trade-'+o.j.k+'-'+o.i; if(!P.ENV.some(function(e){ return e.k===k; })){ P.ENV.push({k:k,n:'명함과 같은 색',t:'trade',c:dark(o.c.bg)?[o.c.pop,o.c.bg,o.c.ink]:[o.c.bg,o.c.pop,o.c.ink]}); } return k; }
function near(k){ var a=job(k), r=[]; if(a){ r.push(a); J.forEach(function(j){ if(j!==a&&j.g===a.g){ r.push(j); } }); } ['civic','insurance','realty','office'].forEach(function(q){ var j=job(q); if(r.indexOf(j)<0){ r.push(j); } }); return r.slice(0,3); }
function til(j,on,g){ return '<button type="button" data-j="'+j.k+'" aria-pressed="'+on+'"><img src="'+BASE+'/card/look/job/'+j.k+'.jpg" alt="" loading="lazy"><span>'+esc(j.n)+'<small>'+esc(j.t)+'</small></span>'+(g?'':'<em></em>')+'</button>'; }
function jobs(b,o){ css(); b.classList.add('ljx'); var o0=th(o.th), at=o0?o0.j.k:'', all=0, L=near(at);
  function go(k){ at=k; all=0; if(!L.some(function(j){ return j.k===k; })){ L=near(k); } dr(); o.pick('t-'+k+'-1'); }
  function wi(){ [].forEach.call(b.querySelectorAll('[data-j]'),function(e){ e.onclick=function(){ go(e.getAttribute('data-j')); }; }); }
  function gr(v){ v=String(v||'').trim(); var m=J.filter(function(j){ return !v||(j.n+j.t).indexOf(v)>=0||(j.q&&j.q.test(v)); }); b.querySelector('.gr').innerHTML=m.length?m.map(function(j){ return til(j,j.k===at,1); }).join(''):'<p>아직 없는 업종이에요. 비슷한 업종을 골라 주세요.</p>'; wi(); }
  function dr(){ if(all){ b.innerHTML='<input class="fi" type="search" placeholder="예: 꽃집" aria-label="업종 찾기"><div class="gr"></div><button type="button" class="mo">닫기</button>'; gr(''); b.querySelector('.fi').oninput=function(){ gr(this.value); }; }
    else { b.innerHTML='<div class="pk">'+L.map(function(j){ return til(j,j.k===at); }).join('')+'</div><button type="button" class="mo">다른 업종 보기</button>'; wi(); }
    b.querySelector('.mo').onclick=function(){ all=!all; dr(); }; }
  dr(); }
function colors(b,o){ css(); b.classList.add('ljx'); var op=o.open?1:0, v=o.th;
  function dr(){ var t=th(v); if(!t){ b.innerHTML=''; return; } b.innerHTML='<button type="button" class="mo" aria-expanded="'+!!op+'">'+(op?'닫기':'색 바꾸기')+'</button>'+(op?'<div class="sw">'+col(t.j).map(function(c,i){ return '<button type="button" data-c="'+(i+1)+'" aria-pressed="'+(i+1===t.i)+'"><i><b style="background:'+c.bg+'"></b><b style="background:'+c.pop+'"></b><b style="background:'+c.main+'"></b></i>'+esc(c.n)+'</button>'; }).join('')+'</div>':'');
    b.querySelector('.mo').onclick=function(){ op=!op; dr(); }; [].forEach.call(b.querySelectorAll('[data-c]'),function(e){ e.onclick=function(){ v='t-'+t.j.k+'-'+e.getAttribute('data-c'); dr(); o.pick(v); }; }); }
  dr(); return {set:function(x){ v=x; dr(); }}; }
/* 봉투 보기와 바꾸기 — o.card() 봉투에 적을 것(name · co · title · th) · o.env 고른 봉투(비면 명함과 같은 색) */
function envs(b,o){ css(); b.classList.add('ljx'); var ek=o.env||'', op=0, al=0; b.innerHTML='<div class="bx"></div><div class="ev"></div>'; var bx=b.firstChild, ev=b.lastChild;
  function uri(x){ return 'url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)+'")'; }
  function ok(e){ return !/^(gift|holly|check|trade)$/.test(e.t); }   /* 크리스마스 봉투는 뺌 */
  function show(){ var c=o.card(); c.kind='주문 제작'; c.rcv=c.rcv||'받는 분'; c.pk=ek?{env:ek}:{}; CardEnv.inline(ev,c,{still:1}); }
  function dr(){ var P=w.LFPack, me=env(o.card().th,P)||(CardEnv.auto?CardEnv.auto(o.card()):''), E=P.ENV, of=function(k){ return E.filter(function(e){ return e.k===k; })[0]; }, F=al?E.filter(ok):[of('hanji-1'),of('navy-1')]; if(!al&&ek&&!F.some(function(e){ return e.k===ek; })&&of(ek)){ F=[F[0],of(ek)]; } var s0=bx.querySelector('.ec.a'), st=s0?s0.scrollTop:0;
    bx.innerHTML='<button type="button" class="mo" aria-expanded="'+!!op+'">'+(op?'닫기':'봉투 바꾸기')+'</button>'+(op?'<div class="ec'+(al?' a':'')+'">'+(me?[of(me)]:[]).concat(F).map(function(e){ var t=e.k===me; return '<button type="button" data-v="'+(t?'':e.k)+'" aria-pressed="'+(t?!ek:ek===e.k)+'"><i></i>'+esc(e.n)+'</button>'; }).join('')+'</div>'+(al?'':'<button type="button" class="mo mr">다른 봉투 보기</button>'):'');
    [].forEach.call(bx.querySelectorAll('.ec button'),function(e){ e.firstChild.style.backgroundImage=uri(P.envSvg(e.getAttribute('data-v')||me)); e.onclick=function(){ ek=e.getAttribute('data-v'); dr(); show(); o.pick(ek); }; });
    var s1=bx.querySelector('.ec.a'); if(s1){ s1.scrollTop=st; } bx.querySelector('.mo').onclick=function(){ op=!op; al=0; dr(); }; var m=bx.querySelector('.mr'); if(m){ m.onclick=function(){ al=1; dr(); }; } }
  if(!w.CardEnv){ return null; } CardEnv.load(function(y){ if(!y){ b.innerHTML=''; return; } dr(); show(); }); return {draw:function(){ if(w.LFPack){ dr(); show(); } }}; }
/* 그림에서 고르기 — o.th 판 · o.face() 얼굴이 있는지 · o.open 처음부터 펼침 · o.pick(사진 자료) */
function covers(b,o){ css(); b.classList.add('ljx'); var v=o.th, n=o.open?4:0, at=-1, bz=0, er='';
  function dr(){ var t=th(v), k=t?t.j.k:''; if(k&&ONE[k]&&o.face&&o.face()){ b.innerHTML=''; return; }
    var L=CV.map(function(x,i){ return i; }).sort(function(p,q){ var a=k&&CV[p][2].split(' ').indexOf(k)>=0?0:1, c=k&&CV[q][2].split(' ').indexOf(k)>=0?0:1; return a-c||p-q; });
    b.innerHTML=n?'<p class="cvt">사진이 없으면 그림에서 고르기</p><div class="cv">'+L.slice(0,n).map(function(i){ return '<button type="button" data-g="'+i+'" aria-pressed="'+(i===at)+'"'+(bz?' disabled':'')+'><img src="'+cvu(CV[i])+'" alt=""><span>'+(bz&&i===at?'넣는 중…':esc(CV[i][0]))+'</span></button>'; }).join('')+'</div>'+(er?'<p class="cve" role="alert">'+er+'</p>':'')+(n<L.length?'<button type="button" class="mo">그림 더 보기</button>':''):'<button type="button" class="mo">사진이 없으면 그림에서 고르기</button>';
    var m=b.querySelector('.mo'); if(m){ m.onclick=function(){ n=n?n+2:4; dr(); }; }
    [].forEach.call(b.querySelectorAll('[data-g]'),function(e){ e.onclick=function(){ if(bz){ return; } at=+e.getAttribute('data-g'); bz=1; er=''; dr(); var im=new Image(); if(BASE){ im.crossOrigin='anonymous'; }
      im.onload=function(){ var s=Math.min(1,1200/Math.max(im.naturalWidth,im.naturalHeight)), c=document.createElement('canvas'), d=''; c.width=Math.round(im.naturalWidth*s); c.height=Math.round(im.naturalHeight*s); try{ c.getContext('2d').drawImage(im,0,0,c.width,c.height); d=c.toDataURL('image/jpeg',.82); }catch(x){} bz=0; if(!d){ im.onerror(); return; } dr(); o.pick(d); };
      im.onerror=function(){ bz=0; at=-1; er='그림을 불러오지 못했어요. 다시 눌러 주세요.'; dr(); }; im.src=cvu(CV[at]); }; }); }
  dr(); return {set:function(x){ v=x; dr(); },draw:dr,clear:function(){ at=-1; dr(); }}; }
w.LFJob={all:J,covers:covers,job:job,th:th,guess:guess,head:head,name:name,cls:cls,vars:vars,css:css,env:env,jobs:jobs,colors:colors,envs:envs};
})(window);
