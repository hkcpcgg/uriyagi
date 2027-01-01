/* [우리이야기] card/crop.js · v1.3 · 261230 업종 디자인 명함의 큰 사진(kind:'photo' · 4:3) · v1.2 · 261220 밝은 바탕(대표 15:42 「검은 거 싫어해」) · v1.1 · 261220 둘레는 가장자리 한 줄을 늘려 채움 · v1.0 · 261220 사진 맞추기(대표 15:28 · 15:33 OK · 시안 「사진맞추기_시안2_1220」)
   CardCrop.open(dataURL, {kind:'face'|'cover'}, function(out){ … })  — out = 600×600(얼굴) · 1200×300(배경) jpeg dataURL · 「다시 고르기」면 out = ''
   손가락(마우스)으로 옮기기 · 크게 ↔ 작게 막대 · 얼굴은 동그라미 틀 + 「머리 끝은 이 선 아래로」 · 배경은 4:1 틀 + 얼굴 자리 점선
   틀 안이 비면 사진 가장자리 색(흐리게 늘린 같은 사진)으로 채움 — 음영 테두리 없음 */
(function(){
if(window.CardCrop){ return; }
function css(){ if(document.getElementById('ccropcss')){ return; } var s=document.createElement('style'); s.id='ccropcss'; s.textContent=
'.ccrop{position:fixed;inset:0;z-index:2147483000;background:rgba(30,45,70,.28);display:flex;align-items:flex-end;justify-content:center;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}'+
'.ccrop .in{width:100%;max-width:480px;background:#fff;border-radius:22px 22px 0 0;padding:16px 16px 18px;box-sizing:border-box}'+
'.ccrop .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}.ccrop .hd b{font-size:18px;color:#1E4A76}.ccrop .hd span{font-size:13px;color:#8a8378}'+
'.ccrop .st{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#F3EEE6;touch-action:none;user-select:none;-webkit-user-select:none}'+
'.ccrop canvas{display:block;width:100%;height:auto}'+
'.ccrop .sl{display:flex;align-items:center;gap:10px;margin:12px 2px 0;font-size:14px;font-weight:700;color:#1E4A76}.ccrop input[type=range]{flex:1;accent-color:#1E4A76;height:28px}'+
'.ccrop .tip{margin:8px 0 0;font-size:13.5px;color:#5C636B;line-height:1.5;text-align:center}'+
'.ccrop .bt{display:flex;gap:8px;margin-top:12px}.ccrop .bt button{flex:1;border:0;border-radius:12px;padding:13px;font:inherit;font-size:16px;font-weight:800;cursor:pointer}.ccrop .bt .n{background:#f1f1f1;color:#555}.ccrop .bt .y{background:#1E4A76;color:#fff}'+
'.ccrop .sm{margin-top:6px;font-size:12px;color:#9aa1a8;text-align:center}';
document.head.appendChild(s); }
function open(src,o,cb){ o=o||{}; css(); var big=o.kind==='photo', face=o.kind!=='cover'&&!big, OW=face?600:1200, OH=face?600:big?900:300;   /* v1.3 photo = 업종 디자인 명함의 큰 사진 4:3 */
  var box=document.createElement('div'); box.className='ccrop'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true');
  box.innerHTML='<div class="in"><div class="hd"><b>'+(face?'본인 사진 맞추기':'배경 맞추기')+'</b><span>손가락으로 옮기기</span></div><div class="st"><canvas></canvas></div>'+
    '<div class="sl"><span>크게</span><input type="range" min="0" max="100" value="50" aria-label="사진 크기"><span>작게</span></div>'+
    '<p class="tip">'+(face?'동그라미 안에 머리부터 어깨까지 들어오게 맞춰 주세요.<br>둘레가 비면 사진 가장자리 색으로 채워져요.':big?'밝은 틀 안이 명함 위에 크게 보여요.<br>아래쪽은 얼굴이나 곡선에 조금 가려요.':'밝은 틀 안이 명함 위에 보여요.<br>점선 동그라미 자리는 얼굴이 가려요.')+'</p>'+
    '<div class="bt"><button type="button" class="n">다시 고르기</button><button type="button" class="y">이대로 쓰기</button></div><p class="sm">저장할 때 '+OW+'×'+OH+'으로 맞춰 넣어요</p></div>';
  document.body.appendChild(box); var ov=document.documentElement.style.overflow; document.documentElement.style.overflow='hidden';
  var cv=box.querySelector('canvas'), x=cv.getContext('2d'), rg=box.querySelector('input'), im=new Image();
  /* 보이는 판: 얼굴 = 정사각 판 안 동그라미(판의 78%) · 배경 = 판 가로 · 틀 높이 = 폭/4 */
  var VW=600, VH=face?600:big?450:420, FR=face?{x:VW*0.11,y:VH*0.11,w:VW*0.78,h:VH*0.78}:big?{x:0,y:0,w:VW,h:VH}:{x:0,y:(VH-VW/4)/2,w:VW,h:VW/4};
  cv.width=VW; cv.height=VH;
  var S={k:1,cx:0,cy:0,base:1};
  function fit(){ var iw=im.naturalWidth, ih=im.naturalHeight; S.base=Math.max(FR.w/iw,FR.h/ih); S.k=1; S.cx=FR.x+FR.w/2; S.cy=face?FR.y+ih*S.base/2:FR.y+FR.h/2; }
  function scale(){ var t=+rg.value/100; return S.base*(t<=0.5?(1+(0.5-t)*2*1.5):(1-(t-0.5)*2*0.55)); }   /* 왼쪽 끝 = 2.5배 · 가운데 = 꽉 맞춤 · 오른쪽 끝 = 0.45배(둘레 채움) */
  function paint(ctx,R,sx,sy,s,cx,cy){ var nw=im.naturalWidth, nh=im.naturalHeight, iw=nw*s, ih=nh*s, px=cx-iw/2, py=cy-ih/2, e=Math.max(2,Math.round(Math.min(nw,nh)*0.01));
    ctx.save(); ctx.beginPath(); ctx.rect(R.x,R.y,R.w,R.h); ctx.clip();
    ctx.filter='blur('+Math.round(Math.max(R.w,R.h)/40)+'px)';   /* ★ 사진 가장자리 한 줄을 밖으로 늘려 채움(흐린 큰 얼굴이 비치지 않게) */
    if(px>R.x){ ctx.drawImage(im,0,0,e,nh,R.x-20,py,px-R.x+22,ih); }
    if(px+iw<R.x+R.w){ ctx.drawImage(im,nw-e,0,e,nh,px+iw-2,py,R.x+R.w-(px+iw)+22,ih); }
    if(py>R.y){ ctx.drawImage(im,0,0,nw,e,R.x-20,R.y-20,R.w+40,py-R.y+22); }
    if(py+ih<R.y+R.h){ ctx.drawImage(im,0,nh-e,nw,e,R.x-20,py+ih-2,R.w+40,R.y+R.h-(py+ih)+22); }
    ctx.filter='none';
    var needF=px>R.x+1||py>R.y+1||px+iw<R.x+R.w-1||py+ih<R.y+R.h-1;
    if(!needF){ ctx.drawImage(im,px,py,iw,ih); ctx.restore(); return; }
    var oc=document.createElement('canvas'); oc.width=Math.max(1,Math.round(iw)); oc.height=Math.max(1,Math.round(ih)); var o=oc.getContext('2d'); o.drawImage(im,0,0,oc.width,oc.height);
    var f=Math.round(Math.min(oc.width,oc.height)*0.07); o.globalCompositeOperation='destination-out';   /* ★ 사진 테두리를 부드럽게 녹임(이음새 안 보이게) */
    [[0,0,f,0,0,0,f,oc.height],[oc.width,0,oc.width-f,0,oc.width-f,0,f,oc.height],[0,0,0,f,0,0,oc.width,f],[0,oc.height,0,oc.height-f,0,oc.height-f,oc.width,f]].forEach(function(g,i){ if((i===0&&px<=R.x+1)||(i===1&&px+iw>=R.x+R.w-1)||(i===2&&py<=R.y+1)||(i===3&&py+ih>=R.y+R.h-1)){ return; } var gr=o.createLinearGradient(g[0],g[1],g[2],g[3]); gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(1,'rgba(0,0,0,0)'); o.fillStyle=gr; o.fillRect(g[4],g[5],g[6],g[7]); });
    ctx.drawImage(oc,px,py,iw,ih); ctx.restore(); }
  function draw(){ var s=scale(); x.clearRect(0,0,VW,VH); x.fillStyle='#F3EEE6'; x.fillRect(0,0,VW,VH);
    var iw=im.naturalWidth*s, ih=im.naturalHeight*s; x.globalAlpha=0.28; x.drawImage(im,S.cx-iw/2,S.cy-ih/2,iw,ih); x.globalAlpha=1;
    if(face){ x.save(); x.beginPath(); x.arc(FR.x+FR.w/2,FR.y+FR.h/2,FR.w/2,0,Math.PI*2); x.clip(); paint(x,FR,0,0,s,S.cx,S.cy); x.restore();
      x.strokeStyle='#1E4A76'; x.lineWidth=3; x.beginPath(); x.arc(FR.x+FR.w/2,FR.y+FR.h/2,FR.w/2,0,Math.PI*2); x.stroke();
      var gy=FR.y+FR.h*0.08; x.setLineDash([10,8]); x.strokeStyle='#C9A96E'; x.lineWidth=2; x.beginPath(); x.moveTo(FR.x+FR.w*0.18,gy); x.lineTo(FR.x+FR.w*0.82,gy); x.stroke(); x.setLineDash([]);
      x.fillStyle='#9A6A24'; x.font='bold 22px sans-serif'; x.textAlign='center'; x.fillText('머리 끝은 이 선 아래로',VW/2,gy-10); }
    else if(big){ paint(x,FR,0,0,s,S.cx,S.cy); }
    else { paint(x,FR,0,0,s,S.cx,S.cy); x.strokeStyle='#1E4A76'; x.lineWidth=3; x.strokeRect(FR.x+1.5,FR.y+1.5,FR.w-3,FR.h-3);
      x.setLineDash([8,7]); var r=FR.h*0.42; x.fillStyle='rgba(255,255,255,.55)'; x.beginPath(); x.arc(VW/2,FR.y+FR.h,r,Math.PI,0); x.fill(); x.strokeStyle='#1E4A76'; x.lineWidth=2.5; x.beginPath(); x.arc(VW/2,FR.y+FR.h,r,Math.PI,0); x.stroke(); x.setLineDash([]);
      x.fillStyle='#1E4A76'; x.font='bold 18px sans-serif'; x.textAlign='center'; x.fillText('얼굴 자리',VW/2,FR.y+FR.h-8); } }
  var drag=null; function pt(e){ var r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*VW/r.width,y:(e.clientY-r.top)*VH/r.height}; }
  cv.addEventListener('pointerdown',function(e){ drag={p:pt(e),cx:S.cx,cy:S.cy}; try{ cv.setPointerCapture(e.pointerId); }catch(er){} });
  cv.addEventListener('pointermove',function(e){ if(!drag){ return; } var q=pt(e); S.cx=drag.cx+(q.x-drag.p.x); S.cy=drag.cy+(q.y-drag.p.y); draw(); });
  cv.addEventListener('pointerup',function(){ drag=null; }); cv.addEventListener('pointercancel',function(){ drag=null; });
  rg.oninput=draw;
  function end(out){ box.remove(); document.documentElement.style.overflow=ov; try{ cb(out); }catch(e){} }
  box.querySelector('.n').onclick=function(){ end(''); };
  box.querySelector('.y').onclick=function(){ var o2=document.createElement('canvas'); o2.width=OW; o2.height=OH; var c2=o2.getContext('2d'), k=OW/FR.w, s=scale();
    c2.save(); c2.translate(-FR.x*k,-FR.y*k); c2.scale(k,k); paint(c2,FR,0,0,s,S.cx,S.cy); c2.restore(); end(o2.toDataURL('image/jpeg',0.88)); };
  im.onload=function(){ fit(); draw(); }; im.onerror=function(){ end(''); }; im.src=src; }
window.CardCrop={open:open, version:'1.0'};
})();
