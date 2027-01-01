(function(){
var d=document, root=d.documentElement;
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!still) root.classList.add('mo');

/* menu */
var mb=d.querySelector('.menu-b'), nav=d.querySelector('.nav');
if(mb&&nav){mb.onclick=function(){nav.classList.toggle('open');mb.setAttribute('aria-expanded',nav.classList.contains('open'))}}

/* header shadow */
var hd=d.querySelector('.site-h');
function onS(){if(hd)hd.classList.toggle('sc',scrollY>8)}
addEventListener('scroll',onS,{passive:true});onS();

/* reveal */
var sel='.hero>div>*,.phero>*:not(.ocean),.st,.intro>*,.sec>.eye,.sec>h2,.sec>.lead,.card,.svc,.step,.wk,.feat,.fr,.met,.store,.glance,.price,.results,.comm,.worknote,.cta,.two-col>div,.why>div,.alt>.eye,.alt>h2,.alt>.lead,.formbox';
var els=[].slice.call(d.querySelectorAll(sel));
if(!still&&'IntersectionObserver' in window){
 els.forEach(function(e){
  var p=e.parentNode, i=[].indexOf.call(p.children,e);
  e.classList.add('rv'); e.style.transitionDelay=Math.min(i%6,5)*90+'ms';
 });
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
 els.forEach(function(e){io.observe(e)});
}

/* count-up stats */
var nums=[].slice.call(d.querySelectorAll('.st b,.rgrid b,.met b,.cstat b'));
function run(el){
 var t=el.textContent, m=t.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/); if(!m)return;
 var raw=m[2], comma=raw.indexOf(',')>-1, dec=(raw.split('.')[1]||'').length, end=parseFloat(raw.replace(/,/g,''));
 var t0=null, dur=1500;
 function f(n){var s=n.toFixed(dec); if(comma){s=Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})} return m[1]+s+m[3]}
 function step(ts){if(!t0)t0=ts; var p=Math.min((ts-t0)/dur,1), e=1-Math.pow(1-p,3); el.textContent=f(end*e); if(p<1)requestAnimationFrame(step); else el.textContent=t}
 requestAnimationFrame(step);
}
if(!still&&'IntersectionObserver' in window){
 var io2=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){run(x.target);io2.unobserve(x.target)}})},{threshold:.6});
 nums.forEach(function(n){io2.observe(n)});
}

/* live wave-line field in the hero */
[].forEach.call(d.querySelectorAll('canvas.swell'),function(cv){
 var ctx=cv.getContext('2d'), w=0,h=0, dpr=Math.min(window.devicePixelRatio||1,2), vis=true, mx=.5, raf=0;
 function size(){var r=cv.getBoundingClientRect(); w=r.width; h=r.height; cv.width=w*dpr; cv.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0)}
 function draw(t){
  ctx.clearRect(0,0,w,h);
  var N=w<700?12:18;
  for(var i=0;i<N;i++){
   var p=i/(N-1), y0=h*(.18+.62*p), amp=12+34*p, fq=(.0075-.0035*p)*(1000/Math.max(w,600)), sp=(.00022+.00026*p);
   var a=.05+.26*p;
   var g=ctx.createLinearGradient(0,0,w,0);
   g.addColorStop(0,'rgba(34,211,197,'+a+')');g.addColorStop(.6,'rgba(79,155,255,'+a+')');g.addColorStop(1,'rgba(127,216,255,'+(a*.7)+')');
   ctx.strokeStyle=g; ctx.lineWidth=.8+p*1.1; ctx.beginPath();
   for(var x=-10;x<=w+10;x+=7){
    var y=y0+amp*Math.sin(x*fq+t*sp+i*.55)+amp*.35*Math.sin(x*fq*2.2-t*sp*1.3+i+mx*2);
    x<0?ctx.moveTo(x,y):ctx.lineTo(x,y);
   }
   ctx.stroke();
  }
 }
 function loop(t){if(vis&&!d.hidden)draw(t); raf=requestAnimationFrame(loop)}
 size(); addEventListener('resize',function(){size(); if(still)draw(4000)});
 cv.parentNode.parentNode.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect(); mx+=((e.clientX-r.left)/r.width-mx)*.08});
 if(still){draw(4000);return}
 if('IntersectionObserver' in window){new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(cv)}
 raf=requestAnimationFrame(loop);
});
})();
