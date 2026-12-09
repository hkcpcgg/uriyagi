/* [우리이야기] 패키지 명함 · 판매 준비 중 창 v1 (대표 261209)
   패키지 명함은 견본 보기 · 체험은 다 열려 있고 사기만 아직 → 사는 단추를 누르면 빈 카톡 상담방으로 보내지 않고 이 창을 띄움.
   지금 만들 수 있는 국민명함 · 무료 명함으로 이어 줌.
   쓰는 법: <a data-soon> 또는 a.mk3 를 누르면 뜸 · window.pkgSoon() 로 직접 띄울 수도 있음 */
(function(){
  if(window.pkgSoon) return;
  var C='#1E4A76';
  function css(){
    if(document.getElementById('pkgSoonCss')) return;
    var s=document.createElement('style'); s.id='pkgSoonCss';
    s.textContent='#pkgSoon{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}'+
      '#pkgSoon .bx{background:#fff;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom));box-sizing:border-box;font-family:inherit;color:#222}'+
      '#pkgSoon .tg{display:inline-block;font-size:12.5px;font-weight:800;color:#B8860B;background:#FFF6DC;border-radius:20px;padding:3px 10px;margin-bottom:8px}'+
      '#pkgSoon h3{margin:0 0 6px;font-size:19px;line-height:1.35;color:'+C+'}'+
      '#pkgSoon p{margin:0 0 14px;font-size:15px;line-height:1.55;color:#444;word-break:keep-all}'+
      '#pkgSoon a.go{display:block;text-align:center;padding:14px;border-radius:12px;font-weight:800;font-size:16px;text-decoration:none;margin-top:8px;box-sizing:border-box}'+
      '#pkgSoon a.k{background:'+C+';color:#fff}'+
      '#pkgSoon a.f{background:#fff;color:'+C+';border:1.5px solid '+C+'}'+
      '#pkgSoon button{display:block;width:100%;margin-top:10px;padding:12px;border:0;background:none;color:#777;font-size:14.5px;font-family:inherit}';
    document.head.appendChild(s);
  }
  window.pkgSoon=function(){
    css();
    var o=document.getElementById('pkgSoon'); if(o) o.remove();
    o=document.createElement('div'); o.id='pkgSoon'; o.setAttribute('role','dialog');
    o.innerHTML='<div class="bx"><span class="tg">판매 준비 중</span><h3>패키지 명함은 판매 준비 중입니다</h3>'+
      '<p>견본 보기 · 체험은 지금 바로 하실 수 있어요.<br>지금 만들 수 있는 명함은 아래 두 가지입니다.</p>'+
      '<a class="go k" href="/card/order/">국민명함 만들기 ›</a>'+
      '<a class="go f" href="/card/new/">무료 명함 만들기 ›</a>'+
      '<button type="button">견본 계속 보기</button></div>';
    o.addEventListener('click',function(e){ if(e.target===o||e.target.tagName==='BUTTON') o.remove(); });
    document.body.appendChild(o);
  };
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[data-soon],a.mk3');
    if(!a) return;
    e.preventDefault(); e.stopPropagation(); window.pkgSoon();
  },true);
})();
