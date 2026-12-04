(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var bg=$('#bg'),nav=$('#nav');if(bg)bg.onclick=function(){nav.classList.toggle('open')};
var bc=$('#bc'),n=0;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},1800)}
$$('.opts').forEach(function(g){$$('button',g).forEach(function(b){b.onclick=function(){$$('button',g).forEach(function(x){x.classList.remove('on')});b.classList.add('on');var e=$(g.id==='back'?'#bv':'#cv');if(e)e.textContent=b.textContent}})});
$$('.thumbs button').forEach(function(b){b.onclick=function(){$$('.thumbs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var z=b.dataset.z.split(',');var im=$('#mainimg');im.style.transformOrigin=z[1];im.style.transform='scale('+z[0]+')'}});
var q=1;if($('#qp')){$('#qp').onclick=function(){q++;$('#q').textContent=q};$('#qm').onclick=function(){q=Math.max(1,q-1);$('#q').textContent=q}}
function add(){if(!$('#back .on')||!$('#cup .on')){toast('Please choose your back and cup size');$('#sizes').scrollIntoView({behavior:'smooth',block:'center'});return}n+=q;bc.textContent=n;bc.classList.add('pop');setTimeout(function(){bc.classList.remove('pop')},450);toast('Added to basket')}
if($('#add'))$('#add').onclick=add;if($('#add2'))$('#add2').onclick=add;
var st=$('#stick');if(st&&$('#add')){var io=new IntersectionObserver(function(e){st.classList.toggle('show',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)});io.observe($('#add'))}
var sort=$('#sort');if(sort){var g=$('#grid'),items=$$('.pc',g),orig=items.slice();function val(el,k){var m=el.querySelector('.rt');var r=parseFloat(m.querySelector('span:nth-of-type(2)').textContent),c=parseInt(m.querySelector('.cnt2').textContent.replace(/\D/g,''));var p=parseFloat(el.querySelector('.price').textContent.replace('£',''));return k==='rate'?r:k==='rev'?c:p}
sort.onchange=function(){var k=sort.value,a=orig.slice();if(k==='rate'||k==='rev')a.sort(function(x,y){return val(y,k)-val(x,k)});if(k==='lo')a.sort(function(x,y){return val(x,k)-val(y,k)});a.forEach(function(e){g.appendChild(e)})}}

/* motion */
var rvSel='.cats a,.pc,.vlist>div,.svc>*,.fg2>div,.news,.revbox,.rvhead,.rv,.finder a,.sechead,.ftop>*';
$$(rvSel).forEach(function(el,i){el.classList.add('rv-in');el.style.setProperty('--d',((i%4)*0.08)+'s')});
function countUp(el){var end=parseFloat(el.textContent);if(isNaN(end))return;var t0=null,dur=900;function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur);el.textContent=(end*(1-Math.pow(1-k,3))).toFixed(1);if(k<1)requestAnimationFrame(f);else el.textContent=end.toFixed(1)}requestAnimationFrame(f)}
var seen=function(es,ob){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');if(e.target.querySelector&&e.target.querySelector('.score'))countUp(e.target.querySelector('.score'));else if(e.target.classList.contains('score'))countUp(e.target);ob.unobserve(e.target)}})};
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var ob=new IntersectionObserver(seen,{threshold:.12,rootMargin:'0px 0px -40px 0px'});$$('.rv-in').forEach(function(e){ob.observe(e)})}else{$$('.rv-in').forEach(function(e){e.classList.add('on')})}
})();