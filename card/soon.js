/* [우리이야기] v3 · 261215 · 패키지 명함 통폐합(대표 17:23) › 모바일 홈페이지 만들기 /home/make/ 로 · (이전) 패키지 명함 만들기 길 v2 (대표 261209 「ok」 · 시안 WjL6pXzGsHpC3M9q6NuR7S)
   v2: 사는 단추를 누르면 「어떻게 만들까요」(/card/package/make/ · 직접 만들기 · 주문 제작 · 단체 제작)로 감
   v1: 「판매 준비 중」 창(빈 카톡 상담방으로 가던 것을 막음) · 창은 남겨 두되 쓰지 않음
   쓰는 법: <a data-soon> 또는 a.mk3 를 누르면 감 · window.pkgSoon() 로 직접 부를 수도 있음 */
(function(){
  if(window.pkgSoon) return;
  var GO='/home/make/';
  window.pkgSoon=function(){ location.href=GO; };
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[data-soon],a.mk3');
    if(!a) return;
    e.preventDefault(); e.stopPropagation(); window.pkgSoon();
  },true);
})();
