const G={"book": ["assets/p/07.jpg", "assets/p/08.jpg", "assets/p/05.jpg", "assets/p/06.jpg", "assets/p/09.jpg", "assets/p/03.jpg", "assets/p/01.jpg", "assets/p/02.jpg", "assets/p/04.jpg", "assets/p/10.jpg", "assets/p/1.jpg", "assets/p/8.jpg", "assets/p/10.jpg"], "film": ["assets/p/51.jpg", "assets/p/53.jpg", "assets/p/22.jpg", "assets/p/72.jpg", "assets/p/78.jpg", "assets/p/74.jpg", "assets/p/37.jpg", "assets/p/48.jpg", "assets/p/33.jpg", "assets/p/36.jpg", "assets/p/34.jpg", "assets/p/25.jpg"], "deck": ["assets/p/12.jpg", "assets/p/13.jpg", "assets/p/15.jpg", "assets/p/16.jpg", "assets/p/49.jpg", "assets/p/55.jpg", "assets/p/61.jpg", "assets/p/32.jpg", "assets/p/90.jpg", "assets/p/82.jpg", "assets/p/n3.jpg", "assets/p/n9.jpg"], "col": ["assets/p/18.jpg", "assets/p/19.jpg", "assets/p/64.jpg", "assets/p/59.jpg", "assets/p/20.jpg", "assets/p/23.jpg", "assets/p/71.jpg", "assets/p/79.jpg", "assets/p/63.jpg", "assets/p/n1.jpg", "assets/p/81.jpg", "assets/p/70.jpg"], "ring": ["assets/p/30.jpg", "assets/p/38.jpg", "assets/p/39.jpg", "assets/p/41.jpg", "assets/p/43.jpg", "assets/p/45.jpg", "assets/p/35.jpg", "assets/p/60.jpg", "assets/p/80.jpg", "assets/p/84.jpg", "assets/p/n4.jpg", "assets/p/n5.jpg", "assets/p/n6.jpg", "assets/p/n7.jpg"], "line": ["assets/p/65.jpg", "assets/p/66.jpg", "assets/p/67.jpg", "assets/p/85.jpg", "assets/p/87.jpg", "assets/p/89.jpg", "assets/p/47.jpg", "assets/p/n11.jpg", "assets/p/n12.jpg", "assets/p/n13.jpg", "assets/p/n14.jpg", "assets/p/24.jpg"]},ONE={"hero": "assets/p/14.jpg", "new": "assets/p/07.jpg", "fam": "assets/p/11.jpg", "now": "assets/p/57.jpg", "family": "assets/p/family5.jpg", "final": "assets/p/21.jpg"};
const img=(s,a='Family photo')=>`<img src="${s}" alt="${a}" draggable="false">`;
document.querySelectorAll('[data-p]').forEach(e=>{if(ONE[e.dataset.p])e.innerHTML=img(ONE[e.dataset.p])});
document.querySelectorAll('[data-g]').forEach(e=>e.innerHTML=G[e.dataset.g].map(s=>`<div class="ph">${img(s)}</div>`).join(''));
const S=document.querySelectorAll('section'),nav=document.querySelector('nav');let i=0,on=false,ac,t,k=0;
function go(x){i=Math.max(0,Math.min(S.length-1,x));document.body.classList.toggle('dark',i==0||i==S.length-1);S.forEach((s,j)=>s.classList.toggle('on',j==i));nav.style.display=i?'flex':'none';n.textContent=(i+1)+'/'+S.length;scrollTo(0,0)}
const song=new Audio('assets/music/song.mp3');song.loop=true;let noSong=false;song.onerror=()=>{noSong=true;if(on)music(true)};
function music(v){on=v;m.classList.toggle('play',v);clearInterval(t);if(!v){song.pause();return}if(!noSong){song.play().catch(()=>{});return}
ac=ac||new AudioContext();ac.resume();t=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime;
o.frequency.value=[262,330,392,523,220,262,330,440,175,220,262,349,196,247,294,392][k++%16];
g.gain.setValueAtTime(.08,a);g.gain.exponentialRampToValueAtTime(.001,a+1.5);o.connect(g).connect(ac.destination);o.start();o.stop(a+1.5)},480)}
let x0;addEventListener('touchstart',e=>x0=e.touches[0].clientX);
addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(i&&Math.abs(d)>70)go(i+(d<0?1:-1))});

function burst(){}
const C=document.querySelectorAll('.curtain');
function royal(){C.forEach(e=>e.classList.add('show'));setTimeout(()=>{go(1);C.forEach(e=>e.classList.add('open'))},700);setTimeout(()=>C.forEach(e=>e.classList.remove('show','open')),2500)}

// swipes on interactive pieces must not change the chapter
const own=e=>['touchstart','touchend'].forEach(t=>e.addEventListener(t,v=>v.stopPropagation()));
function swipe(el,fn){let x=null;own(el);el.onpointerdown=e=>x=e.clientX;el.onpointerup=e=>{if(x!==null)fn(e.clientX-x,e);x=null}}
const zm=document.getElementById('zoom'),show=s=>{zm.firstElementChild.src=s;zm.classList.add('on')};zm.onclick=()=>zm.classList.remove('on');own(zm);
// book: heart cover + wedding pages
const pages=['assets/h6.jpg',...G.book];book.innerHTML=pages.map((s,j)=>`<div class="leaf${j?'':' heart'}" style="z-index:${99-j}">${img(s,'Wedding photo')}</div>`).join('');
let pg=0;function turn(d){pg=(pg+d+pages.length)%pages.length;[...book.children].forEach((l,j)=>l.classList.toggle('turned',j<pg));pn.textContent=(pg+1)+' of '+pages.length}
turn(0);swipe(book,d=>turn(d>30?-1:1));prev.onclick=()=>turn(-1);nx.onclick=()=>turn(1);
// card deck
const deck=document.querySelector('.deck');const fan=()=>[...deck.children].forEach((c,j,a)=>{c.style.zIndex=a.length-j;c.style.transform=`rotate(${j?(j%2?4:-4):0}deg)`;c.style.opacity=j<4?1:0});fan();
let busy=0;swipe(deck,d=>{if(busy)return;busy=1;const c=deck.firstElementChild;c.style.transform=`translateX(${d<0?-130:130}%) rotate(${d<0?-20:20}deg)`;setTimeout(()=>{deck.append(c);fan();busy=0},400)});
// 3D ring
const ring=document.querySelector('.ring'),N=ring.children.length;[...ring.children].forEach((c,j)=>c.style.transform=`rotateY(${j*360/N}deg) translateZ(420px)`);
let ang=0,px=null,moved=0;const st=ring.parentElement;own(st);
st.onpointerdown=e=>{px=e.clientX;moved=0;st.dn=e.target};addEventListener('pointermove',e=>{if(px===null)return;ang+=(e.clientX-px)*.4;moved+=Math.abs(e.clientX-px);px=e.clientX});
addEventListener('pointerup',()=>{if(px!==null&&moved<6&&st.dn.tagName=='IMG')show(st.dn.src);px=null});addEventListener('pointercancel',()=>px=null);
(function spin(){if(px===null)ang+=.15;ring.style.transform=`translateZ(-420px) rotateY(${ang}deg)`;requestAnimationFrame(spin)})();
document.querySelectorAll('.album img,.line img,.loop img,.step img').forEach(e=>e.onclick=()=>show(e.src));
// scratch card: reveals fully once enough is cleared
const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,300,300);gr.addColorStop(0,'#f4dc9b');gr.addColorStop(1,'#a87b2c');x.fillStyle=gr;x.fillRect(0,0,300,300);x.fillStyle='#2a0712';x.font='24px serif';x.textAlign='center';x.fillText('Scratch here',150,158);x.globalCompositeOperation='destination-out';
let hits=new Set();c.onpointermove=c.onpointerdown=e=>{const b=c.getBoundingClientRect(),u=(e.clientX-b.left)*300/b.width,v=(e.clientY-b.top)*300/b.height;x.beginPath();x.arc(u,v,28,0,7);x.fill();hits.add((u/50|0)+','+(v/50|0));if(hits.size>20)c.classList.add('done')};own(c);
document.querySelectorAll('.loop').forEach(f=>{const n=f.children.length;[...f.children].forEach(e=>{const d=e.cloneNode(true);d.firstChild.onclick=()=>show(d.firstChild.src);f.append(d)});
let pos=0,hold=0;const stop=()=>hold=Date.now()+3000;['touchstart','touchmove','touchend','pointerdown','wheel'].forEach(t=>f.addEventListener(t,e=>{e.stopPropagation();stop()}));
setInterval(()=>{const w=f.children[n].offsetLeft-f.children[0].offsetLeft;if(!w)return;if(Date.now()<hold)pos=f.scrollLeft;else pos+=1;pos%=w;if(Date.now()>=hold||f.scrollLeft>=w)f.scrollLeft=pos},25)});
function theEnd(){C.forEach(e=>{e.style.transition='none';e.classList.add('show','open')});void document.body.offsetWidth;
C.forEach(e=>{e.style.transition='';e.classList.remove('open')});
setTimeout(()=>{document.getElementById('end').classList.add('on');nav.style.display='none';C.forEach(e=>e.classList.add('open'))},2100);
setTimeout(()=>C.forEach(e=>e.classList.remove('show','open')),3900)}

// slide 8: even grid, wide photos take a full row
document.querySelectorAll('.album .ph img').forEach(e=>{const f=()=>e.parentElement.classList.toggle('wide',e.naturalWidth>e.naturalHeight);e.complete?f():e.onload=f});
