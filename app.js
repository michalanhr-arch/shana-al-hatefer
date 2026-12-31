{
const $=i=>document.getElementById(i),cv=$('c'),c0=cv.getContext('2d'),nv=document.createElement('canvas'),nx=nv.getContext('2d'),yr=$('yr'),yc=yr.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cx=c0,RS=0,T=0,A=0,play=!calm,rate=1,W=0,H=0,R=1,man=null,idle=0,sel=null,hits=[],cam={x:1120,w:74},now=0,NS=0,dirty=1;
const size=()=>{R=RS||Math.min(devicePixelRatio||1,2);PX=R;W=cv.clientWidth;H=cv.clientHeight;for(const[c,w,h]of[[cv,W,H],[yr,yr.clientWidth,yr.clientHeight]]){c.width=Math.round(w*R);c.height=Math.round(h*R)}nv.width=cv.width;nv.height=cv.height;dirty=1};
const zoom=()=>clamp(W/1050,.5,1.25);
function view(){const q=man||camAt(T),w=q.w*zoom()*(man?1:lerp(.78,1,ss((q.w-110)/110))),k=W/w,zc=lerp(8.2,13,clamp((q.w-150)/150,0,1))+(ss((q.x-690)/70)-ss((q.x-930)/60))*4*(W>H?1:.4)+-1.5*ss((70-q.x)/60)*(1-ss((q.w-150)/100)),y0=H*.74;return{x:q.x,w,k,l:q.x-w/2,r:q.x+w/2,zc,y0,t:-(zc+y0/k),b:-(zc-(H-y0)/k),lift:Math.max(0,zc-8.2)+Math.max(0,(y0/k-27)*.5)}}
function world(P,e,cam,hit){const c=cx;VK=cam.k;c.setTransform(R,0,0,R,0,0);c.fillStyle=P.paper;c.fillRect(0,0,W,H);
 const u=P.n?clamp((mod(e.h-e.set+2,24)-2)/(24-e.set+e.rise),0,1):clamp((e.h-e.rise)/(e.set-e.rise),0,1),sx=W*(.96-.92*u),sy=H*(.5-.24*Math.sin(Math.PI*u)),r=Math.min(30,W*.035),clear=1-ss(e.rain/.6);
 // the sky: a cool wash above, the sun as a soft red light, and a wide glow over the horizon at dawn and at dusk
 const hy=cam.y0-6*cam.k,tw=Math.max(1-Math.min(1,Math.abs(e.h-e.set+.2)/2.2),1-Math.min(1,Math.abs(e.h-e.rise-.2)/2.2)),dusk=ss(tw)*(1-.7*e.rain);
 if(!P.n){glow(c,W*.5,-H*.1,W*.8,.6,P.water,.34);glow(c,sx,hy,W*.62,.42,P.red,.5*dusk);glow(c,sx,sy,r*7,1,P.red,(.24+.12*dusk)*clear)}else{glow(c,W*.5,hy,W*.75,.34,P.water,.5);glow(c,W*.5,hy,W*.7,.36,P.red,.34*dusk);glow(c,(W/2)+(566-cam.x)*cam.k,hy,75*cam.k,.6,P.light,.24*e.match);glow(c,(W/2)+(589-cam.x)*cam.k,hy,75*cam.k,.7,P.red,.42*e.show);glow(c,sx,sy,r*5,1,P.light,.16*clear)}
 if(clear>.01){c.globalAlpha=clear*(P.n?1:.8);c.fillStyle=P.n?P.light:P.red;c.beginPath();if(P.n){const f=Math.atan2(-.2,-.45);c.arc(sx,sy,r,f+1.035,f+TAU-1.035);c.arc(sx-r*.45,sy-r*.2,r*.86,f+TAU-1.55,f+1.55,true)}else c.arc(sx,sy,r,0,TAU);c.fill();if(P.n){c.fillStyle=P.ink;for(let i=0;i<60;i++){c.globalAlpha=clear*(.2+.4*rnd(i+2));c.fillRect(rnd(i)*W,rnd(i+50)*H*.5,1.6,1.6)}}c.globalAlpha=1}
 const S=()=>c.setTransform(cam.k*R,0,0,cam.k*R,(W/2-cam.x*cam.k)*R,(cam.y0+cam.zc*cam.k)*R);S();
 backdrop(c,P,e,cam);c.setTransform(R,0,0,R,0,0);glow(c,P.n?W*.5:sx,hy,W*.62,.42,P.red,(P.n?.12:.3)*dusk);weather(c,P,e,A,W,H);S();
 const tr=d=>{for(const t of TREES)if(t.dep==d&&t.x>cam.l-9&&t.x<cam.r+9)drawTree(c,t,P,e,A)};
 tr(1);city(c,P,e,cam);structures(c,P,e,cam,A);crowd(c,P,e,cam,A);ground(c,P,e,cam);runoff(c,P,e,cam,A);
 pool(c,P,W0-60,72,e.riv,cam,A,e,1);pool(c,P,298,347,8.5,cam,A,e,0);pool(c,P,704,760,e.eco,cam,A,e,e.roof>.1);island(c,P,e,cam,A);pool(c,P,885,1000,e.win,cam,A,e,0);
 stones(c,P,cam);cutline(c,P,cam,e);terraces(c,P,cam);lawn(c,P,e,cam,A);pontoons(c,P,e,cam);tr(0);jets(c,P,A,e,cam);people(c,P,e,cam,A,false,hit);reeds(c,P,e,cam,A);
 deck(c,P,e,cam,A);people(c,P,e,cam,A,true,hit);animals(c,P,e,cam,A);leaves(c,P,e,cam,A);
 if(sel&&sel.vis>.1){const ab=sel.K.ab||[sel.x-9,sel.x+9],z=x=>surf(sel.K,x)+3.6;c.strokeStyle=c.fillStyle=P.red;c.lineWidth=.17;c.setLineDash([1.2,.8]);c.beginPath();for(let x=Math.max(ab[0],cam.l-5);x<=Math.min(ab[1],cam.r+5);x+=1)c.lineTo(x,-z(x));c.stroke();c.setLineDash([]);for(const x of ab){disc(c,x,-z(x),.5)}line(c,.1,sel.x,-z(sel.x),sel.x,-z(sel.x)+1.2);disc(c,sel.x,-z(sel.x),.34)}
 c.setTransform(R,0,0,R,0,0);grain(c,P,W,H);clock(P,e);place(P)}
// the only words: the date and the hour
const MON=['באוקטובר','בנובמבר','בדצמבר','בינואר','בפברואר','במרץ','באפריל','במאי','ביוני','ביולי','באוגוסט','בספטמבר'];
// a rolling clock: every number slides up into its window without stopping when time is fast, and rests a little when it is slow
function roll(c,f,v,rate,x,y,lh,wd){const i=Math.floor(v),w=clamp(rate*.36,.04,.8),r=w>=1?v-i:ss((v-i-1+w)/w);if(r<.002){c.fillText(f(i),x,y);return}
 c.save();c.beginPath();c.rect(c.textAlign=='right'?x-wd:x-wd/2,y-lh*.5,wd,lh);c.clip();const g=c.globalAlpha;c.globalAlpha=g*clamp(1.35-r*1.35,0,1);c.fillText(f(i),x,y-r*lh);c.globalAlpha=g*clamp(r*1.35,0,1);c.fillText(f(i+1),x,y+(1-r)*lh);c.restore()}
function clock(P,e){const c=cx,s=clamp(W*.0165,16,26),lh=s*1.32,X=W-Math.max(18,W*.026),y=Math.max(16,H*.035)+s*.5,y2=y+lh;c.setTransform(R,0,0,R,0,0);c.font='300 '+s+'px Mod,Arial';c.fillStyle=P.ink;c.textBaseline='middle';
 const dw=Math.max(...'0123456789'.split('').map(q=>c.measureText(q).width))*1.04,hr=(hourAt(e.s+.05)-hourAt(e.s-.05))*10,yr=(yearAt(e.s+.05)-yearAt(e.s-.05))*10;
 // time runs fast, so the clock steps calmly: the first, tenth and twentieth of a month, and every half hour
 c.textAlign='center';c.direction='ltr';roll(c,q=>['1','10','20'][mod(q,3)],e.tt*3+.1,yr*3,X-dw,y,lh,dw*2.2);
 c.direction='rtl';c.textAlign='right';roll(c,q=>MON[mod(q,12)],e.tt+.1/3,yr,X-dw*2-s*.3,y,lh,s*8);
 c.direction='ltr';c.textAlign='center';c.fillText(':',X-dw*2.32,y2-s*.04);
 c.textAlign='right';roll(c,q=>String(mod(q,24)).padStart(2,'0'),e.HH,hr,X-dw*2.62,y2,lh,dw*2.3);c.textAlign='center';roll(c,q=>q%2?'3':'0',e.HH*2,hr*2,X-dw*1.5,y2,lh,dw);c.fillText('0',X-dw*.5,y2)}
// where we are, small, bottom left
const NAMES=[[-1e4,62,'הירקון'],[62,190,'הליבה האקולוגית'],[190,298,'כיכר התעסוקה'],[298,360,'בריכת המשחק'],[360,500,'בית הקפה'],[500,606,'האצטדיון'],[606,700,'הסוללה'],[700,764,'הבריכה האקולוגית'],[764,884,'הקניון'],[884,1000,'בריכת החורף'],[1000,1100,'הגשר הקיים'],[1100,1e4,'הרכבת']];
function place(P){const x0=cam.x,q=NAMES.find(z=>x0<z[1])||NAMES[11],sp=man?0:Math.abs(camX(T+.1)-camX(T-.1))*5,al=clamp(Math.min(x0-q[0],q[1]-x0)/5,0,1)*(1-ss((sp-38)/16))*(man?1:ss((T-SEWT-.5)/1.5));if(al<.01)return;const c=cx,s=clamp(W*.0145,15,24);c.setTransform(R,0,0,R,0,0);c.font='300 '+s+'px Mod,Arial';c.textBaseline='alphabetic';c.direction='rtl';c.textAlign='left';c.fillStyle=P.ink;c.globalAlpha=al;c.fillText(q[2],Math.max(18,W*.026),H-Math.max(74,H*.085));c.globalAlpha=1}
let ns=null;
function draw(){const e=envAt(T);cam=view();GROW=11*clamp((T-SEWT)/(TOT-SEWT-6),0,1);
 // day melts into night: both are drawn, one over the other
 hits=[];const n=e.n;cx=c0;c0.globalAlpha=1;if(n>=.999)world(NIGHT,e,cam,hits);else{world(DAY,e,cam,hits);if(n>.001){cx=nx;world(NIGHT,e,cam,null);cx=c0;c0.setTransform(1,0,0,1,0,0);c0.globalAlpha=n;c0.drawImage(nv,0,0);c0.globalAlpha=1}}
 // the last moment pales into the first one
 const f=man?0:Math.max(1-ss(T/.8),ss((T-TOT+1.3)/1.2));if(f>0){c0.setTransform(R,0,0,R,0,0);c0.globalAlpha=f;c0.fillStyle=DAY.paper;c0.fillRect(0,0,W,H);c0.globalAlpha=1}
const nn=n>.9;if(nn!==ns){ns=nn;$('ui').style.color=nn?'#e2647a':'#c23649'}
 year(nn?NIGHT:DAY)}
// the thread of time, right to left: small stitches while the bridge is sewn, then the year, a knot at every month
const YS=[[0,0],[SEWT,.16],[TOT,1]],KN=[];for(let s=SEWT;s<TOT;s+=.05)if(Math.floor(yearAt(s+.05))>Math.floor(yearAt(s)))KN.push(s);
const seg=(v,k)=>{let i=1;while(i<YS.length-1&&v>YS[i][k])i++;const a=YS[i-1],b=YS[i],o=1-k;return lerp(a[o],b[o],clamp((v-a[k])/(b[k]-a[k]),0,1))};
const yx=s=>12+(yr.clientWidth-24)*(1-seg(s,0)),xy=x=>seg(clamp(1-(x-12)/(yr.clientWidth-24),0,1),1);
function year(P){const c=yc,w=yr.clientWidth,h=yr.clientHeight,y=h/2;c.setTransform(R,0,0,R,0,0);c.clearRect(0,0,w,h);c.lineCap='round';for(let i=0;i<YS.length-1;i++){const st=[7,14][i];for(let x=yx(YS[i][0]);x>yx(YS[i+1][0])+st*.5;x-=st){const on=x>=yx(T);c.strokeStyle=on?P.red:P.line;c.lineWidth=on?3:1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x-st*.6,y);c.stroke()}}
 for(const q of[SEWT,...KN]){const x=yx(q),on=q<=T;c.fillStyle=on?P.red:P.paper;c.strokeStyle=on?P.red:P.line;c.lineWidth=1.6;c.beginPath();c.arc(x,y,q==SEWT?4.4:2.6,0,TAU);c.fill();c.stroke()}
 c.fillStyle=P.red;c.beginPath();c.arc(yx(T),y,8.5,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(yx(T),y,3,0,TAU);c.fill();yr.setAttribute('aria-valuenow',Math.round(T/TOT*100))}
function frame(t){const dt=Math.min((t-now)/1000||0,.05);now=t;if(play){A+=dt;T=mod(T+dt*rate,TOT);const e=envAt(T);stepPeople(e,dt,A,cam);if(man&&(idle+=dt)>25)back()}hear(t/1000);if(play||dirty){dirty=0;draw()}requestAnimationFrame(frame)}
// sound starts at the first touch, browsers do not allow it sooner
let S=null,on=true,ready=false,hs=0;const icon=()=>{$('sw').style.opacity=on&&ready?1:.25;$('snd').setAttribute('aria-pressed',on&&ready)};
const listen=()=>{if(!S){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;S=Sound(new C());S.out.gain.value=0;S.load().then(()=>{ready=true;icon()}).catch(()=>{})}if(S.ctx.state!='running')S.ctx.resume()};
const hear=t=>{if(!ready||t-hs<.1&&t>hs)return;hs=t;const n=S.ctx.currentTime;S.out.gain.setTargetAtTime(on&&play&&!document.hidden?1:0,n,.25);if(play&&on)S.step(n+.02,T,envAt(T),cam)};
for(const n of['pointerup','keydown'])addEventListener(n,v=>{if(v.target.closest?.('#snd'))return;listen()},true);
document.addEventListener('visibilitychange',()=>{if(S)document.hidden?S.ctx.suspend():S.ctx.resume()});
$('snd').onclick=()=>{on=ready?!on:true;listen();icon()};icon();
const seek=s=>{T=clamp(s,0,TOT-.01);const e=envAt(T);for(const p of PPL)p.vis=p.K.on(e)&&(e.d.act!=3||!p.K.up)?1:0;stepPeople(e,.001,A,cam);sel=null;dirty=1};
const back=()=>{man=null;dirty=1};
const free=()=>{if(!man){const q=camAt(T);man={x:q.x,w:q.w};}idle=0;dirty=1};
const fix=()=>{man.w=clamp(man.w,34,620);man.x=clamp(man.x,-60,1260)};
const toggle=()=>{play=!play;$('pi').setAttribute('d',play?'M7 4v14M15 4v14':'M7 3l11 8-11 8z')};
// drag to walk, pinch or wheel to come closer, tap a person
const pts=new Map();let moved=0,pd=0;
cv.onpointerdown=v=>{cv.setPointerCapture(v.pointerId);pts.set(v.pointerId,[v.offsetX,v.offsetY]);moved=0;pd=0};
cv.onpointermove=v=>{const o=pts.get(v.pointerId);if(!o)return;const dx=v.offsetX-o[0];moved+=Math.abs(dx)+Math.abs(v.offsetY-o[1]);pts.set(v.pointerId,[v.offsetX,v.offsetY]);if(moved<7)return;free();if(pts.size>1){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)man.w*=pd/d;pd=d}else man.x-=dx/cam.k;fix()};
cv.onpointerup=cv.onpointercancel=v=>{pts.delete(v.pointerId);pd=0;if(v.type=='pointerup'&&moved<7){const x=(v.offsetX-W/2)/cam.k+cam.x,z=cam.zc-(v.offsetY-cam.y0)/cam.k;let b=null,m=Math.max(2,26/cam.k);for(const[p,px,pz]of hits){const d=Math.hypot(px-x,pz+.9-z);if(d<m&&p.vis>.5){m=d;b=p}}sel=b;dirty=1}};
cv.addEventListener('wheel',v=>{v.preventDefault();free();if(Math.abs(v.deltaX)>Math.abs(v.deltaY)||v.shiftKey)man.x+=(v.deltaX||v.deltaY)/cam.k;else man.w*=Math.exp(v.deltaY*.0015);fix()},{passive:false});
const drag=(el,f)=>{let d=0;el.style.touchAction='none';el.onpointerdown=v=>{d=1;el.setPointerCapture(v.pointerId);f(v)};el.onpointermove=v=>d&&f(v);el.onpointerup=el.onpointercancel=()=>d=0};
drag(yr,v=>{back();seek(xy(v.offsetX))});
$('play').onclick=toggle;
// the controls rest when nobody touches them
let rest=0;const wake=()=>{$('ui').classList.remove('off');clearTimeout(rest);rest=setTimeout(()=>play&&$('ui').classList.add('off'),3500)};for(const n of['pointermove','pointerdown','keydown'])addEventListener(n,wake,true);wake();
$('fs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}catch(x){}};
addEventListener('keydown',v=>{const k=v.key;if(v.target.tagName=='BUTTON'&&(k==' '||k=='Enter'))return;if(k==' '){v.preventDefault();toggle()}else if(k=='ArrowLeft')seek(T+2);else if(k=='ArrowRight')seek(T-2);else if(k=='m')$('snd').click();else if(k=='f')$('fs').click()});
const ro=new ResizeObserver(size);ro.observe($('stage'));size();if(calm)$('pi').setAttribute('d','M7 3l11 8-11 8z');
document.fonts.load('300 20px Mod').then(()=>dirty=1);seek(0);requestAnimationFrame(frame);
window.TEST={res:v=>{RS=v;size()},view:s=>{T=s;return view()},TOT,size,frame1:(s,dt)=>{T=s;A+=dt;play=false;stepPeople(envAt(T),dt,A,cam);draw()},seek,step:(s,d)=>{seek(s);for(let i=0;i<d*30;i++){A+=1/30;T=mod(T+1/30,TOT);stepPeople(envAt(T),1/30,A,cam)}play=false;draw()},pause:v=>play=!v,A:()=>A};
}
