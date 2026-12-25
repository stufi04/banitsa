import {charms,art} from './charms.js';
import {tr,fortuneText,translate,setLang,current} from './i18n.js';
const $=i=>document.getElementById(i), TAU=Math.PI*2, FRONT=Math.PI/2;
let N=12, S=TAU/N; // pieces, and the angle of one
const calm=matchMedia('(prefers-reduced-motion:reduce)');

// Cross-stitch border
const rows=['....#....','...###...','..##.##..','.##.#.##.','##.###.##','.##.#.##.','..##.##..','...###...','....#....'];
const st=rows.map((l,y)=>[...l].map((c,x)=>c=='#'?`<path d="M${x*4+.6} ${y*4+4.6}l2.800 2.800m0-2.800l-2.800 2.800" stroke="#a3121f" stroke-width="1.500"/>`:'').join('')).join('');
document.querySelectorAll('.stitch').forEach(e=>e.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44">${st}</svg>`)}")`);

// Fillings: crust from edge to ridge, the browning, the cut side, and what peeks through the filo
const kinds={
 cheese:{crust:['#8f4a12','#a85a17','#c97a22','#dd9632','#ecb04a','#f6c86a'],shine:'#ffe3a077',side:'#fff0cc',bits:130,
  bit(c,rnd){c.fillStyle=Math.random()<.8?'#fff8e6':'#f3e2b8';c.beginPath();c.ellipse(0,0,rnd(4,11),rnd(3,8),0,0,TAU);c.fill()}},
 leek:{crust:['#6f5a17','#8a7420','#b3942f','#cdb045','#dfc661','#eddb86'],shine:'#fbf3b877',side:'#a9c46c',bits:210,
  bit(c,rnd){ // sliced rings and green shreds
   if(Math.random()<.45){const r=rnd(7,14);c.lineWidth=r*.34;c.strokeStyle='#5f8f35';c.fillStyle='#dcebb0';c.beginPath();c.ellipse(0,0,r,r*.75,0,0,TAU);c.fill();c.stroke();c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,r*.45,r*.33,0,0,TAU);c.stroke()}
   else{c.lineWidth=rnd(4,7);c.strokeStyle=['#4d7d2c','#7fa944','#b9d27c'][Math.random()*3|0];c.beginPath();c.moveTo(-rnd(8,18),0);c.quadraticCurveTo(0,rnd(-8,8),rnd(8,18),0);c.stroke()}}},
 pumpkin:{crust:['#7d3208','#a04410','#c9601a','#e07a24','#ee9538','#f8b45a'],shine:'#ffd79a77',side:'#f58a1f',bits:230,
  bit(c,rnd){ // grated pumpkin, walnuts, a dusting of sugar
   const k=Math.random();
   if(k<.5){c.lineWidth=rnd(5,9);c.strokeStyle=k<.25?'#e8590c':'#ff8c1a';c.beginPath();c.moveTo(-rnd(8,20),0);c.quadraticCurveTo(0,rnd(-9,9),rnd(8,20),0);c.stroke()}
   else if(k<.65){c.fillStyle='#5c2f12';c.beginPath();c.ellipse(0,0,rnd(6,11),rnd(5,8),0,0,TAU);c.fill();c.lineWidth=2;c.strokeStyle='#a8703c';c.beginPath();c.moveTo(-5,0);c.lineTo(5,0);c.stroke()}
   else{c.fillStyle='#ffffffb0';for(let i=0;i<9;i++){c.beginPath();c.arc(rnd(-26,26),rnd(-26,26),rnd(1,3),0,TAU);c.fill()}}}},
};

// Pie texture: one coil of filo, painted once per filling
const T=1000;
function paintPie(kind){
 const k=kinds[kind], tex=document.createElement('canvas'); tex.width=tex.height=T;
 const c=tex.getContext('2d'), R=T/2, W=R/5.4, rnd=(a,z)=>a+Math.random()*(z-a);
 c.translate(R,R); c.fillStyle=k.crust[0]; c.beginPath(); c.arc(0,0,R,0,TAU); c.fill();
 const turns=6, rad=t=>W*.25+W*t/TAU, at=(t,o=0)=>[Math.cos(t)*(rad(t)+o),Math.sin(t)*(rad(t)+o)];
 const spot=()=>Math.sqrt(Math.random())*turns*TAU;
 c.lineCap='round'; c.lineJoin='round';
 [.98,.84,.66,.44,.2].forEach((w,i)=>{
  c.beginPath(); for(let t=0;t<turns*TAU;t+=.05)c.lineTo(...at(t)); c.lineWidth=W*w; c.strokeStyle=k.crust[i+1]; c.stroke();
 });
 for(let i=0;i<1500;i++){ // wrinkles across the coil
  const t=spot(), o=rnd(-.42,.1)*W, l=rnd(.15,.4)*W, s=rnd(-6,6)/Math.max(40,rad(t));
  c.beginPath(); c.moveTo(...at(t,o)); c.quadraticCurveTo(...at(t+s,o+l/2),...at(t+s/2,o+l));
  c.lineWidth=rnd(1,3.5); c.strokeStyle=Math.random()<.55?k.crust[0]+'55':k.shine; c.stroke();
 }
 for(let i=0;i<90;i++){ // browned patches
  const t=spot(),[x,y]=at(t,rnd(-.2,.2)*W);
  c.fillStyle='#7a350c26'; c.beginPath(); c.ellipse(x,y,rnd(10,38),rnd(6,18),t+FRONT,0,TAU); c.fill();
 }
 for(let i=0;i<k.bits;i++){ // the filling peeking through
  c.save(); c.translate(...at(spot(),rnd(-.36,.36)*W)); c.rotate(rnd(0,TAU)); k.bit(c,rnd); c.restore();
 }
 return tex;
}
const painted={};
let kind='cheese', tex;
function setKind(k){kind=kinds[k]?k:'cheese';tex=painted[kind]??=paintPie(kind)}

let taken=[], rot=.3, mode='idle', pick=-1, spin=null, pull=null, last=0;
const cv=$('pan'), x=cv.getContext('2d');
const crumbs=Array.from({length:110},()=>[Math.sqrt(Math.random())*.93,Math.random()*TAU,Math.random()*.008+.004]);

const left=()=>Array.from({length:N},(_,i)=>i).filter(i=>!taken.includes(i));
const wedge=(c,i,R)=>{c.beginPath();c.moveTo(0,0);c.arc(0,0,R,i*S,(i+1)*S);c.closePath()};

function draw(now){
 const dt=Math.min(.05,(now-last)/1000); last=now;
 const px=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1));
 if(px&&cv.width!==px)cv.width=cv.height=px;
 if(mode==='idle'&&!calm.matches&&document.activeElement!==cv)rot+=dt*.28;
 if(spin){
  const p=Math.min(1,(now-spin.t)/spin.ms); rot=spin.a+(spin.z-spin.a)*(1-(1-p)**3.4);
  if(p===1){const i=spin.i;spin=null;if(taken.includes(i)){mode='idle';say('taken')}else{pick=i;mode='ready'}ui()}
 }
 let out=0;
 if(pull){out=Math.min(1,(now-pull.t)/(calm.matches?1:650));}
 const w=cv.width,R=w*.385,h=w*.018;
 x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,w,w);
 x.fillStyle='#4a051066'; x.beginPath(); x.arc(w*.5,w*.525,R*1.17,0,TAU); x.fill();
 x.translate(w/2,w/2);
 // pan, handles turn with it
 x.save(); x.rotate(rot); x.strokeStyle='#5b6670'; x.lineWidth=w*.02;
 for(const a of [0,Math.PI]){x.save();x.rotate(a);x.beginPath();x.arc(R*1.13,0,R*.13,-1.4,1.4);x.stroke();x.restore()}
 x.restore();
 let q=x.createLinearGradient(-R,-R,R,R); q.addColorStop(0,'#e3e9ec'); q.addColorStop(.5,'#8a959d'); q.addColorStop(1,'#56616a');
 x.fillStyle=q; x.beginPath(); x.arc(0,0,R*1.14,0,TAU); x.fill();
 q=x.createLinearGradient(-R,-R,R,R); q.addColorStop(0,'#3d464d'); q.addColorStop(1,'#77828a');
 x.fillStyle=q; x.beginPath(); x.arc(0,0,R*1.08,0,TAU); x.fill();
 x.save(); x.rotate(rot); x.fillStyle='#e0a040';
 for(const [r,a,s] of crumbs){x.beginPath();x.arc(Math.cos(a)*r*R,Math.sin(a)*r*R,s*R*1.4,0,TAU);x.fill()}
 x.restore();
 const place=(i,dy)=>{
  const m=(i+.5)*S+rot, hot=i===pick&&mode!=='spin';
  let o=R*(hot?.05:.012), k=1;
  if(pull&&pull.i===i){const e=1-(1-out)**3;o=R*(.05+.2*e);k=1+.1*e}
  x.save(); x.translate(Math.cos(m)*o,Math.sin(m)*o+dy-(hot?h*.5:0)); x.rotate(rot); x.scale(k,k);
 };
 const live=left().sort((p,q)=>(p===pick)-(q===pick));
 const paint=l=>{
  for(const i of l){
   for(const [dy,col] of [[h,'#6b320c'],[h*.72,kinds[kind].side],[h*.36,'#a9611d']]){place(i,dy);wedge(x,i,R);x.fillStyle=col;x.fill();x.restore()}
  }
  for(const i of l){
   place(i,0); wedge(x,i,R); x.save(); x.clip(); x.drawImage(tex,-R,-R,2*R,2*R); x.restore();
   x.lineJoin='round'; x.lineWidth=w*(i===pick&&mode!=='spin'?.008:.002); x.strokeStyle=i===pick&&mode!=='spin'?'#fffaf0':'#7a350c'; x.stroke(); x.restore();
  }
 };
 paint(live.filter(i=>i!==pick)); paint(live.filter(i=>i===pick));
 // fixed light, so the turning reads as movement
 q=x.createRadialGradient(-R*.45,-R*.5,0,-R*.45,-R*.5,R*1.7); q.addColorStop(0,'#fff3c855'); q.addColorStop(.45,'#fff3c800'); q.addColorStop(1,'#3a0d1055');
 x.fillStyle=q; x.beginPath(); x.arc(0,0,R*1.08,0,TAU); x.fill();
 // marker: the place in front of you
 x.fillStyle='#fffaf0'; x.beginPath(); x.moveTo(0,R*1.13); x.lineTo(-w*.024,R*1.24); x.lineTo(w*.024,R*1.24); x.fill();
 if(pull&&out===1){const i=pull.i;pull=null;pick=-1;mode='shown';landed(i)}
 requestAnimationFrame(draw);
}


const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const [,route,ID]=location.pathname.match(/^\/(new|b)?\/?([a-z0-9]{10})?\/?$/)||[];
const shared=route==='b';
const langHome=/^\/(bg|en|es)\/?$/.test(location.pathname); // the home page at its own address per language
const isHome=langHome||/^\/(index\.html)?$/.test(location.pathname);
let solo=[];           // solo pan: charm index per piece
let room=null;         // shared pan, as the server describes it
let host=null;         // host key, when this browser made the banitsa
let hold=-1;           // the piece in our hand: ours on the server, still sliding on screen
let note=null;         // one-off message under the buttons, as a function so it follows the language
let onLang=()=>{};     // redraws the text that data-t can't reach

const say=(key,params)=>{note=()=>tr(key,params)};
const busy=()=>['spin','pull','wait'].includes(mode);
/** The fortune in a piece we are allowed to see. */
function fortune(i){
 const d=shared?room.draws.find(d=>d.slot===i):{c:solo[i],t:'',name:''};
 if(!d)return null;
 const c=charms[d.c]?d.c:12,[title,text]=fortuneText(c);
 // The host's own words are the headline, unless they chose a charm too: then both show.
 // Banitsas made before k existed: a clover with text nearly always meant no charm was chosen.
 const alone=d.t&&!d.k&&d.c===12;
 return {c,name:d.name,title:alone?d.t:title,text:alone?'':d.t||text,own:!!d.t};
}
function setSize(n){N=n;S=TAU/n}
function bakeSolo(){
 const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 solo=mix([0,...mix(charms.map((_,i)=>i).slice(1)).slice(0,N-1)]);taken=[];pick=-1;mode='idle';
}
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};

function ui(){
 const n=left().length, b=busy();
 $('spin').disabled=b||(shared&&!n); $('take').disabled=b||pick<0;
 $('spin').textContent=tr(n||shared?'spin':'again');
 $('say').textContent=note?note():mode==='spin'?tr('spinning'):!n?tr('empty'):pick>=0?tr('yours'):taken.length||shared?tr('left',{n}):tr('hint');
 if(shared)return guests();
 $('drawn').replaceChildren(...taken.map(i=>{const f=fortune(i),e=el('button');e.innerHTML=art(f.c);e.ariaLabel=e.title=f.title;e.onclick=()=>{if(!busy())reveal(i)};return e}));
}
function guests(){
 $('guests').replaceChildren(...room.draws.filter(d=>d.slot!==hold).map(d=>{
  const f=fortune(d.slot),li=el('li'),g=el('button','g'),i=el('span','i'),t=el('span');
  i.innerHTML=art(f.c);t.append(el('b','',f.name),' · '+(f.own&&f.text?`${f.title}: ${f.text}`:f.title));g.append(i,t);g.onclick=()=>{if(!busy())reveal(d.slot)};li.append(g);
  return li}));
}
function go(){
 if(busy())return;
 const l=left(); note=null;
 if(!l.length){if(!shared)bakeSolo();return ui()}
 const i=l[Math.random()*l.length|0], a=rot%TAU;
 let z=FRONT-(i+.5)*S; while(z<a+TAU*(calm.matches?0:4))z+=TAU;
 pick=-1; mode='spin'; spin={i,a,z,t:performance.now(),ms:calm.matches?1:4600}; ui();
}
async function take(i){
 if(busy()||i<0||taken.includes(i))return;
 note=null;
 if(shared){
  const name=$('guest').value.trim();
  if(!name){pick=i;mode='ready';say('needName');ui();$('guest').focus();return}
  pick=i;mode='wait';ui();
  // Kept until the server answers, so a retry after a lost connection gives the same piece.
  const k='try:'+ID, old=store.get(k), token=old?.name===name?old.token:crypto.getRandomValues(new Uint32Array(4)).join('-');
  store.set(k,{name,token});
  hold=i;
  const r=await api('/draw',{slot:i,name,token});
  if(!r.ok){
   hold=-1;mode='idle';pick=-1;
   if(r.data?.error==='taken')say('taken');
   else if(r.data?.error==='name')say('sameName',{name});
   else say(r.status?'failed':'offline');
   sync();ui();return;
  }
  store.set(k,null); i=hold=pick=r.data.slot; $('guest').value=''; apply(r.data);
 }
 pick=i; mode='pull'; pull={i,t:performance.now()}; ui();
}
function landed(i){
 if(shared){hold=-1;sync();store.set('drew:'+ID,true);document.body.classList.add('drew')}else taken.push(i);
 reveal(i);
}
function reveal(i){
 const f=fortune(i);
 for(const [id,s] of [['L',-1],['R',1]]){ // the piece, cut down the middle
  const c=$(id).getContext('2d'),R=370,a=-FRONT,H=Math.min(S,.6)/2; c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,400,400); c.translate(200,388);
  for(const [dy,col] of [[8,'#6b320c'],[4,kinds[kind].side],[0,0]]){
   c.save(); c.translate(0,dy); c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,s<0?a-H:a,s<0?a:a+H); c.closePath();
   if(col){c.fillStyle=col;c.fill()}else{c.clip();c.rotate(a-(i+.5)*S);c.drawImage(tex,-R,-R,2*R,2*R)}
   c.restore();
  }
 }
 $('charm').innerHTML=art(f.c); $('for').textContent=f.name?tr('for',f):''; $('for').hidden=!f.name;
 $('name').textContent=f.title; $('text').textContent=f.text; $('text').hidden=!f.text;
 $('name').className=f.title.length>80?'longer':f.title.length>32?'long':''; $('text').className=f.own?'own':'';
 ui(); if(!$('dlg').open)$('dlg').showModal();
}

// Shared banitsa
async function api(path,body,method='POST'){
 try{
  const r=await fetch(`/api/b/${ID}${path}`,{method,headers:{'content-type':'application/json',...(host&&{'x-host-key':host})},body:body&&JSON.stringify(body),signal:AbortSignal.timeout(12000)});
  return {ok:r.ok,status:r.status,data:await r.json()};
 }catch{return {ok:false,status:0}}
}
function sync(){
 taken=room.draws.map(d=>d.slot).filter(s=>s!==hold);
 if(mode==='ready'&&taken.includes(pick)){pick=-1;mode='idle';say('taken')}
}
function apply(r){room={title:r.title,size:r.size,draws:r.draws};if(N!==r.size)setSize(r.size);sync();ui()}
function live(){
 let ws, wait=1000, ping;
 const open=()=>{
  ws=new WebSocket(`${location.protocol==='https:'?'wss':'ws'}://${location.host}/api/b/${ID}/live`);
  ws.onopen=()=>{wait=1000;ping=setInterval(()=>ws.send('ping'),45000)};
  ws.onmessage=e=>{if(e.data==='pong')return;const d=JSON.parse(e.data);if(d.gone){ws.onclose=null;ws.close();clearInterval(ping);return gone()}apply(d)};
  ws.onclose=()=>{clearInterval(ping);setTimeout(open,wait);wait=Math.min(wait*2,20000)};
 };
 open();
}
function gone(offline){
 $('dlg').close();$('table').hidden=true;$('gone').hidden=false;
 if(offline){$('gtitle').dataset.t='noNet';$('gtext').dataset.t='noNetText'}
 retitle();translate();
}
async function copy(text,b){
 try{await navigator.clipboard.writeText(text);b.textContent=tr('copied')}
 catch{$('url').value=text;$('url').select();b.textContent=tr('selected')}
 setTimeout(()=>{b.textContent=tr(b.dataset.t);$('url').value=`${location.origin}/b/${ID}`},2500);
}
async function enter(){
 const m=location.hash.match(/^#host=([a-z0-9]{24})$/);
 host=m?.[1]||store.get('host:'+ID);
 document.body.classList.add('shared');
 const r=await api('',undefined,'GET');
 if(!r.ok)return gone(r.status!==404);
 if(!r.data.host)host=null;
 else store.set('host:'+ID,host);
 if(m)history.replaceState(null,'',location.pathname); // keep the host key out of a copied address
 // The white card now offers a banitsa of one's own; it moves up once this person has drawn
 $('ptitle').dataset.t='ownTitle';$('ptext').dataset.t='ownBlurb';$('pmake').dataset.t='ownMake';translate();
 document.body.classList.toggle('host',!!host);
 document.body.classList.toggle('drew',!!store.get('drew:'+ID));
 $('who').hidden=$('invite').hidden=false; $('hostbox').hidden=!host;
 $('url').value=`${location.origin}/b/${ID}`;
 $('copy').onclick=()=>copy($('url').value,$('copy'));
 $('share').hidden=!navigator.share; // phones and some computers have a share menu; elsewhere Copy does the job
 $('share').onclick=()=>navigator.share({title:document.title,text:tr('shareText'),url:`${location.origin}/b/${ID}`}).catch(e=>{if(e.name!=='AbortError')copy($('url').value,$('copy'))});
 $('hostlink').onclick=()=>copy(`${location.origin}/b/${ID}#host=${host}`,$('hostlink'));
 let sure=false; // forgotten when the language changes, since the button's label is then reset too
 onLang=()=>{sure=false;ui()};
 $('del').onclick=async()=>{
  if(!sure){sure=true;$('del').textContent=tr('delSure');return}
  const d=await api('',undefined,'DELETE'); if(d.ok)gone();else{say('failed');ui()}
 };
 $('table').hidden=false; apply(r.data); retitle(); live(); requestAnimationFrame(draw);
}

// Host's setup form
function setup(){
 $('make').hidden=false;
 const rows=[], box=$('rows');
 const add=()=>{
  const n=rows.length+1,d=el('div'),pic=el('i'),s=el('select'),t=el('input');
  s.append(new Option('',''),...charms.map((_,i)=>new Option('',i)));t.maxLength=160;
  const label=()=>{[...s.options].forEach((o,i)=>o.text=i?fortuneText(i-1)[0]:tr('random'));s.ariaLabel=tr('charmN',{n});t.ariaLabel=tr('textN',{n});show()};
  const show=()=>{if(s.value!=='')pic.innerHTML=art(+s.value);else if(t.value.trim())pic.innerHTML=art(12);else pic.textContent='?';
   t.placeholder=s.value!==''?fortuneText(+s.value)[1]:tr('ownText')};
  s.onchange=t.oninput=show;
  t.onpaste=e=>{ // a pasted list fills one row per line
   const l=e.clipboardData.getData('text').split(/\r?\n/).map(x=>x.trim()).filter(Boolean); if(l.length<2)return;
   e.preventDefault(); const at=n-1; if(at+l.length>+$('size').value){$('size').value=Math.min(30,at+l.length);fit()}
   l.forEach((x,k)=>{const r=rows[at+k];if(r){r.t.value=x.slice(0,160);r.show()}});
  };
  d.append(pic,s,t);box.append(d);rows.push({d,s,t,show,label});label();
 };
 const fit=()=>{const n=Math.max(2,Math.min(30,Math.floor(+$('size').value)||2));while(rows.length<n)add();rows.forEach((r,i)=>r.d.hidden=i>=n);return n};
 onLang=()=>{rows.forEach(r=>r.label());$('merr').textContent=''};
 $('size').oninput=()=>{if($('size').checkValidity())fit()}; fit();
 $('form').onsubmit=async e=>{
  e.preventDefault(); const n=fit(); $('bake').disabled=true; $('merr').textContent='';
  try{
   const r=await fetch('/api/b',{method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(12000),body:JSON.stringify({title:$('mtitle').value,size:n,fortunes:rows.slice(0,n).map(r=>({c:r.s.value===''?null:+r.s.value,t:r.t.value}))})});
   if(!r.ok)throw r.status;
   const {id,admin}=await r.json(); location.href=`/b/${id}#host=${admin}`;
  }catch(x){$('merr').textContent=tr(x===429?'tooMany':'failed');$('bake').disabled=false}
 };
}

const hit=e=>{
 const b=cv.getBoundingClientRect(),X=e.clientX-b.left-b.width/2,Y=e.clientY-b.top-b.height/2;
 if(Math.hypot(X,Y)>b.width*.41)return -1;
 const i=Math.floor((((Math.atan2(Y,X)-rot)%TAU+TAU)%TAU)/S); return taken.includes(i)?-1:i;
};
cv.addEventListener('mousedown',e=>e.preventDefault()); // keep mouse clicks from pausing the idle turn
cv.addEventListener('click',e=>take(hit(e)));
cv.addEventListener('keydown',e=>{
 if(busy())return;
 const l=left(); if(!l.length)return;
 const s={ArrowRight:1,ArrowLeft:-1}[e.key];
 if(s){e.preventDefault();note=null;const k=l.indexOf(pick);pick=k<0?l[0]:l[(k+s+l.length)%l.length];mode='ready';ui()}
 else if(e.key==='Enter'||e.key===' '){e.preventDefault();take(pick)}
});
$('spin').onclick=go;
$('take').onclick=()=>take(pick);
$('guest').onkeydown=e=>{if(e.key==='Enter'){if(pick>=0)take(pick);else go()}};
$('close').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dlg').onclose=()=>{if(mode==='shown')mode='idle';ui()};

const retitle=()=>{ // the host's own name for the banitsa stays as written
 const own=!$('table').hidden&&room?.title;
 $('title').textContent=own||tr('title');
 document.title=own||tr(route==='new'?'make':isHome?'pageTitle':'title');
};
function language(){
 translate();retitle();
 $('langnow').textContent=current().toUpperCase();$('langpick').querySelector('select').value=current();
 for(const b of document.querySelectorAll('#lang button'))b.setAttribute('aria-pressed',b.dataset.l===current());
}
const useLang=l=>{setLang(l);if(langHome)history.replaceState(null,'','/'+l);language();onLang()};
$('lang').onclick=e=>{const l=e.target.dataset.l;if(l)useLang(l)};
$('langpick').onchange=e=>useLang(e.target.value); // phones: the same choice as a dropdown

const showKind=()=>{for(const b of document.querySelectorAll('#kind button'))b.setAttribute('aria-pressed',b.dataset.k===kind)};
$('kind').onclick=e=>{const b=e.target.closest('button');if(b){setKind(b.dataset.k);store.set('kind',kind);showKind()}};

const TIP_URL='https://ko-fi.com/banitsa'; // support links are hidden if this is empty
if(TIP_URL){
 for(const e of document.querySelectorAll('.tip')){
  const a=e.matches('a')?e:e.querySelector('a');
  e.hidden=false;a.href=TIP_URL;
  a.onclick=v=>{ // a plain click opens the panel here; ctrl-click and the like still open Ko-fi itself
   if(v.ctrlKey||v.metaKey||v.shiftKey)return;
   v.preventDefault();$('info').close();
   if(!$('tipbox').querySelector('iframe')){ // loaded only on request, so Ko-fi sees nobody who didn't ask for it
    const f=el('iframe');f.title='Ko-fi';f.allow='payment *';f.onload=()=>{$('tipwait').hidden=true};
    f.src=TIP_URL+'/?hidefeed=true&widget=true&embed=true';$('tipbox').append(f);
   }
   $('tipbox').showModal();
  };
 }
 $('tipout').href=TIP_URL;
 $('tipclose').onclick=()=>$('tipbox').close();
 $('tipbox').onclick=e=>{if(e.target===$('tipbox'))$('tipbox').close()};
}

// Always the plain address, never someone's banitsa
for(const b of document.querySelectorAll('.site'))b.onclick=async()=>{
 const url=location.origin;
 if(navigator.share)try{await navigator.share({title:tr('title'),text:tr('siteText'),url});return}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);b.textContent=tr('siteCopied')}catch{b.textContent=url}
 setTimeout(()=>{b.textContent=tr('site')},2500);
};
$('imake').hidden=route==='new';
$('home').hidden=isHome; // every page but the main one
$('visit').hidden=!shared;
$('about').onclick=()=>$('info').showModal();
$('iclose').onclick=()=>$('info').close();
$('info').onclick=e=>{if(e.target===$('info'))$('info').close()};

setKind(store.get('kind'));showKind();
language();
if(route==='new')setup();
else if(shared&&ID)enter();
else if(!isHome)gone();
else{$('table').hidden=false;onLang=ui;bakeSolo();ui();requestAnimationFrame(draw)}
