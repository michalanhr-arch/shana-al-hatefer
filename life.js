// ---------- who is here. on: when they come (e = the moment), n: how many, v: metres a second, ab: stretch they walk
// up: 1 on the seam, 0 on the ground. far: came specially. 
const dry=e=>e.rain<.3;
const WALK=[
{n:120,v:[1.9,2.5],ab:[232,1262],up:1,far:1,dir:e=>e.H<12?-1:1,on:e=>e.work&&(e.am||e.pm),o:i=>({rush:1,bag:i%3==0,pack:i%3==1,umb:1+i%2,phone:i%5==2,h:1.7})},
{n:24,v:[1.6,2],ab:[180,884],up:1,dir:e=>e.H<12?1:-1,on:e=>e.am||e.pm||e.noon,o:i=>({bag:i%2,umb:2,pack:i%2==0,h:1.66})},
{n:19,v:[.55,.8],ab:[192,763],up:1,fam:1,on:e=>dry(e)&&e.H<21&&(e.sat&&e.day||e.H>15.2),o:i=>({push:1,kid2:i%3,h:1.7,hair:i%2})},
{n:9,v:[.6,.95],ab:[330,1262],up:1,fam:1,far:1,on:e=>dry(e)&&e.sat&&e.day,o:i=>({push:i%2,kid2:1+i%2,pack:1,h:1.72})},
{n:7,v:[3,3.7],ab:[0,1100],up:1,run:1,on:e=>dry(e)&&(e.am||e.eve||e.sat&&e.h<11),o:i=>({hair:i%2,cap:i%3==0,h:1.72})},
{n:8,v:[4.2,5.8],ab:[0,1262],up:1,bike:1,on:e=>dry(e)&&!e.late&&e.h>6,o:i=>({cap:i%2})},
{n:12,v:[.9,1.2],ab:[196,520],up:1,dog:1,on:e=>e.H<9.5||e.H>17&&e.H<25,o:i=>({h:1.68,umb:1,hair:i%2})},
{n:15,v:[.5,.75],ab:[400,1000],up:1,pair:1,on:e=>dry(e)&&e.H>18&&e.H<25.5,o:i=>({h:1.7})},
{n:8,v:[1.5,1.9],ab:[196,900],up:1,kids:1,on:e=>e.work&&e.h>7&&e.h<8.7||e.d.act==2&&e.day,o:i=>({pack:1,h:1.25,kid:1,umb:1+i%2})},
{n:4,v:[.45,.6],ab:[380,700],up:1,on:e=>dry(e)&&e.day,o:i=>({cane:1,back:0,cap:i%2,h:1.62})},
{n:44,v:[1.2,1.8],ab:[566,1262],up:1,far:1,dir:()=>-1,on:e=>e.match>.05,o:i=>({scarf:1,flag:i%5==0,h:1.72})},
{n:44,v:[1,1.6],ab:[572,1262],up:1,far:1,dir:()=>-1,on:e=>e.show>.05,o:i=>({cup:i%3==0,hair:i%2,skirt:i%4==0,h:1.69})},
{n:16,v:[.7,1.3],ab:[196,296],up:0,on:e=>e.day&&!e.am,o:i=>({h:1.7,umb:1+i%2,hair:i%2})},
{n:14,v:[.7,1.5],ab:[1000,1118],up:0,on:e=>!e.late&&e.h>6,o:i=>({h:1.7,bag:i%2,umb:1})},
{n:9,v:[.7,1.4],ab:[772,880],up:0,on:e=>e.H>9&&e.H<22.5,o:i=>({h:1.7,bag:1,hair:i%2,umb:1})},
{n:2,v:[.9,1.3],ab:[508,608],up:0,dog:1,on:e=>dry(e)&&e.stad<.1&&e.H>6,o:i=>({h:1.7,hair:i%2,cap:!(i%2)})},
{n:15,v:[.7,1.4],ab:[508,608],up:0,on:e=>dry(e)&&e.stad<.1&&e.H>6,o:i=>({h:1.7,hair:i%2,bag:i%4==0})},
{n:2,v:[1.2,1.4],ab:[300,1262],up:1,far:1,on:e=>e.H>22.5,o:i=>({h:1.7,phone:1})}];
// ---------- those who stay. x list, pose, y: height above the surface
const row=(a,b,n,s=1)=>Array.from({length:n},(_,i)=>lerp(a,b,(i+.5+(rnd(i*3+a)-.5)*.7)/n));
const STAY=[
{x:row(569,577,8),up:0,p:'cheer',on:e=>e.show>.1,o:{h:1.72}},
{x:[-118,-112,-97,-83,-79,-66],up:0,p:'lie',on:e=>dry(e)&&e.day,o:{h:1.7},blanket:1},
{x:[-105,-90,-72],up:0,p:'sit',on:e=>dry(e)&&e.day,o:{h:1.7},bench:1},
{x:row(222,336,13),up:1,p:'sit',on:e=>dry(e)&&(e.noon||e.eve||e.sat&&e.day),o:{h:1.65},bench:1},
{x:row(782,880,16),up:1,p:'sit',on:e=>dry(e)&&(e.H>11.6&&e.H<15.4||e.sat&&e.day),o:{h:1.65,cup:1},bench:1,far:1},
{x:[427,431.6,435,439.6,443,447.6,451,455.6],up:0,p:'sit',on:e=>e.H>7.5&&e.H<24&&dry(e)||e.H>7.5&&e.H<20,o:{h:1.65,cup:1},table:1},
{x:[469],up:0,p:'phone',on:e=>e.H>7&&e.H<24,o:{h:1.7,cap:1}},
{x:row(304,341,13),up:0,p:'dance',kid:1,on:e=>e.jets>.4&&e.h<20.5,o:{h:1.15,kid:1},wet:1},
{x:row(288,299,4),up:0,p:'stand',on:e=>e.jets>.4&&e.h<20.5,o:{h:1.7,hair:1}},
{x:row(545,594,12),up:0,p:'run',kid:1,rove:9,on:e=>dry(e)&&e.stad<.4&&e.H>14.8&&e.H<19.6,o:{h:1.3,kid:1}},
{x:row(545,594,16),up:0,p:'run',rove:12,on:e=>e.match>.5,o:{h:1.8}},
{x:row(520,602,13),up:0,p:'lie',on:e=>dry(e)&&e.stad<.05&&e.day,o:{h:1.7},blanket:1},
{x:Array.from({length:19},(_,i)=>i).filter(i=>rnd(i*7+2)<.72).map(i=>TX0+(i+1)*TW+.3),ter:1,face:-1,up:0,p:'sit',on:e=>dry(e)&&e.stad<.6&&(e.day&&e.H>9||e.H>9&&e.H<22),o:{h:1.68}},
{x:[617.2,631.2,641.2].map(x=>x),ter:1,face:-1,up:0,p:'sit',on:e=>dry(e)&&e.stad<.6&&e.day&&e.H>14,o:{h:1.68,hair:1,cup:1}},
{x:[511,515.5,529,541,557,566,581,597],up:0,p:'sit',on:e=>dry(e)&&e.stad<.05&&e.H>9&&e.H<23.5,o:{h:1.68},blanket:1},
{x:[590],face:1,up:0,p:'cheer',kid:1,on:e=>dry(e)&&e.stad<.05&&e.day&&e.H>14&&e.H<19.4,o:{h:1.35,kid:1}},
{x:row(655,690,7),up:0,p:'dance',kid:1,on:e=>dry(e)&&e.day&&(e.sat||e.H>15),o:{h:1.2,kid:1}},
{x:row(700,712,2),up:0,p:'phone',on:e=>dry(e)&&e.am,o:{h:1.68,binoc:1}},
{x:row(204,282,9),up:0,p:'lie',on:e=>dry(e)&&e.sat&&e.day&&e.d.act==2,o:{h:1.7},blanket:1,far:1},
{x:row(208,262,6),up:0,p:'dance',kid:1,on:e=>e.t>4&&e.t<5&&e.d.act==2&&e.day,o:{h:1.15,kid:1},puddle:1},
{x:row(905,972,9),up:0,p:'run',kid:1,rove:10,on:e=>dry(e)&&e.win<5.6&&e.day&&(e.sat||e.H>15),o:{h:1.35,kid:1}},
{x:row(886,896,3),up:0,p:'stand',on:e=>e.win>6&&e.day,o:{h:1.68,binoc:1,umb:1}}];
let PPL=[];{let id=0;const pt=(o,h)=>Object.assign({h},o);
 for(const K of WALK)for(let i=0;i<K.n;i++){const r=rnd(++id*1.7);PPL.push({K,i,id,x0:lerp(K.ab[0],K.ab[1],(i+r*.8)/K.n),v:lerp(...K.v,rnd(id+5)),d:rnd(id+9)<.5?-1:1,o:Object.assign({w:Math.floor(rnd(id*2.3)*21)},K.o(i)),r,vis:0})}
 for(const K of STAY)K.x.forEach((x,i)=>PPL.push({K,i,id:++id,x0:x,v:0,dd:K.face,d:rnd(id)<.5?-1:1,o:Object.assign({w:id*5%21},K.o),r:rnd(id),vis:0,st:1}))}
const tread=x=>{const i=Math.floor((x-TX0)/TW);return i<0||i>=TN?G(x):TZ(i)},surf=(K,x)=>K.up?D(x):K.ter?tread(x-.5):G(x);
// one figure at (x,z). Everyone is drawn the same way: one plain silhouette, dark by day and light by night
function put(c,P,p,x,z,d,pose,ph,A,cam){const K=p.K,h=p.o.h||1.7,S=1.25,col=P.ink;c.save();c.translate(x,-z);c.scale(d*S,S);c.globalAlpha=p.vis;
 const fig=(dx,hh,o,ps,pp)=>{c.save();c.translate(dx,0);person(c,hh,ps,pp,o,P,col);c.restore()};
 c.strokeStyle=P.ink;if(K.bench){line(c,.1,-.45,-.44,.45,-.44);line(c,.07,-.35,-.44,-.35,0);line(c,.07,.35,-.44,.35,0)}
 if(K.table){line(c,.09,.35,-.8,1,-.8);line(c,.06,.68,-.8,.68,0);line(c,.08,-.3,-.45,.2,-.45);line(c,.05,-.22,-.45,-.22,0);if(p.i%2){c.fillStyle=P.white;shape(c,[-.9,-2.45,.68,-3.1,2.26,-2.45]);outline(c,P,1,P.red);line(c,.05,.68,-.8,.68,-3)}}
 if(K.puddle){c.fillStyle=P.water;c.beginPath();c.ellipse(0,.02,1.3,.16,0,0,TAU);c.fill();outline(c,P,1,P.wl)}
 if(K.bike)bike(c,ph*1.3,p.o,col);else fig(0,h,p.o,pose,ph);
 if(K.fam){if(p.o.push)stroller(c,1.05,col,P);for(let j=0;j<(p.o.kid2||0);j++)fig(-.9-j*.7,1.05+.15*j,{kid:1,w:p.id+j,hair:(p.id+j)%2},pose,ph*1.5+j)}
 if(K.kids)fig(-1,h*.92,{kid:1,pack:1,w:p.id%9},pose,ph+1.4);
 if(K.pair)fig(.55,h*.94,{hair:1,w:p.id%9},pose,ph+.4);
 if(K.dog){dog(c,1.6,ph*1.7,col);c.strokeStyle=col;line(c,.025,.25,-.85,1.45,-.6)}
 c.restore()}
function people(c,P,e,cam,A,up,hits){P.rain=e.rain;for(const p of PPL){const K=p.K;if(!!K.up!=up||p.vis<.02)continue;let x=p.x,d=p.dd||p.d,pose=p.pose,ph=p.ph;if(x<cam.l-4||x>cam.r+4)continue;const z=p.cab?liftZ():surf(K,x);P.rain=p.cab||!K.up&&x>740&&x<882?0:e.rain;put(c,P,p,x,z,d,pose,ph,A,cam);if(hits)hits.push([p,x,z])}}
// ---------- the lift at the mall. Whoever crosses here waits at the door, walks in when the cabin is at their level, rides, and walks out on the other side
const LIFT={y:0,to:0,rest:1,u:1},LCAP=5,liftZ=()=>lerp(LZ0,LZ1,LIFT.y);
let LQ=[[],[]],LIN=[];
function stepLift(dt){LIN=[];LQ=[[],[]];for(const p of PPL){if(p.vis<=0){p.cab=p.wait=0;continue}if(p.cab)LIN.push(p);else if(p.wait)LQ[p.wait>0?0:1].push(p)}
 LQ[0].sort((a,b)=>b.x-a.x);LQ[1].sort((a,b)=>a.x-b.x);
 if(LIFT.u<1){LIFT.u=Math.min(1,LIFT.u+dt/2.6);LIFT.y=lerp(1-LIFT.to,LIFT.to,ss(LIFT.u));if(LIFT.u==1){LIFT.y=LIFT.to;LIFT.rest=0}return}
 LIFT.rest+=dt;const busy=LIN.some(p=>p.go),want=LIN.length||LQ[LIFT.to?0:1].length;if(LIFT.rest>1.5&&!busy&&want){LIFT.to=1-LIFT.to;LIFT.u=0}}
// a step of somebody near the lift; returns how far to move, or null when the lift does not concern them
function byLift(p,x,dir,dt){const lvl=LIFT.u<1?-1:LIFT.to,sp=clamp(p.v,1.1,2)*dt,to=t=>clamp(t-x,-sp,sp);
 if(!p.cab&&x>LX0&&x<LX1){p.cab=1;p.slot=x}
 if(p.cab){p.wait=0;if(lvl==(dir>0?1:0)){p.go=1;const m=dir*sp;if(x+m>=LX1||x+m<=LX0){p.cab=p.go=0;return dir*(sp+.02)}return m}
  const m=lvl<0?0:to(p.slot);p.go=lvl>=0&&Math.abs(p.slot-x)>.05;return m}
 const side=dir>0?0:1,door=dir>0?LX0:LX1,dist=(door-x)*dir;if(dist<=0||dist>14){p.wait=0;return null}
 const q=LQ[side],k=q.indexOf(p),rank=k<0?q.length:k,stop=.9+rank*.85;
 if(k==0&&dist<1&&lvl==side&&LIFT.rest>.5&&LIFT.rest<3&&!LIN.some(o=>o.go&&o.dd==-dir)&&LIN.length<LCAP){p.cab=1;p.wait=0;p.go=1;p.slot=dir>0?LX1-.6-.72*LIN.length:LX0+.6+.72*LIN.length;LIN.push(p);q.shift();return dir*Math.max(sp,dist+.02>1?sp:sp)}
 if(dist-p.v*dt>stop+(k<0?.3:0)&&k<0)return null;
 p.wait=dir;if(k<0)q.push(p);return dir*clamp(dist-stop,0,sp)}
function stepPeople(e,dt,A,cam){stepLift(dt);for(const p of PPL){const K=p.K,on=K.on(e)&&(e.d.act!=3||!K.up);p.vis=clamp(p.vis+(on?1:-1)*dt*1.1,0,1);if(!p.vis)continue;
 if(p.st){p.pose=K.p;p.ph=A*(K.p=='run'?9:K.p=='dance'?6:2)+p.r*9;p.x=p.x0;if(K.rove){const w=.55+p.r*.5,q=A*w+p.r*20;p.x=p.x0+Math.sin(q)*K.rove*.5+Math.sin(q*.43)*K.rove*.5;p.dd=Math.cos(q)>0?1:-1}}
 else{const[a,b]=K.ab,L=b-a;const dir=K.dir?K.dir(e):p.d;p.off=p.off||0;let m=null;if(K.up){const x=a+mod(p.x0-a+p.off,L);if(x>745&&x<791)m=byLift(p,x,dir,dt);else p.cab=p.wait=0}const still=m!=null&&Math.abs(m)<dt*.05;p.off+=m==null?dir*p.v*dt:m;const u=mod(p.x0-a+p.off,L);p.x=a+u;p.dd=dir;const s=1;p.pose=still?'stand':K.run?'run':'walk';p.ph=(p.off*dir)/(p.o.h||1.7)*(K.run?2.5:4.1)*s+p.r*9;p.vis=Math.min(p.vis,clamp(Math.min(u,L-u)/3,0,1)||.01)}}}
// ---------- the crowd in the stand and on the berm
function crowd(c,P,e,cam,A){if(cam.l>660||cam.r<515)return;const q=Math.max(e.match,e.show);const N=q>.02?1:(e.sat&&e.day||e.H>16&&e.H<20)&&dry(e)?.09:0;if(!N)return;c.globalAlpha=.62;
 for(let r=0;r<9;r++)for(let i=0;i<44;i++){const s=r*50+i;if(rnd(s)>(q>.02?q*.93:N))continue;const x=SX-SC-SARM+.9+(i+(r%2)*.45+rnd(s+7)*.6-.3)*(2*(SC+SARM)-1.8)/43.5,z=SZ(r)+.55,dx=Math.abs(x-SX),old=dx<SC&&r>3,seat=old?1:ss((sTurn(e.stad,r)-.85)/.15)*(dx<SC?1:ss((sArm(e.stad)-dx-.3)/.6));if(seat<.02)continue;c.globalAlpha=.62*seat;const j=q*(.5+.5*Math.sin(A*1.5-x*.16+rnd(s)*.7))**2*.22;c.fillStyle=c.strokeStyle=P.ink;const y=-z-j,b=(rnd(s+2)-.5)*.16,k=.86+rnd(s+4)*.26,hx=x+b,hy=y-.98*k,up=q>.3&&rnd(s+3)<.45,sw=Math.sin(A*1.3+rnd(s)*6)*.07;c.beginPath();c.moveTo(x-.2,-z);c.quadraticCurveTo(x-.27,y-.5*k,x-.21+b*.6,y-.7*k);c.quadraticCurveTo(hx-.05,y-.79*k,hx-.045,hy+.08);c.lineTo(hx+.045,hy+.08);c.quadraticCurveTo(hx+.05,y-.79*k,x+.21+b*.6,y-.7*k);c.quadraticCurveTo(x+.27,y-.5*k,x+.2,-z);c.fill();c.beginPath();c.ellipse(hx,hy,.092,.12,b,0,TAU);c.fill();if(rnd(s+5)<.4){c.beginPath();c.moveTo(hx-.1,hy-.05);c.lineTo(hx-.13,hy+.22);c.lineTo(hx+.02,hy+.1);c.fill()}
  c.lineCap=c.lineJoin='round';c.lineWidth=.07;c.beginPath();if(up){c.moveTo(x-.2+b*.6,y-.66*k);c.lineTo(x-.32,y-1.02*k);c.lineTo(x-.24+sw,y-1.42*k);c.moveTo(x+.2+b*.6,y-.66*k);c.lineTo(x+.33,y-1*k);c.lineTo(x+.25+sw,y-1.38*k)}else{c.moveTo(x-.2+b*.6,y-.64*k);c.lineTo(x-.29,y-.34);c.lineTo(x-.06,y-.22)}c.stroke()}c.globalAlpha=1;
 if(q>.02)for(let i=0;i<70;i++){const v=clamp((q-rnd(i+60)*.85)*7,0,1),seat=i%3,n=Math.floor(i/70*TN*3.5)%TN;if(!v)continue;const x=TX0+n*TW+(seat?.3+(seat-1)*.12+rnd(i)*.1:1.15+rnd(i)*.4),z=seat?tread(x-.6):TZ(n);c.save();c.globalAlpha=v;c.translate(x,-z);c.scale(-1,1);person(c,1.65,i%3?'sit':'cheer',A*1.8+i,{scarf:e.match>.02&&i%3==0,w:i%21,hair:i%2},P,P.ink);c.restore()}}
// ---------- animals
function animals(c,P,e,cam,A,w){const at=(x,z,s,f)=>{if(x<cam.l-6||x>cam.r+6)return;c.save();c.translate(x,-z);c.scale(s,Math.abs(s));f();c.restore()};
 const sil=(k,x,z,h,col,d=1)=>at(x,z,d*h/200,()=>{c.fillStyle=col;c.fill(SIL[k][0],'evenodd')});
 const calm=!e.am&&e.match+e.show<.1;
 // herons: by the stream, and by the winter pool while it has water or in the quiet hours
 sil('s79',-13,G(-13)-.05,1.5,P.ink,1);{c.globalAlpha=ss((e.win-5.5)/.4);if(e.win>5.5)sil('s79',898,G(898)-.05,1.5,P.ink,-1);c.globalAlpha=1}if(P.n)sil('s79',312,8.3,1.45,P.ink,1);
 const al=(v,f)=>{if(v>.01){c.globalAlpha=v;f();c.globalAlpha=1}},fd=(u,L,k=3)=>clamp(Math.min(u,L-u)/k,0,1);const F=P.k=='d'?'#ffffff':'#2f3b44',cutA=(k,x,z,h,d=1)=>at(x,z,d,()=>cut(c,k,h,P.ink,P.ink)),here=(i,a,b,sp)=>lerp(a,b,rnd(i+Math.floor((A+i*7)/sp)*13)),day=!P.n;
 // the ecological core and the river bank: crowded with animals at every hour, almost no people
 for(const[a,b,n]of[[54,184,1],[-126,-34,.7]]){const L=b-a;
  for(let i=0;i<11*n;i++){const u=mod(A*(1.1+.25*(i%3))*(i%2?1:-1)+i*37,L),x=a+u,d=i%2?1:-1;c.globalAlpha=fd(u,L);if(day)at(x,G(x),d*1.75,()=>beast(c,'mong',A*11+i,P.ink));else at(x,G(x),d*1.8,()=>beast(c,i%3==2?'porc':'jackal',A*(i%3==2?6:8)+i,P.ink,P))}c.globalAlpha=1;
  for(let i=0;i<5*n;i++){const x=a+L*(i+.4)/(5*n)+2*Math.sin(i),d=i%2?1:-1;if(day)cutA(x<0&&i%2?'nutria':'goose',x,G(x)-.04,x<0&&i%2?.95:1.5,d);else at(x,G(x),d*1.7,()=>beast(c,i%2?'jackal':'porc',Math.PI/2,P.ink,P))}
  if(day)for(let i=0;i<13*n;i++){const sp=5+i%3,kk=Math.floor((A+i*7)/sp),sx=z=>lerp(a+3,b-3,rnd(i+17))+(rnd(i+z*13)-.5)*14,u=mod((A+i*7)/sp,1),y=clamp(u/.2,0,1),x=lerp(sx(kk-1),sx(kk),ss(y)),hop=Math.sin(y*Math.PI)*2.2;at(x,G(x)+hop,(i%2?1:-1)*(i%3==1?2:1.5),()=>smallbird(c,A*9+i,P.ink,i%3==1))}
  if(day)for(let i=0;i<7*n;i++){const x=lerp(a,b,rnd(i+30));at(x+Math.sin(A*.9+i)*7,G(x)+8+i%4*2.2+Math.sin(A*1.3+i*2)*1.6,Math.cos(A*.9+i)>0?1.1:-1.1,()=>bird(c,1,A*11+i*2,P.ink))}
  const dg=win01(e.t,4.5,5.2,10.6,11.4);if(dg>.01)for(let i=0;i<12*n;i++){c.globalAlpha=dg;const x=a+L*rnd(i+3)+Math.sin(A*1.1+i*3)*2.6;at(x,G(x)+1+rnd(i)*3+Math.sin(A*2.3+i)*.5,1.5,()=>dragonfly(c,A,i%3?P.red:P.leafl))}c.globalAlpha=1}
 for(const x of[72,96,131,158])sil('s79',x,G(x)-.05,1.95,P.ink,x%2?1:-1);
 // elsewhere only the odd visitor, and only when it is quiet
 if(P.n)for(let i=0;i<2;i++){const u=mod(A*1.7+i*160,330),x=510-u;c.globalAlpha=fd(u,330)*(1-Math.max(e.match,e.show));at(x,G(x),-1.3,()=>beast(c,'jackal',A*8+i,P.ink,P));c.globalAlpha=1}
 // ducks on water
 for(let i=0;i<9;i++){const u=mod(rnd(i)*40+A*(.25+.1*rnd(i+3)),40),x=914+u;c.globalAlpha=fd(u,40)*ss((e.win-G(x)-.2)/.3);at(x,e.win,i%2?1:-1,()=>duck(c,A*3+i*5,P.ink,P))}
 for(let i=0;i<4;i++){const u=mod(i*6.5+A*.3,24),x=2+u;c.globalAlpha=fd(u,24,2)*ss((e.riv-G(x)-.2)/.3);at(x,e.riv,1,()=>duck(c,A*3+i*5,P.ink,P))}
 for(let i=0;i<5;i++){const u=mod(i*5+A*.6,20),x=5+u,z=lerp(1.6,e.riv-.8,rnd(i));c.globalAlpha=fd(u,20,2)*ss((z-G(x)-.3)/.3);at(x,z,1.4,()=>fish(c,P.wl))}
 c.globalAlpha=win01(e.t,5,5.6,10.4,11);if(c.globalAlpha>.01)for(let i=0;i<8;i++){const x=[62,300,340,712,722,745,750,40][i]+Math.sin(A*1.3+i*4)*3;at(x,G(x)+1.5+Math.sin(A*2.1+i),1.7,()=>dragonfly(c,A,P.red))}
 c.globalAlpha=P.n?1:win01(e.t,3.4,4,6.4,7);if(c.globalAlpha>.01)for(const x of[708,753,756]){const j=Math.max(0,Math.sin(A*2.2+x))**8;at(x,G(x)+j*.7,1.7,()=>frog(c,P.leafl))}
 c.globalAlpha=1;
 // migration: cranes in the autumn, storks in the spring, once across the view
 for(const[a,b,dir]of[[1,2.6,-1],[4.9,6.6,1]]){const p=(e.t-a)/(b-a);if(p<=0||p>=1||P.n||e.d.act==3)continue;for(let i=0;i<17;i++){const r=Math.ceil(i/2),x=cam.x+dir*((p-.5)*(cam.r-cam.l)*1.7-r*3.2),y=31+(i%2?1:-1)*r*.8+Math.sin(A+i)*.3;at(x,y,dir*2,()=>bird(c,1,A*5+i*.6,P.ink))}}
 // the few birds of the sections, crossing slowly
 if(!P.n)for(let i=0;i<30;i++){const u=mod(A*(3.4+rnd(i)*1.4)+i*52,1560),x=-160+u;c.globalAlpha=(1-e.rain)*fd(u,1560,30);if(c.globalAlpha>.01)at(x,24+i%4*2.6+Math.sin(A*.8+i),1.2,()=>bird(c,1,A*6+i,P.ink))}c.globalAlpha=1}
function reeds(c,P,e,cam,A){
 // the undergrowth of the core: high grass, as tall as a person and more
 if(cam.l<190&&cam.r>48){c.strokeStyle=P.leafl;c.lineCap='round';c.lineWidth=.055;c.beginPath();for(let i=0;i<620;i++){const x=50+i*.226+rnd(i)*.3;if(x<cam.l-2||x>cam.r+2)continue;const h=(.8+rnd(i+3)**2*3)*Math.min(1,(x-48)/8,(191-x)/7),b=(rnd(i+7)-.5)*.9+Math.sin(A*.9+x*.35)*.12,z=G(x)-.1;c.moveTo(x,-z);c.quadraticCurveTo(x+b*.2,-z-h*.6,x+b,-z-h)}c.stroke()}
 for(const[a,b,k,h]of[[-15,-8,'s67',2.6],[33,41,'s72',2.6],[704,712,'s67',2.4],[752,762,'s72',2.3],[888,899,'s67',2.2],[964,982,'s72',2.3]])for(let x=a,i=0;x<b;x+=2.6,i++){if(x<cam.l-3||x>cam.r+3)continue;c.save();c.translate(x,-G(x)+.3);c.transform(1,0,Math.sin(A*1.1+x)*.05,1,0,0);const s=h*(.8+rnd(i+a)*.5)/160;c.scale(s,s);c.fillStyle=P.leafl;c.fill(SIL[k][0],'evenodd');c.restore()}}
function leaves(c,P,e,cam,A){const q=win01(e.t,1,1.5,2.2,2.8)+.7*win01(e.t,4.9,5.3,5.8,6.3);if(q<.01||e.d.act==3)return;c.fillStyle=P.leafl;const a=Math.floor((cam.l-20)/2.4),b=Math.ceil((cam.r+20)/2.4);for(let i=a;i<b;i++){const o=A*.13+rnd(i),u=mod(o,1),x=i*2.4+rnd(i+9)*2-u*9+Math.sin(A*1.4+i)*1.2;if(x>690&&x<884||rnd(i+31)>.6)continue;const z=G(x)+(1-u)*(10+rnd(i+2)*5);c.globalAlpha=q*clamp(Math.min(u,1-u)*7,0,1);c.save();c.translate(x,-z);c.rotate(A*1.6+i);c.fillRect(-.14,-.08,.28,.16);c.restore()}c.globalAlpha=1}
