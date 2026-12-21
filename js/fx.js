// Visual effects: animated background, 3D ring, 3D card tilt, scroll bar
(()=>{
const d=document,$$=(s,r=d)=>[...r.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
d.addEventListener('DOMContentLoaded',()=>{
 d.body.insertAdjacentHTML('afterbegin','<div class="bgfx"><i class="o1"></i><i class="o2"></i><i class="gr"></i><b class="tw a"></b><b class="tw b"></b><b class="tw c"></b><b class="tw d"></b><b class="tw e"></b><b class="tw f"></b></div><canvas id="bg"></canvas><div id="sp"></div>');
 const cv=d.getElementById('bg'),g=cv.getContext('2d');let W,H,r,pts=[],mx=0,my=0,run=true;
 const rs=()=>{r=Math.min(devicePixelRatio||1,1.5);W=cv.width=innerWidth*r;H=cv.height=innerHeight*r;pts=Array.from({length:innerWidth<700?30:75},()=>({x:Math.random()*W,y:Math.random()*H,s:(.7+Math.random()*1.8)*r,v:(.08+Math.random()*.3)*r,p:Math.random()*6.28,k:Math.random()}))};
 rs();addEventListener('resize',rs);addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 d.addEventListener('visibilitychange',()=>{run=!d.hidden;if(run)tick()});
 const tick=()=>{if(!run)return;g.clearRect(0,0,W,H);const t=Date.now()/1000;
  pts.forEach(p=>{if(!rm){p.y-=p.v;p.x+=Math.sin(t+p.p)*.25*r}if(p.y<-10){p.y=H+10;p.x=Math.random()*W}p.px=p.x+mx*p.k*40*r;p.py=p.y+my*p.k*40*r;const a=.25+.55*Math.abs(Math.sin(t*.8+p.p));g.fillStyle=`rgba(${p.k>.7?'246,217,159':'202,152,79'},${a})`;g.beginPath();g.arc(p.px,p.py,p.s,0,6.283);g.fill()});
  g.lineWidth=r*.6;for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],dx=a.px-b.px,dy=a.py-b.py,q=dx*dx+dy*dy,m=(130*r)**2;if(q<m){g.strokeStyle=`rgba(202,152,79,${.16*(1-q/m)})`;g.beginPath();g.moveTo(a.px,a.py);g.lineTo(b.px,b.py);g.stroke()}}
  if(!rm)requestAnimationFrame(tick)};tick();
 const sp=d.getElementById('sp');addEventListener('scroll',()=>sp.style.transform=`scaleX(${scrollY/Math.max(1,d.documentElement.scrollHeight-innerHeight)})`,{passive:true});
});
// 3D tilt for cards
let hot=null;
d.addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const c=e.target.closest&&e.target.closest('.t3d,.tilt');if(hot&&hot!==c){hot.classList.remove('hot');hot=null}if(!c)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;c.style.setProperty('--ry',((x-.5)*18).toFixed(1)+'deg');c.style.setProperty('--rx',((.5-y)*14).toFixed(1)+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.classList.add('hot');hot=c});
// 3D rotating ring
const ring=(el,items)=>{
 el.innerHTML=`<div class="ringw"><div class="ring">${items.map((w,i)=>`<article class="it"><span class="n">0${i+1}</span><span class="ic">${w.i}</span><h3>${w.t}</h3><p>${w.d}</p><div class="stat"><b>${w.k}</b><small>${w.l}</small></div></article>`).join('')}</div></div><div class="rctl"><button class="btn o" aria-label="Previous">‹</button><span>${items.map(()=>'<i></i>').join('')}</span><button class="btn o" aria-label="Next">›</button></div>`;
 const w=$$('.ringw',el)[0],rg=$$('.ring',el)[0],its=$$('.it',el),ds=$$('.rctl i',el),n=its.length,S=52;let a=0,t=0,hov=0,drag=0,x0=0,t0=0,moved=0,tx=0,ty=0,Rz=0,off=[];
 const size=()=>{const c=Math.min(310,el.clientWidth*.74);el.style.setProperty('--w',c+'px');Rz=c/2/Math.tan(S/2*Math.PI/180)};size();addEventListener('resize',size);
 const[pv,nx]=$$('.rctl button',el);pv.onclick=()=>t=Math.round(t)-1;nx.onclick=()=>t=Math.round(t)+1;ds.forEach((x,i)=>x.onclick=()=>{const c=((Math.round(t)%n)+n)%n;t=Math.round(t)+(i-c)});
 w.onpointerdown=e=>{drag=1;moved=0;x0=e.clientX;t0=t};w.onpointermove=e=>{const b=w.getBoundingClientRect();tx=((e.clientX-b.left)/b.width-.5)*10;ty=-((e.clientY-b.top)/b.height-.5)*6;if(drag){const dx=e.clientX-x0;if(Math.abs(dx)>6)moved=1;t=t0-dx/150}};
 const up=()=>{if(drag){drag=0;t=Math.round(t)}};w.onpointerup=up;w.onpointerleave=()=>{up();hov=0;tx=ty=0};w.onpointerenter=()=>hov=1;
 its.forEach((x,i)=>x.onclick=()=>{if(!moved)t+=Math.round(off[i])});
 if(!rm)setInterval(()=>{if(!hov&&!drag&&!document.hidden)t=Math.round(t)+1},4500);
 const f=()=>{a+=(t-a)*.09;its.forEach((x,i)=>{let o=(((i-a)%n)+n)%n;if(o>n/2)o-=n;off[i]=o;const z=Math.abs(o);x.style.transform=`rotateY(${o*S}deg) translateZ(${Rz}px)`;x.style.opacity=Math.max(0,1.1-z*.5);x.style.visibility=z>1.6?'hidden':'visible';x.style.zIndex=10-Math.round(z*3);x.classList.toggle('front',z<.4)});
  const c=((Math.round(a)%n)+n)%n;ds.forEach((x,i)=>x.classList.toggle('on',i==c));rg.style.transform=`translateZ(-${Rz}px) rotateX(${ty}deg) rotateY(${tx}deg)`;requestAnimationFrame(f)};f()};
window.FX={ring};
})();
