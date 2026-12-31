// ---------- what is heard follows what is seen: the place under the view, the hour, the weather and who is there
const near=(x,a,b,w)=>{const d=x<a?a-x:x>b?x-b:0;return clamp(1-d/w,0,1)**1.6};
function Sound(ctx){const out=ctx.createGain(),cmp=ctx.createDynamicsCompressor();cmp.threshold.value=-14;cmp.ratio.value=3;cmp.attack.value=.02;cmp.release.value=.4;out.connect(cmp);cmp.connect(ctx.destination);const buf={},bed={},due={};
 const load=()=>Promise.all(Object.keys(SND).map(async k=>{const s=atob(SND[k].d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);buf[k]=await new Promise((y,n)=>ctx.decodeAudioData(u.buffer,y,n));
  if(SND[k].b){const q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=buf[k];q.loop=true;q.loopStart=.2;q.loopEnd=.2+SND[k].L;g.gain.value=0;q.connect(g);g.connect(out);q.start(0,.2+rnd(k.length)*3);bed[k]=g.gain}}));
 const hit=(k,t,g,pan=0,rate=1)=>{if(!buf[k]||g<.01)return;const q=ctx.createBufferSource(),v=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null;q.buffer=buf[k];q.playbackRate.value=rate;v.gain.value=g;q.connect(v);if(p){p.pan.value=clamp(pan,-.9,.9);v.connect(p);p.connect(out)}else v.connect(out);q.start(t)};
 // now and then: k, seconds between, level, where
 const some=(id,t,every,f)=>{if(due[id]===undefined)due[id]=t+every*Math.random();if(t>=due[id]){due[id]=t+every*(.5+Math.random());f()}};
 function step(t,T,e,cam){const x=cam.x,w=Math.max(90,cam.w*.8),N=(a,b,f=w)=>near(x,a,b,f),pan=a=>(a-x)/(cam.w*.6),n=e.n,d=1-n,yr=e.d.act==2,wide=clamp(150/cam.w,.55,1);
  const core=Math.max(N(-130,186,80),0),wet=N(890,995,70),q=Math.max(e.match,e.show),crowd=q*N(520,650,430),hush=1-.75*crowd,dry1=e.rain<.3?1:0,kidsOn=dry1&&e.day&&(e.sat||e.H>14.8)&&q<.1;
  const L={stream:Math.max(.9*N(-30,45,95)*(1-.4*ss((e.riv-4)/2)),.85*e.roof*N(700,790,60)),flood:.5*ss((e.riv-4)/1.8)*N(-60,70,130),rain:1.7*e.rain,fountain:.6*e.jets*N(300,345,80),
   wind:(.07+.08*(e.t>1&&e.t<5&&yr))*hush,city:.08*N(760,1330,160)*(1-.55*n),
   crickets:.32*n*(core*.6+wet*.5+.4)*hush,
   birds:(1-e.rain*.8)*d*(e.H<9?1.05:.7)*(.4+.6*Math.max(core,wet*.8,N(600,740,60)*.6))*(1-.9*crowd),
   murmur:.6*(1-e.rain*.6)*(e.H>7&&e.H<24?1:0)*Math.max(.22*N(190,1100,60),N(405,465,55),N(215,345,60)*.5*(e.sat||e.noon?1:.45),N(770,885,60)*.75)*hush+.9*q*N(520,650,430)+.3*q*N(500,1262,200),
   kids:kidsOn?.85*Math.max(.18,N(540,600,70),N(300,345,60)*(e.jets?1:.5),N(655,690,50)*.6,N(905,972,50)*(e.win<5.6?.8:0)):0};
  for(const k in L)if(bed[k])bed[k].setTargetAtTime(L[k]*wide*.95,t,yr?.35:.8);
  // birds near by, each from another side
  {const c=d*(1-e.rain*.85)*(1-.9*crowd)*(.35+.65*Math.max(core,wet*.8));if(c>.1){some('bi1',t,6,()=>hit('bird'+(1+Math.floor(Math.random()*4)),t,.34*c,Math.random()*1.7-.85,.97+Math.random()*.06));some('bi2',t,11,()=>hit('bird'+(1+Math.floor(Math.random()*4)),t,.2*c,Math.random()*1.7-.85,.97+Math.random()*.06))}}
  // children laughing: near the play pool, the lawn, the berm and the swings
  if(kidsOn){const k=Math.max(.15,N(300,345,60),N(540,600,70),N(655,690,50),N(905,972,50));some('lau',t,5,()=>hit('laugh'+(1+Math.floor(Math.random()*3)),t,.3*k,Math.random()*1.4-.7,.95+Math.random()*.1))}
  const tr=N(1125,1268,150);if(tr>.08&&e.h>5.4)some('tra',t,yr?6:15,()=>hit('train',t,.55*tr,pan(1200)));
  if(e.day&&dry1&&!core){some('bel',t,12,()=>hit('bell',t,.12*hush,Math.random()*1.4-.7))}}
 return{load,step,out,ctx,bed}}
