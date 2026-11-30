(function(){
'use strict';

/* ── SPLASH ───────────────────────────────── */
function closeSplash(){
  var s=document.getElementById('splash');
  if(s)s.classList.add('hide');
  document.body.style.overflow='';
}
window.closeSplash=closeSplash;
document.body.style.overflow='hidden';
// canvas de partículas na splash
var sc=document.getElementById('splash-canvas');
if(sc){
  var sctx=sc.getContext('2d'),sw,sh,sparts=[];
  function sResize(){sw=sc.width=sc.offsetWidth;sh=sc.height=sc.offsetHeight;}
  sResize();window.addEventListener('resize',sResize,{passive:true});
  function mkSP(){return{x:Math.random()*sw,y:Math.random()*sh,r:1+Math.random()*2,vx:(Math.random()-.5)*.4,vy:-.3-Math.random()*.6,a:.4+Math.random()*.4,life:0,max:120+Math.random()*180};}
  for(var i=0;i<40;i++){var p=mkSP();p.life=Math.random()*p.max;sparts.push(p);}
  var splashAlive=true;
  document.getElementById('splash').addEventListener('transitionend',function(){splashAlive=false;});
  (function sDraw(){
    if(!splashAlive)return;
    sctx.clearRect(0,0,sw,sh);
    for(var j=0;j<sparts.length;j++){
      var pt=sparts[j];pt.x+=pt.vx;pt.y+=pt.vy;pt.life++;
      var prog=pt.life/pt.max,a=pt.a*(prog<.2?prog/.2:1-((prog-.2)/.8));
      if(pt.life>pt.max){sparts[j]=mkSP();continue;}
      sctx.fillStyle='rgba(94,232,122,'+a+')';
      sctx.beginPath();sctx.arc(pt.x,pt.y,pt.r,0,Math.PI*2);sctx.fill();
    }
    requestAnimationFrame(sDraw);
  })();
}

/* ── CURSOR ───────────────────────────────── */
var cur=document.getElementById('cur'),curR=document.getElementById('cur-r');
var mx=0,my=0,cx=0,cy=0;
if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.addEventListener('mousemove',function(e){
    mx=e.clientX;my=e.clientY;
    if(cur) cur.style.transform='translate('+(mx-5)+'px,'+(my-5)+'px)';
    var g=document.getElementById('hero-glow');
    if(g){g.style.setProperty('--mx',mx+'px');g.style.setProperty('--my',my+'px');}
  });
  (function aR(){
    cx+=(mx-cx)*.14;cy+=(my-cy)*.14;
    if(curR) curR.style.transform='translate('+(cx-18)+'px,'+(cy-18)+'px)';
    requestAnimationFrame(aR);
  })();
  document.querySelectorAll('a,button').forEach(function(el){
    el.addEventListener('mouseenter',function(){
      if(cur){cur.style.width='20px';cur.style.height='20px';}
      if(curR){curR.style.width='48px';curR.style.height='48px';curR.style.borderColor='rgba(94,232,122,.7)';}
    });
    el.addEventListener('mouseleave',function(){
      if(cur){cur.style.width='10px';cur.style.height='10px';}
      if(curR){curR.style.width='36px';curR.style.height='36px';curR.style.borderColor='rgba(94,232,122,.35)';}
    });
  });
}

/* ── SCROLL PROGRESS + TOPBAR ─────────────── */
var spbar=document.getElementById('spbar'),topbar=document.getElementById('topbar');
window.addEventListener('scroll',function(){
  var s=window.scrollY,t=document.documentElement.scrollHeight-window.innerHeight;
  if(spbar) spbar.style.transform='scaleX('+(t>0?s/t:0)+')';
  if(topbar) topbar.classList.toggle('scrolled',s>60);
},{passive:true});

/* ── FUMAÇA (hero canvas) ─────────────────── */
var cv=document.getElementById('smoke');
if(cv){
  var ctx=cv.getContext('2d'),W,H,pts=[];
  function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;}
  rs();window.addEventListener('resize',rs,{passive:true});
  function mkP(){return{x:W*(.2+Math.random()*.6),y:H,vx:(Math.random()-.5)*.5,vy:-(0.6+Math.random()*1.4),r:20+Math.random()*60,alpha:0,tA:.08+Math.random()*.1,grow:true,life:0,max:180+Math.random()*240};}
  for(var i=0;i<18;i++){var p=mkP();p.life=Math.random()*p.max;pts.push(p);}
  var hVis=true;
  new IntersectionObserver(function(e){hVis=e[0].isIntersecting;}).observe(document.getElementById('hero'));
  (function draw(){
    if(!hVis){requestAnimationFrame(draw);return;}
    ctx.clearRect(0,0,W,H);
    for(var j=0;j<pts.length;j++){
      var pt=pts[j];pt.x+=pt.vx;pt.vy*=.998;pt.y+=pt.vy;pt.r+=.18;pt.life++;
      if(pt.grow&&pt.alpha<pt.tA) pt.alpha+=.0015; else{pt.grow=false;pt.alpha-=.0008;}
      if(pt.life>pt.max||pt.alpha<=0){pts[j]=mkP();continue;}
      var grd=ctx.createRadialGradient(pt.x,pt.y,0,pt.x,pt.y,pt.r);
      grd.addColorStop(0,'rgba(94,232,122,'+(pt.alpha*.4)+')');
      grd.addColorStop(.5,'rgba(239,245,236,'+pt.alpha+')');
      grd.addColorStop(1,'rgba(239,245,236,0)');
      ctx.fillStyle=grd;ctx.beginPath();ctx.arc(pt.x,pt.y,pt.r,0,Math.PI*2);ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
}

/* ── DRAG CARROSSEL ───────────────────────── */
var drag=document.getElementById('drag'),track=document.getElementById('track');
if(drag&&track){
  var sX=0,sL=0,isDrag=false,vel=0,lX=0,mom;
  function start(px){isDrag=true;sX=px-drag.offsetLeft;sL=drag.scrollLeft||0;drag.classList.add('dragging');cancelAnimationFrame(mom);}
  function move(px){if(!isDrag)return;drag.scrollLeft=sL-(px-drag.offsetLeft-sX)*1.6;vel=px-lX;lX=px;}
  function end(){if(!isDrag)return;isDrag=false;drag.classList.remove('dragging');(function slide(){if(Math.abs(vel)<.5)return;drag.scrollLeft-=vel;vel*=.93;mom=requestAnimationFrame(slide);})();}
  drag.addEventListener('mousedown',function(e){start(e.pageX);});
  drag.addEventListener('touchstart',function(e){start(e.touches[0].pageX);},{passive:true});
  drag.addEventListener('mousemove',function(e){move(e.pageX);});
  drag.addEventListener('touchmove',function(e){move(e.touches[0].pageX);},{passive:true});
  ['mouseup','mouseleave','touchend'].forEach(function(ev){drag.addEventListener(ev,end);});
}

/* ── BOTÕES DE PRODUTO → WHATSAPP ─────────── */
document.querySelectorAll('.pcta').forEach(function(btn){
  btn.addEventListener('click',function(e){
    e.preventDefault();
    var msg=btn.getAttribute('data-msg')||'Olá, tenho interesse em um produto!';
    window.open('https://wa.me/5511965085242?text='+encodeURIComponent(msg),'_blank','noopener');
  });
});

/* ── INTERSECTION OBSERVER (reveal) ──────── */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);}}); 
},{threshold:.15});
document.querySelectorAll('.feat-card,.fpill,.cta-eye,.cta-ttl,.cta-sub,.cta-btns').forEach(function(el,i){
  if(el.classList.contains('fpill')) el.style.transitionDelay=(i*55)+'ms';
  io.observe(el);
});

/* ── CONTADORES ───────────────────────────── */
var cio=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);animC(e.target);});
},{threshold:.4});
document.querySelectorAll('[data-counter]').forEach(function(el){cio.observe(el);});
function animC(el){
  var tgt=parseInt(el.dataset.target,10),div=parseInt(el.dataset.divisor||'1',10),suf=el.dataset.suffix||'',dur=2000,t0=performance.now();
  (function step(now){var p=Math.min((now-t0)/dur,1),e=p===1?1:1-Math.pow(2,-10*p),v=Math.round(tgt*e/div);el.textContent=v.toLocaleString('pt-BR')+suf;if(p<1)requestAnimationFrame(step);else el.textContent=(tgt/div).toLocaleString('pt-BR')+suf;})(t0);
}

/* ── LUZ NOS CARDS ────────────────────────── */
document.querySelectorAll('.feat-card').forEach(function(c){
  c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});
});

})();
