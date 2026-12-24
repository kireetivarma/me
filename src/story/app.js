/**
 * Story mode: the scroll-driven layer over the home page, About and every case study.
 * It runs inside a shadow root, so its styles and the site's never meet. The page itself is
 * "Read": it is never changed, only kept below the screen until the reader asks for it.
 *
 * The scroll is never held. Pictures ease toward the scroll position, and with
 * prefers-reduced-motion they switch between states instead.
 */
import{HIRED,FEATURED,TEACH,WINS,TEAMS,STATS,S,DAY,ORDER,LIFE,BETA,TITLE,BR,LG,FREE,addPress}from'./stories.js';
import{where}from'./region.js';

/**
 * @param {HTMLElement} host  element that holds the shadow root
 * @param {ShadowRoot} root   shadow root with the shell markup
 * @param {HTMLElement} page  the real page
 * @param {{id:string,press:object[],follow:[string,[string,string][]][],calendly:string,email:string}} data
 */
export function start(host,root,page,data){
const id=data.id,PRESS=data.press;addPress(PRESS);
const $=(s,r=root)=>r.querySelector(s),$$=(s,r=root)=>[...r.querySelectorAll(s)],app=$('#app'),doc=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const wideQ=matchMedia('(min-width:860px) and (min-aspect-ratio:11/10)'),narrow=()=>!wideQ.matches;
const text=(e,t)=>{if(e&&e.textContent!==t)e.textContent=t},pick=(l,i)=>l.forEach((e,n)=>e.classList.toggle('on',n===i));
const img=n=>`/story/img/${n}.webp`,book=id=>`${data.calendly}?utm_source=portfolio&utm_medium=story&utm_content=${id}`;
const star=t=>t.replace('*','<sup style="font-size:.5em">*</sup>');
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const split=h=>{let i=0;return h.replace(/<[^>]+>|[^<\s]+/g,t=>t[0]==='<'?t:`<span class="x" style="--i:${i++}">${t}</span>`)};
const sp='linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.163,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.997 69.8%,1)';
const mark1=k=>{const b=BR[k];return b.d?`<svg viewBox="${b.v}" style="fill:${b.h==='#FFFC00'?'#000':b.h}" aria-hidden="true"><path d="${b.d}"/></svg>`:b.i?`<img src="/story/logo/${b.i}.${b.x||'webp'}" alt="">`:`<b style="color:${b.c}">${b.n}</b>`};
const logo=k=>{const b=BR[k],[,,w,h]=(b.v||'0 0 1 1').split(' ');const T=b.u?`a href="${b.u}" target="_blank" rel="noopener"`:'span';return`<${T} class="lg ${b.d?(w/h>1.6?'wide':'sq'):b.i?'pic'+(b.p?' pd':'')+(b.k?' '+b.k:''):'txt'}" ${b.u?'':'role="img" '}aria-label="${b.n}" style="background:${b.b||(b.h==='#FFFC00'?b.h:'#fff')}">${mark1(k)}</${b.u?'a':'span'}>`},logos=l=>l&&l.length?`<div class="lgs">${l.map(logo).join('')}</div>`:'';
let glide=0,MAP=null,GEO=null,HERE=where(),scenes=[],status=()=>'';

/* ---------- visuals: each returns [html, run(root,q), overlay html] ---------- */
const P={ /* inside the phone */
 img:n=>[`<img class="full on" src="${img(n)}" alt="${S_alt(n)}">`,()=>{}],
 pan:n=>[`<img class="full on" style="height:auto" src="${img(n)}" alt="${S_alt(n)}">`,(r,q)=>{const i=$('img',r),d=Math.max(0,i.offsetHeight-r.offsetHeight);i.style.transform=`translateY(${-d*ease(seg(q,.35,.85))}px)`}],
 seq:l=>[l.map((n,i)=>`<img class="full${i?'':' on'}" src="${img(n)}" alt="${S_alt(n)}">`).join(''),(r,q)=>{const k=Math.min(l.length-1,seg(q,.12,.9)*l.length|0);$$('img',r).forEach((e,i)=>e.classList.toggle('on',i<=k))}],
 cards:m=>{const [from,to,bg,la,lb]=m==='new'?['shelf-c','shelf15-full','linear-gradient(#85898e,#5b626d 45%,#3d424c)','OxygenOS 12','OxygenOS 15']:['shelf-old','shelf-c','linear-gradient(#5b6794,#7a86ae)','Before','After'],T=m==='new'?[[4.8,95.4,5.2,10.8],[6.2,47.3,13.2,31.8],[51.6,92.7,13.2,31.8],[6.2,47.3,34.4,53],[52.7,93.8,34.4,43],[52.7,93.8,45.5,64.1],[6.2,47.3,55.5,64.1],[6.2,93.8,66.6,85.5]]:[[4.3,95.7,7.5,12.5],[4.3,47.8,14.5,34],[52.2,95.7,14.5,34],[4.3,95.7,36,55.5],[4.3,47.8,57.5,66.4],[52.2,95.7,57.5,77],[4.3,47.8,68.2,77],[4.3,95.7,79,98.5]];
  return [`<div class="nu" style="background:${bg}">${T.map(([l,r,t,b],i)=>`<img class="tile" src="${img(to)}" alt="" style="--d:${i*60}ms;clip-path:inset(${t}% ${100-r}% ${100-b}% ${l}% round 5cqw);transform-origin:${(l+r)/2}% ${(t+b)/2}%">`).join('')}<img class="whole" src="${img(to)}" alt="${S_alt(to)}"></div><img class="was" src="${img(from)}" alt="${S_alt(from)}">`,(r,q,ov)=>{const on=q>.34;r.classList.toggle('go',on);const t=$$('.tagp span',ov);pick(t,on?1:0)},`<div class="tagp"><span>${la}</span><span>${lb}</span></div>`]},
 /* three generations of Shelf: two card transitions, one after the other. The second starts on the screen the first ends on. */
 eras:()=>{const a=P.cards(),b=P.cards('new');return[`<div class="era">${a[0]}</div><div class="era two">${b[0]}</div>`,(r,q,ov)=>{const e=$$('.era',r),k=q<.2?0:q<.6?1:2;e[0].classList.toggle('go',k>0);e[1].classList.toggle('show',q>.5);e[1].classList.toggle('go',k>1);pick($$('.tagp span',ov),k)},`<div class="tagp"><span>Before</span><span>OxygenOS 12 and 13</span><span>OxygenOS 15</span></div>`]},
 spot:()=>[`<img class="full on" src="${img('shelf-spotify')}" alt="${S_alt('shelf-spotify')}">`,(r,q,ov)=>pick($$('.spc',ov),q<.3?-1:q<.6?0:1),`<img class="spc" style="width:min(44vw,230px)" src="${img('sp-compact')}" alt="Small Spotify card"><img class="spc" src="${img('sp-wide')}" alt="Wide Spotify card with playlists">`],
 /* a film found by name: its card lifts out of the results and gets tapped */
 film:()=>[`<img class="full on" src="${img('scout-ott')}" alt="${S_alt('scout-ott')}">`,(r,q,ov)=>{const c=$('.film',ov);c.classList.toggle('on',q>.34);c.classList.toggle('tap',q>.6)},`<div class="spc film"><img src="${img('ott-card')}" alt="Avengers Infinity War. Resume watching"><i></i></div>`],
 aod:()=>[`<img class="full on" src="${img('aod-base')}" alt="Always-on Display at 19:30">`+[1,2,3,4,5].map(i=>`<img class="pill" src="${img('pill-'+i)}" alt="">`).join(''),(r,q)=>pick($$('.pill',r),q<.06?-1:Math.min(4,seg(q,.06,.84)*5|0))],
 unlock:()=>[`<img class="full on" src="${img('aod-base')}" alt="Locked phone"><div class="ly app"><span>Your order</span><i style="height:64cqw"></i><i style="height:17cqw"></i><i style="height:17cqw;width:70%"></i></div>`,(r,q,ov)=>{const n=seg(q,.04,.86)*12,open=n>.15&&n%1>.42;$('.app',r).classList.toggle('on',open);text($('.big span',ov),String(Math.round(n)));$('.big',ov).classList.add('on')},`<div class="big"><span>0</span><small>unlocks</small></div>`],
 watch:l=>[l.map((n,i)=>`<img class="full${i?'':' on'}" src="${img(n)}" alt="Cabdost filing step ${i+1}">`).join(''),(r,q,ov)=>{const t=seg(q,.05,.86);$$('img',r).forEach((e,i)=>e.classList.toggle('on',i<=Math.min(l.length-1,t*l.length|0)));const s=Math.round(t*180);text($('.big span',ov),(s/60|0)+':'+String(s%60).padStart(2,'0'));$('.big',ov).classList.add('on')},`<div class="big dark"><span>0:00</span><small>first driver’s time</small></div>`],
 alert:()=>[`<b>19:42</b><div><p>Food<span>Arriving in 8 min</span><em></em></p><p>Ride<span>Driver is 2 min away</span><em></em></p><p>Music<span>Playing from your mix</span><em></em></p></div>`,(r,q)=>{const k=q<.12?-1:Math.min(2,seg(q,.12,.95)*3|0),f=(seg(q,.12,.95)*3)%1,d=$('div',r),open=k>=0&&f>.08&&f<.94;d.style.setProperty('--aw',open?'92%':'34%');d.style.setProperty('--ah',open?'25cqw':'8cqw');pick($$('p',d),open?k:-1);d.style.setProperty('--pg',f*100+'%')},`<div class="cap" style="right:0;bottom:108px;text-align:right">Mockup</div>`],
 contrib:()=>[`<div class="con" style="position:absolute;inset:0"><img src="${img('contrib')}" alt="OxygenOS contributors page listing @kireetivarma"></div>`,()=>{}]
};
const alts={'labh-1':'Labh home screen','labh-2':'Labh: choose your risk','labh-3':'Labh: choose a basket','pet-1':'Petfolk home screen','pet-2':'Petfolk booking: choose a city','pet-3':'Petfolk booking: studio visit or home','pet-4':'Petfolk booking: confirm on WhatsApp','shelf-old':'The old OnePlus Shelf on Android 11: one long list','shelf15-full':'Shelf in OxygenOS 15 with Zomato and Blinkit cards','shelf-a':'OnePlus Shelf in OxygenOS 12','shelf-b':'Resizing a card on Shelf','shelf-c':'Shelf after rearranging cards','shelf15':'Shelf with Zomato and Blinkit cards','shelf-spotify':'Spotify card on OnePlus Shelf','scout-a':'Scout results for apps','scout-ott':'Scout search for Avengers. Prime Video shows the films, with Watch from beginning and Resume watching','scout-b':'Scout showing shopping, map and film results','ncs':'Charging Stations screen: nearest station under 20 metres','ncs-note':'Notification: charge device near Boarding Gate 9','cab-1':'Cabdost sign-in','pf-brain':'The Product f() Brain','pf-fn':'The Product f() function list','pf-ai':'The Product f() assistant','imux-m':'Imux dashboard on a phone','st91':'Station91 lesson','sw-1':'Swasth sign-in','sw-2':'Swasth agent home','sw-3':'Swasth events','tym':'A Tymline story'};
function S_alt(n){return alts[n]||''}
const AR={'rh-1':1.6,'rh-2':1.6,'cab-desk':1.43,'imux-1':1.56,'imux-2':1.56,'imux-3':1.56,'inc-1':1.32,'inc-2':1.32,itihasa:1.72,'tym-desk':1.5};
const L={ /* inside the laptop */
 img:n=>[`<img src="${img(n)}" alt="Product screen">`,()=>{}],
 seq:l=>[l.map((n,i)=>`<img class="full${i?'':' on'}" style="position:absolute;inset:0;transition:opacity .4s;opacity:${i?0:1}" src="${img(n)}" alt="Product screen">`).join(''),(r,q)=>{const k=Math.min(l.length-1,seg(q,.1,.9)*l.length|0);$$('img',r).forEach((e,i)=>e.style.opacity=i<=k?1:0)}],
 video:()=>[`<video src="/media/productf-promo.mp4" poster="/media/productf-promo.webp" muted loop playsinline preload="none" aria-label="Product f() promo"></video>`,(r,q,ov,on)=>{const v=$('video',r);if(on&&!calm){if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()}]
};
const F={ /* on their own */
 dots:(n,l)=>[`<div class="dots"><div>${Array.from({length:10},(_,i)=>`<i style="--n:${i}"></i>`).join('')}</div><span>${l}</span></div>`,(r,q)=>$$('i',r).forEach((e,i)=>e.classList.toggle('y',q>.12&&i<n))],
 strike:o=>[`<div class="opt">${o.map(([a,b])=>`<div><b>${a}</b><p>${b}</p></div>`).join('')}</div>`,(r,q)=>{const d=$$('.opt>div',r),n=d.length;d.forEach((e,i)=>{e.classList.toggle('no',i<n-1&&q>.14+i*.2);e.classList.toggle('yes',i===n-1&&q>.14+(n-1)*.2)})}],
 bars:o=>[`<div class="bars">${o.map(([l,h,v])=>`<div><b>${star(v)}</b><i style="height:${h*.68}%"></i>${l}</div>`).join('')}</div>`,(r,q)=>$$('i',r).forEach((e,i)=>e.style.transform=`scaleY(${q>.08+i*.16?1:.02})`)],
 nums:o=>[`<div class="nums">${o.map(([a,b])=>`<div class="num${a.length>6?' long':''}"><b>${star(a)}</b><span>${b}</span></div>`).join('')}</div>`,(r,q)=>$$('.num',r).forEach((e,i)=>{e.classList.toggle('y',q>.04+i*.12);const b=$('b',e),m=o[i][0].match(/^(\D?)([\d,]+)(.*)$/);if(m&&!calm){const v=Math.round(+m[2].replace(/,/g,'')*ease(seg(q,.04+i*.12,.3+i*.12)));b.innerHTML=star(m[1]+(q>.3+i*.12?m[2]:v.toLocaleString('en-US'))+m[3])}})],
 chips:o=>[`<div class="chips">${o.map(t=>`<span>${t}</span>`).join('')}</div>`,(r,q)=>{const w=Math.min(r.offsetWidth,560),h=r.offsetHeight,k=1-ease(seg(q,.25,.85));$$('span',r).forEach((e,i)=>{const a=i*2.4,d=(.2+(i%4)*.09);e.style.setProperty('--x',Math.cos(a)*w*d*(k*.75+.6)+'px');e.style.setProperty('--y',Math.sin(a)*h*(d+.05)*(k*.55+.5)+'px');e.style.setProperty('--r',(i%2?1:-1)*(4+k*9)+'deg')})}],
 press:(l,wall)=>{
  const mk=a=>{const k=a.id==='oneplus-community'?'oneplus':a.id;return BR[k]?`<span class="mk ${k}">${mark1(k)}</span>`:''},own=a=>a.id==='9to5google'||a.id==='xda-developers'||a.id==='oppo',nm=a=>own(a)?`<span class="sr">${a.o}</span>`:a.o;
  const run=(r,q)=>{const box=$('.papers',r),pile=$('.pile',r),rail=$('.rail',r),sh=$$('.sheet',r);box._q=q;
   if(!box._on){box._on=1;box.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)box._m={i:b.dataset.k==='all'?-1:+b.dataset.k,q:box._q};else{const c=e.target.closest('.sheet');if(!c||e.target.closest('a')||c.classList.contains('cur'))return;box._m={i:sh.indexOf(c),q:box._q}}halt();run(r,box._q)})}
   if(box._m&&Math.abs(box._m.q-q)>.045)box._m=null;
   const n=wall||l.length,W=pile.offsetWidth,H=pile.offsetHeight,k=Math.min(n-1,q*n|0),m=box._m,all=!!wall&&!!m&&m.i<0,pick=m&&m.i>=0?m.i:-1,front=pick>=0?pick:all?-1:k,w=sh[0].offsetWidth,h=sh[0].offsetHeight,c=W/H>1.05?5:W/H>.72?4:3,rows=Math.ceil(l.length/c),z=Math.min(W/(c*w*1.06),H/(rows*h*1.05));
   sh.forEach((e,i)=>{let t,o=1,zi=i;const d=k-i,b=Math.max(1,Math.min(3,Math.abs(d)||1));
    if(i===front){t=`rotate(${i%2?.6:-.6}deg)`;zi=40}
    else if(all){const u=i%c,v=i/c|0,rw=Math.min(c,l.length-v*c);t=`translate(${(u-(rw-1)/2)*w*z*1.07}px,${(v-(rows-1)/2)*h*z*1.05}px) scale(${z}) rotate(${(i%3-1)*1.6}deg)`;if(front>=0)o=.3}
    else if(d<0){t=`translate(${i%2?30:-30}px,${H*.9}px) rotate(${i%2?14:-14}deg)`;o=0}
    else t=`translate(${(i%2?-1:1)*b*7}px,${-b*11}px) scale(${1-b*.045}) rotate(${i%2?-2.4:2.2}deg)`;
    e.style.transform=t;e.style.opacity=o;e.style.zIndex=zi;e.classList.toggle('cur',i===front);e.classList.toggle('tiny',!!all&&i!==front);e.style.pointerEvents=o?'auto':'none';$('.rd',e).tabIndex=i===front?0:-1});
   if(rail&&box._f!==front){box._f=front;$$('button',rail).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==='all'?front<0:+b.dataset.k===front));const b=$('[aria-pressed=true]',rail);if(b)rail.scrollTo({left:b.offsetLeft-(rail.offsetWidth-b.offsetWidth)/2,behavior:calm?'instant':'smooth'})}};
  return[`<div class="papers${wall?' wall':''}">${l.length>1?`<div class="rail" role="group" aria-label="Choose a publisher">${wall?'<button type="button" data-k="all">All</button>':''}${l.map((a,i)=>`<button type="button" data-k="${i}" style="--c:${a.ink}">${mk(a)}${nm(a)}</button>`).join('')}</div>`:''}<div class="pile">${l.map((a,i)=>`<article class="sheet" style="--c:${a.ink}"><b class="mast">${mk(a)}${nm(a)}</b><small>${a.d}<span>${a.by}</span></small><h3>${esc(a.t).replace(a.h,`<mark>${a.h}</mark>`)}</h3><figure><img src="${img(a.img)}" alt="" style="object-position:${a.f}"></figure><p>${a.m}</p>${a.q?`<q>${a.q}</q><small>${a.qb}</small>`:`<div class="st"><b>${star(a.s[0])}</b>${a.s[1]}</div>`}<a class="rd" data-press-article="${esc(a.o)}" href="${a.u}" target="_blank" rel="noopener">Read the full article</a></article>`).join('')}</div></div>`,run]},
 teams:g=>[`<div class="tm">${g.map((l,j)=>l.map(k=>`<span class="tl t${j}${BR[k].b&&BR[k].b!=='#fff'?' full':''}" role="img" aria-label="${BR[k].n}" style="background:${BR[k].b||(BR[k].h==='#FFFC00'?BR[k].h:'#fff')}">${mark1(k)}</span>`).join('')).join('')}</div>`,(r,q)=>$$('.tl',r).forEach((e,i)=>e.classList.toggle('y',q>.03+i*.032))],
 /* two glances: the first number fills the view, then shrinks into its tile while the rest arrive */
 stats:l=>{const pic=s=>`<div class="pct">${PIC[s.k]()}</div>`,h=l[0];return[`<div class="sg"><div class="it">${pic(h)}<p class="v">${star(h.v)}</p><p class="l">${LINE[h.k]()}</p></div><div class="board">${l.map((s,i)=>`<div class="stt" style="--i:${i}"${i?'':' aria-hidden="true"'}>${pic(s)}<b>${star(s.v)}</b><p>${s.l||TILE[s.k]()}</p></div>`).join('')}</div></div>`,(r,q)=>{const two=q>.42,lit=(e,t)=>{const m=$$('[data-s]',e);e.style.setProperty('--f',t.toFixed(3));m.forEach((x,i)=>x.classList.toggle('y',i<Math.round(t*m.length)))};$('.sg',r).classList.toggle('two',two);lit($('.it',r),ease(seg(q,.03,.24)));$$('.stt',r).forEach((e,i)=>lit(e,i?ease(seg(q,.46+i*.035,.62+i*.035)):1))}]},
 float:n=>[`<div class="float"><img src="${img(n)}" alt="Spotify card"></div>`,()=>{}]
};
/* 200M people and ₹1.5 crore, put in terms of the country the visitor is in. Unknown country: the whole world. */
const NUM=['','one','two','three','four','five','six','seven','eight','nine','ten'],REACH=200;
const tiles=(n,w,h,cell)=>{const W=800,H=330;let best=[0,1];for(let c=1;c<=n;c++){const z=Math.min(W/(c*w),H/(Math.ceil(n/c)*h));if(z>best[0]+1e-6)best=[z,c]}const[z0,c]=best,z=Math.min(z0,300/h),r=Math.ceil(n/c);return`<svg viewBox="0 0 ${W} ${Math.round(r*h*z)}">${Array.from({length:n},(_,i)=>{const row=i/c|0,len=Math.min(c,n-row*c);return cell(i,(W-len*w*z)/2+(i-row*c)*w*z,row*h*z,z)}).join('')}</svg>`};
const folk=(n,lit)=>tiles(n,64,112,(i,x,y,z)=>`<path ${i<lit?'data-s ':''}transform="translate(${x} ${y}) scale(${z})" d="M32 6a16 16 0 1 1 0 32a16 16 0 0 1 0-32zM10 104V66a22 22 0 0 1 44 0v38z"/>`);
let REG;const REGION=()=>{if(REG)return REG;const r=HERE,x=r?REACH/r.pop:0,big=x>=1.05;
 if(big&&GEO){const[vb,d]=GEO,[X,Y,w,h]=vb.split(' ').map(Number),n=x>3||Math.abs(x-Math.round(x))<.15?Math.round(x):x,many=n===2?"twice":n%1?x.toFixed(1)+" times":(NUM[n]||n)+' times';
  return REG={s:`people reached. <b>${n%1?n.toFixed(1):n}× the people in ${r.name}</b>`,l:`people reached. That’s about <b>${many} the population of ${r.name}.</b>`,pic:tiles(Math.ceil(n-.04),w*1.12,h*1.12,(i,x0,y0,z)=>{const f=Math.min(1,n-i),s=(k,at)=>`<svg x="${x0}" y="${y0}" width="${w*k*z}" height="${h*z}" viewBox="${X} ${Y} ${w*k} ${h}" style="overflow:hidden;width:${w*k*z}px;height:${h*z}px"><path ${at} d="${d}"/></svg>`;return(f<.98?s(1,''):'')+s(f<.98?f:1,'data-s')})}}
 if(r&&!big){const f=x>.45,a=f?Math.round(x*10):1,b=f?10:Math.round(1/x);return REG={s:`people reached. <b>Like ${a} in ${b} in ${r.name}</b>`,l:`people reached. That’s as many as <b>${a} in every ${b} people in ${r.name}.</b>`,pic:folk(b,a)}}
 return REG={s:'people reached. <b>Like 1 in 40 on Earth</b>',l:'people reached. That’s about <b>1 in every 40 people on Earth.</b>',pic:folk(40,1)}};
const near=(v,s)=>(Math.round(v/s)*s).toLocaleString('en-US');
const LINE={region:()=>REGION().l};
const TILE={region:()=>REGION().s,notes:()=>{const f=HERE?HERE.fx:['US$',.0107];return f?`back to 5,000 drivers. <b>About ${f[0]}${near(3000*f[1],5)} each</b>`:'back to 5,000 drivers. <b>About ₹3,000 each</b>'},tea:()=>`to file a tax return. <b>Quick as making ${HERE&&HERE.tea?'tea':'coffee'}</b>`};
/* Small pictures for the numbers. Parts with data-s light up one after another. */
const PIC={
 region:()=>REGION().pic,
 world:()=>`<svg viewBox="0 0 390 170">${Array.from({length:195},(_,i)=>`<circle ${i%4===1&&i<200?'data-s':''} cx="${(i%26)*15+7}" cy="${(i/26|0)*21+10}" r="5.6"/>`).join('')}</svg>`,
 seats:()=>`<svg viewBox="0 0 420 220">${[0,1,2].map(i=>`<g transform="translate(${i*140+10} 0)"><rect x="14" y="40" width="92" height="120" rx="26"/><rect x="2" y="112" width="116" height="66" rx="22"/><rect x="20" y="178" width="14" height="34" rx="6"/><rect x="86" y="178" width="14" height="34" rx="6"/>${i===1?'<g data-s class="who"><circle cx="60" cy="46" r="26"/><path d="M22 150c0-46 16-68 38-68s38 22 38 68z"/><rect x="74" y="98" width="24" height="40" rx="5" class="ph"/></g>':''}</g>`).join('')}</svg>`,
 clock:()=>`<svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" class="face"/><path d="M110 110V22A88 88 0 0 1 186.2 66z" class="wedge"/>${Array.from({length:12},(_,i)=>`<path d="M110 18v14" transform="rotate(${i*30} 110 110)" class="tick"/>`).join('')}<path d="M110 118V34" class="hand"/><circle cx="110" cy="110" r="7" class="hub"/></svg>`,
 notes:()=>`<svg viewBox="0 0 360 230">${[0,1,2,3,4,5].map(i=>`<g transform="translate(${52+i*22} ${96-i*15}) rotate(${i*3-8})"><g data-s class="note1"><rect width="150" height="74" rx="9"/><text x="75" y="48">₹500</text></g></g>`).join('')}<path d="M34 118h292a14 14 0 0 1 14 14v70a22 22 0 0 1-22 22H42a22 22 0 0 1-22-22v-70a14 14 0 0 1 14-14z" class="wal"/><circle cx="300" cy="170" r="11" class="clasp"/></svg>`,
 tea:()=>`<svg viewBox="0 0 280 230"><path d="M60 100h140v52a56 56 0 0 1-56 56h-28a56 56 0 0 1-56-56z" class="cup"/><path d="M200 112h16a26 26 0 0 1 0 52h-20" class="ear"/><path d="M72 112h116v14H72z" class="brew"/>${[96,130,164].map(x=>`<path data-s d="M${x} 84c-14-16 14-26 0-44" class="steam"/>`).join('')}<path d="M40 220h180" class="ear"/></svg>`
};
const lum=h=>{const n=parseInt(h.length===4?h.slice(1).replace(/./g,'$&$&'):h.slice(1),16),f=v=>(v/=255)<=.04?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
/* Theme: the same setting as the page (html[data-theme]), which is the system's unless the visitor picked one.
   Project colours stay. Near-black screens turn pale in light, and pale ones turn deep in dark, keeping their hue. */
const isLight=()=>doc.dataset.theme==='light';
const hsl=(h,s,l)=>'#'+[0,8,4].map(n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}).join('');
const tone=bg=>{const L=lum(bg),li=isLight();if(li?L>=.03:L<=.7)return bg;const x=bg.length===4?bg.slice(1).replace(/./g,'$&$&'):bg.slice(1),[r,g,b]=[0,2,4].map(i=>parseInt(x.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),e=M-m,S0=e?e/(1-Math.abs(M+m-1)):0,h=e?60*(M===r?((g-b)/e+6)%6:M===g?(b-r)/e+2:(r-g)/e+4):220;return li?hsl(h,Math.min(S0||.2,.5),.955):hsl(h,Math.min(S0,.42),.1)};
const INKS={dark:{land:'#161a21',here:'#1b2028',red:'#8d0f1a',edge:'#000',world:'#15181f',reach:'#3a1014',line:'#6d1b22',dot:'#fff',route:'#fff',soft:'#ffffffb0',halo:'#050608',txt:'#fff'},light:{land:'#e2e6ed',here:'#d5dae3',red:'#e5383f',edge:'#fff',world:'#dfe3ea',reach:'#f7c6c9',line:'#e58b90',dot:'#c8030f',route:'#0f131a',soft:'#0f131a99',halo:'#f6f7f9',txt:'#0f131a'}},K=()=>INKS[isLight()?'light':'dark'];
const repaint=[];
/* Behaviour, sent to the same Google Analytics property and only with the same consent. Never what someone types. */
const hit=(name,more)=>{if(window.gtag)window.gtag('event',name,{page_path:location.pathname,...more})};

/* ---------- a stage: chapters share one phone and one laptop ---------- */
const LONG={aod:4600,watch:4200,unlock:4000,alert:4200,seq:2900,cards:2600,eras:5600,pan:2800,chips:2400,teams:3000,video:3200};
const stage=(id,ch,{acts=()=>'',glow='',end=[]}={})=>{
 const U=ch.map(c=>c.u||(LONG[c.s.v[0]]>4000?140:105)),T=U.reduce((a,b)=>a+b),A=U.map((u,i)=>U.slice(0,i).reduce((a,b)=>a+b,0));
 const at=p=>{const x=Math.min(T-.01,p*T);let s=ch.length-1;while(A[s]>x)s--;return[s,(x-A[s])/U[s]]};
 const stops=[];ch.forEach((c,i)=>{const v=c.s.v,k=v[0]==='press'?(v[2]||v[1].length):v[0]==='stats'?2:1;for(let j=0;j<k;j++)stops.push({p:(A[i]+U[i]*(v[0]==='stats'?[.34,.92][j]:k>1?(j+.62)/k:.86))/T,from:j?null:A[i]/T+.0015,ms:v[0]==='stats'?2600:k>1?1500:LONG[v[0]]||2300})});
 const vis=ch.map((c,i)=>{const [t,...o]=c.s.v,lib=c.s.dev==='phone'?P:c.s.dev==='lap'?L:F;return{dev:c.s.dev,t,out:lib[t](...o)}});
 const lay=d=>vis.map((v,i)=>v.dev===d?`<div class="ly ${v.t==='cards'?'cards':v.t==='alert'?'al':''}" data-i="${i}">${v.out[0].replaceAll('<img ','<img loading="lazy" ')}</div>`:'').join('');
 return{html:`<section class="scene" id="${id}" style="height:${T+100}svh"><div class="stage" data-dev="${vis[0].dev}" style="--glow:${glow||'#0000'}"><div class="wash"></div><div class="pad"><div class="words">${ch.map((c,i)=>`<div class="w${i?'':' on'}">${c.os?`<p class="os">${c.os}</p>`:''}${i||c.home?'<h2>':'<h1>'}${split(c.h)}${i||c.home?'</h2>':'</h1>'}<p>${c.p}</p>${c.res?`<div class="res"><b>${star(c.res[0])}</b><span>${c.res[1]}</span>${logos(LG[c.id])}</div>`:logos(c.lg)}${c.fact&&!c.home&&i===ch.length-1?`<small>${c.fact}</small>`:''}${c.src?`<small>Screens recreated from ${c.src}</small>`:''}${c.note?`<small class="faint" tabindex="0">${c.note}</small>`:''}</div>`).join('')}</div>
 <div class="view"><div class="phone"><div class="glass">${lay('phone')}</div></div><div class="lap"><div class="lid"><div class="pane">${lay('lap')}</div></div><div class="deck"></div></div>${vis.map((v,i)=>v.dev==='none'?`<div class="free" data-i="${i}">${v.out[0]}</div>`:'').join('')}${vis.map((v,i)=>v.out[2]?`<div class="ov" data-ov="${i}" hidden style="position:absolute;inset:0;pointer-events:none">${v.out[2]}</div>`:'').join('')}</div></div>
 ${ch.map((c,i)=>c.fact&&i<ch.length-1?`<div class="note" data-note="${i}">${c.fact}</div>`:'').join('')}<div class="acts" hidden></div></div></section>`,
 stops,mount(el){const wash=$('.wash',el),movers={phone:[$('.phone',el)],lap:[$('.lap',el)],none:$$('.float',el)},ph=$('.phone',el),st=$('.stage',el),ws=$$('.w',el),ly=$$('[data-i]',el),ov=$$('[data-ov]',el),nt=$$('.note',el),ac=$('.acts',el);let cur=-1;repaint.push(()=>{wash.getAnimations().forEach(a=>a.cancel());cur=-1});
  return p=>{const[s,q]=at(p),v=vis[s];
   if(s!==cur){const was=cur<0?null:st.style.getPropertyValue('--bg');if(was&&!calm){st.style.background=was;const g=$('.view',el).getBoundingClientRect(),b=st.getBoundingClientRect(),x=g.left-b.left+g.width/2,y=g.top-b.top+g.height*.5;wash.getAnimations().forEach(a=>a.cancel());wash.style.background=tone(ch[s].bg);wash.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(b.width,b.height)}px at ${x}px ${y}px)`}],{duration:900,easing:'cubic-bezier(.45,.05,.2,1)',fill:'both'}).finished.then(()=>st.style.background=tone(ch[Math.max(0,cur)].bg),()=>{});if(v.dev==='phone'&&vis[cur].dev==='phone')ph.animate([{rotate:`y ${s>cur?-26:26}deg`},{rotate:'y 0deg'}],{duration:1000,easing:sp})}else st.style.background=tone(ch[s].bg);cur=s;st.dataset.dev=v.dev;st.dataset.t=v.t;if(v.dev==='lap')st.style.setProperty('--ar',v.t==='video'?16/9:clamp(AR[[].concat(ch[s].s.v[1])[0]]||1.6,1.5,1.72));st.style.setProperty('--bg',tone(ch[s].bg));const lit=lum(tone(ch[s].bg));st.classList.toggle('lt',lit>.25);st.classList.toggle('dk',lit<=.25);st.classList.toggle('md',lit>.03);pick(ws,s);ly.forEach(e=>e.classList.toggle('on',+e.dataset.i===s));ov.forEach(e=>e.hidden=+e.dataset.ov!==s);const a=acts(ch[s],s,s===ch.length-1);ac.innerHTML=a;ac.hidden=!a;
    ly.forEach(e=>{const j=+e.dataset.i;if(j!==s)vis[j].out[1](e,j<s?1:0,ov.find(o=>+o.dataset.ov===j),false)})}
   const tilt=(q*2-1).toFixed(3);movers[v.dev].forEach(e=>e.style.setProperty('--t',tilt));v.out[1](ly.find(e=>+e.dataset.i===s),q,ov.find(e=>+e.dataset.ov===s),true);
   nt.forEach(e=>e.classList.toggle('on',+e.dataset.note===s&&q>.42&&!(s===ch.length-1&&acts(ch[s],s,true)&&q>.8)));
   return[s,q]}}}};

/* ---------- canvas helpers: phones and the map ---------- */
const canvas=(cv,draw)=>{const cx=cv.getContext('2d');const size=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;cx.setTransform(d,0,0,d,0,0)};size();return{cx,size}};
const paths=(set)=>{const a=new Path2D,b=new Path2D;for(const[iso,d]of MAP.land)(set.has(iso)?a:b).addPath(new Path2D(d));return[a,b]};

/* ---------- the contributors page ---------- */
/* The page never moves. The box sits on the name as printed (x 523 to 666, y 1355 to 1374 in the 720 px wide picture), and the big label grows out of that spot. */
const credit=(phone,nm)=>{const con=$('.con',phone),g=$('.glass',phone);let dx=0,dy=0,k=.4;return{
 meas(){const u=g.offsetWidth/720,box=$('s',con),px=7,py=6,l=523*u-px,t=1355*u-py,w=143*u+2*px,h=19*u+2*py;Object.assign(box.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});con.style.setProperty('--a',t+'px');con.style.setProperty('--b',g.offsetHeight-t-h+'px');
  nm.style.transform='none';const a=g.getBoundingClientRect(),b=nm.getBoundingClientRect(),f=a.width/g.offsetWidth;dx=a.left+(l+w/2)*f-b.left-b.width/2;dy=a.top+(t+h/2)*f-b.top-b.height/2;k=w*f/b.width},
 run(hit,z,o){con.style.setProperty('--hit',hit);nm.style.opacity=o;nm.style.transform=`translate(${mix(dx,0,z)}px,${mix(dy,0,z)}px) scale(${mix(k,1,z)})`}}};

/* ---------- home ---------- */
/* 28 screens dealt over 200 phones: the least used goes next, never close to itself, nor beside another screen of the same product. */
const KIN='aslcpasifnsblpstacslbfpxnsbp',DEAL=(()=>{const g=[],use=Array(28).fill(0);for(let i=0;i<200;i++){const x=i%20,y=i/20|0;let best=0,low=1e9;for(let k=0;k<28;k++){let v=use[k]*4+(k*37+i*61)%17/4;for(let q=Math.max(0,i-84);q<i;q++){const dx=Math.abs(q%20-x),dy=y-(q/20|0);if(g[q]===k&&dx<5&&dy<4)v+=60;else if(KIN[g[q]]===KIN[k]&&dx+dy<2)v+=30}if(v<low){low=v;best=k}}g.push(best);use[best]++}return g})();
/* The five lit phones on the Always-on wall, each at its own point in a delivery. Numbers are cells in states.webp: Swiggy 2 preparing, 7 partner assigned, 4 out for delivery, 8 at your doorstep. Zomato 0 preparing, 3 on the way, 5 delivered. */
const AO=[[2,7,4,8],[0,0,3,5],[2,2,7,4],[0,0,0,3],[2,2,2,7]];
const HERO=`<section class="scene" id="hero" style="height:760svh"><div class="stage"><canvas id="cam" aria-hidden="true"></canvas><div class="pad"><div class="words">
<div class="w on"><h1><span class="huge">200M+</span>${split('people reached by products I shipped.')}</h1><p>I’m Kireeti Varma, a product leader. Each phone here is a million users.</p></div>
<div class="w"><h2>${split(`Into the hands of users across North America, Europe, India and South East Asia.`)}</h2><p>Features built locally with services you use.</p>${logos(['oneplus','oppo','spotify','google','netflix','uber','snapchat','zomato','swiggy','blinkit','grab'])}<small>A dot is a million people, spread evenly, not by market.</small></div>
<div class="w"><h2>${split(`Every OnePlus device shipped with <em>my name</em> on it.`)}</h2><p>I was in the OxygenOS beta group before I joined OnePlus. The phone’s own contributors page credits me. <a href="https://x.com/kireetivarma/status/1303034215785619456" target="_blank" rel="noopener">My post from 2020</a></p>${logos(['oneplus'])}</div>
<div class="w"><h2>${split(`<em>6 in 10</em> users had my feature on a locked screen.`)}</h2><p>Food tracking on the Always-on Display, among OnePlus monthly users at launch.*</p><small>Music shares the same screen.</small>${logos(['zomato','swiggy','spotify'])}</div></div>
<div class="view"><div class="phone" id="hp"><div class="glass"><div class="ly on"><img class="full on" src="${img('aod-am')}" alt="A phone’s Always-on Display at 07:45"></div><div class="ly con"><img src="${img('contrib')}" alt="OxygenOS contributors page. @kireetivarma is highlighted"><i style="top:0;height:var(--a)"></i><i style="bottom:0;height:var(--b)"></i><s></s></div><div class="ly"><img class="full on" src="${img('aod-music')}" alt="Order arriving in 2 minutes on a locked phone"></div></div></div><img class="spc nm" src="${img('name')}" alt="@kireetivarma"></div></div>
<div class="acts" id="hint"><span class="say">Scroll, or tap the arrow</span></div></div></section>`;
const heroMount=el=>{
 const cv=$('#cam'),{cx,size}=canvas(cv),hp=$('#hp'),view=$('.view',el),ws=$$('.w',el),ly=$$('.ly',hp),hint=$('#hint'),name=credit(hp,$('.nm',el));
 const[A,B]=paths(new Set(MAP.reach)),[A2]=paths(new Set(MAP.more)),lit=new Set(['8,4','9,4','11,4','12,4','8,5']);
 let scr=null,sts=null;const bake=(n,cols,rows,w,h)=>new Promise(ok=>{const im=new Image;im.onload=()=>{const out=[];for(let z=1;z<=8;z*=2){const c=document.createElement('canvas');c.width=cols*rows*Math.ceil(w/z);c.height=Math.ceil(h/z);const g=c.getContext('2d'),W=Math.ceil(w/z),H=c.height,b=W*.03;g.imageSmoothingQuality='high';for(let i=0;i<cols*rows;i++){const x=i*W;g.save();g.fillStyle='#8d939e';g.beginPath();g.roundRect(x+.5,.5,W-1,H-1,W*.155);g.fill();g.fillStyle='#000';g.beginPath();g.roundRect(x+b*.5,b*.5,W-b,H-b,W*.145);g.fill();g.beginPath();g.roundRect(x+b,b,W-2*b,H-2*b,W*.125);g.clip();g.drawImage(im,(i%cols)*w,(i/cols|0)*h,w,h,x+b,b,W-2*b,H-2*b);g.restore()}out.push({c,W,H})}ok(out)};im.onerror=()=>ok(null);im.src=img(n)});
 const cell=(set,i,x,y,w,h)=>{const d=Math.min(devicePixelRatio||1,2),m=set.findLast(m=>m.W>=w*d*.9)||set[0];cx.drawImage(m.c,i*m.W,0,m.W,m.H,x-w/2,y-h/2,w,h)};
 Promise.all([bake('screens',7,4,216,470),bake('states',9,1,300,660)]).then(([a,b])=>{scr=a;sts=b;last=[];wake()});
 /* cs, cy: on a short screen the contributors phone is a little smaller, so the name near its foot stays in view */
 let W,Hh,pw,ph,ox,oy,vw,vh,lim,cs=1,cy=0;const meas=()=>{size();W=cv.clientWidth;Hh=cv.clientHeight;const s=cv.getBoundingClientRect(),r=view.getBoundingClientRect();hp.style.transform='none';const h=hp.getBoundingClientRect();pw=hp.offsetWidth;ph=hp.offsetHeight;ox=h.left-s.left+pw/2;oy=h.top-s.top+ph/2;vw=r.width;vh=r.height;lim=narrow()?r.top-s.top:r.left-s.left;cs=fit(oy-ph/2,ph,s.top);cy=(cs-1)*ph/2;hp.style.transform=`translate(0,${cy}px) scale(${cs})`;name.meas()};
 const fit=(top,h,o)=>clamp(($('.pad',el).getBoundingClientRect().bottom-o-top-6)/h,.78,1);
 meas();
 const run=p=>{if(calm)p=p<.26?.24:p<.5?.48:p<.79?.785:1;
  const cy0=Math.min(oy,Hh*.62),out=ease(seg(p,.03,.19)),m=ease(seg(p,.27,.42)),ten=ease(seg(p,.8,.9));
  const cw=pw*1.3,ch=ph*1.12,far=Math.min(vw/(20*cw),vh/(10*ch))*.94,tz=Math.min(vw/(5.2*cw),vh/(2.2*ch));
  const ms=Math.min(vw*(narrow()?1.06:1.3)/1000,vh/330);
  const mx=x=>ox+(x-560)*ms,my=y=>cy0+(y-190)*ms;
  cx.clearRect(0,0,W,Hh);
  const gone=seg(p,.55,.64),showMap=m*(1-gone);
  if(showMap>.01){cx.save();cx.globalAlpha=showMap;cx.setTransform(cx.getTransform().multiply(new DOMMatrix([ms,0,0,ms,mx(0),my(0)])));cx.fillStyle=K().world;cx.fill(B);cx.fillStyle=K().reach;cx.fill(A);cx.globalAlpha=showMap*.5;cx.fill(A2);cx.globalAlpha=showMap;cx.lineWidth=.5;cx.strokeStyle=K().line;cx.stroke(A);cx.restore()}
  const cam=Math.exp(mix(0,Math.log(far),out)),fx=mix(10,9.5,out),fy=mix(4,4.5,out),oY=mix(oy,cy0,out);
  if(p<.64)for(let i=0;i<200;i++){const c=i%20,r=i/20|0,gx=ox+(c-fx)*cw*cam,gy=oY+(r-fy)*ch*cam,near=Math.hypot(c-10,(r-4)*1.6)/12,main=c===10&&r===4;
   if(main&&cam>.2)continue;const k=ease(clamp(m*1.5-near*.45)),pt=MAP.pts[i],tx=mx(pt[0]),ty=my(pt[1]),x=mix(gx,tx,k),y=mix(gy,ty,k)-Math.sin(k*Math.PI)*vh*.12,w=mix(pw*cam,3.3,k),h=mix(ph*cam,w,k);
   if(x<-w||x>W+w||y<-h||y>Hh+h)continue;const li=seg(out,.3+near*.45,.5+near*.5),fade=1-gone;if(k<.6&&scr){const edge=narrow()?y+h*.1:x-w*.1;cx.globalAlpha=fade*Math.min(mix(narrow()?.16:.12,1,li),mix(.1,1,Math.max(seg(edge,lim,lim+60),seg(out,.93,1))));cell(scr,DEAL[i],x,y,w,h)}const wh=scr?seg(k,.3,.58):seg(k,0,.1);if(wh>0){cx.globalAlpha=fade*wh;cx.beginPath();cx.roundRect(x-w/2,y-h/2,w,h,mix(w*.15,w/2,k));cx.fillStyle=K().dot;cx.fill()}}
  if(ten>0){const z=Math.exp(mix(Math.log(cs),Math.log(tz),ten)),Fy=mix(4,4.5,ten),oy2=mix(oy+cy,cy0,ten);const go=seg(p,.89,.985)*3.3;let li=0;for(let r=4;r<6;r++)for(let c=8;c<13;c++){const me=c===10&&r===4,on=lit.has(c+','+r);if(me)continue;const n=on?li++:0;const x=ox+(c-10)*cw*z,y=oy2+(r-Fy)*ch*z,w=pw*z,h=ph*z;if(!sts)continue;if(!on){cx.globalAlpha=ten*.32;cell(sts,6,x,y,w,h);continue}const turn=clamp(go-n*.05,0,3),a=AO[n][turn|0],b=AO[n][Math.min(3,(turn|0)+1)],f=a===b?0:seg(turn%1,.6,1);cx.globalAlpha=ten;cell(sts,f<.5?a:b,x,y,w,h);if(f>0&&f<1){cx.globalAlpha=ten*(1-Math.abs(f*2-1));cx.fillStyle='#000';cx.beginPath();cx.roundRect(x-w*.47,y-h/2+w*.03,w*.94,h-w*.06,w*.125);cx.fill()}cx.globalAlpha=ten*seg(ten,.7,1);cx.lineWidth=Math.max(2,w*.02);cx.strokeStyle=K().txt;cx.beginPath();cx.roundRect(x-w/2-2,y-h/2-2,w+4,h+4,w*.165);cx.stroke()}}
  let s=cam,x=(10-fx)*cw*cam,y=oY-oy+(4-fy)*ch*cam;if(p>.4){const up=ease(seg(p,.53,.67));s=cs;x=0;y=mix(Hh-oy+ph*.5,cy,up)}if(ten>0){s=Math.exp(mix(Math.log(cs),Math.log(tz),ten));x=0;y=mix(cy,cy0-oy-.5*ch*tz,ten)}
  hp.style.transform=`translate(${x}px,${y}px) scale(${s})`;hp.classList.toggle('lit',ten>.7);hp.style.opacity=(p<.4?cam>.2:p>.53)?1:0;
  pick(ws,p<.29?0:p<.56?1:p<.8?2:3);pick(ly,p<.4?0:p<.81?1:2);
  name.run(seg(p,.685,.72),ease(seg(p,.725,.78)),seg(p,.72,.728)*(1-seg(p,.795,.81)));
  hint.style.opacity=p<.02?1:0};
 run.meas=meas;return run};

/* ---------- the last screen: a chat that leads to a call or an email ---------- */
const MAIL=data.email,ARROW='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
const FOLLOW=data.follow;
/* name, viewBox, brand colour (none: takes the text colour), mark */
const NET={x:['X','0 0 24 24','','M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z'],linkedin:['LinkedIn','0 0 256 256','#0A66C2','M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453'],producthunt:['Product Hunt','0 0 24 24','#DA552F','M13.604 8.4h-3.405V12h3.405c.995 0 1.801-.806 1.801-1.801 0-.993-.805-1.799-1.801-1.799zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.804c2.319 0 4.2 1.88 4.2 4.199 0 2.321-1.881 4.201-4.201 4.201z'],oneplus:['OnePlus Community',BR.oneplus.v,BR.oneplus.h,BR.oneplus.d]};
const CHIPS=['A new product from zero','A feature people ignore','A partner integration','A full-time role'];
const END=(id,q,next,below)=>`<section class="scene" id="end"><div class="stage"><div class="last"><div class="chat" id="chat"><div class="room"><header><i>kv</i><div><b>Kireeti Varma</b><small>Product leader<span>, Calgary</span></small></div><a class="btn go" href="${book(id+'-end')}" target="_blank" rel="noopener" aria-label="Book a call">Book<span>&nbsp;a call</span></a><a class="ml" href="mailto:${MAIL}" aria-label="Email ${MAIL}"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg></a></header>
<div class="log" id="log" role="log" aria-label="Chat"></div>
<form id="say"><label class="sr" for="msg">Your message</label><textarea id="msg" rows="1" maxlength="600" placeholder="Type what you want to build"></textarea><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form></div>
<div class="sleep"><img src="${img('aod-pm')}" alt=""></div></div><div class="fol">${FOLLOW.map(([who,l])=>`<div role="group" aria-label="Follow ${who}"><b>Follow ${who}</b><p>${l.map(([k,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${who==='me'?'Kireeti Varma':who} on ${NET[k][0]}"><svg viewBox="${NET[k][1]}" aria-hidden="true"${NET[k][2]?` style="fill:${NET[k][2]}"`:''}><path d="${NET[k][3]}"/></svg></a>`).join('')}</p></div>`).join('')}</div></div><button type="button" class="below" data-next>${ARROW}${below}</button></div></section>`;
const chatMount=(el,id,q,next)=>{
 const box=$('#chat'),log=$('#log'),form=$('#say'),ta=$('#msg'),sleep=$('.sleep',el),below=$('.below',el),fol=$('.fol',el);let began=false,step=0,idea='',alive=true;
 const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms)),down=()=>log.scrollTo({top:log.scrollHeight,behavior:calm?'instant':'smooth'});
 const add=(cls,fill)=>{const d=document.createElement('div');d.className='m '+cls;fill(d);log.append(d);down();return d};
 const you=t=>add('you',d=>d.textContent=t);
 const me=async(fill,ms=750)=>{const t=add('me dotsy',d=>d.innerHTML='<i></i><i></i><i></i>');await wait(ms);t.remove();if(alive)return add('me',fill)};
 const chips=l=>add('chips2',d=>l.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>send(t);d.append(b)}));
 const begin=async()=>{began=true;await me(d=>d.textContent='Hey, Kireeti here.',500);(await me(d=>d.textContent=q,900))?.classList.add('ask');if(next)add('me card',d=>d.innerHTML=`<a href="/work/${next}/"><img src="${img(S[next].thumb)}" alt=""><span><small>Or view the next one</small>${S[next].name}</span></a>`);chips(CHIPS)};
 const finish=async name=>{hit('chat_finish',{gave_name:!!name});const n=name?`&name=${encodeURIComponent(name)}`:'',link=`${book(id+'-chat')}${n}&a1=${encodeURIComponent(idea)}`,body=idea+(name?`\n\n${name}`:'');
  await me(d=>d.textContent=`${name?`Thanks, ${name}. `:''}Pick a time and we’ll start with this. 25 minutes, no deck needed.`,900);
  add('me cta',d=>{d.innerHTML=`<a class="btn go" target="_blank" rel="noopener">Book a call</a><a class="btn">Email it instead</a><button type="button" class="btn">Copy my message</button><small>${MAIL} · These replies are automatic. Nothing is sent until you book or email.</small>`;const[a,b]=$$('a',d);a.href=link;b.href=`mailto:${MAIL}?subject=${encodeURIComponent('What we should build')}&body=${encodeURIComponent(body)}`;const c=$('button',d);c.onclick=()=>hit('chat_copy')||navigator.clipboard.writeText(body).then(()=>c.textContent='Copied',()=>c.textContent='Press and hold your message to copy')})};
 const send=async t=>{t=t.trim();if(!t||step>2)return;$$('.chips2',log).forEach(e=>e.remove());you(t);ta.value='';ta.style.height='';
  if(step===0){step=1;idea=t;hit('chat_start',CHIPS.includes(t)?{how:'choice',choice:t}:{how:'typed'});await me(d=>d.textContent='I like it. Who am I talking to?');ta.placeholder='Your name';ta.autocomplete='name';const c=chips([]);const b=document.createElement('button');b.type='button';b.textContent='Skip';b.onclick=()=>{c.remove();step=2;ta.placeholder='Add anything else';finish('')};c.append(b);down()}
  else if(step===1){step=2;ta.placeholder='Add anything else';finish(t.slice(0,60))}
  else{idea+='\n'+t;$$('.cta',log).forEach(e=>e.remove());finish('')}};
 form.onsubmit=e=>{e.preventDefault();send(ta.value)};ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(ta.value)}};ta.oninput=()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'};
 const run=p=>{const k=ease(seg(p,.02,.3)),out=seg(p,.68,.99);box.style.transform=`translateY(${(1-k)*3-out*8}%) scale(${mix(.6,1,k)-out*.06})`;sleep.style.opacity=1-seg(p,.2,.32);sleep.style.visibility=p>.32?'hidden':'visible';box.inert=fol.inert=p<.3||p>.8;fol.style.opacity=seg(p,.24,.34)*(1-seg(p,.72,.86));fol.style.transform=`translateY(${(1-ease(seg(p,.24,.38)))*28}px)`;below.style.opacity=seg(p,.34,.42)*(1-seg(p,.66,.74));below.style.pointerEvents=p>.36&&p<.7?'auto':'none';if(p>.2&&!began)begin();
  page.style.transform=`translateY(${(1-ease(out))*100}%)`;page.style.borderRadius=(1-out)*36+'px';if(p>.992&&!calm||p>=.999)enterSite()};
 run.end=()=>alive=false;return run};
const endStops=[{p:.46,from:.002,ms:1900},{p:1,ms:1500}];

/* ---------- views ---------- */
const nextOf=id=>ORDER[(ORDER.indexOf(id)+1)%ORDER.length];
const views={
 home(){
  const mk=ids=>ids.map(id=>({...S[id].home,id,home:1,bg:S[id].bg,res:S[id].res,os:S[id].os,s:S[id].home.s}));
  const acts=c=>c.id?`<a class="btn" href="/work/${c.id}/">${c.link}</a><a class="btn go" href="${book(c.id)}" target="_blank" rel="noopener">Book a call</a>`:'';
  const ch=mk(DAY);ch.push({home:1,bg:'#eef0f4',u:150,n:'Teams',h:'Worked with product teams globally.',p:'To build software integrations as features that had purpose beyond a brand partnership.',s:FREE('teams',TEAMS)},{home:1,bg:'#f7f2e7',u:210,n:'In the press',h:'The press wrote about it. So did <em>Google.</em>',p:'Tap any publisher to read its story.',s:FREE('press',[...FEATURED.map(k=>PRESS.find(a=>a.id===k)),...PRESS.filter(a=>!FEATURED.includes(a.id))],FEATURED.length)},{home:1,bg:'#c8030f',u:230,n:'Impact',h:'Impact you can <em>picture.</em>',p:'The numbers behind the work, in everyday terms.',note:`* Directional. Population: UN, 2026.${HERE&&!HERE.fx?'':' Exchange rates: December 2026.'}`,s:FREE('stats',STATS)});
  const d=stage('day',ch,{acts});
  app.innerHTML=HERO+d.html+END('home','What should we build tomorrow?','','Or scroll to the full site');
  const day=d.mount($('#day'));let ds=[0,0];
  scenes=[[$('#hero'),heroMount($('#hero')),[{p:.215,ms:2800},{p:.475,ms:2600},{p:.785,ms:4200},{p:.985,ms:2200}]],[$('#day'),p=>{ds=day(p)},d.stops],[$('#end'),chatMount($('#end'),'home','What should we build tomorrow?',''),endStops]];
  status=mid=>mid('#day')?(ch[ds[0]].id?TITLE[ch[ds[0]].id]||S[ch[ds[0]].id].name:ch[ds[0]].n):mid('#end')?'Let’s talk':['The reach','The map','Contributor','Always-on Display'][now[0]<.29?0:now[0]<.56?1:now[0]<.8?2:3]},
 about(){
  app.innerHTML=`<section class="scene" id="life" style="height:${LIFE.length*110+100}svh"><div class="stage"><canvas id="cam"></canvas><div class="pad"><div class="words">${LIFE.map((c,i)=>`<div class="w${i?'':' on'}"><h2${c.quote?' style="font:400 clamp(26px,3.6vw,46px)/1.15 Instrument Serif,serif;letter-spacing:-.01em"':''}>${split(c.h)}</h2><p>${c.p}</p>${logos(c.lg)}</div>`).join('')}</div><div class="view">${[['beta',BETA],['teach',TEACH]].map(([k,l])=>`<div class="beta" id="${k}">${l.map((b,i)=>`<a href="${b.u}" target="_blank" rel="noopener" style="--i:${i}">${logo(b.k)}<span>${b.d}</span><u>${b.l}</u></a>`).join('')}</div>`).join('')}<div class="post" id="hired"><header><i>M</i><div><b>${HIRED.by}</b><small>${HIRED.as}</small></div>${mark1('oneplus')}</header><p><b>Kireeti Varma</b> <q>${HIRED.q}</q></p><small>OnePlus Community, ${HIRED.d}</small><a href="${HIRED.u}" target="_blank" rel="noopener">Read the post</a></div><div class="award" id="award"><div class="medal">${mark1('oneplus')}<i>OnePlus India</i><span>Employee of the Year</span><b>2021</b></div><ul>${WINS.map(([n,l],i)=>`<li style="--i:${i}"><b>${n}</b>${l}</li>`).join('')}</ul></div><div class="phone" id="lp" style="opacity:0"><div class="glass"><div class="ly on con"><img src="${img('contrib')}" alt="OxygenOS contributors page. @kireetivarma is highlighted"><i style="top:0;height:var(--a)"></i><i style="bottom:0;height:var(--b)"></i><s></s></div></div></div><img class="spc nm" src="${img('name')}" alt="@kireetivarma"></div></div>${LIFE.map((c,i)=>c.fact?`<div class="note" data-note="${i}">${c.fact}</div>`:'').join('')}</div></section>`+END('about','What should we build together?','oneplus-shelf','Or scroll to the full About page');
  const el=$('#life');let s=0;const run=lifeMount(el,v=>s=v);
  scenes=[[el,run,LIFE.map((c,i)=>({p:(i+.86)/LIFE.length,from:i/LIFE.length+.001,ms:c.path||c.phone?3600:2800}))],[$('#end'),chatMount($('#end'),'about','What should we build together?','oneplus-shelf'),endStops]];
  status=mid=>mid('#life')?LIFE[s].n:'Let’s talk'},
 work(id){const s=S[id],nx=nextOf(id),ch=s.ch.map((c,i)=>i?c:{...c,os:s.os}),st=stage('proj',ch,{glow:lum(s.bg)>.2?`color-mix(in srgb,${s.bg} 28%,#0000)`:s.bg,acts:(c,i,last)=>last?`${c.more?`<a class="btn" href="${c.more[1]}" target="_blank" rel="noopener">${c.more[0]}</a>`:`<button class="btn" type="button" data-read>Read the case study</button>`}<a class="btn go" href="${book(id)}" target="_blank" rel="noopener">Book a call</a>`:''});
  app.innerHTML=st.html+END(id,s.cta,nx,'Or scroll to the full case study');
  const run=st.mount($('#proj'));let ps=[0,0];scenes=[[$('#proj'),p=>{ps=run(p)},st.stops],[$('#end'),chatMount($('#end'),id,s.cta,nx),endStops]];status=mid=>mid('#proj')?ch[ps[0]].n:'Let’s talk'}
};
const lifeMount=(el,tell)=>{
 const cv=$('#cam'),{cx,size}=canvas(cv),view=$('.view',el),ws=$$('.w',el),nt=$$('.note',el),bt=['beta','teach','award','hired'].map(k=>$('#'+k)),lp=$('#lp'),name=credit(lp,$('.nm',el)),C=MAP.cities;
 const cam=LIFE.map(c=>typeof c.at[0]==='string'?[C[c.at[0]][1],C[c.at[0]][2],c.at[2]]:c.at),[more]=paths(new Set(MAP.more)),sets=LIFE.map(c=>paths(new Set(c.all||c.r==='reach'?MAP.reach:c.r||['IN'])));
 let W,H,ox,oy,ms,cs=1;const meas=()=>{size();W=cv.clientWidth;H=cv.clientHeight;const s=cv.getBoundingClientRect(),r=view.getBoundingClientRect();ox=r.left-s.left+r.width/2;oy=r.top-s.top+r.height*.44;ms=Math.min(r.width*(narrow()?1.05:1.35)/1000,r.height/330);{const a=$('.pad',el).getBoundingClientRect().bottom;lp.style.transformOrigin='50% 0';lp.style.transition='none';lp.style.scale=1;const l=lp.getBoundingClientRect();cs=clamp((a-l.top-6)/l.height,.78,1);lp.style.scale=cs}name.meas()};meas();
 const run=p=>{const t=Math.min(LIFE.length-.001,p*LIFE.length),s=t|0,q=t-s,c=LIFE[s],a=cam[Math.max(0,s-1)],b=cam[s],k=s?ease(seg(q,0,.42)):1;tell(s);
  const z=Math.exp(mix(Math.log(a[2]),Math.log(b[2]),k))*(s&&Math.abs(a[0]-b[0])>150?1-.45*Math.sin(k*Math.PI):1),x0=mix(a[0],b[0],k),y0=mix(a[1],b[1],k),sc=ms*z,X=x=>ox+(x-x0)*sc,Y=y=>oy+(y-y0)*sc;
  pick(ws,s);nt.forEach(e=>e.classList.toggle('on',+e.dataset.note===s&&q>.5));cx.clearRect(0,0,W,H);const dim=c.beta||c.panel||c.phone?.3:c.quote?.35:1;
  cx.save();cx.globalAlpha=dim;cx.setTransform(cx.getTransform().multiply(new DOMMatrix([sc,0,0,sc,X(0),Y(0)])));cx.fillStyle=K().land;cx.fill(sets[s][1]);cx.fillStyle=K().here;cx.fill(sets[s][0]);cx.globalAlpha=dim*seg(q,.2,.5);cx.fillStyle=K().red;cx.fill(sets[s][0]);if(c.all){cx.globalAlpha*=.3;cx.fill(more)}cx.globalAlpha=dim;cx.lineWidth=.4/z;cx.strokeStyle=K().edge;cx.stroke(sets[s][0]);cx.restore();
  if(c.all){const n=seg(q,.05,.7)*200|0;cx.fillStyle=K().dot;for(let i=0;i<n;i++){const[u,v]=MAP.pts[i*7%200];cx.beginPath();cx.arc(X(u),Y(v),1.7,0,7);cx.fill()}}
  if(c.c){const hub=C[c.from||c.hub];c.c.forEach((n,i)=>{const[nm,u,v]=C[n],g=c.path?(i?ease(seg(q,.2+i*.2,.38+i*.2)):seg(q,.2,.28)):ease(seg(q,.3+i*.03,.55+i*.03));if(g<=0)return;const src=c.path&&i?C[c.c[i-1]]:c.path?C[n]:hub,hx=X(src[1]),hy=Y(src[2]),x=X(u),y=Y(v),far=Math.hypot(x-hx,y-hy);
   if(far>4){const mx=(hx+x)/2,my=(hy+y)/2-far*.28;cx.beginPath();cx.moveTo(hx,hy);for(let j=1;j<=24;j++){const e=j/24*g;cx.lineTo((1-e)**2*hx+2*(1-e)*e*mx+e*e*x,(1-e)**2*hy+2*(1-e)*e*my+e*e*y)}cx.strokeStyle=c.path?K().route:K().soft;cx.lineWidth=c.path?2.6:1.4;cx.stroke();}
   if(g>.85){const main=n===c.hub;cx.beginPath();cx.arc(x,y,main?6:4,0,7);cx.fillStyle=main?'#f50514':K().txt;cx.fill();if(main){cx.beginPath();cx.arc(x,y,11,0,7);cx.strokeStyle='#f5051488';cx.lineWidth=2;cx.stroke()}
    cx.font='600 13px "Space Grotesk Variable",sans-serif';const w=cx.measureText(nm).width,up=['noida','bangkok','stockholm','seattle','mumbai','hyderabad'].includes(n);if(!(W<700&&n==='bangkok')&&!(c.c.length>8&&(W<700?['gurgaon','noida','bangalore','bangkok','jakarta','stockholm','seattle']:['gurgaon','bangalore','bangkok','jakarta']).includes(n))){const tx=c.path?(n==='bangalore'?x-w-16:x+14):clamp(x-w/2,8,W-w-8),ty=c.path?y+5:up?y-12:y+20;cx.lineWidth=4;cx.strokeStyle=K().halo;cx.strokeText(nm,tx,ty);cx.fillStyle=K().txt;cx.fillText(nm,tx,ty)}}})}
  bt.forEach(e=>e.classList.toggle('on',(c.beta?'beta':c.panel)===e.id&&q>.16));const o=c.phone?ease(seg(q,.1,.28))*(1-seg(q,.94,1)):0;lp.style.opacity=o;lp.style.scale=(.7+.3*o)*cs;name.run(c.phone?seg(q,.36,.48):0,ease(seg(q,.5,.7)),c.phone?seg(q,.48,.51)*(1-seg(q,.94,1)):0)};
 run.meas=meas;return run};

/* ---------- engine: the scroll is never held; only the picture eases toward it ---------- */
let now=[],last=[],live=false,view='';
const nextB=$('#next'),ring=$('#next circle:last-of-type');
/* On phones a stage is taller than the window, so it still fills the screen when the browser's toolbar shrinks. Progress is measured against the stage, which never changes size mid-scroll. */
const tall=el=>el.firstElementChild.offsetHeight;
const frame=()=>{let moving=false;const vh=innerHeight;scenes.forEach(([el,run],i)=>{const r=el.getBoundingClientRect(),goal=clamp(-r.top/(r.height-tall(el))),near=r.top<vh*1.1&&r.bottom>-vh*.1;now[i]=calm||last[i]===undefined?goal:now[i]+(goal-now[i])*.2;if(Math.abs(goal-now[i])>.0002){if(near)moving=true;else now[i]=goal}else now[i]=goal;if(now[i]!==last[i]&&(near||last[i]===undefined)){last[i]=now[i];run(now[i])}});
 if(!scenes.length){live=false;return}
 const mid=s=>{const e=$(s);if(!e)return false;const r=e.getBoundingClientRect();return r.top<=vh*.5&&r.bottom>vh*.5};{const n=status(mid);text($('#where'),n);reached(n)};const pr=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-vh));ring.style.strokeDashoffset=(1-pr)*151;nextB.classList.toggle('gone',mid('#end'));tint(scenes.map(s=>s[0]).find(e=>{const r=e.getBoundingClientRect();return r.top<=vh*.5&&r.bottom>vh*.5}));
 $$('video').forEach(v=>{const r=v.getBoundingClientRect();if((r.bottom<0||r.top>vh)&&!v.paused)v.pause()});
 if(moving)requestAnimationFrame(frame);else live=false};
/* The browser colours its own bars from the page behind them, so the page takes the colour of the screen being shown. */
const bar=document.querySelector('meta[name=theme-color]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'theme-color'}));let tinted='';
const tint=el=>{const c=el?el.firstElementChild.style.getPropertyValue('--bg')||(isLight()?'#f6f7f9':'#050608'):'';if(c===tinted)return;tinted=c;doc.style.backgroundColor=document.body.style.backgroundColor=c;bar.content=c||(isLight()?'#f6f7f9':'#0d0f14')};
const wake=()=>{if(!live){live=true;requestAnimationFrame(frame)}};
addEventListener('scroll',wake,{passive:true});let rz,rw=innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth===rw&&root.activeElement?.id==='msg')return;rw=innerWidth;scenes.forEach(s=>s[1].meas&&s[1].meas());last=[];wake()},120)});

/* next screen: glide to the following stop slowly enough for its animation to play. Any touch, wheel or key takes over. */
function halt(){if(glide){cancelAnimationFrame(glide);glide=0;nextB.classList.remove('run')}}
const jump=y=>scrollTo({top:y,behavior:'instant'});
const spots=()=>scenes.flatMap(([el,,st])=>{const t=el.offsetTop,h=el.offsetHeight-tall(el);return st.map(s=>({y:t+h*s.p,from:s.from==null?null:t+h*s.from,ms:s.ms}))});
let target=null;
const step=dir=>{const l=spots(),y0=scrollY;let fast=false,s;
 if(glide&&target&&dir>0){s=target;fast=true}else s=dir>0?l.find(s=>s.y>y0+innerHeight*.12):l.filter(s=>s.y<y0-innerHeight*.12).pop();
 halt();if(!s){if(dir<0)jump(0);return}if(calm){jump(s.y);return}target=s;
 const lead=!fast&&dir>0&&s.from!=null&&s.from>y0?s.from:y0,d1=lead>y0?380:0,d2=fast?450:dir<0?900:s.ms*clamp((s.y-lead)/(innerHeight*.9),.35,1),t0=performance.now();nextB.classList.add('run');
 const go=t=>{const e=t-t0;if(e<d1)jump(mix(y0,lead,1-(1-e/d1)**2));else{const k=clamp((e-d1)/d2);jump(mix(lead,s.y,-(Math.cos(Math.PI*k)-1)/2*.55+k*.45));if(k>=1){glide=0;nextB.classList.remove('run');return}}glide=requestAnimationFrame(go)};glide=requestAnimationFrame(go)};
nextB.onclick=()=>step(1);
for(const ev of['wheel','touchmove'])addEventListener(ev,halt,{passive:true});
for(const ev of['touchstart','pointerdown'])addEventListener(ev,e=>{if(!e.composedPath()[0].closest?.('#next,[data-next]'))halt()},{passive:true});
addEventListener('keydown',e=>{const el=e.composedPath()[0];if(el.closest?.('input,textarea')||host.dataset.mode==='read')return;if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key!=='Enter'&&e.key!==' '||!el.closest?.('#next'))halt()});

/* Read is the page itself. It waits below the screen while a story plays, slides up at the end, then takes over. */
const store={get(){try{return localStorage.getItem('kv-mode')}catch{return null}},set(v){try{localStorage.setItem('kv-mode',v)}catch{}}};
let arrived=false;
const mark=m=>{host.dataset.mode=doc.dataset.view=m;page.inert=m==='story';history.scrollRestoration=m==='story'?'manual':'auto';$('#m-story').setAttribute('aria-pressed',m==='story');$('#m-read').setAttribute('aria-pressed',m==='read')};
const clear=()=>{halt();scenes.forEach(s=>s[1].end&&s[1].end());scenes=[];now=[];last=[];repaint.length=0;app.innerHTML='';tint()};
const enterSite=()=>{if(host.dataset.mode==='read')return;arrived=true;clear();mark('read');page.style.cssText='';jump(0)};
const read=place=>{clear();mark('read');page.style.cssText='';jump(place*(doc.scrollHeight-innerHeight))};
const story=at=>{clear();mark('story');page.style.transform='translateY(100%)';status=()=>'';id==='home'||id==='about'?views[id]():views.work(id);if(at==='end'){const s=spots();jump(s[s.length-2].y)}else jump(0);live=false;wake()};
const swap=f=>{if(document.startViewTransition&&!calm&&!document.hidden){const t=document.startViewTransition(f);t.ready.catch(()=>{});t.finished.catch(()=>{})}else f()};
const setMode=(m,top)=>{if(host.dataset.mode===m)return;const y=scrollY/Math.max(1,doc.scrollHeight-innerHeight),back=arrived?'end':0;arrived=false;store.set(m);if(window.gtag)window.gtag('event','view_mode',{mode:m==='story'?'view':'read',page_path:location.pathname});swap(()=>m==='read'?read(!top&&y>.04?y*.9:0):story(back))};
$('#m-story').onclick=()=>setMode('story');$('#m-read').onclick=()=>setMode('read');
const menu=$('#menu');menu.innerHTML=`<div class="main"><a href="/">Home</a><a href="/about/">About</a><a href="${book('menu')}" target="_blank" rel="noopener">Book a call</a></div><div class="all">${ORDER.map(i=>`<a href="/work/${i}/">${S[i].name}</a>`).join('')}<a href="/posts/">Writing</a></div><div class="theme" role="group" aria-label="Theme"><span>Theme</span><button type="button" data-t="">System</button><button type="button" data-t="light">Light</button><button type="button" data-t="dark">Dark</button></div>`;
const pref={get(){try{return localStorage.getItem('kvTheme')||''}catch{return''}},set(v){try{v?localStorage.setItem('kvTheme',v):localStorage.removeItem('kvTheme')}catch{}}},sys=matchMedia('(prefers-color-scheme: light)');
const dress=()=>{host.dataset.look=isLight()?'light':'dark';$$('.theme button',menu).forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===pref.get()));repaint.forEach(f=>f());last=[];wake()};
const useSystem=()=>{if(!pref.get())doc.dataset.theme=sys.matches?'light':'dark'};
sys.addEventListener('change',useSystem);new MutationObserver(dress).observe(doc,{attributes:true,attributeFilter:['data-theme']});dress();
menu.addEventListener('click',e=>{const b=e.target.closest('[data-t]'),a=e.target.closest('a[href*="work"]');if(b){pref.set(b.dataset.t);b.dataset.t?doc.dataset.theme=b.dataset.t:useSystem();dress();hit('theme_change',{theme:b.dataset.t||'system'})}if(a)hit('select_work',{item_id:a.href.match(/work[/-]([^/]+)/)?.[1],source:'view_menu'})});
menu.addEventListener('toggle',e=>{if(e.newState==='open')hit('menu_open')});
/* Which screens people reach, how long they stay in View, and where they leave */
const been=new Set,t0=performance.now();let at='',atT,via='scroll',left=false;
const reached=n=>{if(n===at)return;at=n;clearTimeout(atT);if(n)atT=setTimeout(()=>{if(been.has(n))return;been.add(n);hit('view_section',{section:n,position:been.size,moved_by:via});if(n==='Let’s talk')hit('view_finish',{sections_seen:been.size,seconds:Math.round((performance.now()-t0)/1000)})},900)};
nextB.addEventListener('click',()=>via='arrow');for(const ev of['wheel','touchmove'])addEventListener(ev,()=>via='scroll',{passive:true});
addEventListener('pagehide',()=>{if(left||!been.size)return;left=true;hit('view_exit',{last_section:at||'Read',sections_seen:been.size,seconds:Math.round((performance.now()-t0)/1000)})});
app.addEventListener('click',e=>{const a=e.target.closest('a[href*="work"]'),p=e.target.closest('.rail [data-k]');if(a)hit('select_work',{item_id:a.href.match(/work[/-]([^/]+)/)?.[1],source:a.closest('#log')?'view_chat':'view_section'});if(p)hit('press_story_view',{outlet:p.textContent.trim(),source:'view'})});
app.addEventListener('click',e=>{if(e.target.closest('[data-read]'))setMode('read',true);else if(e.target.closest('[data-next]'))step(1)});
const begin=()=>doc.dataset.view==='read'?mark('read'):story(0);
const needsMap=id==='home'||id==='about';
const shape=id==='home'&&HERE&&HERE.pop<190?fetch(`/story/geo/${HERE.c.toLowerCase()}.svg`).then(r=>r.ok?r.text():'').then(t=>{const m=t.match(/viewBox="([^"]+)"><path d="([^"]+)"/);GEO=m&&[m[1],m[2]]}).catch(()=>{}):null;
Promise.all([needsMap?fetch('/story/map.json').then(r=>r.json()):null,document.fonts.ready,shape]).then(([m])=>{MAP=m;begin()}).catch(()=>read(0));
}
