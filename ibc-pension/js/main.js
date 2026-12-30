(function(){
'use strict';
var $=function(s,p){return (p||document).querySelector(s)};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 모바일 메뉴 */
var mb=$('.menu-btn'),nav=$('.nav');
function menu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기')}
mb.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});

/* 메인: 3초마다 이동, 점을 누르면 이동 */
new Swiper('.hero',{loop:true,speed:still?0:700,autoplay:still?false:{delay:3000,disableOnInteraction:false},
  pagination:{el:'.hero-dots',clickable:true},a11y:{paginationBulletMessage:'{{index}}번째 이미지 보기'}});

/* 여행지: 3개씩 보이고 점으로 이동 */
function cols(){return Math.min(innerWidth,1920)/1202}
var three=function(g){return {0:{slidesPerView:1.12,spaceBetween:16},641:{slidesPerView:2.3,spaceBetween:24},1025:{slidesPerView:3,spaceBetween:Math.round(cols()*g)}}};
new Swiper('.tour-sw',{breakpoints:three(62),speed:still?0:400,pagination:{el:'.tour-dots',clickable:true},a11y:{paginationBulletMessage:'{{index}}번째 여행지 보기'}});

/* 공지: 누른 버튼이 #00a0d7 로 바뀌며 좌우 이동 */
var ns=new Swiper('.notice-sw',{breakpoints:three(72),speed:still?0:400,loop:false,rewind:true});
var pv=$('.prev'),nx=$('.next');
function go(b,o,f){b.addEventListener('click',function(){b.classList.add('on');o.classList.remove('on');f()})}
nx.classList.add('on');
go(pv,nx,function(){ns.slidePrev()});go(nx,pv,function(){ns.slideNext()});

/* 예약 바 */
var form=$('.reserve'),msg=$('.reserve-msg'),room=form.room,db=$('.date-btn'),dv=$('#date-v'),cal=$('.cal');
document.querySelectorAll('.room').forEach(function(a){a.addEventListener('click',function(){room.value=a.dataset.room})});
var today=new Date();today.setHours(0,0,0,0);
var view=new Date(today.getFullYear(),today.getMonth(),1),a=null,b=null;
function two(n){return (n<10?'0':'')+n}
function md(d){return two(d.getMonth()+1)+'.'+two(d.getDate())}
function draw(){
  var y=view.getFullYear(),m=view.getMonth(),n=new Date(y,m+1,0).getDate(),h='';
  for(var i=0;i<view.getDay();i++)h+='<i></i>';
  for(var d=1;d<=n;d++){var t=new Date(y,m,d),c=(a&&+t==+a||b&&+t==+b)?'on':(a&&b&&t>a&&t<b?'in':'');
    h+='<button type="button" data-d="'+d+'" class="'+c+'"'+(t<today?' disabled':'')+' aria-label="'+(m+1)+'월 '+d+'일">'+d+'</button>'}
  cal.innerHTML='<div class="cal-h"><button type="button" data-m="-1" aria-label="이전 달"'+(view<=today?' disabled':'')+'>&lt;</button>'+y+'년 '+(m+1)+'월<button type="button" data-m="1" aria-label="다음 달">&gt;</button></div><div class="cal-g">'+['일','월','화','수','목','금','토'].map(function(x){return '<b>'+x+'</b>'}).join('')+h+'</div>';
}
function open(o){cal.hidden=!o;db.setAttribute('aria-expanded',o);if(o)draw()}
db.addEventListener('click',function(){open(cal.hidden)});
cal.addEventListener('click',function(e){
  e.stopPropagation();
  var t=e.target.closest('button');if(!t)return;
  if(t.dataset.m){view=new Date(view.getFullYear(),view.getMonth()+ +t.dataset.m,1);draw();return}
  var d=new Date(view.getFullYear(),view.getMonth(),+t.dataset.d);
  if(!a||b||d<=a){a=d;b=null}else b=d;
  dv.textContent=b?md(a)+' - '+md(b):md(a)+' - 체크아웃 선택';
  draw();
  if(b){open(false);db.focus()}else{var f=cal.querySelector('.on');if(f)f.focus()}
});
document.addEventListener('click',function(e){if(!e.target.closest('.date'))open(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!cal.hidden){open(false);db.focus()}menu(false)}});
form.addEventListener('submit',function(e){
  e.preventDefault();
  var f=form.elements,miss=!f.name.value.trim()?[f.name,'체크인 이름을 입력해주세요.']:!/^[\d\-\s+]{9,}$/.test(f.tel.value.trim())?[f.tel,'연락처를 확인해주세요.']:!f.room.value?[f.room,'객실을 선택해주세요.']:!(a&&b)?[db,'체크인과 체크아웃 날짜를 선택해주세요.']:null;
  msg.className='reserve-msg'+(miss?' err':'');
  if(miss){msg.textContent=miss[1];miss[0].focus();return}
  msg.textContent=f.room.value+' 객실, '+dv.textContent+' 일정을 확인했습니다. 포트폴리오용 화면이라 실제 예약은 접수되지 않습니다.';
});
})();
