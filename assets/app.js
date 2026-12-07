const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// ---------- animated pixel scenes (hero + worlds) ----------
function scene(c,m){
const x=c.getContext('2d');let t=0,W=0,H=0,mx=0;
const rs=()=>{W=c.width=Math.ceil(c.offsetWidth/4);H=c.height=Math.ceil(c.offsetHeight/4)};
const R=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a|0,b|0,w|0,h|0)};
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*k|0)})`;
const hill=(i,s)=>Math.sin(i*.05*s)*7+Math.sin(i*.13*s+2)*3;
const stars=Array.from({length:70},(_,i)=>[(i*97)%211/211,(i*53)%97/97,i%3]);
c.parentNode.addEventListener('mousemove',e=>mx=e.clientX/innerWidth-.5);
function ground(off,base,top,body,s){for(let i=0;i<W;i++){const y=base+hill(i+off,s)|0;R(i,y,1,2,top);R(i,y+2,1,H,body)}}
function steve(px,py,f){R(px,py-12,5,5,'#e8b98a');R(px,py-12,5,1,'#4a2c0e');R(px,py-7,5,4,'#2aa5e8');const l=Math.sin(f*10)*1.5|0;R(px+l,py-3,2,3,'#3a3a9a');R(px+3-l,py-3,2,3,'#3a3a9a')}
function frame(){
 if(!c.offsetWidth){requestAnimationFrame(frame);return}
 if(c.width!==Math.ceil(c.offsetWidth/4))rs();
 t+=.016;const o=t*10;
 if(m==='ne'){
  for(let j=0;j<H;j+=4)R(0,j,W,4,mix([40,0,0],[120,20,10],j/H));
  for(let i=0;i<7;i++)R(i*W/7+4,0,8,6+i%3*4,'#f5d442');
  ground(o,H*.55,'#a33','#6b1818',1);
  for(let i=0;i<W;i++){const y=H*.82+Math.sin(i*.2+t*3)*1.5;R(i,y,1,H,'#ff7a1a');R(i,y,1,2,'#ffd23a')}
  const gx=W*.5+Math.sin(t*.5)*W*.22,gy=H*.28+Math.sin(t*1.3)*5;
  R(gx,gy,16,16,'#eee');R(gx+3,gy+6,3,2,'#555');R(gx+10,gy+6,3,2,'#555');R(gx+5,gy+11,6,2,'#bbb');
  for(let k=0;k<4;k++)R(gx+k*4,gy+16,2,4+Math.sin(t*4+k)*2,'#ddd');
  const f=(t%3)/3;R(gx-f*W*.45,gy+8+f*H*.45,4,4,'#ff6a00');R(gx-f*W*.45+1,gy+9+f*H*.45,2,2,'#ffe14a');
 }else if(m==='end'){
  R(0,0,W,H,'#0b0616');stars.forEach(s=>R(s[0]*W,s[1]*H*.7,1,1,s[2]?'#fff':'#a58bd6'));
  R(W*.08,H*.84,W*.84,H,'#d9d68c');R(W*.12,H*.9,W*.76,H,'#b9b46a');
  for(let i=0;i<8;i++){const px=W*(i+1)/9,h=18+(i*7)%22;R(px-2,H*.84-h,5,h,'#14101c');R(px-2,H*.84-h,1,h,'#6b21a8');
   const p=2+Math.sin(t*3+i)*.8;R(px-p/2,H*.84-h-6,p+2,p+2,'#ff4fa8')}
  const dx=(t*25)%(W+80)-40,dy=H*.25+Math.sin(t*2)*8,w=Math.sin(t*8)*5;
  R(dx,dy,22,5,'#111');R(dx+18,dy-2,8,6,'#222');R(dx+22,dy,2,1,'#e879f9');R(dx+4,dy-6-w,10,6+w,'#1c1228');R(dx+4,dy+5,10,5+w,'#1c1228');R(dx-8,dy+1,8,2,'#111');
 }else{
  const p=((t+(window.ph||0))/24)%1,d=Math.max(0,Math.min(1,.5+Math.cos(p*6.283)*.9));
  x.fillStyle=mix([10,16,48],[74,168,255],d);x.fillRect(0,0,W,H);
  if(d<.6)stars.forEach(s=>{x.globalAlpha=1-d/.6;R(s[0]*W,s[1]*H*.6,1,1,'#fff')});x.globalAlpha=1;
  const q=(p*2)%1,ax=W*(.1+.8*q),ay=H*.55-Math.sin(q*3.1416)*H*.45;
  if(p<.5){R(ax-5,ay-5,10,10,'#ffe066');R(ax-7,ay-3,14,6,'#ffe06655')}else{R(ax-4,ay-4,8,8,'#e8eefc');R(ax-1,ay-2,2,2,'#aab')}
  for(let i=0;i<5;i++){const cx=(i*W/4+t*(3+i))%(W+50)-25,cy=H*.12+i*7;x.globalAlpha=.4+d*.5;R(cx,cy,26,5,'#fff');R(cx+5,cy-3,14,4,'#fff')}x.globalAlpha=1;
  ground(o*.3+mx*30,H*.62,mix([20,40,40],[90,150,110],d),mix([15,30,30],[60,110,80],d),.6);
  ground(o+mx*60,H*.74,mix([20,90,20],[63,191,63],d),mix([40,25,10],[122,74,34],d),1.3);
  const sx=W*.3,sy=H*.74+hill(sx+o+mx*60,1.3)|0;steve(sx,sy,t);
 }
 requestAnimationFrame(frame)}
rs();frame()}
$$('canvas[data-m]').forEach(c=>scene(c,c.dataset.m));
$('#dn')?.addEventListener('click',()=>window.ph=((window.ph||0)+12));
// ---------- reveal + counters ----------
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
 const n=e.target.dataset.n;if(n){let v=0;const s=+n,iv=setInterval(()=>{v=Math.min(s,v+Math.ceil(s/30));e.target.textContent=v+(e.target.dataset.u||'');if(v>=s)clearInterval(iv)},35)}io.unobserve(e.target)}),{threshold:.2});
$$('.rv,[data-n]').forEach(e=>io.observe(e));
// ---------- tabs / segmented / filters ----------
function group(btns,fn){btns.forEach(b=>b.onclick=()=>{btns.forEach(x=>x.classList.toggle('on',x===b));fn(b)})}
group($$('.tabs button'),b=>$$('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t)));
group($$('.seg button'),b=>$$('.cs').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t)));
group($$('.flt button'),b=>$$('[data-tag]').forEach(e=>e.style.display=b.dataset.f==='all'||e.dataset.tag===b.dataset.f?'':'none'));
// ---------- mining + crafting lab ----------
if($('#sim')){
const c=$('#sim'),x=c.getContext('2d'),N=20,M=12,S=24;c.width=N*S;c.height=M*S;
const K={1:['dirt','#3fbf3f'],2:['dirt','#7a4a22'],3:['stone','#8d8d8d'],4:['coal','#333'],5:['iron','#d8a67a'],6:['diamond','#3ee6e6'],7:['wood','#5b3a14'],8:['leaf','#1f7a1f']};
const col={dirt:'#7a4a22',stone:'#8d8d8d',coal:'#333',iron:'#d8a67a',diamond:'#3ee6e6',wood:'#5b3a14'};
const REC={stonepick:{stone:3},ironpick:{iron:3},diamondpick:{diamond:3},bow:{wood:2,iron:1}};
let g,inv,sel='stone',place=false,made=[];
function gen(){g=Array.from({length:M},()=>Array(N).fill(0));inv={dirt:0,stone:0,coal:0,iron:0,diamond:0,wood:0};made=[];
 for(let i=0;i<N;i++){const s=4+Math.round(Math.sin(i*.6)+Math.random());
  for(let j=s;j<M;j++){const d=j-s;g[j][i]=d==0?1:d<3?2:Math.random()<.07?4:d>3&&Math.random()<.06?5:d>5&&Math.random()<.05?6:3}
  if(i%5==2){g[s-1][i]=7;g[s-2][i]=7;g[s-3][i]=8;g[s-3][i-1]=8;g[s-3][i+1]=8}}draw();ui()}
function draw(){x.fillStyle='#4aa8ff';x.fillRect(0,0,c.width,c.height);
 g.forEach((r,j)=>r.forEach((v,i)=>{if(!v)return;x.fillStyle=K[v][1];x.fillRect(i*S,j*S,S,S);x.strokeStyle='#0003';x.strokeRect(i*S,j*S,S,S);
  if(v==1){x.fillStyle='#4ade80';x.fillRect(i*S,j*S,S,5)}if(v>=4&&v<=6){x.fillStyle='#8d8d8d';x.fillRect(i*S+3,j*S+3,6,6);x.fillStyle=K[v][1];x.fillRect(i*S+13,j*S+12,6,6)}}))}
function ui(){$('#inv').innerHTML=Object.keys(inv).map(k=>`<button data-k="${k}" class="${k===sel?'on':''}"><i style="background:${col[k]}"></i>${L.n[k]} ${inv[k]}</button>`).join('');
 $$('#inv button').forEach(b=>b.onclick=()=>{sel=b.dataset.k;ui()});
 $$('.rc').forEach(b=>{const r=REC[b.dataset.r];b.classList.toggle('ok',Object.keys(r).every(k=>inv[k]>=r[k]))});
 $('#crafted').textContent=made.length?L.done+' '+made.join(', '):'';$('#pm').textContent=place?L.place:L.mine}
c.onclick=e=>{const b=c.getBoundingClientRect(),i=(e.clientX-b.left)/b.width*N|0,j=(e.clientY-b.top)/b.height*M|0;
 if(!place&&g[j][i]){const k=K[g[j][i]][0];if(g[j][i]!=8)inv[k]++;g[j][i]=0}
 else if(place&&!g[j][i]&&inv[sel]>0){inv[sel]--;g[j][i]={dirt:2,stone:3,coal:4,iron:5,diamond:6,wood:7}[sel]}
 draw();ui()};
$('#pm').onclick=()=>{place=!place;ui()};$('#rs').onclick=gen;
$$('.rc').forEach(b=>b.onclick=()=>{if(!b.classList.contains('ok'))return;const r=REC[b.dataset.r];Object.keys(r).forEach(k=>inv[k]-=r[k]);made.push(b.dataset.nm);if(navigator.vibrate)navigator.vibrate(40);ui()});
gen()}
