// ---------- the place: metres along the axis (0 = the stream, 1268 = the station), heights in metres
const W0=-130,W1=1320,RAILX=1268;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,u)=>a+(b-a)*u,ss=u=>(u=clamp(u,0,1),u*u*(3-2*u)),mod=(a,n)=>((a%n)+n)%n;
const rnd=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const keys=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0])return lerp(K[i-1][1],K[i][1],ss((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1]};
const poly=(K,x)=>{for(let i=1;i<K.length;i++)if(x<=K[i][0])return lerp(K[i-1][1],K[i][1],clamp((x-K[i-1][0])/(K[i][0]-K[i-1][0]),0,1));return K[K.length-1][1]};
const WEST=[[-130,5.4],[-90,5.3],[-66,5.9],[-42,6.1],[-30,5.8],[-18,5.3],[-9,4.7],[-4,2.6],[4,1],[24,.8],[31,2.4],[36,4.5],[42,4.8],[48,4.6],[60,5.8],[72,6.2],[90,6.6],[108,7]];
const at=(A,x)=>{const i=clamp(x/2,0,A.length-1),k=Math.floor(i);return lerp(A[k],A[Math.min(k+1,A.length-1)],i-k)};
const BAS=[[[298,8.6],[301,8.25],[344,8.25],[347,8.6]],[[704,0],[713,6.6],[733,5.5],[750,6.7],[760,0]],[[884,0],[895,7.35],[906,5.7],[924,5.3],[955,6.1],[981,7.25],[1000,0]]];
const GR=new Float32Array(W1-W0+2);
for(let i=0;i<GR.length;i++){const x=W0+i;let g=x<108?poly(WEST,x):at(DATA.g,x);
 if(x>=108&&x<130)g=lerp(7,at(DATA.g,x),ss((x-108)/22));
 if(x>180&&x<240)g=Math.max(g,8.3);if(x>=766)g=x<996?8.2:Math.min(g,9.4);
 GR[i]=g}
for(let k=0;k<3;k++)GR.forEach((v,i)=>{if(i>1&&i<GR.length-2)GR[i]=(GR[i-1]+v+GR[i+1])/3});
for(const B of BAS){const a=B[0][0],b=B[B.length-1][0],ga=GR[Math.round(a-W0)],gb=GR[Math.round(b-W0)];const K=B.map(p=>[...p]);K[0][1]=ga;K[K.length-1][1]=gb;for(let x=a;x<=b;x++)GR[x-W0]=poly(K,x)}
const G=x=>{const i=clamp(x-W0,0,GR.length-1.01),k=Math.floor(i);return lerp(GR[k],GR[k+1],i-k)};
// the model has the stream end of the bridge at +4.4; here it is held at +6.9, above the flood line
const STREAM_END=6.9;
// at the mall the deck stops at the lift: below it is at LZ0, on the roof at LZ1, and nothing slopes between them
const LX0=766,LX1=770.4,LZ0=16.5,LZ1=23.1;
const D=x=>x>760&&x<778?(x<768.2?LZ0:LZ1):Math.max(at(DATA.d,x),x<120?STREAM_END:0);
// fabrics under the section line. Along the year they grow into each other
const FAB=[[-160,'park'],[-10,'flow'],[52,'core'],[190,'plaza'],[348,'path'],[500,'sport'],[605,'berm'],[705,'wet'],[772,'mall'],[890,'wet'],[1000,'road'],[1085,'rail'],[1290,'road'],[1560,'end']];
// ---------- the story: one pass sews everything, stream to station. Then one slow way back, on which the hour and the season move together.
// The winter pool and the stream get the seasons, the stadium gets the evening and the night.
const SEWT=13.5;
// [second, place, width of the view, month (0 October), hour]
const WAY=[[0,-24,236,.3,7],[1.6,4,236,.32,7.2],[SEWT-1.2,1205,280,.43,8.8],[SEWT+.8,1236,272,.5,9],[SEWT+5,1050,190,.98,9.35],[SEWT+7,985,140,1.5,9.8],[SEWT+17,915,138,6.6,15],[SEWT+22,800,190,7.2,16.4],[SEWT+27.5,632,165,7.55,17.5],
 [SEWT+31,572,134,7.7,18.2],[SEWT+48.5,547,130,8.35,25.3],[SEWT+54,415,165,8.9,28.6],[SEWT+59,328,120,9.5,31.7],[SEWT+64,225,150,10.6,34],[SEWT+68.5,85,140,12.4,35.6],[SEWT+77.5,28,118,15.7,39.4],[SEWT+83,52,290,16.4,40.6]];
const TOT=SEWT+83;
// terraces on the berm that look at the stadium: 20 steps of two metres
const TX0=609,TN=20,TW=2,TZ=i=>G(TX0+(i+1)*TW)+.22;
// the dynamic stadium: 0 a park, 1 a small show, 2 a match
const STAD=[[0,0],[18.65,0],[19.75,2],[21,2],[21.9,1],[23.5,1],[25,0],[99,0]];
const head=s=>s>=SEWT?1e4:lerp(-20,1445,clamp((s-.5)/(SEWT-.7),0,1));
// even speed between the points, then the whole path is rounded off: no stops, no leaps
const PATH=(k,rad,log)=>{const N=Math.ceil(TOT*20)+80;let a=[];for(let i=0;i<N;i++){const s=i/20-2;let j=1;while(j<WAY.length-1&&s>WAY[j][0])j++;const p=WAY[j-1],q=WAY[j],u=clamp((s-p[0])/(q[0]-p[0]),0,1),f=z=>log?Math.log(z[k]):z[k];a.push(lerp(f(p),f(q),u))}
 for(let r=0;r<3;r++)a=a.map((_,i)=>{let t=0;for(let d=-rad;d<=rad;d++)t+=a[clamp(i+d,0,N-1)];return t/(2*rad+1)});return s=>{const i=clamp((s+2)*20,0,N-1.01),j=Math.floor(i);return lerp(a[j],a[j+1],i-j)}};
const camX=PATH(1,20),camW=PATH(2,22,1),yearAt=PATH(3,14),hourAt=PATH(4,14),camAt=s=>({x:camX(s),w:Math.exp(camW(s))});
const WLEV=[[0,5.1],[1.35,5.1],[2.2,6],[2.9,6.85],[3.7,6.95],[4.6,6.75],[5.4,6.2],[6.2,5.5],[6.9,5.1],[12,5.1]];
const RLEV=[[0,3.2],[1.6,3.4],[2.5,3.8],[2.95,4.2],[3.4,5.8],[3.6,6],[3.85,5.5],[4.3,4],[5,3.5],[8,3.1],[12,3.2]];
const RAIN=[[0,0],[1.15,0],[1.75,.85],[2.6,1],[3.2,.9],[3.95,0],[6.42,0],[6.62,.66],[6.95,.66],[7.13,0],[12,0]];
// the rain that the green roof of the mall gathers, and what it brings to the ecological pool
const SOAK=[[0,0],[1.4,0],[2.2,1],[4.1,1],[4.9,0],[6.5,0],[6.95,1],[7.5,1],[7.68,0],[12,0]]; // what sinks into the ground
const ROOF=[[0,0],[1.4,0],[2,1],[4,1],[4.7,0],[6.52,0],[6.78,1],[7.42,1],[7.58,0],[12,0]],ECO=[[0,6.3],[1.6,6.3],[3,6.95],[4.6,6.9],[6.7,6.3],[6.9,6.32],[7.46,6.95],[8.4,6.85],[12,6.3]];
const win01=(v,a,b,c,d)=>ss((v-a)/(b-a))*(1-ss((v-c)/(d-c)));
function envAt(s){s=mod(s,TOT);const tt=yearAt(s),t=mod(tt,12),HH=hourAt(s),h=mod(HH,24),H=HH<28.5?HH:HH-24,act=s<SEWT?3:2,sum=(1-Math.cos((t-3)/12*2*Math.PI))/2; // sum: 0 in January, 1 in July
 const rise=6.4-.8*sum,set=16.9+2.6*sum,first=HH<28.5,n=h<12?1-ss((h-rise+.9)/1.8):ss((h-set+.4)/1.8);
 return{s,H,HH,h,d:{act},t,tt,sum,n,rise,set,first,rain:act==2?keys(RAIN,t):0,win:keys(WLEV,t),roof:act==2?keys(ROOF,t):0,eco:keys(ECO,t),soak:act==2?keys(SOAK,t):0,riv:keys(RLEV,t),work:first,sat:!first,
 match:first?win01(HH,19.3,19.8,20.6,21):0,show:first?win01(HH,21.6,22.1,23,23.6):0,stad:first?keys(STAD,HH):0,jets:win01(t,8,8.7,11.2,11.8)*win01(h,6.4,7.6,22,23),am:H>5.8&&H<9.8,pm:H>15.6&&H<19.4,noon:H>11.6&&H<14.6,day:h>rise+.4&&h<set,eve:H>set-2&&H<23.8,late:H>23.4||H<4.8,lateq:first?ss((HH-22)/3):1-ss((H-4)/2),warm:sum>.42}}
