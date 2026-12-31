// ---------- the drawing. Everything is drawn in metres, heights are negative y
const DAY={k:'d',n:0,paper:'#e9e9e7',ink:'#262625',line:'#73736f',line2:'#cbcbc8',white:'#fbfbfa',shade:'#cfd4d5',far:'#f1f1ef',red:'#c23649',dred:'#8e1f30',thread:'#ffffff',pink:'#e6a9b1',water:'#9ab7c2',wl:'#7f9ba2',light:'#fdfdfb',tree:'#8d8d87',leaf:'#dededc',leafl:'#6d6d6a',
 tx:{park:['#eeeeec','#acaca8'],flow:['#e3ebee','#a5bcc8'],core:['#bdbdba','#83837f'],plaza:['#fdf3f4','#eec6cc'],path:['#fafaf8','#d3d1cc'],sport:['#f4f1ec','#b9b3a8'],berm:['#dadad7','#94948f'],wet:['#e8ebec','#a4b1b7'],mall:['#f3f2f1','#cfcdc8'],road:['#f5f4f2','#d6d4cf'],rail:['#f3f2f1','#b2b2ad']}};
const NIGHT={k:'n',n:1,paper:'#1b2330',ink:'#e6e4dd',line:'#7b8594',line2:'#465063',white:'#323b4a',shade:'#1d2430',far:'#2a3240',red:'#d9485e',dred:'#8e2a3c',thread:'#ffffff',pink:'#4b3643',water:'#3b5862',wl:'#7da0a8',light:'#f6e8cb',tree:'#8b95a3',leaf:'#3a4352',leafl:'#8b95a5',
 tx:{park:['#2a323e','#4e5869'],flow:['#26343f','#43606f'],core:['#303948','#5b6678'],plaza:['#33303c','#5a4150'],path:['#2a313d','#434c5a'],sport:['#2d333c','#59606a'],berm:['#2f3846','#596476'],wet:['#283840','#4a6973'],mall:['#2a313d','#4a5362'],road:['#272e3a','#3f4858'],rail:['#272e3a','#5d6675']}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mixc=(h,s,u)=>'rgb('+rgb(h).map((v,i)=>Math.round(lerp(v,s[i],u)))+')';
// ---------- trees: the deck's white line trees, and leaf-losing ones that follow the year
const SIL={};for(const k in DATA.sil)SIL[k]=DATA.sil[k].map(d=>new Path2D(d));
const SPR={};
// the grey, leafy trees of the sections; a season only tints them
function treeSprite(P,k,tint,al){const id=P.k+k+(tint||'');if(SPR[id])return SPR[id];const im=TIMG[k],h=520,ok=im.complete&&im.naturalWidth,c=mk(Math.round(400/330*h),h+16),g=c.getContext('2d');
 if(ok){const w=im.naturalWidth*h/im.naturalHeight;g.drawImage(im,(c.width-w)/2,6,w,h);g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(im,(c.width-w)/2,6,w,h);g.globalCompositeOperation='source-atop';if(P.n){g.globalAlpha=.8;g.fillStyle='#566274';g.fillRect(0,0,c.width,c.height)}if(tint){g.globalAlpha=al;g.fillStyle=tint;g.fillRect(0,0,c.width,c.height)}SPR[id]=c}return c}
const LEAF=t=>t<1?.95:t<2.5?1-ss((t-1)/1.5):t<4.7?0:t<5.7?.5*ss((t-4.7)/.5):t<6.6?lerp(.5,1,ss((t-5.7)/.8)):1; // how full
function decid(P,v,st){ // st: 0 bare,1 blossom,2 spring,3 full,4 autumn,5 late autumn
 if(st&&st<5)return treeSprite(P,v==1?'t51':'t3',[0,P.n?'#c3cad4':'#f7f7f5',P.n?'#a3adbb':'#b9b9b6',P.n?'#7d8797':'#4a4a48',P.n?'#96a0af':'#93938f'][st],[0,.6,.35,.4,.4][st]);const id=P.k+'d'+v+st;if(SPR[id])return SPR[id];const c=mk(400,340),g=c.getContext('2d');g.translate(200,334);const tips=[];g.strokeStyle=P.tree;g.lineCap='round';let s=v*31+7;const R=()=>rnd(s++);
 const br=(x,y,a,l,w,d)=>{const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l;line(g,w,x,y,x2,y2);if(d>=2)tips.push([x2,y2]);if(d<5)for(let i=0;i<(d<2?3:2);i++)br(x2,y2,a+(i-(d<2?1:.5))*(.75-.05*d)+(R()-.5)*.35,l*(.66+R()*.16),w*.62,d+1)};br(0,0,(R()-.5)*.08,96,8,0);
 const col=[0,[P.leaf,P.leafl],[P.leaf,P.leafl],[P.leaf,P.leafl],[P.leaf,P.leafl],[P.leaf,P.leafl]][st],q=[0,.75,.8,1,.9,.35][st];
 if(st)tips.forEach((p,i)=>{if(rnd(i+v*9)<q){g.fillStyle=col[0];g.strokeStyle=col[1];g.lineWidth=1.2;g.beginPath();const r=(st==1?7:12)+rnd(i)*6;g.arc(p[0],p[1],r,0,TAU);g.fill();if(rnd(i+3)<.5){g.beginPath();g.arc(p[0],p[1],r*.72,rnd(i)*6,rnd(i)*6+2);g.stroke()}}});
 return SPR[id]=c}
const TREES=[];{let i=0;const put=(a,b,st,h0,h1,dep)=>{for(let x=a;x<b;x+=st*(.7+rnd(i)*.6)){i++;TREES.push({x,h:lerp(h0,h1,rnd(i+9)),k:rnd(i+77)<.42?'d':['t3','t51','t65'][Math.floor(rnd(i+5)*3)],v:Math.floor(rnd(i+3)*3),f:rnd(i+8)<.5?1:-1,o:rnd(i+21),dep})}};
 put(-150,-46,8.5,11,18,1);put(-146,-50,15,7,11,0);put(48,192,5,16,23,1);put(52,190,6.5,11,17,1);put(56,188,12,8,13,0);put(50,188,4.6,3,5.5,0);put(206,296,22,5,6.5,1);put(354,412,16,5.5,7.5,1);put(502,522,10,6,8,1);put(532,570,9,5.5,7,1);put(573,603,8,5.5,7.5,1);put(690,708,9,5.5,7,1);put(890,1000,13,6,9,1);put(1006,1118,23,4.6,6.2,1);put(1276,1430,17,4.2,5.6,0);TREES.sort((a,b)=>b.dep-a.dep)}
const TST=[[-.4,3],[.9,4],[1.7,5],[2.4,0],[4.7,1],[5.7,2],[6.6,3],[99,3]];
function drawTree(c,T,P,e,A){const L=[];if(T.k=='d'){const t=mod(e.t+(T.o-.5)*.35,12);let i=TST.length-2;while(TST[i][0]>t)i--;const u=ss((t-TST[i][0])/.55);if(u<1)L.push([decid(P,T.v,TST[i-1<0?0:i-1][1]),Math.min(1,2-2*u)]);L.push([decid(P,T.v,TST[i][1]),Math.min(1,2*u)])}else L.push([treeSprite(P,T.k,T.k=='t65'?P.leafl:0,.18),1]);const h=T.h;c.save();c.translate(T.x,-G(T.x)+.15);c.transform(T.f,0,Math.sin(A*.7+T.x)*.008*(1+2*e.rain),1,0,0);for(const[s,al]of L){c.globalAlpha=(T.dep?.62:.95)*al;const q=s.height>400?520:330;c.drawImage(s,-h*s.width/q/2,-h*(q>400?1.01:1),h*s.width/q,h*s.height/q)}c.restore()}
// ---------- the city behind
const SKY=[];{let x=-260,i=0;while(x<1500){const w=9+rnd(i)*20,z=x>980?rnd(i+4)*42+16:x>640?rnd(i+4)*16+12:x>170?rnd(i+4)*13+9:0;if(z)SKY.push({x,w,z,i});x+=w+(rnd(i+2)<.3?9:1.5);i++}}
function outline(c,P,px,col){c.strokeStyle=col||P.line;c.lineWidth=px/VK;c.stroke()}
// paper grain. It is still, like the grain of printed paper, so that it never flickers
let GRAIN=null;function grain(c,P,w,h){if(!GRAIN){const n=384,k=mk(n,n),g=k.getContext('2d'),d=g.createImageData(n,n),q=new Float32Array(n*n);const rn=Math.random;for(let i=0;i<n*n;i++)q[i]=rn()+rn()+rn()-1.5;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(i,j)=>q[((y+j+n)%n)*n+(x+i+n)%n],v=a(0,0)*.7+(a(1,0)+a(0,1)+a(-1,0)+a(0,-1))*.22,i=(y*n+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=v>0?255:0;d.data[i+3]=Math.min(255,Math.abs(v)*230)}g.putImageData(d,0,0);GRAIN=k}
 const p=c.createPattern(GRAIN,'repeat');c.globalAlpha=P.n?.055:.08;c.fillStyle=p;c.fillRect(0,0,w,h);c.globalAlpha=1}
// soft light: a blurred glow of one colour that the grain breaks up
function glow(c,x,y,r,sq,col,al){if(al<.005)return;const q=rgb(col).join(','),g=c.createRadialGradient(0,0,0,0,0,r);for(let i=0;i<=8;i++){const u=i/8;g.addColorStop(u,'rgba('+q+','+(al*(1-ss(u))).toFixed(4)+')')}c.save();c.translate(x,y);c.scale(1,sq);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
let VK=10,PX=1; // pixels per metre, now; device pixels per pixel
const rect=(c,x,z0,x1,z1,f,P,px,col)=>{c.fillStyle=f;c.beginPath();c.rect(x,-z1,x1-x,z1-z0);c.fill();if(px)outline(c,P,px,col)};
function backdrop(c,P,e,cam){const par=.35,ox=(cam.x-600)*par;c.save();c.translate(ox,0);for(const b of SKY){const x=b.x;if(x+b.w+ox<cam.l||x+ox>cam.r)continue;rect(c,x,4,x+b.w,8+b.z,P.far,P,1,P.line2);if(P.n){c.fillStyle=P.light;for(let j=0;j<b.z/3.2-1;j++)for(let k=0;k<b.w/3-1;k++)if(rnd(b.i*17+j*5+k*3)<lerp(.36,.12,e.lateq))c.fillRect(x+1+k*3,-(8+b.z-2-j*3.2),1.1,1.2)}else{c.strokeStyle=P.line2;for(let j=1;j<b.z/3.2;j++)line(c,.6/VK,x+1,-(8+b.z-j*3.2),x+b.w-1,-(8+b.z-j*3.2))}}c.restore();
 // the far tree line of the park
 c.fillStyle=P.k=='d'?'#dfdfdd':'#273040';c.beginPath();c.moveTo(-400,0);for(let x=-400;x<260;x+=3)c.lineTo(x+ox*.4,-(10+3*Math.sin(x*.09)+2.2*Math.sin(x*.31)+1.2*Math.sin(x*.8))*(x>200?(260-x)/60:1));c.lineTo(260+ox*.4,0);c.fill()}
// ---------- the dynamic stadium. The old stand stays, and in the park state one walks freely under it.
// For a match or a show two arms slide out to its sides, and the rows leave the stack one by one, from the pitch upwards
const SX=550,SC=13,SARM=12,SN=9,SZ=r=>7.2+r*1.05,sEase=s=>ss(s/2),sTurn=(s,r)=>ss(sEase(s)*(SN+2.5)-r),sArm=s=>SC+SARM*ss(s/2);
function stand(c,P,e){const s=e.stad,o=sArm(s),gone=1-ss(s/.12);c.lineJoin='round';
 const bar=(x0,x1,r,t,arm)=>{const zs=13.2+r*.3,z=lerp(zs,SZ(r),t),h=lerp(.24,1.05,t);rect(c,x0,z,x1,z+h,arm?P.pink:r%2?P.white:P.shade,P,.8,arm?P.red:P.line)};
 // the arms, with red seats, come out from behind the old stand
 if(s>.01)for(const d of[-1,1]){const a=SX+d*(SC-.4),b=SX+d*o;c.strokeStyle=P.line;c.globalAlpha=ss(s/.25);line(c,.18,b-d*.2,-G(b),b-d*.2,-16.6);for(let r=SN-1;r>=0;r--)bar(Math.min(a,b),Math.max(a,b),r,sTurn(s,r),1);c.globalAlpha=1}
 // the old stand: seats above, an open arcade below
 for(let r=4;r<SN;r++)rect(c,SX-SC,SZ(r),SX+SC,SZ(r)+1.05,r%2?P.white:P.shade,P,1,P.line);rect(c,SX-SC-.3,10.9,SX+SC+.3,11.4,P.white,P,1.2,P.ink);
 c.strokeStyle=P.line;for(let k=0;k<=5;k++){const x=SX-SC+.4+k*(2*SC-.8)/5;line(c,.5,x,-G(x),x,-10.9)}
 for(let r=3;r>=0;r--){const t=sTurn(s,r);if(t<.01)continue;c.globalAlpha=Math.min(1,t*3);const z=lerp(10.6-.28*(3-r),SZ(r),t);rect(c,SX-SC,z,SX+SC,z+lerp(.24,1.05,t),P.pink,P,.8,P.red);c.globalAlpha=1}
 c.fillStyle=P.white;c.beginPath();c.moveTo(SX-SC-3,-19.1);c.lineTo(SX+SC+3,-20.6);c.lineTo(SX+SC+3,-19.8);c.lineTo(SX-SC-3,-18.3);c.closePath();c.fill();outline(c,P,1.4,P.ink);c.strokeStyle=P.line;for(const x of[-11,-3.7,3.7,11])line(c,.22,SX+x,-16.6,SX+x+.8,-19.4-x*.05)}
// ---------- buildings and structures behind the axis
// the show: a light open stage and a band that plays on it
function stage(c,P,e,A){const s=e.show,z=G(588)+.1,f=z+1.3;c.save();c.globalAlpha=s;
 // beams that dissolve into the night
 if(P.n)for(let i=0;i<7;i++){const x=581+i*2.7,a=-.75+.25*i+.22*Math.sin(A*.33+i*1.9),L=44+6*Math.sin(i*2.1),y=-z-10,dx=Math.sin(a),dy=-Math.cos(a),q=rgb(i%3==1?P.light:P.red).join(','),g=c.createLinearGradient(x,y,x+dx*L,y+dy*L);g.addColorStop(0,'rgba('+q+',.34)');g.addColorStop(.35,'rgba('+q+',.13)');g.addColorStop(1,'rgba('+q+',0)');c.fillStyle=g;shape(c,[x-.12,y,x+.12,y,x+dx*L-dy*2.4,y+dy*L+dx*2.4,x+dx*L+dy*2.4,y+dy*L-dx*2.4])}
 // the back cloth, lit from below
 const g=c.createLinearGradient(0,-z-10,0,-f);g.addColorStop(0,P.shade);g.addColorStop(1,P.n?'#5a2a3a':P.pink);c.fillStyle=g;c.fillRect(579,-z-9.6,20,9.6-1.3);
 rect(c,577.5,z,600.5,f,P.white,P,1.2,P.ink);c.strokeStyle=P.ink;for(const x of[579.3,598.7]){line(c,.1,x-.3,-f,x-.3,-z-10);line(c,.1,x+.3,-f,x+.3,-z-10);for(let k=0;k<8;k++)line(c,.06,x-(k%2?.3:-.3),-f-k*1.09,x+(k%2?.3:-.3),-f-(k+1)*1.09)}
 line(c,.1,578.6,-z-10,599.4,-z-10);line(c,.1,578.6,-z-9.4,599.4,-z-9.4);for(let k=0;k<20;k++)line(c,.06,579+k,-z-(k%2?10:9.4),580+k,-z-(k%2?9.4:10));
 c.fillStyle=P.ink;for(let k=0;k<7;k++)c.fillRect(581.6+k*2.1,-z-9.4,.42,.5);for(const x of[577.9,600.1])for(let k=0;k<5;k++)rect(c,x-.55,z+8.3-k*.8-k*k*.03,x+.55,z+9-k*.8-k*k*.03,P.white,P,.8,P.ink);
 // the musicians. Each keeps the beat in their own way
 const b=A*4.2,h=1.75,col=P.ink,at=(x,d,y,fn)=>{c.save();c.translate(x,-f-y);c.scale(d*1.85,1.85);c.fillStyle=c.strokeStyle=col;c.lineCap=c.lineJoin='round';fn();c.restore()};
 const guitar=(n,q)=>{c.save();c.translate(h*.075,-h*.52);c.rotate(-.42+q);c.strokeStyle=col;line(c,.045,0,0,n,0);line(c,.075,n,0,n+.13,-.02);c.fillStyle=P.red;c.beginPath();c.ellipse(-.13,.015,.17,.15,0,0,TAU);c.ellipse(.07,0,.12,.105,0,0,TAU);c.fill();c.restore()};
 at(581.2,1,0,()=>{const q=.05*Math.sin(b*.5);body(c,h,'stand',0,{w:4,wide:1,arms:[[-.35,1.5+.28*Math.sin(b*2)],[1.02+q,.28]]},col);guitar(.66,q)});
 at(585,1,0,()=>{const w=Math.sin(b*.25);c.save();c.rotate(.035*w);body(c,h*.98,'stand',0,{w:6,hair:1,skirt:1,arms:[[-1.25-.55*ss(.5+.6*w),-.5],[.62,1.72]]},col);c.restore();line(c,.032,.42,0,.36,-h*.8);line(c,.032,.36,-h*.8,.24,-h*.9);c.lineWidth=.03;line(c,.03,.24,0,.6,0);disc(c,.225,-h*.905,.042)});
 at(590.4,1,.65,()=>{const l=Math.sin(b),r=Math.sin(b*2);c.strokeStyle=col;line(c,.09,-.17,-.4,.15,-.4);line(c,.04,0,-.4,-.14,.35);line(c,.04,0,-.4,.12,.35);c.fillStyle=c.strokeStyle=col;const o={w:8,cap:0,arms:[[.75+.3*l,.75],[1.05+.22*r,.6]]};body(c,h,'sit',0,o,col);for(const q of o.H)line(c,.026,q[0],q[1],q[0]+.36,q[1]+.1);
  c.translate(0,.35);const dr=(x,y,w,k)=>{c.fillStyle=P.white;c.strokeStyle=col;c.lineWidth=.035;c.beginPath();c.rect(x-w/2,y-k,w,k);c.fill();c.stroke()};line(c,.03,.62,0,.62,-1.45);line(c,.03,1.42,0,1.42,-1.3);dr(.55,-.55,.34,.22);line(c,.03,.55,-.55,.55,0);c.fillStyle=P.red;c.beginPath();c.arc(1,-.38,.38,0,TAU);c.fill();c.lineWidth=.04;c.strokeStyle=col;c.stroke();dr(.9,-.78,.34,.22);dr(1.24,-.78,.3,.2);for(const[x,y,k]of[[.62,-1.45,.05*l],[1.42,-1.3,.05*r]])line(c,.035,x-.3,y+k+.03,x+.3,y-k-.03)});
 at(594.8,-1,0,()=>{const q=.04*Math.sin(b*.5+1);body(c,h*1.04,'stand',0,{w:9,wide:1,cap:1,arms:[[-.3,1.35+.14*Math.sin(b)],[1.12+q,.12]]},col);guitar(.86,q-.06)});
 at(597.8,-1,0,()=>{const l=Math.sin(b*2);body(c,h*.97,'stand',0,{w:12,hair:1,arms:[[.5+.07*l,1.02],[.72-.07*l,.8]]},col);line(c,.04,.36,0,.82,-.88);line(c,.04,.82,0,.36,-.88);c.fillStyle=P.white;c.strokeStyle=col;c.lineWidth=.035;c.beginPath();c.rect(.2,-1,.8,.12);c.fill();c.stroke()});
 c.restore()}
// where the section ends: the towers of the city, right behind the station
const CITY=[[1284,20,40],[1306,16,58],[1324,26,33],[1353,18,66],[1374,24,46],[1401,20,54],[1424,30,37],[1458,22,60]];
function city(c,P,e,cam){if(cam.r<1280)return;for(const[x,w,z]of CITY){const g=8,n=Math.round(z/3.4);rect(c,x,g,x+w,g+z,P.white,P,1.4,P.ink);c.strokeStyle=P.line2;for(let j=1;j<n;j++)line(c,.8/VK,x,-g-4.4-j*3.1,x+w,-g-4.4-j*3.1);c.strokeStyle=P.line;line(c,1/VK,x,-g-4.4,x+w,-g-4.4);for(let k=2;k<w;k+=2)line(c,.7/VK,x+k,-g,x+k,-g-4.4);
  if(P.n){c.fillStyle=P.light;for(let j=1;j<n-1;j++)for(let k=0;k<w/2.6-1;k++)if(rnd(x+j*7+k*3)<lerp(.42,.12,e.lateq))c.fillRect(x+.8+k*2.6,-g-6.8-j*3.1,1.5,1.7)}else{c.fillStyle=P.shade;for(let j=1;j<n-1;j++)for(let k=0;k<w/2.6-1;k++)if(rnd(x+j*7+k*3)<.3)c.fillRect(x+.8+k*2.6,-g-6.8-j*3.1,1.5,1.7)}}}
function structures(c,P,e,cam,A){const on=(a,b)=>b>cam.l&&a<cam.r,L=P.n;
 if(on(505,612)){ // the stand and the masts
  stand(c,P,e);
  const fl=Math.max(e.match,e.show*.35);for(const x of[518,604]){c.strokeStyle=P.line;line(c,.3,x,-G(x),x,-29);rect(c,x-2.2,28.6,x+2.2,31,P.white,P,1.2,P.ink);if(fl>.05){c.save();c.globalAlpha=fl*(L?.16:.3);c.fillStyle=P.light;const s=x<560?1:-1;shape(c,[x-2,-31,x+2,-28.6,x+s*70,-6,x+s*14,-6]);c.restore();c.fillStyle=P.light;for(let i=0;i<4;i++)for(let j=0;j<2;j++)disc(c,x-1.5+i,-30.4+j*1.1,.36)}}
  if(e.show>.02)stage(c,P,e,A)}
 if(on(680,890)){ // the mall: same place, open facades
  const st=[[694,11.2],[702,14.2],[710,17.2],[718,20.2],[726,22.4]];c.beginPath();c.moveTo(694,-7);for(let i=0;i<st.length;i++){c.lineTo(st[i][0],-(i?st[i-1][1]:7));c.lineTo(st[i][0],-st[i][1])}c.lineTo(884,-22.4);c.lineTo(884,-7);c.closePath();c.fillStyle=P.white;c.fill();outline(c,P,1.5,P.ink);
  c.strokeStyle=P.line2;for(let z=11.2;z<22;z+=3)line(c,1/VK,694+(z-11.2)/3*8,-z,884,-z);for(let x=730;x<884;x+=4)line(c,.7/VK,x,-22.4,x,-12);
  const open=e.H>9&&e.H<22.5;for(let i=0;i<14;i++){const x=741+i*10;rect(c,x,8.2,x+8.4,11.6,open?(L?'#77695a':P.pink):P.shade,P,1);if(open){c.fillStyle=i%3?P.white:P.red;shape(c,[x-.3,-11.6,x+8.7,-11.6,x+9.2,-10.7,x-.8,-10.7]);outline(c,P,.8)}}
  if(L)for(let i=0;i<90;i++)if(rnd(i+5)<lerp(.5,.1,e.lateq)){c.fillStyle=P.light;c.fillRect(730.5+(i%38)*4,-(13.6+Math.floor(i/38)*3),3,1.7)}
  c.fillStyle=P.leaf;c.strokeStyle=P.leafl;for(let x=730;x<770;x+=3.2){c.beginPath();c.arc(x,-22.4,1.1+rnd(x),Math.PI,0);c.fill();c.lineWidth=1/VK;c.stroke()}}
 roofwater(c,P,e,cam,A);
 const lf=ss((head(e.s)-900)/90);if(on(760,782)&&lf>.01){c.save();c.globalAlpha=lf; // the lift
  c.save();c.globalAlpha=.75*lf;rect(c,766,G(768),770.4,27,P.white,P,1.4,P.red);c.restore();const y=liftZ();rect(c,766.4,y,770,y+2.8,P.n?P.light:P.pink,P,1.2,P.red);c.strokeStyle=P.red;line(c,.8/VK,768.2,-27,768.2,-y-2.8);c.restore()}
 if(on(405,505)){ // the cafe, facing the sports area
  const g=G(450)+.1,rf=x=>g+5.4*(1-Math.abs(x-454)/36); // the roof rises from the ground at both ends and is highest in the middle
  c.fillStyle=P.n&&!e.late?'#77695a':P.white;shape(c,[418,-g,454,-rf(454),490,-g]);outline(c,P,1.4,P.ink);c.strokeStyle=P.line;for(let x=426;x<484;x+=4)line(c,.9/VK,x,-g,x,-rf(x));c.fillStyle=P.white;shape(c,[416,-g,454,-g-5.4,492,-g,492,-g-.3,454,-g-6.1,416,-g-.3]);outline(c,P,1.4,P.ink);rect(c,462,g,476,g+1.1,P.pink,P,1,P.red)}
 if(on(980,1098)){ // the existing bridge, grey
  rect(c,984,15.5,1094,16.6,P.shade,P,1.6,P.ink);c.strokeStyle=P.line;for(const x of[994,1022,1056,1086]){line(c,1.1,x,-G(x),x,-15.4);line(c,.4,x-3,-15.3,x+3,-15.3)}}
 if(on(1095,1420)){ // platform, canopy, train
  rect(c,1120,7.6,1300,9,P.white,P,1.2,P.ink);const ph=mod(A,30),X=ph<5?lerp(330,0,1-(1-ph/5)**3):ph<13?0:ph<18?330*((ph-13)/5)**3:900,tr=e.late?900:X;c.save();c.translate(1138+tr,0);for(let i=0;i<5;i++){const x=i*27;rect(c,x,9.1,x+26,12.9,P.white,P,1.5,P.ink);rect(c,x,9.5,x+26,10,P.red,P);for(let j=0;j<6;j++)rect(c,x+1.6+j*4,10.7,x+4.4+j*4,12.1,P.n?P.light:P.water,P,.8)}c.restore();
  c.strokeStyle=P.ink;for(let x=1150;x<1262;x+=22)line(c,.25,x,-9,x,-11.8)}}
// ---------- the ground, cut open: each fabric reaches with fingers into the next one
let GROW=0; // the fabrics keep growing into each other all year
function edge(b,dir,a,z){const p=[];const n=22,h=1.15;for(let i=0;i<=n;i++){const s=(i%2?1:-1)*(2.4+GROW*(.12+.3*rnd(b+i*3)))*a+(rnd(b+i)-.5)*1.1*a;p.push([b+s,z-i*h],[b+s,z-(i+1)*h])}return p}
// one speckle for all the soil. It is fixed to the ground, and finer grains fade in as the view comes closer, so nothing flickers
const SPK={};function speckTile(n){if(SPK[n])return SPK[n];const N=512,k=mk(N,N),g=k.getContext('2d'),d=g.createImageData(N,N);for(let i=0;i<N*N;i++){const v=Math.random()+Math.random()-1,a=Math.abs(v);d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v<0?n?8:28:n?215:255;d.data[i*4+3]=255*Math.pow(a,1.15)}g.putImageData(d,0,0);return SPK[n]=k}
function speck(c,P,px,al,fill){px*=clamp(c.canvas.width/PX/1400,.62,1);const v=Math.log2(px/VK),o=Math.ceil(v),u=o-v,g=c.globalAlpha;for(const[q,w]of[[o,Math.cos(u*Math.PI/2)],[o-1,Math.sin(u*Math.PI/2)]]){if(w<.02)continue;const k=2**q,p=c.createPattern(speckTile(P.n?1:0),'repeat');p.setTransform(new DOMMatrix([k,0,0,k,q*37.7,q*19.3]));c.globalAlpha=g*al*w;c.fillStyle=p;fill()}c.globalAlpha=g}
// the soil, layer under layer: humus (deep in the core, thin in the city), loam, and gravel below
const GS=new Float32Array(GR.length);{let a=0;const q=22,n=GR.length;for(let i=0;i<n;i++){a=0;for(let j=-q;j<=q;j++)a+=GR[clamp(i+j,0,n-1)];GS[i]=a/(2*q+1)}}
const gs=x=>GS[clamp(Math.round(x-W0),0,GS.length-1)],wv=(x,k)=>Math.sin(x*.043+k)*.6+Math.sin(x*.017+k*2.3)*.9+Math.sin(x*.11+k*5)*.18;
const HUM=x=>.7+1.9*ss((x-48)/22)*ss((196-x)/22)+.7*ss((-20-x)/20)+.5*ss((x-600)/12)*ss((708-x)/12);
const L1=x=>-G(x)+HUM(x)+.14*wv(x*3,1),L2=x=>Math.max(L1(x)+1.2,-gs(x)+5.6+wv(x,4)),L3=x=>L2(x)+7.5+1.3*wv(x*.8,7);
const TONE={park:0,flow:.03,core:.07,plaza:-.05,path:-.02,sport:-.04,berm:.04,wet:.05,mall:-.05,road:-.03,rail:0};
function ground(c,P,e,cam){const a=Math.floor(cam.l)-4,b=Math.ceil(cam.r)+4,bot=Math.max(60,cam.b+6);
 const band=(f,h)=>{c.beginPath();for(let x=a;x<=b;x++)c.lineTo(x,f(x));if(h)for(let x=b;x>=a;x--)c.lineTo(x,h(x));else{c.lineTo(b,bot);c.lineTo(a,bot)}c.closePath()},T0=x=>-G(x);
 c.save();band(T0);c.clip();c.fillStyle=P.n?'#2d3543':'#c9c9c6';c.fillRect(a,-60,b-a,bot+60);
 // the areas differ only by a shade, and reach with fingers into each other
 for(let i=0;i<FAB.length-1;i++){const l=FAB[i][0],r=FAB[i+1][0];if(r+24<cam.l||l-24>cam.r)continue;const last=i==FAB.length-2,R1=last?cam.r+20:r+24,t=TONE[FAB[i][1]],u=i?ss((head(e.s)-l)/150):1,z=G(l)+.4;
  c.save();c.beginPath();if(i){const E=edge(l,1,u,z);c.moveTo(E[0][0],-z-9);for(const p of E)c.lineTo(p[0],-p[1]);c.lineTo(l,-z+22);c.lineTo(l,bot)}else{c.moveTo(cam.l-9,-60);c.lineTo(cam.l-9,bot)}c.lineTo(R1,bot);c.lineTo(R1,-60);c.closePath();c.fillStyle=mixc(P.n?'#2d3543':'#c9c9c6',rgb(P.n?(t>0?'#7486a0':'#0d1119'):(t>0?'#000000':'#ffffff')),Math.abs(t)*.6);c.fill();if(u<1){c.strokeStyle=P.paper;c.lineWidth=3.4*(1-u);c.stroke()}c.restore()}
 const d=P.n?'#0b0f17':'#000';c.fillStyle=d;c.globalAlpha=P.n?.26:.2;band(T0,L1);c.fill();c.globalAlpha=P.n?.1:.07;band(L1,L2);c.fill();c.globalAlpha=P.n?.2:.12;band(L3);c.fill();c.globalAlpha=1;
 speck(c,P,1.15,P.n?.34:.5,()=>{band(T0,L2);c.fill()});speck(c,P,1.9,P.n?.36:.52,()=>{band(L2,L3);c.fill()});speck(c,P,1.35,P.n?.36:.56,()=>{band(L3);c.fill()});
 c.strokeStyle=P.n?'#8b95a5':'#fff';for(const[f,q]of[[L1,.5],[L2,.7],[L3,.55]]){c.globalAlpha=q*(P.n?.35:.8);c.lineWidth=1.1/VK;c.beginPath();for(let x=a;x<=b;x++)c.lineTo(x,f(x));c.stroke()}c.globalAlpha=1;
 if(cam.l<1000&&cam.r>885){const k=x=>-G(x)+1.1*clamp(Math.min((x-885)/14,(1000-x)/14),0,1);c.fillStyle=P.n?'#11161f':'#6f6f6b';const lay=()=>{c.beginPath();for(let x=885;x<=1000;x++)c.lineTo(x,-G(x));for(let x=1000;x>=885;x--)c.lineTo(x,k(x));c.fill()};lay();speck(c,P,1.1,.3,lay)} // the clay layer that holds the winter pool
 c.restore();
 // stitches across every edge that was sewn
 c.strokeStyle=c.fillStyle=P.red;c.lineCap='round';for(let i=1;i<FAB.length-1;i++){const x=FAB[i][0];if(x<cam.l-12||x>cam.r+12)continue;for(let j=0;j<4;j++){const u=ss((head(e.s)-x-40*j)/90);if(u<=0)continue;const z=G(x)-1.3-j*1.5,w=5.2+GROW*.28;line(c,.13,x-w/2,-z,x-w/2+w*u,-z);disc(c,x-w/2,-z,.2);if(u>.98)disc(c,x+w/2,-z,.2);c.fillStyle=P.red}}}
// the water of the mall roof: it gathers in a channel, runs to the western side, falls and fills the ecological pool
const FX0=727.4,FX1=733;function roofwater(c,P,e,cam,A){const w=e.roof;if(w<.01||cam.l>886||cam.r<700)return;c.save();c.lineCap='round';const zt=22.25,h=.95;
 c.globalAlpha=ss(w*2);rect(c,FX0,zt-h,883,zt-h+h*(.35+.65*w),P.water,P,0);c.strokeStyle=P.wl;for(let r=0;r<2;r++)for(let i=0;i<26;i++){const L=147,x=FX1+mod(i*L/26+r*2.9-A*(3.1+r*.7),L),f=clamp(Math.min(x-FX1,883-x)/4,0,1);if(!f)continue;c.globalAlpha=ss(w*2)*f*.9;line(c,.1,x,-(zt-h+.25+r*.3),x+2.2,-(zt-h+.25+r*.3))}
 const z1=e.eco,k=ss((w-.25)/.5),H=zt-.4-z1;if(k>.01){const y0=-(zt-.4),y1=y0+H*ss(k);const g=c.createLinearGradient(0,y0,0,-z1),q=rgb(P.water).join(',');g.addColorStop(0,'rgba('+q+',.8)');g.addColorStop(1,'rgba('+q+',.22)');c.globalAlpha=k;c.fillStyle=g;c.fillRect(FX0,y0,FX1-FX0,y1-y0);c.strokeStyle=P.wl;for(let i=0;i<46;i++){const x=FX0+.05+i*(FX1-FX0-.1)/45,u=mod(rnd(i)*7+A*(.55+.15*rnd(i+9)),1),L=1.6+2.6*rnd(i+3),y=y0+u*(y1-y0+L)-L;c.strokeStyle=i%3?P.wl:P.n?P.water:'#fff';c.globalAlpha=k*(.55+.45*rnd(i+20));line(c,.07+.07*rnd(i+5),x,Math.max(y0,y),x,Math.min(y1,y+L))}}c.restore()}
// the runoff that goes underground: it sinks through the humus, runs on top of the loam and comes out in the ecological pool
const UND=[{a:883,b:743,z:x=>lerp(5.98,6.35,(x-743)/140)+.1*Math.sin(x*.13)*clamp((x-743)/12,0,1)},{a:648,b:718,z:x=>x<688?G(x)-2.1+.1*Math.sin(x*.3):lerp(G(688)-2.1,6.1,(x-688)/30)}],uz=(U,x)=>U.z(x);
function runoff(c,P,e,cam,A){const w=e.soak;if(w<.01||cam.l>886||cam.r<648)return;c.save();c.lineCap='round';c.lineJoin='round';for(const U of UND){const L=Math.abs(U.b-U.a),s=Math.sign(U.b-U.a),head=L*ss(w*1.15),pt=k=>U.a+s*k;
  const path=()=>{c.beginPath();for(let k=0;k<=head;k+=1)c.lineTo(pt(k),-uz(U,pt(k)))};
  const q=rgb(P.water).join(','),g=c.createLinearGradient(U.a,0,pt(20),0);g.addColorStop(0,'rgba('+q+',0)');g.addColorStop(1,'rgba('+q+',1)');c.strokeStyle=g;c.lineCap='butt';c.globalAlpha=ss(w*3)*.26;c.lineWidth=2.1;path();c.stroke();c.globalAlpha=ss(w*3)*.78;c.lineWidth=.72;path();c.stroke();c.lineCap='round';
  // sinking drops
  c.strokeStyle=P.water;for(let i=0;i<L*1.1;i++){const k=(i+.5)/1.1+rnd(i+U.a)*.7,x=pt(k),u=mod(A*(.32+.2*rnd(i))+rnd(i+5),1),z0=G(x)-.15,z1=uz(U,x)+.4;if(z0-z1<.5||k>L-9||k>head+4)continue;c.globalAlpha=ss(w*3)*.95*Math.sin(Math.PI*u);const z=lerp(z0,z1+.3,u);line(c,.15,x,-z,x,-Math.max(z1-.2,z-.62))}
  // the current, always towards the pool
  c.strokeStyle=P.n?P.ink:P.wl;for(let r=0;r<2;r++)for(let i=0;i<L/5.5;i++){const k=mod(i*5.5+r*2.6+A*(2.7+r*.5),L),f=clamp(Math.min(k,head-k,L-k)/4,0,1);if(!f)continue;c.globalAlpha=ss(w*3)*f*.9;const x=pt(k),x2=pt(Math.min(L,k+2));line(c,.1,x,-uz(U,x)+(r-.5)*.36,x2,-uz(U,x2)+(r-.5)*.36)}}c.restore()}
// a floating island of reeds, and the rings that the fall leaves in the pool
function island(c,P,e,cam,A){if(cam.l>760||cam.r<704)return;const z=e.eco+.05*Math.sin(A*.8);c.save();c.lineCap='round';if(e.roof>.3){c.strokeStyle=P.white;for(let i=0;i<9;i++){const u=mod(A*.8+rnd(i),1);c.globalAlpha=(1-u)*ss((e.roof-.3)/.4);c.lineWidth=1.3/VK;c.beginPath();c.ellipse(FX0+rnd(i+4)*(FX1-FX0),-e.eco,.3+u*2.2,.06+u*.24,0,0,TAU);c.stroke()}c.globalAlpha=1}
 rect(c,716,z-.25,723,z+.12,P.white,P,1,P.ink);c.strokeStyle=P.leafl;c.lineWidth=.07;c.beginPath();for(let i=0;i<34;i++){const x=716.3+i*.19,h=.8+rnd(i+31)*1.7,b=(rnd(i+8)-.5)*.6+.1*Math.sin(A+i);c.moveTo(x,-z-.12);c.quadraticCurveTo(x+b*.2,-z-h*.6,x+b,-z-h)}c.stroke();c.restore()}
// the terraces, cut like the ground they sit on, with a red edge to every seat
function terraces(c,P,cam){if(cam.l>TX0+TN*TW+2||cam.r<TX0)return;c.fillStyle=P.white;c.strokeStyle=P.ink;c.lineJoin='miter';c.beginPath();c.moveTo(TX0,-G(TX0));for(let i=0;i<TN;i++){const x=TX0+i*TW;c.lineTo(x,-TZ(i));c.lineTo(x+TW,-TZ(i))}const X=TX0+TN*TW;c.lineTo(X,-G(X));for(let x=X;x>=TX0;x--)c.lineTo(x,-G(x));c.closePath();c.fill();c.lineWidth=1/VK;c.stroke();c.strokeStyle=P.red;for(let i=0;i<TN;i++){const x=TX0+i*TW;line(c,.13,x-.05,-TZ(i)-.04,x+.75,-TZ(i)-.04)}}
// the stadium as a park: long grass on the pitch and a kite. Both give way when it opens
function lawn(c,P,e,cam,A){const k=1-ss(e.stad/.3);if(k<.02||cam.l>606||cam.r<500)return;c.save();c.globalAlpha=k*.8;c.strokeStyle=P.leafl;c.lineCap='round';c.lineWidth=.05;c.beginPath();for(let i=0;i<330;i++){const x=502+i*.318+rnd(i+900)*.3,h=(.22+.42*rnd(i+400)**2)*k,z=G(x)-.05;c.moveTo(x,-z);c.lineTo(x+(rnd(i+77)-.5)*.3+.05*Math.sin(A+x*.4),-z-h)}c.stroke();
 const f=e.day&&e.rain<.05?k*ss((e.H-14)/.5)*(1-ss((e.H-19)/.5)):0;if(f>.02){c.globalAlpha=f;const x=590,z=G(590)+2.1,X=x+13+2.4*Math.sin(A*.5),Y=z+17+1.3*Math.sin(A*.8+1),a=.35+.18*Math.sin(A*.7);c.strokeStyle=P.red;c.lineWidth=.045;c.beginPath();c.moveTo(x+.55,-z);c.quadraticCurveTo(x+8,-z-6,X,-Y);c.stroke();c.save();c.translate(X,-Y);c.rotate(a);c.fillStyle=P.red;shape(c,[0,-1.5,.95,-.2,0,1.5,-.95,-.2]);c.strokeStyle=P.white;line(c,.05,0,-1.5,0,1.5);line(c,.05,-.95,-.2,.95,-.2);c.strokeStyle=P.red;c.lineWidth=.05;c.beginPath();for(let i=0;i<=14;i++)c.lineTo(Math.sin(A*2.2-i*.55)*.03*i,1.5+i*.24);c.stroke();c.restore()}c.restore()}
function cutline(c,P,cam,e){const hd=head(e.s)-110,L=Math.floor(Math.max(cam.l-3,W0-200)),Q=(a,b)=>{c.beginPath();for(let x=a;x<=b;x++)c.lineTo(x,-G(x));c.stroke()},r=Math.ceil(cam.r+3);c.lineJoin='round';if(hd<r){c.strokeStyle=P.ink;c.lineWidth=1.5/VK;Q(L,r)}if(hd>L){c.strokeStyle=P.red;c.lineWidth=Math.max(2.4/VK,.2);Q(L,Math.min(r,Math.floor(hd)))}}
function pool(c,P,a,b,lev,cam,A,e,flow){if(b<cam.l||a>cam.r)return;let wet=0;for(let x=a;x<=b;x+=.5)wet=Math.max(wet,lev-G(x));if(wet<=.01)return;
 c.save();c.globalAlpha=ss(wet/.25);c.beginPath();for(let x=a;x<=b;x+=.5)c.lineTo(x,-Math.max(lev,G(x)));for(let x=b;x>=a;x-=.5)c.lineTo(x,-G(x)+.05);c.closePath();c.fillStyle=P.water;c.fill();c.clip();c.strokeStyle=P.wl;const g=c.globalAlpha;for(let j=0;j<4;j++){c.lineWidth=(j?.9:3)/VK;c.globalAlpha=g*(j?.4-j*.09:1);c.beginPath();for(let x=a;x<=b;x+=.5)c.lineTo(x,-lev+j*.55+(j?.12:.04)*Math.sin(x*(j?.55:1.1)+j+A*(flow?1.5:.5)));c.stroke()}c.restore();
 if(e.rain>.05){c.strokeStyle=P.wl;c.lineWidth=1.2/VK;for(let i=0;i<(b-a)*.32;i++){const q=A*1.1+rnd(i),k=mod(q,1),x=lerp(a,b,rnd(i+Math.floor(q)*3.7));if(G(x)>lev-.15)continue;c.globalAlpha=(1-k)*e.rain*.8;c.beginPath();c.ellipse(x,-lev,k*.8,k*.16,0,0,TAU);c.stroke()}c.globalAlpha=1}}
// the stones of the filter pool
function stones(c,P,cam){if(cam.r<700||cam.l>765)return;for(let i=0;i<15;i++){const x=706+i*3.7+rnd(i)*2,q=.35+rnd(i+4)*.75;c.fillStyle=P.n?'#4a5462':'#c9c9c4';c.beginPath();c.ellipse(x,-G(x)-q*.35,q,q*.62,0,0,TAU);c.fill();outline(c,P,1,P.line)}}
const pontoon=(rest,riv)=>Math.max(rest,riv+.28);
function pontoons(c,P,e,cam){for(const[a,b,r]of[[35,51,4.95],[-26,-10,5.65]]){if(b<cam.l||a>cam.r)continue;const z=pontoon(r,e.riv);c.strokeStyle=P.ink;for(const x of[a+1.5,b-1.5])line(c,.26,x,-G(x)+1.4,x,-7.9);rect(c,a,z-.35,b,z,P.white,P,1.3,P.ink);c.fillStyle=P.red;for(const x of[a+1.5,b-1.5])c.fillRect(x-.3,-z-.12,.6,.6)}}
// ---------- the seam
// the bridge being sewn, as on the cover of the deck: separate red stitches along the route. They appear thin, a swell
// passes through them, they narrow again, and the gaps between them close into the deck
const STP=4,STZ=170;
function sew(c,P,cam,hd){c.fillStyle=P.red;const Dx=x=>D(Math.max(x,0));for(let k=-3;k*STP<RAILX;k++){const a=k*STP,u=clamp((hd-a)/STZ,0,1);if(a>cam.r||a+STP<cam.l||u<=0||u>=1)continue;
 const y=x=>{const v=clamp((hd-x)/STZ,0,1),w=ss(v/.07),b=4.8*Math.sin(Math.PI*v)**2;return[-Dx(x)-b,-Dx(x)+lerp(.35,.75,v)*w+b]},b0=Math.min(RAILX,a+STP*lerp(.6,1,ss((u-.72)/.28))),a1=a==768?LX1:a,b=a==764?Math.min(b0,LX0):b0;if(b<=a1)continue;const p=y(a1),q=y(b);c.beginPath();c.moveTo(a1,p[0]);c.lineTo(b,q[0]);c.lineTo(b,q[1]);c.lineTo(a1,p[1]);c.closePath();c.fill()}}
function deck(c,P,e,cam,A){const hd=head(e.s)-STZ;if(e.s<SEWT)sew(c,P,cam,hd+STZ);const a=clamp(Math.floor(cam.l/2)*2-2,-14,RAILX),b=clamp(Math.ceil(Math.min(cam.r+2,Math.ceil(hd/STP)*STP)),-14,RAILX);if(b<=a)return;pergolas(c,P,e,cam,hd);const Dx=x=>D(Math.max(x,0));
 c.strokeStyle=P.red;c.lineCap='round';for(let x=Math.ceil(a/14)*14;x<=b;x+=14){if(x>LX0&&x<884)continue;const d=Dx(x),g=x<4&&x>-9?1:G(x);if(d-g<2.4)continue;const s=Math.min(3.2,(d-g)*.3),f=ss((hd-x)/45);if(f>.01){line(c,.24,x-s,-d+.5,x-s+s*f,lerp(-d+.5,-g,f));line(c,.24,x+s,-d+.5,x+s-s*f,lerp(-d+.5,-g,f))}}
 for(const[a1,b1]of[[a,Math.min(b,LX0)],[Math.max(a,771),b]]){if(b1<=a1)continue;c.beginPath();if(a1==771)c.lineTo(LX1,-LZ1);for(let x=a1;x<=b1;x+=1)c.lineTo(x,-Dx(x));for(let x=b1;x>=a1;x-=1){const d=Dx(x),g=G(x);c.lineTo(x,-(d-g<1.25&&x>60&&x<760?Math.min(g-.1,d-.45):d-.75))}if(a1==771)c.lineTo(LX1,-LZ1+.75);c.closePath();c.fillStyle=P.red;c.fill();outline(c,P,1,P.dred)}
 // railing only where it leaves the ground
 c.strokeStyle=P.red;c.lineWidth=.07;c.beginPath();let pen=0;for(let x=a;x<=b;x+=1){if((x<=LX0||x>LX1)&&(Dx(x)-G(x)>1.25||x<34)){const y=-Dx(x)-1.1;pen?c.lineTo(x,y):c.moveTo(x,y);pen=1}else pen=0}c.stroke();c.beginPath();for(let x=Math.ceil(a/2)*2;x<=b;x+=2)if((x<=LX0||x>LX1)&&(Dx(x)-G(x)>1.25||x<34)){c.moveTo(x,-Dx(x));c.lineTo(x,-Dx(x)-1.1)}c.lineWidth=.045;c.stroke();
 pergolas(c,P,e,cam,hd,1);
 if(P.n){for(let x=Math.ceil(a/7)*7;x<=b;x+=7){const y=-Dx(x);c.globalAlpha=.13;c.fillStyle=P.light;c.beginPath();c.moveTo(x,y-1.2);c.lineTo(x+1.9,y);c.lineTo(x-1.9,y);c.fill();c.globalAlpha=1;disc(c,x,y-1.15,.12)}}}
function jets(c,P,A,e,cam){if(e.jets<.02||cam.l>350||cam.r<290)return;c.strokeStyle=P.wl;c.fillStyle=P.wl;for(let i=0;i<11;i++){const x=304+i*3.7,h=(2.2+1.6*Math.sin(A*1.3+i*.9))*(i%3==1?1.45:1)*e.jets;if(h<.05)continue;for(let j=0;j<16;j++){const u=mod(A*.75+j/16+rnd(i*20+j)*.1,1),s=(rnd(i*31+j)-.5)*1.1;disc(c,x+s*u*1.5,-8.5-h*4*u*(1-u)*1.0,.075+.05*(1-u))}line(c,.1,x,-8.5,x,-8.5-h*.75)}}
function weather(c,P,e,A,w,h){if(e.rain<=.01)return;c.save();const cl=e.rain; // the clouds are hatching that thickens towards the top and drifts in one piece
 c.strokeStyle=P.wl;c.lineWidth=1.2;c.lineCap='round';c.globalAlpha=.5*ss(cl*2);c.beginPath();const ht=h*.21*cl,st=22,mv=A*9;for(let y=5,r=0;y<ht;y+=6,r++){const q=y/ht;for(let j=Math.floor((-60-mv)/st);j*st+mv<w+40;j++){const u=j*st,m=.5+.27*Math.sin(u*.0075+r*.11)+.23*Math.sin(u*.017-r*.18+2),x=u+mv+(rnd(r*31+mod(j,997))-.5)*4,o=clamp((w-Math.max(170,w*.17)-x)/60,0,1)+(y>Math.max(84,h*.14)?1:0),l=18*clamp((m-q*.95)*2.6,0,1)*Math.min(1,o);if(l>.2){c.moveTo(x,y);c.lineTo(x+l,y)}}}c.stroke();
 c.strokeStyle=P.wl;c.lineWidth=1.1;c.globalAlpha=.55;c.beginPath();const N=Math.round(w*h/4200*cl);for(let i=0;i<N;i++){const v=620+rnd(i)*260,y=mod(rnd(i+7)*h+A*v,h+40)-20,x=mod(rnd(i+3)*w-A*v*.13,w+40)-20,l=9+rnd(i)*12;c.moveTo(x,y);c.lineTo(x-l*.13,y+l)}c.stroke();c.restore()}
