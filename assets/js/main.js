(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var N=4,TX=1,RT=18,run=null,left=0,total=0,ST=[];
function plan(){N=+$('rt-n').value;$('rt-nv').textContent=N;var rice=N*80,stock=rice*(TX===0?3.8:TX===1?4.3:4.8)/1000,la=Math.round(stock/.15);$('rt-rice').textContent=rice+' g';$('rt-st').textContent=stock.toFixed(1)+' L';$('rt-la').textContent=la;
 var c=RT+(TX===0?-1:TX===2?1:0);ST=[[0,'Toast the rice in the softened onion'],[2,'First ladle of hot stock, stir'],[Math.round(c*.35),'Keep adding a ladle as each is absorbed'],[Math.round(c*.65),'Add vegetables or mushrooms now'],[c-3,'Start tasting: tender with a slight bite?'],[c,'Off the heat: beat in butter and cheese'],[c+2,'Rest 2 minutes, then serve']];total=(c+2)*60;
 $('rt-l').innerHTML=ST.map(function(s){return '<li><b>'+s[0]+' min</b><span>'+s[1]+'</span></li>';}).join('');if(!run){left=total;draw();}}
function draw(){var m=Math.floor(left/60),s=left%60;$('rt-tm').textContent=m+':'+('0'+s).slice(-2);var done=total-left;$('rt-arc').style.strokeDashoffset=327*(1-done/total);var el=done/60,cur=0;ST.forEach(function(s,i){if(el>=s[0])cur=i;});
 [].slice.call(document.querySelectorAll('#rt-l li')).forEach(function(li,i){li.classList.toggle('on',run!==null&&i===cur||left===0&&i===ST.length-1);li.classList.toggle('dn',i<cur&&(run!==null||left===0));});$('rt-ph').textContent=left===0?'Buon appetito!':run?ST[cur][1]:(left===total?'Ready to start':'Paused');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('rt-n')){$('rt-n').addEventListener('input',plan);grp('rt-t',function(v){TX=+v;},plan);grp('rt-r',function(v){RT=+v;},plan);plan();
 $('rt-go').addEventListener('click',function(){if(run){clearInterval(run);run=null;$('rt-go').textContent='Resume';draw();return;}if(left<=0)left=total;$('rt-go').textContent='Pause';run=setInterval(function(){left--;if(left<=0){left=0;clearInterval(run);run=null;$('rt-go').textContent='Start again';}draw();},1000);draw();});
 $('rt-rs').addEventListener('click',function(){if(run){clearInterval(run);run=null;}left=total;$('rt-go').textContent='Start cooking';draw();});}
var SV={sp:['Spaghetti','<path d="M14 8v48M22 8v48M30 8v48M38 8v48M46 8v48" stroke="#E9B44C" stroke-width="3"/>'],li:['Linguine','<path d="M12 8c4 16-4 32 0 48M24 8c4 16-4 32 0 48M36 8c4 16-4 32 0 48M48 8c4 16-4 32 0 48" stroke="#E9B44C" stroke-width="4" fill="none"/>'],ta:['Tagliatelle','<path d="M10 14c14 8 30-8 44 0M10 28c14 8 30-8 44 0M10 42c14 8 30-8 44 0" stroke="#E9B44C" stroke-width="7" fill="none" stroke-linecap="round"/>'],pa:['Pappardelle','<path d="M8 20c16 10 32-10 48 0M8 42c16 10 32-10 48 0" stroke="#E9B44C" stroke-width="12" fill="none" stroke-linecap="round"/>'],
 pe:['Penne','<path d="M14 46L34 10h12L26 46z" fill="#E9B44C"/><path d="M18 40l18-28M24 44l18-30" stroke="#C9922E" stroke-width="1.5"/>'],ri:['Rigatoni','<rect x="18" y="8" width="26" height="48" rx="6" fill="#E9B44C"/><path d="M24 10v44M31 10v44M38 10v44" stroke="#C9922E" stroke-width="2"/>'],fu:['Fusilli','<path d="M32 6c-14 6 14 12 0 18s14 12 0 18 14 12 0 18" stroke="#E9B44C" stroke-width="8" fill="none" stroke-linecap="round"/>'],or:['Orecchiette','<circle cx="22" cy="24" r="12" fill="#E9B44C"/><circle cx="22" cy="24" r="6" fill="#C9922E"/><circle cx="42" cy="42" r="12" fill="#E9B44C"/><circle cx="42" cy="42" r="6" fill="#C9922E"/>'],co:['Conchiglie','<path d="M14 40c0-18 14-30 36-24-4 20-18 30-36 24z" fill="#E9B44C"/><path d="M18 38c8-6 16-14 28-20" stroke="#C9922E" stroke-width="2"/>'],ca:['Casarecce','<path d="M16 50C12 30 20 14 30 10M30 54C26 34 34 18 44 14" stroke="#E9B44C" stroke-width="7" fill="none" stroke-linecap="round"/>']};
var MAP=[['sp','pe','ri','Smooth tomato clings to long strands and tubes alike.'],['ta','fu','pa','Flat ribbons and spirals catch every drop of a creamy sauce.'],['sp','li','ca','Long thin pasta is best with light oil based sauces.'],['pa','ri','or','Wide ribbons and big tubes hold chunky meat or vegetable ragu.'],['li','fu','ca','Twists and narrow ribbons trap pesto in their curves.'],['li','sp','co','Long pasta or shells suit delicate seafood sauces.']];
var S=0,C=0,F=0;function pm(){var n=+$('pm-n').value;$('pm-nv').textContent=n;var m=MAP[S];$('pm-o').innerHTML=m.slice(0,3).map(function(k,i){return '<div><svg viewBox="0 0 64 64" aria-hidden="true">'+SV[k][1]+'</svg><b>'+SV[k][0]+'</b><span>'+(i===0?'Best match':'Also great')+'</span></div>';}).join('');
 var per=C===0?90:55;if(F)per=Math.round(per*1.3);var g=per*n,w=Math.max(2,Math.ceil(g/100));$('pm-g').textContent=g+' g';$('pm-w').textContent=(F?'fresh ':'dried ')+'pasta in '+w+' L water with '+(w*10)+' g salt';
 $('pm-x').textContent=m[3]+(F?' Fresh egg pasta cooks in 2 to 4 minutes.':' Cook until al dente and save a cup of the starchy water for the sauce.');}
if($('pm-n')){$('pm-n').addEventListener('input',pm);grp('pm-s',function(v){S=+v;},pm);grp('pm-c',function(v){C=+v;},pm);grp('pm-f',function(v){F=+v;},pm);pm();}
})();
