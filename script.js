(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const D=document.documentElement;D.classList.add('js');
const LAT=29.8123836,LNG=-81.2965428;
/* intro: sunrise */
const intro=$('.intro');const go=()=>document.body.classList.add('go');
if(intro){let seen=false;try{seen=sessionStorage.getItem('sas-intro')}catch(e){}
  if(RM||seen){intro.remove();go()}else{try{sessionStorage.setItem('sas-intro','1')}catch(e){}
    intro.hidden=false;intro.removeAttribute('aria-hidden');let done=false;const end=()=>{if(done)return;done=true;intro.classList.add('out');go();setTimeout(()=>intro.remove(),800);removeEventListener('keydown',end)};
    intro.addEventListener('click',end);addEventListener('keydown',end);setTimeout(end,2400)}}else requestAnimationFrame(go);
/* header, progress, mobile bar */
const hdr=$('.hdr'),mbar=$('.mbar');
const onScroll=()=>{const y=scrollY,h=D.scrollHeight-innerHeight;hdr&&hdr.classList.toggle('solid',y>40);D.style.setProperty('--sp',h>0?Math.min(1,y/h):0);mbar&&mbar.classList.toggle('show',y>innerHeight*.35)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* dropdown (click for touch/keyboard) */
$$('.dd>button').forEach(b=>{const dd=b.parentElement;b.addEventListener('click',()=>{const o=!dd.classList.contains('open');dd.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
addEventListener('click',e=>{$$('.dd.open').forEach(dd=>{if(!dd.contains(e.target)){dd.classList.remove('open');$('button',dd).setAttribute('aria-expanded','false')}})});
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.dd.open').forEach(dd=>{dd.classList.remove('open');$('button',dd).setAttribute('aria-expanded','false')})});
/* mobile nav */
const bg=$('.burger'),mn=$('#mnav');
if(bg&&mn){const set=o=>{bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');mn.classList.toggle('open',o);mn.setAttribute('aria-hidden',!o);document.body.classList.toggle('menu-open',o);document.body.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('a',mn).focus(),50)};
  bg.addEventListener('click',()=>set(bg.getAttribute('aria-expanded')!=='true'));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open')){set(false);bg.focus()}});
  $$('a',mn).forEach(a=>a.addEventListener('click',()=>set(false)))}
/* reveal */
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('[data-r],.tide').forEach(el=>RM?el.classList.add('in'):io.observe(el))}else{$$('[data-r],.tide').forEach(el=>el.classList.add('in'))}
/* counters */
const fmt=(v,c)=>c?Math.round(v).toLocaleString('en-US'):String(Math.round(v));
const cio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;cio.unobserve(el);
  const v=+el.dataset.v,c=el.dataset.c==='1',t0=performance.now(),Dur=1600;
  const tick=t=>{const p=Math.min(1,(t-t0)/Dur),e=1-Math.pow(1-p,3);el.textContent=fmt(v*e,c)+(el.dataset.s||'');if(p<1)requestAnimationFrame(tick);else el.textContent=el.dataset.f};requestAnimationFrame(tick)}),{threshold:.5});
$$('.num[data-v]').forEach(el=>{if(RM){el.textContent=el.dataset.f}else{el.textContent='0';cio.observe(el)}});
/* sun window slideshow */
$$('.sunw[data-slides]').forEach(w=>{const imgs=$$('.disc img',w);if(imgs.length<2)return;let i=0,tm=0,hover=false;
  const show=n=>{i=(n+imgs.length)%imgs.length;imgs.forEach((im,k)=>{if(k===i)im.loading='eager';im.classList.toggle('on',k===i)})};
  setTimeout(()=>imgs.forEach(im=>im.loading='eager'),1500);
  const auto=()=>{clearInterval(tm);if(!RM)tm=setInterval(()=>{if(!hover&&!document.hidden)show(i+1)},5200)};
  $('[data-a=prev]',w)?.addEventListener('click',()=>{show(i-1);auto()});$('[data-a=next]',w)?.addEventListener('click',()=>{show(i+1);auto()});
  ['mouseenter','focusin'].forEach(e=>w.addEventListener(e,()=>hover=true));['mouseleave','focusout'].forEach(e=>w.addEventListener(e,()=>hover=false));auto()});
/* heron easter egg: three taps and it fishes */
const toast=(msg,r)=>{const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;const x=r?Math.max(10,Math.min(innerWidth-320,r.left)):20,y=r?Math.max(80,r.top-70):100;t.style.left=x+'px';t.style.top=y+'px';document.body.appendChild(t);setTimeout(()=>t.remove(),2800)};
$$('.heron[data-egg]').forEach(h=>{let n=0;h.addEventListener('click',()=>{n++;h.classList.remove('fish');void h.offsetWidth;h.classList.add('fish');if(n>=3){n=0;const r=h.getBoundingClientRect();if(!RM){const f=document.createElement('div');f.className='fishj';f.textContent='🐟';f.style.left=(r.right-10)+'px';f.style.top=(r.bottom-40)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1200)}toast('Caught one! Pier rule: rod limit 2 per angler.',r)}})});
/* glint canvas: sun sparkle on the water */
$$('canvas.glint').forEach(cv=>{const ctx=cv.getContext('2d');let W,H,P=[],raf=0,vis=true;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);P=[];const n=Math.min(240,Math.round(W*H/2600));for(let i=0;i<n;i++)P.push(mk())};
  const mk=()=>{const y=Math.pow(Math.random(),.8)*H;return{x:Math.random()*W,y,l:6+Math.random()*26*(y/H+.3),ph:Math.random()*6.28,sp:.015+Math.random()*.04,dx:.08+Math.random()*.25}};
  const cx=()=>W*(innerWidth>1020?.72:.5);
  const draw=()=>{ctx.clearRect(0,0,W,H);for(const p of P){p.ph+=p.sp;p.x+=p.dx;if(p.x>W+30)p.x=-30;const near=1-Math.min(1,Math.abs(p.x-cx())/(W*.45));const a=Math.max(0,Math.sin(p.ph))*(.15+.75*near)*(p.y/H*.7+.3);if(a<.02)continue;
      ctx.strokeStyle=`rgba(255,${200+near*40|0},${140+near*60|0},${a})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(p.x-p.l/2,p.y);ctx.lineTo(p.x+p.l/2,p.y);ctx.stroke()}};
  size();addEventListener('resize',size);
  const loop=()=>{draw();if(vis)raf=requestAnimationFrame(loop);else raf=0};
  if(RM){draw();return}new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf)loop()}).observe(cv);loop()});
/* time helpers (America/New_York) */
const parts=d=>{const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(d);const o={};f.forEach(p=>o[p.type]=p.value);return{wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),m:(+o.hour%24)*60+(+o.minute)}};
const isOpen=()=>{const p=parts(new Date());return p.wd>=1&&p.wd<=5&&p.m>=540&&p.m<1020};
const status=()=>{const o=isOpen(),p=parts(new Date());let txt;
  if(o)txt='Office open now · until 5 PM';else{const nd=(p.wd>=1&&p.wd<=4&&p.m>=1020)||(p.wd===0)?'tomorrow':(p.wd===5&&p.m>=1020)||p.wd===6?'Monday':'today';txt='Office closed · opens '+nd+' at 9 AM'}
  $$('.st').forEach(el=>{el.classList.toggle('open',o);el.classList.toggle('closed',!o);const s=$('span',el)||el;s.textContent=txt});
  $$('.hours tr[data-d]').forEach(tr=>tr.classList.toggle('today',+tr.dataset.d===p.wd))};
if($('.st,.hours')){status();setInterval(status,30000)}
/* sunrise almanac (NOAA approximation) */
const rad=Math.PI/180;
const sunTimes=date=>{const J=date/864e5+2440587.5,n=Math.round(J-2451545-.0009+LNG/360),Js=2451545+.0009-LNG/360+n,M=(357.5291+.98560028*(Js-2451545))%360,C=1.9148*Math.sin(M*rad)+.02*Math.sin(2*M*rad)+.0003*Math.sin(3*M*rad),L=(M+102.9372+C+180)%360,Jt=Js+.0053*Math.sin(M*rad)-.0069*Math.sin(2*L*rad),dec=Math.asin(Math.sin(L*rad)*Math.sin(23.44*rad)),cw=(Math.sin(-.833*rad)-Math.sin(LAT*rad)*Math.sin(dec))/(Math.cos(LAT*rad)*Math.cos(dec)),w=Math.acos(cw)/rad,toD=j=>new Date((j-2440587.5)*864e5);return{rise:toD(Jt-w/360),set:toD(Jt+w/360),noon:toD(Jt)}};
const tf=d=>d.toLocaleTimeString('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'});
const alm=()=>{const now=new Date();let t=sunTimes(now);let label='Sunrise';const tomorrow=sunTimes(new Date(+now+864e5));
  const next=now<t.rise?t.rise:tomorrow.rise;const nextLbl=now<t.rise?'today':'tomorrow';
  $$('[data-alm=rise]').forEach(e=>e.textContent=tf(next));$$('[data-alm=risel]').forEach(e=>e.textContent='Next sunrise · '+nextLbl);
  $$('[data-alm=set]').forEach(e=>e.textContent=tf(now<t.set?t.set:tomorrow.set));
  const p=Math.max(0,Math.min(1,(now-t.rise)/(t.set-t.rise)));const up=now>t.rise&&now<t.set;
  $$('.alm .sd').forEach(s=>{const x=20+p*360,y=100-Math.sin(p*Math.PI)*80;s.setAttribute('cx',x);s.setAttribute('cy',up?y:104);s.style.opacity=up?1:.35});
  $$('[data-alm=dl]').forEach(e=>{const m=Math.round((t.set-t.rise)/6e4);e.textContent=Math.floor(m/60)+'h '+(m%60)+'m'})};
if($('[data-alm]')){alm();setInterval(alm,60000)}
/* route (keycard steps) */
$$('.route').forEach(c=>{const lis=$$('li',c);const f=()=>{const r=c.getBoundingClientRect(),q=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height*.9)));c.style.setProperty('--cp',q);lis.forEach((li,k)=>{if(q>=(k+.25)/lis.length)li.classList.add('on')})};
  if(RM){c.style.setProperty('--cp',1);lis.forEach(li=>li.classList.add('on'))}else{addEventListener('scroll',f,{passive:true});f()}});
/* grounds chart tabs */
$$('[data-chart]').forEach(ch=>{const pins=$$('[role=tab]',ch),panes=$$('[data-pane]',ch),imgs=$$('.cimg>*',ch);let i=0,tm=0,user=false;
  const sel=(n,focus)=>{i=(n+pins.length)%pins.length;const id=pins[i].dataset.k;$$('[data-k]',ch).forEach(p=>{const on=p.dataset.k===id;p.setAttribute('aria-selected',on);p.tabIndex=on?0:-1});
    panes.forEach(p=>p.hidden=p.dataset.pane!==id);imgs.forEach(im=>{const on=im.dataset.for===id;im.classList.toggle('on',on);if(on&&im.tagName==='IMG')im.loading='eager'});if(focus)$$('[data-k="'+id+'"]',ch)[0].focus()};
  $$('[data-k]',ch).forEach(p=>{p.addEventListener('click',()=>{user=true;clearInterval(tm);sel(pins.findIndex(x=>x.dataset.k===p.dataset.k))});
    p.addEventListener('keydown',e=>{const k=e.key;if(['ArrowRight','ArrowDown'].includes(k)){e.preventDefault();user=true;clearInterval(tm);sel(i+1,true)}if(['ArrowLeft','ArrowUp'].includes(k)){e.preventDefault();user=true;clearInterval(tm);sel(i-1,true)}if(k==='Enter'||k===' '){e.preventDefault();p.click()}})});
  sel(0);if(!RM){let vis=false;new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(ch);tm=setInterval(()=>{if(vis&&!user&&!document.hidden)sel(i+1)},4600)}});
/* pool pass picker */
$$('[data-pool]').forEach(t=>{const D=JSON.parse(t.dataset.pool);let who='res',sel=new Set(['Annual Family (5 people max)']);const grid=$('.opts',t),tot=$('.tot',t),send=$('[data-send]',t);
  const draw=()=>{const list=D[who];grid.innerHTML=list.map(([n,b,tt])=>`<button type="button" class="opt" aria-pressed="${sel.has(n)}" data-n="${n}"><span>${n}</span><b>${tt?'$'+tt.toFixed(2):'Free'}</b></button>`).join('');
    $$('.opt',grid).forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.n;sel.has(n)?sel.delete(n):sel.add(n);upd()}));upd()};
  const upd=()=>{const list=D[who];sel=new Set([...sel].filter(n=>list.some(x=>x[0]===n)));$$('.opt',grid).forEach(b=>b.setAttribute('aria-pressed',sel.has(b.dataset.n)));
    const items=list.filter(x=>sel.has(x[0]));const sum=items.reduce((a,x)=>a+x[2],0);tot.firstChild.textContent='$'+sum.toFixed(2);
    const body=['Hello,','',"I'd like to set up the following at the Riverview Club pool ("+(who==='res'?'Shores resident':'non-resident')+' rates):','',...items.map(x=>'• '+x[0]+': $'+x[2].toFixed(2)),'','Total with tax: $'+sum.toFixed(2),'','Name:','Address:','Phone:'].join('\n');
    send.href='mailto:'+t.dataset.email+'?subject='+encodeURIComponent('Pool membership: '+(who==='res'?'resident':'non-resident'))+'&body='+encodeURIComponent(body)};
  $$('.seg button',t).forEach(b=>b.addEventListener('click',()=>{who=b.dataset.w;$$('.seg button',t).forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}));draw()});
/* room planner */
$$('[data-rooms]').forEach(t=>{const R=JSON.parse(t.dataset.rooms),N=JSON.parse(t.dataset.names);let day='weekday',mem='m',room='reflections';const grid=$('.opts',t),tot=$('.tot',t),send=$('[data-send]',t),notes=$$('[data-note]',t);
  const draw=()=>{const avail=R[day];if(!avail[room])room=Object.keys(avail)[0];grid.innerHTML=Object.keys(N).map(k=>{const p=avail[k];return `<button type="button" class="opt" ${p?'':'disabled'} aria-pressed="${k===room}" data-k="${k}"><span>${N[k]}</span><b>${p?'$'+p[mem==='m'?0:1].toLocaleString('en-US'):'Weekdays only'}</b></button>`}).join('');
    $$('.opt',grid).forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;room=b.dataset.k;draw()}));
    notes.forEach(n=>n.hidden=n.dataset.note!==day);
    const p=avail[room][mem==='m'?0:1];tot.firstChild.textContent='$'+p.toLocaleString('en-US');
    const d=$('#evdate',t)?.value||'',g=$('#evguests',t)?.value||'',k=$('#evkind',t)?.value||'';
    const body=['Hello Riverview Club,','',"I'd like to ask about renting the "+N[room]+' ('+(day==='weekday'?'weekday, Monday–Thursday':'weekend, Friday–Sunday')+', '+(mem==='m'?'member':'non-member')+' rate: $'+p.toLocaleString('en-US')+' for 4 hours).','','Type of event: '+k,'Preferred date: '+d,'Expected guests: '+g,'','Name:','Phone:'].join('\n');
    send.href='mailto:'+t.dataset.email+'?subject='+encodeURIComponent('Rental inquiry: '+N[room])+'&body='+encodeURIComponent(body)};
  $$('[data-day]',t).forEach(b=>b.addEventListener('click',()=>{day=b.dataset.day;$$('[data-day]',t).forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}));
  $$('[data-mem]',t).forEach(b=>b.addEventListener('click',()=>{mem=b.dataset.mem;$$('[data-mem]',t).forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}));
  t.addEventListener('input',draw);draw()});
/* document request */
$$('[data-docs]').forEach(f=>{const cnt=$('[data-count]',f),send=$('[data-send]',f);const upd=()=>{const s=$$('input:checked',f).map(i=>i.value);cnt.textContent=s.length;send.setAttribute('aria-disabled',!s.length);
  const body=['Hello,','','Please send me the following St. Augustine Shores documents:','',...s.map(x=>'• '+x),'','Name:','Shores address / unit:','Phone:'].join('\n');send.href='mailto:'+f.dataset.email+'?subject='+encodeURIComponent('Document request ('+s.length+')')+'&body='+encodeURIComponent(body)};
  f.addEventListener('change',upd);send.addEventListener('click',e=>{if(!$$('input:checked',f).length){e.preventDefault();toast('Tick at least one document first.',send.getBoundingClientRect())}});upd()});
/* contact message builder */
$$('[data-msg]').forEach(f=>{const tb=$$('.topics button',f);let topic=tb[0]?.dataset.t||'General question';
  const q=new URLSearchParams(location.search).get('topic');if(q){const b=tb.find(x=>x.dataset.q===q);if(b)topic=b.dataset.t}
  tb.forEach(b=>{b.setAttribute('aria-pressed',b.dataset.t===topic);b.addEventListener('click',()=>{topic=b.dataset.t;tb.forEach(x=>x.setAttribute('aria-pressed',x===b))})});
  f.addEventListener('submit',e=>{e.preventDefault();const v=n=>f.elements[n].value.trim();const to=topic.startsWith('Riverview')?f.dataset.events:f.dataset.email;
    const body=[v('msg'),'','Name: '+v('nm'),'Phone: '+v('ph'),'Shores address: '+v('ad')].join('\n');location.href='mailto:'+to+'?subject='+encodeURIComponent(topic)+'&body='+encodeURIComponent(body)})});
/* gallery + lightbox */
const gal=$('.gal');
if(gal){const fb=$$('.filters button'),items=$$('figure',gal);
  fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.c;items.forEach(f=>f.hidden=!(c==='all'||f.dataset.c===c))}));
  const lb=$('.tlb'),li=$('img',lb);let list=[],k=0,last;
  const set=()=>{const im=$('img',list[k]);li.src=im.dataset.full;li.alt=im.alt};
  const open=(arr,i)=>{list=arr;k=i;last=document.activeElement;lb.hidden=false;document.body.style.overflow='hidden';set();$('.x',lb).focus()};
  const close=()=>{lb.hidden=true;document.body.style.overflow='';li.removeAttribute('src');last&&last.focus()};
  items.forEach(f=>$('button',f).addEventListener('click',()=>{const vis=items.filter(x=>!x.hidden);open(vis,vis.indexOf(f))}));
  $('.x',lb).addEventListener('click',close);$('.pv',lb).addEventListener('click',()=>{k=(k-1+list.length)%list.length;set()});$('.nx',lb).addEventListener('click',()=>{k=(k+1)%list.length;set()});
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight'){k=(k+1)%list.length;set()}if(e.key==='ArrowLeft'){k=(k-1+list.length)%list.length;set()}
    if(e.key==='Tab'){const f=$$('button',lb);const a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
  let sx=null;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){k=(k+(dx<0?1:-1)+list.length)%list.length;set()}sx=null})}
/* preview tab */
const dm=$('.demo');if(dm){try{if(sessionStorage.getItem('sas-demo'))dm.remove()}catch(e){}$('button',dm)?.addEventListener('click',()=>{dm.remove();try{sessionStorage.setItem('sas-demo',1)}catch(e){}})}
/* footer egg: type "sunrise" */
let buf='';addEventListener('keydown',e=>{if(e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-7);if(buf==='sunrise'){const t=sunTimes(new Date(Date.now()+864e5));toast('See you on the pier at '+tf(t.rise)+'. ☀️')}});
$$('.egg').forEach(b=>b.addEventListener('click',()=>{const n=new Date(),t=sunTimes(n),nx=n<t.rise?t.rise:sunTimes(new Date(+n+864e5)).rise;toast('Next sunrise over the Matanzas: '+tf(nx)+'. Bring a rod (limit 2).',b.getBoundingClientRect())}));
})();
