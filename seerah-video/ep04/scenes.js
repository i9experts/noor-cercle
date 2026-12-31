/* ================= scenes · Episode 4 · Arabia Before Islam ================= */
const S=[];
function scene(start,end,html,update){const el=$(`<div class="scene">${html}</div>`);stage.appendChild(el);S.push({start,end,el,update});return el}
const ls=i=>TL.lines[i].start, le=i=>TL.lines[i].end, bd=i=>(le(i-1)+ls(i))/2;
const nw=w=>w.toLowerCase().replace(/[^a-z']/g,'');
const cue=(w,line=0)=>{const a=ls(line)-.05;const x=TL.words.find(o=>nw(o.w)===nw(w)&&o.t>=a);if(!x)throw new Error('cue '+w+' after line '+line);return x.t};
/* reel (9:16) shows stage x ≈ 240–1680: pull the right-hand cards in */
document.head.appendChild($(`<style>
html.reel #l-kids,html.reel #e-kids{left:190px!important}
html.reel #l-q,html.reel #l-act,html.reel #e-next{left:770px!important;width:890px!important}
html.reel #e-bye{left:720px!important;width:960px!important}
html.reel #e-bye .title-xl{font-size:80px!important}
html.reel #e-logo{left:1000px!important}
</style>`));
const EP={n:4,title:'Arabia Before Islam',badgeEnd:bd(21)};

/* ---- local helpers ---- */
const sun=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r*2.2}" fill="url(#sunglow)"/><circle r="${r}" fill="#fff1c2"/><circle r="${r*.82}" fill="#ffe28a"/></g>`;
const SUNDEF=`<radialGradient id="sunglow"><stop offset="0" stop-color="#fff2c4" stop-opacity=".9"/><stop offset="1" stop-color="#ffd46e" stop-opacity="0"/></radialGradient>`;
const medallion=(id,x,y,ar,en)=>`<div class="abs" id="${id}" style="left:${x}px;top:${y}px;width:300px;text-align:center;opacity:0">
  <svg width="190" height="190" viewBox="-100 -100 200 200" style="margin:auto"><circle r="92" fill="#691C46" stroke="#C9A24A" stroke-width="8"/><circle r="78" fill="none" stroke="#e9c97a" stroke-width="2" stroke-dasharray="4 6"/>
   <g opacity=".25">${star8(70,'#f3d27e')}</g><text y="16" text-anchor="middle" font-family="Amiri" font-size="50" fill="#fde9ae">${ar}</text></svg>
  <div style="margin-top:6px"><span style="display:inline-block;padding:6px 22px;border-radius:30px;background:#FBF3E4;box-shadow:0 6px 16px rgba(61,20,46,.2);font-size:34px;font-weight:600;color:#691C46">${en}</span></div></div>`;
const pillTop=(id,html,top=110,size=50)=>`<div class="abs" id="${id}" style="left:0;right:0;top:${top}px;text-align:center;opacity:0"><span class="pill" style="font-size:${size}px">${html}</span></div>`;
const dunes=(id,night=false)=>`<defs><linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1">${night?'<stop offset="0" stop-color="#1f0a18"/><stop offset=".6" stop-color="#4b1a38"/><stop offset="1" stop-color="#8e3a5e"/>':'<stop offset="0" stop-color="#f7cf8a"/><stop offset=".6" stop-color="#fbe2b0"/><stop offset="1" stop-color="#f6d49a"/>'}</linearGradient>${SUNDEF}</defs>
  <rect width="1920" height="1080" fill="url(#${id}sky)"/>
  ${night?twinkles(70,id.length*31,560):sun(1480,220,90)}
  <path d="M0 700 C 300 610 560 640 820 690 C 1100 740 1400 620 1920 660 L1920 1080 L0 1080Z" fill="${night?'#6a3550':'#eac27e'}"/>
  <path d="M0 800 C 380 730 700 790 1000 770 C 1300 750 1600 800 1920 760 L1920 1080 L0 1080Z" fill="${night?'#552a40':'#ddb06c'}"/>
  <path d="M0 900 C 500 860 900 920 1300 880 C 1600 850 1800 880 1920 870 L1920 1080 L0 1080Z" fill="${night?'#43203a':'#cf9f5c'}"/>`;
const stoneI=(x,y,s,c='#8d8a86')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 L-24 -58 C -24 -72 24 -72 24 -58 L22 0Z" fill="${c}"/><path d="M6 -70 C 18 -68 24 -64 24 -58 L22 0 L8 0Z" fill="rgba(0,0,0,.16)"/><ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,.18)"/></g>`;
const elephant=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="80" ry="55" fill="#9aa0a8"/><circle cx="70" cy="-30" r="42" fill="#a6acb4"/>
 <path d="M100 -20 C 130 0 128 50 112 70 L100 66 C 110 44 108 14 86 0Z" fill="#a6acb4"/><ellipse cx="52" cy="-30" rx="26" ry="34" fill="#8d939b"/><circle cx="84" cy="-40" r="4" fill="#2d1a20"/>
 ${[-55,-20,20,50].map(lx=>`<rect x="${lx-12}" y="30" width="26" height="50" rx="10" fill="#8d939b"/>`).join('')}<path d="M-80 -6 C -96 0 -100 14 -94 22" stroke="#8d939b" stroke-width="6" fill="none"/></g>`;
const icoX=`<svg width="46" height="46" viewBox="-20 -20 40 40"><path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
const iconCircle=(svg,col)=>`<div style="width:110px;height:110px;border-radius:50%;margin:0 auto;background:radial-gradient(circle at 40% 35%,${col}cc,${col});box-shadow:0 10px 24px ${col}66;display:flex;align-items:center;justify-content:center">${svg}</div>`;
const caravan=(n,id)=>`<g id="${id}">${Array.from({length:n},(_,i)=>`<g transform="translate(${-i*190} ${i%2?6:0})">${camel(0,0,.9)}</g>`).join('')}</g>`;

const T1=bd(1),T2=bd(2),T3=bd(3),T4=bd(4),T5=bd(5),T7=bd(7),T8=bd(8),T9=bd(9),T11=bd(11),T12=bd(12),T13=bd(13),T15=bd(15),T19=bd(19),T21=bd(21),T22=bd(22);

// 0 · Title
scene(0,T1,`
 <svg class="abs" width="1920" height="1080"><defs><radialGradient id="tg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#93315f"/><stop offset=".55" stop-color="#5a1a3c"/><stop offset="1" stop-color="#2d0f22"/></radialGradient>
 <radialGradient id="tgl"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient></defs>
 <rect width="1920" height="1080" fill="url(#tg)"/>${twinkles(60,1,700)}
 <g id="t-rays" transform="translate(960 300)">${Array.from({length:24},(_,i)=>`<path transform="rotate(${i*15})" d="M0 -140 L16 -700 L-16 -700Z" fill="#f3d27e" opacity=".08"/>`).join('')}</g>
 <circle cx="960" cy="300" r="330" fill="url(#tgl)"/>
 <path d="M0 900 C 300 850 600 880 960 860 C 1300 840 1600 880 1920 860 L1920 1080 L0 1080Z" fill="#2d0f22" opacity=".85"/>
 <g opacity=".9">${camel(860,930,.55)}${camel(1040,936,.55)}</g></svg>
 <div class="abs" id="t-logo" style="left:850px;top:180px;width:220px;height:220px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 8px rgba(243,210,126,.5),0 0 80px rgba(243,210,126,.6)"><img src="logo-square.svg" width="220" height="220"></div>
 <div class="abs" id="t-title" style="left:0;right:0;top:440px;text-align:center"><div class="title-xl" style="font-size:124px;color:#FBF3E4;text-shadow:0 6px 30px rgba(0,0,0,.35)">My Beloved Nabi <span class="ar" style="color:#f3d27e">ﷺ</span></div></div>
 <div class="abs" id="t-ur" style="left:0;right:0;top:600px;text-align:center;direction:rtl;font-family:'Noto Nastaliq Urdu';font-size:52px;line-height:1.9;color:#f3d27e">میرے پیارے نبی <span class="ar">ﷺ</span></div>
 <div class="abs" id="t-ep" style="left:0;right:0;top:730px;text-align:center"><span class="pill" style="font-size:40px;background:rgba(251,243,228,.14);border:2px solid rgba(243,210,126,.6)">Episode 4 · Arabia Before Islam</span></div>`,
 (t,el)=>{life(el,t);pop(el.querySelector('#t-logo'),t,.05,{s:.4,y:0,d:.8});pop(el.querySelector('#t-title'),t,.45);pop(el.querySelector('#t-ur'),t,.85);pop(el.querySelector('#t-ep'),t,1.25);
   el.querySelector('#t-rays').setAttribute('transform',`translate(960 300) rotate(${t*5})`)});

// 1 · Hook — close your eyes… imagine a big desert
scene(T1,T2,`
 <svg class="abs" width="1920" height="1080">${dunes('h')}<g class="hs" opacity=".5">${[0,1,2,3,4].map(i=>`<path d="M${380+i*260} 760 q 20 -14 40 0 t 40 0 t 40 0" stroke="#fff6dc" stroke-width="5" fill="none"/>`).join('')}</g>
  ${camel(1180,840,1.1,true)}${flock(230,500)}</svg>
 <div class="abs" id="h-room" style="inset:0">
  <svg class="abs" width="1920" height="1080"><rect width="1920" height="1080" fill="#f8ead3"/><g opacity=".22">${Array.from({length:8},(_,i)=>`<g transform="translate(${120+i*240} 120)">${star8(40,'#d8b47a')}</g>`).join('')}</g>
   <rect x="0" y="800" width="1920" height="280" fill="#d9b886"/><rect x="0" y="790" width="1920" height="16" fill="#c09a63"/>
   <g transform="translate(700 930)"><ellipse rx="520" ry="78" fill="#7d2556"/><ellipse rx="470" ry="60" fill="none" stroke="#C9A24A" stroke-width="6" stroke-dasharray="18 12"/></g></svg>
  <div class="abs" id="h-kids" style="left:330px;top:300px">${kidsSVG('kids1',{wave:false})}</div>
  <div class="abs card" id="h-q" style="left:1080px;top:380px;width:600px;padding:26px 36px;font-size:50px;line-height:1.2;color:var(--plum);opacity:0">Close your eyes…<br><b>imagine!</b> ✨</div></div>
 <div class="abs card" id="h-d" style="left:560px;top:110px;width:800px;padding:22px 36px;text-align:center;font-size:52px;color:var(--plum);opacity:0">A big, big <b>desert</b>! Hot sand… ☀️</div>`,
 (t,el)=>{life(el,t);const k=el.querySelector('#kids1');animKids(k,t);
   const im=cue('Imagine',1);
   // eyes close while "close your eyes"
   if(t>ls(1)+.4&&t<im+.3)k.querySelectorAll('.eyes').forEach(e=>e.style.transform='scaleY(.12)');
   pop(el.querySelector('#h-q'),t,ls(1));
   const room=el.querySelector('#h-room');const r=easeIO((t-im+.2)/.9);
   room.style.clipPath=r>0?`circle(${((1-r)*80).toFixed(1)}% at 50% 50%)`:'none';room.style.display=r>=1?'none':'block';
   el.querySelector('.hs').setAttribute('transform',`translate(${Math.sin(t*4)*8} 0)`);
   pop(el.querySelector('#h-d'),t,cue('desert',1)-.1,{s:.7})});

// 2 · Travel back in time — to Arabia
const ARABIA="M150 40 L430 30 L470 160 L520 250 L600 360 L560 430 L420 500 L330 540 L290 470 L210 330 L130 170 Z";
scene(T2,T3,`
 <svg class="abs" width="1920" height="1080"><defs><radialGradient id="tt" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#7d2556"/><stop offset="1" stop-color="#1f0a18"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="url(#tt)"/>${twinkles(80,400,1060)}
  <g id="tt-rings" transform="translate(960 540)">${[0,1,2,3,4,5,6].map(i=>`<circle class="ring" data-i="${i}" r="100" fill="none" stroke="#f3d27e" stroke-width="5" stroke-dasharray="${20+i*6} ${14+i*4}"/>`).join('')}</g>
  <g id="tt-map" transform="translate(660 250)" opacity="0"><path d="${ARABIA}" fill="#e8c48a" stroke="#C9A24A" stroke-width="8" stroke-linejoin="round"/>
   <path d="M130 170 L210 330 L290 470 L330 540" stroke="#6fa3c6" stroke-width="14" fill="none" opacity=".7"/>
   <circle cx="262" cy="372" r="16" fill="#691C46" stroke="#fff" stroke-width="5"/><text x="290" y="384" font-family="Fredoka" font-weight="600" font-size="34" fill="#691C46">Makkah</text></g></svg>
 ${pillTop('tt-back','back in time… ⏳',120,52)}
 <div class="abs" id="tt-name" style="left:0;right:0;top:120px;text-align:center;opacity:0"><span class="pill" style="font-size:48px">Arabia, before Islam · <span class="ar" style="color:#f3d27e">جَزِيرَةُ الْعَرَب</span></span></div>`,
 (t,el)=>{life(el,t);const bk=cue('back',2),ar=cue('Arabia',2);
   el.querySelectorAll('.ring').forEach(c=>{const i=+c.dataset.i;const ph=((t*.5+i/7)%1);c.setAttribute('r',(40+ph*900).toFixed(0));c.setAttribute('opacity',((1-ph)*(1-fin(t,ar-.2,.6))).toFixed(2));c.setAttribute('transform',`rotate(${-t*60*(i%2?1:-1)})`)});
   const p=el.querySelector('#tt-back');pop(p,t,bk-.2);p.style.opacity=Math.min(+p.style.opacity,1-fin(t,ar-.2,.4));
   const m=el.querySelector('#tt-map');const k=clamp((t-ar+.1)/.8);m.setAttribute('opacity',ease(k).toFixed(2));m.setAttribute('transform',`translate(660 250) translate(300 290) scale(${.6+.4*back(k)}) translate(-300 -290)`);
   pop(el.querySelector('#tt-name'),t,ar+.3)});

// 3 · Ibrahim & Ismail built the Kaabah, for Allah alone
scene(T3,T4,`
 <svg class="abs" width="1920" height="1080"><defs><linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4b98a"/><stop offset=".6" stop-color="#f9e0bd"/><stop offset="1" stop-color="#f1d29f"/></linearGradient>
  <radialGradient id="kgl"><stop offset="0" stop-color="#fff4cf" stop-opacity=".9"/><stop offset="1" stop-color="#fff4cf" stop-opacity="0"/></radialGradient>${SUNDEF}</defs>
  <rect width="1920" height="1080" fill="url(#ksky)"/>${sun(960,360,70)}
  <path d="M-20 820 L60 560 L170 630 L300 450 L420 580 L560 520 L700 680 L760 820Z" fill="#a07a58"/><path d="M1160 820 L1260 640 L1380 690 L1500 520 L1640 630 L1760 480 L1940 600 L1940 820Z" fill="#a07a58"/>
  <path d="M0 780 C 400 740 700 770 960 760 C 1250 750 1550 775 1920 750 L1920 1080 L0 1080Z" fill="#ecc98c"/>
  <circle id="k-glow" cx="960" cy="700" r="330" fill="url(#kgl)" opacity="0"/>
  <g id="k-ka">${kaabah(960,790,1.5)}</g>${flock(200,700)}</svg>
 ${medallion('k-ib',250,200,'إبراهيم','Ibrahim (AS)')}
 ${medallion('k-is',1370,200,'إسماعيل','Ismail (AS)')}
 <div class="abs" id="k-only" style="left:0;right:0;top:110px;text-align:center;opacity:0"><span class="pill" style="font-size:46px">for the worship of <b style="color:#f3d27e">Allah alone</b> · <span class="ar" style="color:#f3d27e">لَا إِلٰهَ إِلَّا الله</span></span></div>`,
 (t,el)=>{life(el,t);pop(el.querySelector('#k-ib'),t,cue('Ibrahim',3),{s:.6});pop(el.querySelector('#k-is'),t,cue('Ismail',3),{s:.6});
   const kb=cue('built',3);const ka=el.querySelector('#k-ka');const k=clamp((t-kb+.2)/.8);ka.setAttribute('opacity',ease(k).toFixed(2));ka.setAttribute('transform',`translate(0 ${(1-back(k))*60})`);
   el.querySelector('#k-glow').setAttribute('opacity',(fin(t,cue('worship',3),.8)*(.85+.15*Math.sin(t*3))).toFixed(2));
   pop(el.querySelector('#k-only'),t,cue('worship',3)-.2)});

// 4 · Many years passed… people forgot
scene(T4,T5,`
 <svg class="abs" width="1920" height="1080"><defs><linearGradient id="ysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b98a"/><stop offset="1" stop-color="#f6dcb0"/></linearGradient>${SUNDEF}</defs>
  <rect width="1920" height="1080" fill="url(#ysky)"/><rect id="y-night" width="1920" height="1080" fill="#2d0f22" opacity="0"/>
  <g id="y-sun">${sun(0,0,60)}</g><g id="y-moon"><circle r="50" fill="#fbecc4"/><circle cx="18" cy="-12" r="44" fill="#4b1a38"/></g>
  <path d="M0 780 C 400 740 700 770 960 760 C 1250 750 1550 775 1920 750 L1920 1080 L0 1080Z" fill="#dcb47a"/>
  <g id="y-ka">${kaabah(960,790,1.3)}</g><rect id="y-grey" width="1920" height="1080" fill="#7c7470" opacity="0" style="mix-blend-mode:saturation"/></svg>
 ${pillTop('y-years','many, many years passed…',110,50)}
 <div class="abs" id="y-forgot" style="left:0;right:0;top:230px;text-align:center;opacity:0"><span class="pill" style="font-size:46px;background:linear-gradient(180deg,#5a5050,#3d3434)">…and slowly, people <b>forgot</b></span></div>`,
 (t,el)=>{const s=ls(4);const ph=(t-s)*.9;
   const a=(ph%1)*Math.PI;const sx=960-Math.cos(a)*820,sy=760-Math.sin(a)*560;const day=Math.floor(ph)%2===0;
   el.querySelector('#y-sun').setAttribute('transform',day?`translate(${sx} ${sy})`:'translate(-500 -500)');
   el.querySelector('#y-moon').setAttribute('transform',!day?`translate(${sx} ${sy})`:'translate(-500 -500)');
   el.querySelector('#y-night').setAttribute('opacity',(day?.0+.25*Math.max(0,Math.cos(a))**8:.6).toFixed(2));
   pop(el.querySelector('#y-years'),t,s);pop(el.querySelector('#y-forgot'),t,cue('forgot',4)-.4);
   el.querySelector('#y-grey').setAttribute('opacity',(fin(t,cue('forgot',4)-.4,1)*.8).toFixed(2))});

// 5 · Idols around the Kaabah — and they cannot help
const STONES=Array.from({length:36},(_,i)=>{const a=(i/36)*Math.PI*2;return {x:960+Math.cos(a)*(520+R(i+800)*120),y:770+Math.sin(a)*(80+R(i+810)*22),s:.7+R(i+820)*.6,c:['#8d8a86','#7a7672','#9c958c','#857d76'][i%4],k:i}}).sort((p,q)=>p.y-q.y);
scene(T5,T7,`
 <svg class="abs" width="1920" height="1080"><defs><linearGradient id="isky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a8f8a"/><stop offset="1" stop-color="#d8c6a8"/></linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#isky)"/>
  <path d="M0 720 C 400 690 700 710 960 700 C 1250 690 1550 715 1920 690 L1920 1080 L0 1080Z" fill="#c8ad82"/>
  ${STONES.filter(p=>p.y<770).map(p=>`<g class="st" data-k="${p.k}" opacity="0">${stoneI(p.x,p.y,p.s,p.c)}</g>`).join('')}
  ${kaabah(960,790,1.2)}
  ${STONES.filter(p=>p.y>=770).map(p=>`<g class="st" data-k="${p.k}" opacity="0">${stoneI(p.x,p.y,p.s,p.c)}</g>`).join('')}</svg>
 ${pillTop('i-made','idols of <b style="color:#f3d27e">stone</b> and <b style="color:#f3d27e">wood</b>',110,50)}
 <div class="abs" id="i-cnt" style="left:0;right:0;top:230px;text-align:center;opacity:0"><span class="title-xl" style="font-size:110px;color:#fff;text-shadow:0 6px 20px rgba(61,20,46,.5)" id="i-num">0</span><span class="pill" style="font-size:40px;margin-left:24px;vertical-align:24px">idols!</span></div>
 <div class="abs" id="i-cards" style="left:0;right:0;top:120px;display:flex;justify-content:center;gap:40px;opacity:0">
  <div class="card ic" style="position:relative;width:420px;padding:28px;text-align:center">${iconCircle(icoX,'#7a7672')}<div style="font-size:46px;font-weight:600;margin-top:12px">cannot hear</div></div>
  <div class="card ic" style="position:relative;width:420px;padding:28px;text-align:center">${iconCircle(icoX,'#7a7672')}<div style="font-size:46px;font-weight:600;margin-top:12px">cannot help</div></div></div>
 <div class="abs" id="i-only" style="left:0;right:0;top:170px;text-align:center;opacity:0"><span class="pill" style="font-size:64px;padding:20px 64px;box-shadow:0 0 0 10px rgba(243,210,126,.5),0 20px 50px rgba(61,20,46,.4)">Only <b style="color:#f3d27e">Allah</b> can help 💛</span></div>`,
 (t,el)=>{const id=cue('idols',5),mo=cue('More',5),hr=cue('hear',6),on=cue('Only',6);
   el.querySelectorAll('.st').forEach(g=>{const k=+g.dataset.k;const a=id+.3+(k/36)*(mo-id+.6);const p=clamp((t-a)/.35);g.setAttribute('opacity',ease(p).toFixed(2));g.setAttribute('transform',`translate(0 ${((1-back(p))*-40).toFixed(1)})`)});
   const m=el.querySelector('#i-made');pop(m,t,id-.1);m.style.opacity=Math.min(+m.style.opacity,1-fin(t,mo-.3,.3));
   const c=el.querySelector('#i-cnt');pop(c,t,mo-.1);c.style.opacity=Math.min(+c.style.opacity,1-fin(t,ls(6)-.1,.3));
   el.querySelector('#i-num').textContent=t<mo?'0':(t<mo+1.2?Math.round(300*ease((t-mo)/1.2)):'300+');
   const cs=el.querySelector('#i-cards');cs.style.opacity=win(t,hr-.3,on-.1,.3);
   cs.querySelectorAll('.ic').forEach((x,i)=>pop(x,t,i?cue('help',6)-.2:hr-.2,{s:.6}));
   pop(el.querySelector('#i-only'),t,on,{s:.6})});

// 6 · Jahiliyyah — the time of not knowing
scene(T7,T8,`
 <svg class="abs" width="1920" height="1080">${dunes('j',true)}
  ${[0,1,2,3].map(i=>`<ellipse class="fog" data-i="${i}" cx="960" cy="${560+i*90}" rx="1200" ry="70" fill="#c9b6c2" opacity=".18"/>`).join('')}</svg>
 <div class="abs" id="j-cal" style="left:0;right:0;top:150px;text-align:center;opacity:0"><span class="ar" style="font-size:200px;line-height:1.3;color:#f3d27e;text-shadow:0 0 40px rgba(0,0,0,.5)">الجَاهِلِيَّة</span></div>
 <div class="abs" id="j-en" style="left:0;right:0;top:470px;text-align:center;opacity:0"><span class="title-xl" style="font-size:90px;color:#FBF3E4">Jahiliyyah</span></div>
 <div class="abs" id="j-mean" style="left:0;right:0;top:620px;text-align:center;opacity:0"><span class="pill" style="font-size:48px;background:#FBF3E4;color:#691C46">= the time of <b>not knowing</b> 🌫️</span></div>`,
 (t,el)=>{life(el,t);pop(el.querySelector('#j-cal'),t,ls(7)+.6,{d:1,s:.6,y:30});pop(el.querySelector('#j-en'),t,ls(7)+1.1);pop(el.querySelector('#j-mean'),t,cue('means',7)+.2);
   el.querySelectorAll('.fog').forEach(f=>{const i=+f.dataset.i;f.setAttribute('transform',`translate(${Math.sin(t*.4+i)*120} 0)`)})});

// 7 · Tribes fought · the strong were unkind to the weak
scene(T8,T9,`
 <svg class="abs" width="1920" height="1080">${dunes('tr')}
  <g id="tr-l">${tent(380,780,.9,'#8e3a66')}${tent(600,800,.7,'#a04a76')}<path d="M250 780 V560" stroke="#5a2a3c" stroke-width="8"/><path class="flag" d="M254 564 L370 590 L254 616Z" fill="#691C46"/></g>
  <g id="tr-r">${tent(1540,780,.9,'#3f6a86')}${tent(1320,800,.7,'#4f7c98')}<path d="M1670 780 V560" stroke="#2a3a48" stroke-width="8"/><path class="flag" d="M1666 564 L1550 590 L1666 616Z" fill="#2f5670"/></g>
  <g id="tr-clash" transform="translate(960 640)" opacity="0">${Array.from({length:10},(_,i)=>`<path transform="rotate(${i*36})" d="M0 -30 L10 -110 L-10 -110Z" fill="#ffcf5a"/>`).join('')}<circle r="40" fill="#fff4cf"/></g>
  <g id="tr-scale" transform="translate(960 560)" opacity="0"><path d="M0 -150 V120 M-90 120 H90" stroke="#5a2a3c" stroke-width="12" stroke-linecap="round"/>
   <g id="tr-beam"><path d="M-220 -130 H220" stroke="#5a2a3c" stroke-width="12" stroke-linecap="round"/>
    <path d="M-220 -130 L-280 -30 H-160Z M220 -130 L160 -30 H280Z" fill="none" stroke="#5a2a3c" stroke-width="5"/>
    <ellipse cx="-220" cy="-28" rx="70" ry="14" fill="#691C46"/><ellipse cx="220" cy="-28" rx="70" ry="14" fill="#691C46"/>
    <rect x="-262" y="-110" width="84" height="80" rx="12" fill="#5a5050"/><rect x="200" y="-58" width="40" height="28" rx="8" fill="#c9a24a"/></g></g></svg>
 ${pillTop('tr-p1','the tribes often <b style="color:#f3d27e">fought</b>',110,52)}
 ${pillTop('tr-p2','the strong were <b style="color:#f3d27e">unkind</b> to the weak',110,52)}`,
 (t,el)=>{life(el,t);const f=cue('fought',8),st=cue('strong',8);
   el.querySelectorAll('.flag').forEach((g,i)=>g.setAttribute('transform',`skewY(${Math.sin(t*4+i)*6})`));
   const camps=1-fin(t,st-.3,.5);
   el.querySelector('#tr-l').setAttribute('transform',`translate(${Math.sin(t*6)*(t>f?6:0)} 0)`);el.querySelector('#tr-r').setAttribute('transform',`translate(${-Math.sin(t*6)*(t>f?6:0)} 0)`);
   el.querySelector('#tr-l').setAttribute('opacity',camps.toFixed(2));el.querySelector('#tr-r').setAttribute('opacity',camps.toFixed(2));
   const cl=el.querySelector('#tr-clash');const ck=t>f?(.6+.4*Math.abs(Math.sin(t*7))):0;cl.setAttribute('opacity',(ck*camps).toFixed(2));cl.setAttribute('transform',`translate(960 640) scale(${.8+.3*Math.abs(Math.sin(t*5))})`);
   const p1=el.querySelector('#tr-p1');pop(p1,t,f-.3);p1.style.opacity=Math.min(+p1.style.opacity,1-fin(t,st-.4,.3));
   pop(el.querySelector('#tr-p2'),t,st-.2);
   const sc=el.querySelector('#tr-scale');sc.setAttribute('opacity',fin(t,st-.1,.5).toFixed(2));
   el.querySelector('#tr-beam').setAttribute('transform',`rotate(${-14*ease((t-st)/1.2)} 0 -130)`)});

// 8 · Good things too! — kind to guests: food, water, a warm place to sleep
scene(T9,T11,`
 <svg class="abs" width="1920" height="1080">${dunes('g',true)}
  <defs><radialGradient id="fire"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".9"/><stop offset="1" stop-color="#ff9d4a" stop-opacity="0"/></radialGradient></defs>
  ${tent(1300,820,1.4,'#8e3a66')}
  <circle id="g-glow" cx="760" cy="840" r="380" fill="url(#fire)" opacity=".7"/>
  <g transform="translate(760 860)"><path d="M-70 10 L70 10" stroke="#5a3a2a" stroke-width="16" stroke-linecap="round"/><path d="M-60 0 L60 22 M60 0 L-60 22" stroke="#6a4a32" stroke-width="12" stroke-linecap="round"/>
   <path id="g-fl" d="M0 -110 C 40 -60 50 -20 0 0 C -50 -20 -40 -60 0 -110Z" fill="#ff9d3a"/><path id="g-fl2" d="M0 -70 C 22 -40 26 -14 0 0 C -26 -14 -22 -40 0 -70Z" fill="#ffe08a"/></g>
  ${[0,1,2].map(i=>`<path class="smk" data-i="${i}" d="M0 0 q 14 -20 0 -40 t 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity=".3"/>`).join('')}</svg>
 <div class="abs" id="g-good" style="left:0;right:0;top:110px;text-align:center;opacity:0"><span class="pill" style="font-size:56px">But… <b style="color:#f3d27e">good things</b> too! ✨</span></div>
 ${pillTop('g-kind','kind to <b style="color:#f3d27e">guests</b> · <span class="ar" style="color:#f3d27e">الضِّيَافَة</span>',110,52)}
 <div class="abs" id="g-row" style="left:0;right:0;top:250px;display:flex;justify-content:center;gap:36px">
  ${[['food','🍲','food'],['water','💧','water'],['warm','🌙','a warm place to sleep']].map(([c,ic,lbl])=>`<div class="card gi" data-c="${c}" style="position:relative;width:330px;padding:24px;text-align:center;opacity:0"><div style="font-size:80px">${ic}</div><div style="font-size:40px;font-weight:600;line-height:1.15">${lbl}</div></div>`).join('')}</div>`,
 (t,el)=>{life(el,t);const fl=1+.08*Math.sin(t*11)+.05*Math.sin(t*17);el.querySelector('#g-fl').setAttribute('transform',`scale(${fl.toFixed(3)} ${(2-fl).toFixed(3)})`);el.querySelector('#g-fl2').setAttribute('transform',`scale(${(2-fl).toFixed(3)} ${fl.toFixed(3)})`);
   el.querySelector('#g-glow').setAttribute('opacity',(.6+.15*Math.sin(t*9)).toFixed(2));
   el.querySelectorAll('.smk').forEach(s=>{const i=+s.dataset.i;const ph=((t*.5+i/3)%1);s.setAttribute('transform',`translate(${760+Math.sin(t+i)*10} ${740-ph*260})`);s.setAttribute('opacity',(.35*(1-ph)).toFixed(2))});
   const g=el.querySelector('#g-good');pop(g,t,ls(9),{s:.6});g.style.opacity=Math.min(+g.style.opacity,1-fin(t,ls(10)-.2,.3));
   pop(el.querySelector('#g-kind'),t,ls(10));
   el.querySelectorAll('.gi').forEach(c=>pop(c,t,cue(c.dataset.c,10)-.1,{s:.6}))});

// 9 · Promises and poems
scene(T11,T12,`
 <svg class="abs" width="1920" height="1080"><defs><radialGradient id="pp" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#fff6e2"/><stop offset="1" stop-color="#efd6ad"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="url(#pp)"/><g opacity=".18">${Array.from({length:40},(_,i)=>`<g transform="translate(${(i%10)*210+60} ${Math.floor(i/10)*270+80})">${star8(46,'#C9A24A')}</g>`).join('')}</g></svg>
 <div class="abs card" id="p-prom" style="left:200px;top:200px;width:700px;height:560px;text-align:center;padding:40px;opacity:0">
  <svg width="240" height="240" viewBox="-120 -120 240 240"><circle r="100" fill="#C9A24A"/><circle r="84" fill="none" stroke="#fff3cf" stroke-width="5" stroke-dasharray="8 8"/>${star8(60,'#fff3cf',.9)}<path d="M-50 90 L-80 160 L-40 140 L-20 175 L0 100Z M50 90 L80 160 L40 140 L20 175 L0 100Z" fill="#691C46"/></svg>
  <div class="serif" style="font-size:66px;font-weight:700;margin-top:20px">kept promises</div><div style="font-size:36px;color:#7a5a3a">a promise is a promise!</div></div>
 <div class="abs card" id="p-poem" style="left:1020px;top:200px;width:700px;height:560px;text-align:center;padding:40px;opacity:0">
  <svg width="300" height="240" viewBox="-150 -120 300 240"><rect x="-110" y="-90" width="220" height="180" rx="10" fill="#f6e3bd" stroke="#b8862c" stroke-width="5"/><rect x="-130" y="-104" width="260" height="26" rx="13" fill="#a8743f"/><rect x="-130" y="80" width="260" height="26" rx="13" fill="#a8743f"/>
   ${[-50,-10,30].map((y,i)=>`<path class="pl" data-i="${i}" d="M80 ${y} C 40 ${y-14} 0 ${y+12} -40 ${y-4} C -60 ${y-12} -70 ${y+6} -84 ${y}" stroke="#691C46" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</svg>
  <div class="serif" style="font-size:66px;font-weight:700;margin-top:20px">loved poems</div><div style="font-size:36px;color:#7a5a3a">beautiful words ✨</div></div>`,
 (t,el)=>{pop(el.querySelector('#p-prom'),t,cue('promises',11)-.4,{s:.7});pop(el.querySelector('#p-poem'),t,cue('poems',11)-.9,{s:.7});
   el.querySelectorAll('.pl').forEach(p=>{const i=+p.dataset.i;const L=p.getTotalLength();const k=ease((t-cue('poems',11)+.6-i*.35)/.6);p.style.strokeDasharray=`${L*k} ${L}`})});

// 10 · Makkah, a busy city — caravans to Yemen (winter) and Sham (summer)
scene(T12,T13,`
 <svg class="abs" width="1920" height="1080">${dunes('c')}${flock(220,300)}
  <g id="c-car">${caravan(5,'cv')}</g></svg>
 ${pillTop('c-busy','Makkah, a busy city · <span class="ar" style="color:#f3d27e">مَكَّة</span>',110,50)}
 <div class="abs card" id="c-map" style="left:1300px;top:200px;width:520px;height:555px;opacity:0">
  <svg width="520" height="555" viewBox="0 -60 600 640"><path d="${ARABIA}" fill="#e8c48a" stroke="#C9A24A" stroke-width="6" stroke-linejoin="round"/>
   <circle cx="262" cy="372" r="14" fill="#691C46" stroke="#fff" stroke-width="4"/><text x="214" y="420" font-family="Fredoka" font-weight="600" font-size="30" fill="#691C46">Makkah</text>
   <path id="c-n" d="M262 352 C 250 250 220 120 210 -20" stroke="#d6577f" stroke-width="7" fill="none" stroke-dasharray="14 10"/>
   <path id="c-s" d="M262 392 C 300 430 340 470 370 505" stroke="#3f86a8" stroke-width="7" fill="none" stroke-dasharray="14 10"/>
   <g id="c-sham" opacity="0"><rect x="250" y="-58" width="250" height="56" rx="28" fill="#d6577f"/><text x="375" y="-20" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="30" fill="#fff">Sham · summer ☀️</text></g>
   <g id="c-yem" opacity="0"><rect x="300" y="520" width="270" height="56" rx="28" fill="#3f86a8"/><text x="435" y="558" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="30" fill="#fff">Yemen · winter ❄️</text></g></svg></div>`,
 (t,el)=>{life(el,t);const cv=el.querySelector('#cv');const x=-200+((t-ls(12))*120);cv.setAttribute('transform',`translate(${x.toFixed(0)} 800)`);
   pop(el.querySelector('#c-busy'),t,ls(12));pop(el.querySelector('#c-map'),t,cue('caravans',12)-.2,{s:.7});
   const ye=cue('Yemen',12),su=cue('summer',12);
   const draw=(id,a)=>{const p=el.querySelector(id);const L=p.getTotalLength();const k=ease((t-a)/.8);p.style.strokeDasharray=k<1?`${L*k} ${L}`:'14 10'};
   draw('#c-s',ye-.3);draw('#c-n',su-.6);
   el.querySelector('#c-yem').setAttribute('opacity',fin(t,ye+.2,.4).toFixed(2));el.querySelector('#c-sham').setAttribute('opacity',fin(t,su,.4).toFixed(2))});

// 11 · The world was dark… waiting for a light — our Nabi ﷺ
scene(T13,T15,`
 <svg class="abs" width="1920" height="1080"><defs><radialGradient id="dw" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#ffd98a"/><stop offset=".35" stop-color="#e08a5a" stop-opacity=".8"/><stop offset="1" stop-color="#2d0f22" stop-opacity="0"/></radialGradient>
  <radialGradient id="dstar"><stop offset="0" stop-color="#fff8dc"/><stop offset=".25" stop-color="#ffe7a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="#1a0814"/>${twinkles(90,700,700)}
  <rect id="d-dawn" width="1920" height="1080" fill="url(#dw)" opacity="0"/>
  <g id="d-star" transform="translate(960 300)" opacity="0"><circle r="220" fill="url(#dstar)"/>${star4(0,0,60,'#fff8dc')}</g>
  <path d="M0 820 C 300 790 600 810 960 800 C 1300 790 1600 815 1920 800 L1920 1080 L0 1080Z" fill="#12050e"/>
  <g transform="translate(960 812) scale(.7)"><path d="M-110 20 L-110 -170 L40 -190 L40 0Z" fill="#0a0408"/><path d="M40 -190 L120 -160 L120 22 L40 0Z" fill="#100609"/></g></svg>
 ${pillTop('d-dark','the world was <b style="color:#f3d27e">dark</b>…',110,52)}
 <div class="abs" id="d-wait" style="left:0;right:0;top:230px;text-align:center;opacity:0"><span class="pill" style="font-size:46px">…waiting for a <b style="color:#f3d27e">light</b> ✨</span></div>
 <div class="abs" id="d-cal" style="left:0;right:0;top:130px;text-align:center;opacity:0;direction:rtl"><span class="ar" style="font-size:230px;line-height:1.4;color:#fff3cf;text-shadow:0 0 40px rgba(255,220,140,.9)">محمد</span><span class="ar" style="display:inline-block;margin-right:40px;font-size:160px;color:#f3d27e;text-shadow:0 0 30px rgba(255,220,140,.8)">ﷺ</span></div>
 <div class="abs" id="d-nabi" style="left:0;right:0;top:600px;text-align:center;opacity:0"><span class="pill" style="font-size:46px">our beloved Nabi <span class="ar" style="color:#f3d27e">ﷺ</span></span></div>`,
 (t,el)=>{life(el,t);const lt=cue('light',13),m=cue('Muhammad',14);
   const d=el.querySelector('#d-dark');pop(d,t,ls(13));d.style.opacity=Math.min(+d.style.opacity,1-fin(t,ls(14)-.2,.4));
   const w=el.querySelector('#d-wait');pop(w,t,lt-.5);w.style.opacity=Math.min(+w.style.opacity,1-fin(t,ls(14)-.2,.4));
   const sk=fin(t,lt-.2,1.2);const st=el.querySelector('#d-star');st.setAttribute('opacity',(sk*(1-fin(t,m-.6,.6))).toFixed(2));st.setAttribute('transform',`translate(960 ${300-20*sk}) scale(${.6+.4*sk+.04*Math.sin(t*3)})`);
   el.querySelector('#d-dawn').setAttribute('opacity',fin(t,ls(14),2).toFixed(2));
   pop(el.querySelector('#d-cal'),t,m-.3,{d:1,s:.6,y:20});pop(el.querySelector('#d-nabi'),t,m+.6)});

// 12 · Word Box
const icoIdol=`<svg width="70" height="70" viewBox="-35 -40 70 70"><path d="M-16 24 L-18 -22 C -18 -34 18 -34 18 -22 L16 24Z" fill="#fff"/></svg>`;
const icoTribe=`<svg width="80" height="70" viewBox="-40 -36 80 70"><path d="M-38 24 L-14 -20 L10 24Z M-4 24 L18 -14 L40 24Z" fill="#fff"/></svg>`;
const icoGuest=`<svg width="76" height="70" viewBox="-38 -36 76 70"><path d="M-26 -8 H20 V8 C 20 22 8 30 -3 30 C -14 30 -26 22 -26 8Z" fill="#fff"/><path d="M20 -2 C 34 -2 34 16 20 16" stroke="#fff" stroke-width="5" fill="none"/><path d="M-12 -14 q 6 -8 0 -16 M2 -14 q 6 -8 0 -16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const WB=[['idol','a statue people worship','Only Allah deserves our worship.',icoIdol,'#7a7672',ls(16)-.1],
             ['tribe','a big, big family','The Arabs lived in tribes.',icoTribe,'#3f86a8',ls(17)-.1],
             ['guest','someone who visits you','Be kind to your guest!',icoGuest,'#d6577f',ls(18)-.1]];
scene(T15,T19,`
 <svg class="abs" width="1920" height="1080"><defs><radialGradient id="wb" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#fff8ec"/><stop offset="1" stop-color="#efdcbd"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="url(#wb)"/>
  <g opacity=".18">${Array.from({length:40},(_,i)=>`<g transform="translate(${(i%10)*210+60} ${Math.floor(i/10)*270+80})">${star8(46,'#C9A24A')}</g>`).join('')}</g></svg>
 <div class="abs" id="w-head" style="left:0;right:0;top:56px;text-align:center;opacity:0"><span class="pill" style="font-size:70px;font-weight:600;padding:12px 60px">📘 Word Box</span></div>
 ${WB.map(([w,m,e,ic,col],i)=>`<div class="abs wwrap" style="left:${290+i*450}px;top:225px;width:420px;height:580px;perspective:1600px">
   <div class="card wcard" style="position:absolute;inset:0;padding:36px 28px;text-align:center;opacity:0">
   <div style="width:130px;height:130px;border-radius:50%;background:radial-gradient(circle at 40% 35%,${col}cc,${col});margin:0 auto;box-shadow:0 10px 24px ${col}66;display:flex;align-items:center;justify-content:center">${ic}</div>
   <div class="serif" style="font-size:84px;color:var(--plum);margin-top:14px">${w}</div>
   <div style="font-size:34px;color:#7a5a3a;margin-top:2px;line-height:1.2">${m}</div>
   <div style="height:3px;background:linear-gradient(90deg,transparent,rgba(201,162,74,.8),transparent);margin:22px 16px"></div>
   <div style="font-size:33px;color:#4a2a3a;line-height:1.3;font-style:italic">${e}</div></div></div>`).join('')}`,
 (t,el)=>{pop(el.querySelector('#w-head'),t,ls(15),{s:.6});el.querySelectorAll('.wcard').forEach((c,i)=>{const a=WB[i][5];const k=clamp((t-a)/.8);
   c.style.opacity=ease(k*1.6);c.style.transform=`rotateY(${(1-back(k))*-90}deg) translateY(${(1-ease(k))*40}px)`;
   const act=t>=a&&(i==2||t<WB[i+1][5]);c.style.boxShadow=act?'0 0 0 10px rgba(243,210,126,.55),0 26px 60px rgba(61,20,46,.25)':'';c.parentElement.style.transform=act?`translateY(${-10+Math.sin(t*3)*4}px)`:''});});

// 13 · Lesson + Action
scene(T19,T21,`
 <svg class="abs" width="1920" height="1080"><defs><linearGradient id="les" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0e8"/><stop offset=".6" stop-color="#f9e6c6"/><stop offset="1" stop-color="#f1d29f"/></linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#les)"/>${cloud(200,140,.7)}${cloud(1100,90,.55)}${flock(180,900)}
  <path d="M0 780 C 400 740 900 760 1920 740 L1920 1080 L0 1080Z" fill="#cfe3a8"/><path d="M0 830 C 500 800 1200 820 1920 800 L1920 1080 L0 1080Z" fill="#b5d08a"/>${palm(1820,800,.75)}</svg>
 <div class="abs" id="l-kids" style="left:80px;top:400px">${kidsSVG('kids2')}</div>
 <div class="abs card" id="l-q" style="left:830px;top:110px;width:990px;padding:30px 46px;opacity:0">
  <div style="font-size:36px;color:#9a7a4a;letter-spacing:3px">✦ WHAT CAN WE LEARN?</div>
  <div style="font-size:56px;color:var(--plum);font-weight:600;line-height:1.15;margin-top:6px">Worship Allah alone, and be kind to everyone.</div></div>
 <div class="abs card" id="l-act" style="left:830px;top:450px;width:990px;padding:30px 46px;opacity:0">
  <div style="font-size:36px;color:#9a7a4a;letter-spacing:3px">✦ WHEN A GUEST COMES</div>
  ${['Smile! 😊','Say: Assalamu alaikum!'].map((x,i)=>`<div class="li" style="display:flex;align-items:center;gap:24px;font-size:46px;color:var(--plum);margin-top:20px;opacity:0"><span class="bx" style="flex:none;width:60px;height:60px;border-radius:16px;border:5px solid var(--plum);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:42px;font-weight:700"></span><span>${x}</span></div>`).join('')}</div>`,
 (t,el)=>{animKids(el.querySelector('#kids2'),t,{wave:t>cue('say',20)?1:0});el.querySelector('#l-kids').style.transform=`translateY(${Math.sin(t*2)*5}px)`;life(el,t);
   pop(el.querySelector('#l-q'),t,ls(19)+.2);pop(el.querySelector('#l-act'),t,ls(20));
   const LI=[cue('smile',20),cue('say',20)];
   el.querySelectorAll('.li').forEach((li,i)=>{const at=LI[i];li.style.opacity=fin(t,at-.4);li.style.transform=`translateX(${(1-fin(t,at-.4))*-30}px)`;const bx=li.querySelector('.bx');const d=t>at+.9;const k=back(clamp((t-at-.9)/.4));
     bx.textContent=d?'✓':'';bx.style.background=d?'#C9A24A':'transparent';bx.style.borderColor=d?'#C9A24A':'var(--plum)';bx.style.transform=d?`scale(${.6+.4*k})`:''})});

// 14 · Salawat
scene(T21,T22,`
 <svg class="abs" width="1920" height="1080"><defs><radialGradient id="sg" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#93315f"/><stop offset=".6" stop-color="#4b1a38"/><stop offset="1" stop-color="#1f0a18"/></radialGradient>
  <radialGradient id="sh"><stop offset="0" stop-color="#fff0c0" stop-opacity=".85"/><stop offset="1" stop-color="#f3d27e" stop-opacity="0"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="url(#sg)"/>${twinkles(50,200,1000)}
  <g id="s-geo" transform="translate(960 410)" opacity=".5">${[520,400,290].map((r,i)=>{let p='';for(let k=0;k<16;k++){const a=k*Math.PI/8,rr=k%2?r*.62:r;p+=(k?'L':'M')+(Math.sin(a)*rr).toFixed(1)+' '+(-Math.cos(a)*rr).toFixed(1)}return `<path d="${p}Z" fill="none" stroke="#f3d27e" stroke-width="${3-i*.5}" transform="rotate(${i*11})"/>`}).join('')}</g>
  <circle cx="960" cy="410" r="360" fill="url(#sh)"/></svg>
 <div class="abs" id="s-cal" style="left:0;right:0;top:120px;text-align:center;opacity:0"><span class="ar" style="font-size:360px;line-height:1;color:#fde9ae;text-shadow:0 0 30px rgba(255,220,140,.9),0 0 90px rgba(255,200,120,.6)">ﷺ</span></div>
 <div class="abs" id="s-en" style="left:0;right:0;top:650px;text-align:center;opacity:0"><span class="pill" style="font-size:56px;background:rgba(251,243,228,.12);border:2px solid rgba(243,210,126,.6)">Sallallahu alayhi wa sallam</span></div>`,
 (t,el)=>{el.querySelector('#s-geo').setAttribute('transform',`translate(960 410) rotate(${t*7}) scale(${.9+.1*fin(t,T21,2)})`);
   pop(el.querySelector('#s-cal'),t,ls(21)-.1,{d:1.2,s:.5,y:0});pop(el.querySelector('#s-en'),t,cue('Sallallahu',21)-.1);life(el,t)});

// 15 · Sign-off + next episode (The Year of the Elephant)
scene(T22,999,`
 <svg class="abs" width="1920" height="1080"><defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4b98a"/><stop offset=".55" stop-color="#f9e0bd"/><stop offset="1" stop-color="#f1d29f"/></linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#eg)"/><circle cx="1500" cy="640" r="200" fill="#ffd98a" opacity=".55"/>
  ${cloud(300,160,.7)}${cloud(1300,110,.6)}
  <path d="M0 760 C 300 690 520 720 760 700 C 1050 675 1300 730 1920 690 L1920 1080 L0 1080Z" fill="#ecd5a7"/>${palm(1830,760,.8)}
  <path d="M0 860 C 380 800 700 840 1000 820 C 1320 800 1600 850 1920 820 L1920 1080 L0 1080Z" fill="#dfbe86"/></svg>
 <div class="abs" id="e-kids" style="left:40px;top:440px">${kidsSVG('kids3')}</div>
 <div class="abs" id="e-bye" style="left:740px;top:90px;width:1100px;text-align:center;opacity:0"><div class="title-xl" style="font-size:96px;text-shadow:0 4px 0 rgba(255,255,255,.5)">See you next time,</div><div class="title-xl" style="font-size:96px;color:#b8862c">insha'Allah!</div></div>
 <div class="abs card" id="e-next" style="left:830px;top:410px;width:900px;padding:26px 44px;display:flex;align-items:center;gap:34px;opacity:0">
  <svg width="220" height="200" viewBox="-110 -120 220 200"><rect x="-110" y="-120" width="220" height="200" rx="24" fill="#f6d8a8"/><circle cx="60" cy="-70" r="26" fill="#fff1c2"/>
   <path d="M-110 50 C -40 30 40 40 110 30 L110 80 L-110 80Z" fill="#dcb47a"/>${elephant(-10,0,.7)}</svg>
  <div><div style="font-size:32px;color:#9a7a4a;letter-spacing:3px">NEXT TIME · EPISODE 5</div><div class="serif" style="font-size:62px;color:var(--plum);line-height:1.08;margin-top:6px">The Year of the Elephant</div></div></div>
 <div class="abs" id="e-logo" style="left:1070px;top:770px;display:flex;align-items:center;gap:18px;opacity:0"><img src="logo-square.svg" width="90" height="90" style="border-radius:50%;box-shadow:0 6px 18px rgba(61,20,46,.3)"><span style="font-size:44px;color:var(--plum);font-weight:600">Noor Circles</span></div>`,
 (t,el)=>{animKids(el.querySelector('#kids3'),t,{wave:1});life(el,t);pop(el.querySelector('#e-bye'),t,ls(22),{s:.7});pop(el.querySelector('#e-next'),t,cue('Elephant',22)-1.4);pop(el.querySelector('#e-logo'),t,cue('Elephant',22)+.8)});
