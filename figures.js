// ---------- people and animals, drawn from a few strokes. Units: metres, y up is negative. P = palette
const TAU=Math.PI*2;let FAT=0; // extra line width, used to draw an outline first
function limb(c,x,y,a,l,b,l2,w){const x1=x+Math.sin(a)*l,y1=y+Math.cos(a)*l,x2=x1+Math.sin(a+b)*l2,y2=y1+Math.cos(a+b)*l2;c.lineWidth=w+FAT;c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke();return[x2,y2,x1,y1]}
const line=(c,w,...p)=>{c.lineWidth=w+FAT;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const disc=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r+FAT/2,0,TAU);c.fill()};
const shape=(c,p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill();if(FAT){const s=c.strokeStyle;c.strokeStyle=c.fillStyle;c.lineWidth=FAT;c.stroke();c.strokeStyle=s}};
// a limb that narrows from r0 to r1, like a brush stroke
function tap(c,x0,y0,r0,x1,y1,r1){r0+=FAT/2;r1+=FAT/2;const a=Math.atan2(y1-y0,x1-x0),s=Math.sin(a),k=Math.cos(a);c.beginPath();c.moveTo(x0-s*r0,y0+k*r0);c.lineTo(x1-s*r1,y1+k*r1);c.arc(x1,y1,r1,a+Math.PI/2,a-Math.PI/2,true);c.lineTo(x0+s*r0,y0-k*r0);c.arc(x0,y0,r0,a-Math.PI/2,a+Math.PI/2,true);c.fill()}
const blob=(c,f)=>{c.beginPath();f(c);c.closePath();c.fill();if(FAT){c.lineWidth=FAT;c.lineJoin='round';c.strokeStyle=c.fillStyle;c.stroke()}};
function leg(c,x,y,a,b,h){const kx=x+Math.sin(a)*h*.245,ky=y+Math.cos(a)*h*.245,q=a+b,fx=kx+Math.sin(q)*h*.235,fy=ky+Math.cos(q)*h*.235;tap(c,x,y,h*.046,kx,ky,h*.027);tap(c,kx,ky,h*.029,fx,fy,h*.014);const t=clamp(-q*.9,-.9,.9);tap(c,fx-h*.012,fy+h*.006,h*.015,fx+Math.cos(t)*h*.075,fy+Math.sin(t)*h*.075+h*.008,h*.009)}
function arm(c,x,y,a,b,h){const ex=x+Math.sin(a)*h*.165,ey=y+Math.cos(a)*h*.165,q=a+b,wx=ex+Math.sin(q)*h*.15,wy=ey+Math.cos(q)*h*.15;tap(c,x,y,h*.026,ex,ey,h*.018);tap(c,ex,ey,h*.018,wx,wy,h*.011);tap(c,wx,wy,h*.012,wx+Math.sin(q)*h*.03,wy+Math.cos(q)*h*.03,h*.008);return[wx,wy]}
// pose: walk run stand sit cheer dance phone kick lie ; ph = phase. o.w picks the clothes and hair, so no two look alike
function body(c,h,pose,ph,o,col){c.strokeStyle=c.fillStyle=col;c.lineCap=c.lineJoin='round';const v=o.w||0,run=pose=='run',S=Math.sin(ph),C=Math.cos(ph),kd=o.kid?1.22:1;
 let hy=-h*.485,lean=.035+(v%3)*.02,bob=0,hx=0;const sway=S*h*.02;
 if(pose=='walk'||run){const A=run?.8:o.rush?.47:.38;bob=-Math.abs(C)*h*(run?.045:.013);lean=run?.22:o.rush?.13:lean;hy+=bob;const lg=(s,k)=>leg(c,hx,hy,A*s+(run?.18:.04),-(Math.max(0,k)**1.4)*(run?1.55:.85)-(run?.18:.05),h);lg(S,C);lg(-S,-C)}
 else if(pose=='sit'){hy=-h*.265;lean=-.1+v%3*.09;leg(c,0,hy,1.42,-1.3,h);leg(c,0,hy,1.3,-1.45,h)}
 else if(pose=='lie'){hy=-h*.05;lean=-.95;leg(c,0,hy,2.25,-1.5,h);leg(c,0,hy,1.62,.05,h)}
 else if(pose=='dance'||pose=='cheer'){bob=-Math.abs(S)*h*.055;hy+=bob;lean=S*.09;leg(c,-h*.012,hy,-.2-.12*S,.18+.1*S,h);leg(c,h*.012,hy,.24-.1*S,-.3+.2*S,h)}
 else if(pose=='kick'){leg(c,0,hy,.9*Math.max(-.3,S),-.2,h);leg(c,0,hy,-.1,0,h)}
 else if(o.wide){leg(c,-h*.02,hy,-.24,.1,h);leg(c,h*.02,hy,.3,-.22,h)}
 else{leg(c,-h*.014,hy,-.05,.02,h);leg(c,h*.012,hy,.12,-.14,h)}
 const sn=Math.sin(lean),cs=Math.cos(lean),P=(u,w)=>[hx+sn*u*h+cs*w*h,hy-cs*u*h+sn*w*h],[cx,cy]=P(.2,.006),[sx,sy]=P(.305,-.004),[nx,ny]=P(.355,.008),[qx,qy]=P(.425,.024);
 tap(c,hx,hy,h*.052,cx,cy,h*.057);tap(c,cx,cy,h*.058,sx,sy,h*.04);tap(c,sx,sy,h*.024,nx,ny,h*.019);
 // clothes: a coat or a dress that follows the step
 const coat=!o.kid&&pose!='sit'&&pose!='lie'&&!run&&(o.skirt||o.rush&&v%3==1||v%7==3);if(coat){const l=o.skirt?.2:.17,a=P(.24,-.062),b=P(.24,.066);blob(c,g=>{g.moveTo(...a);g.quadraticCurveTo(hx-h*.075,hy-h*.03,hx-h*.1-sway,hy+l*h);g.quadraticCurveTo(hx,hy+l*h+h*.02,hx+h*.095-sway,hy+l*h-h*.008);g.quadraticCurveTo(hx+h*.07,hy-h*.04,...b)})}
 // head: slightly tilted, with hair, a bun, a bob, a cap or a hat
 const r=h*.052*kd;c.save();c.translate(qx,qy-(kd-1)*h*.03);c.rotate(lean*.6+(o.phone||pose=='phone'?.4:.06));c.beginPath();c.ellipse(0,0,r+FAT/2,r*1.25+FAT/2,0,0,TAU);c.fill();tap(c,r*.5,r*.75,r*.42,r*.62,r*.8,r*.2);
 const H=o.cap?5:o.hair?1+v%3:v%4==0?4:0;if(H==1)blob(c,g=>{g.moveTo(r*.5,-r*1.25);g.quadraticCurveTo(-r*1.5,-r*1.5,-r*1.45,r*.2);g.quadraticCurveTo(-r*1.6,r*2.4,-r*1.9-sway*2,r*3.4);g.quadraticCurveTo(-r*.6,r*2.8,-r*.2,r*.6)});else if(H==2){tap(c,-r*1.05,-r*.95,r*.52,-r*.7,-r*.7,r*.4)}else if(H==3)blob(c,g=>{g.moveTo(r*.6,-r*1.2);g.quadraticCurveTo(-r*1.7,-r*1.7,-r*1.5,r*1.2);g.lineTo(-r*.1,r*1.1)});else if(H==4)tap(c,-r*.25,-r*.7,r*.85,r*.3,-r*.95,r*.5);else if(H==5){blob(c,g=>{g.moveTo(-r*1.1,-r*.45);g.quadraticCurveTo(-r*.9,-r*1.7,r*.2,-r*1.6);g.quadraticCurveTo(r*1,-r*1.4,r*1.05,-r*.55);g.lineTo(r*2,-r*.38);g.lineTo(r*1.1,-r*.3)})}c.restore();
 const ax=sx,ay=sy+h*.008;let q;
 if(o.arms){const a=arm(c,ax-h*.012,ay,...o.arms[0],h);q=arm(c,ax+h*.012,ay,...o.arms[1],h);o.H=[a,q]}
 else if(pose=='cheer'){arm(c,ax-h*.02,ay,-2.5+.2*S,.35,h);q=arm(c,ax+h*.02,ay,2.6-.2*C,-.3,h)}
 else if(pose=='dance'){arm(c,ax-h*.02,ay,-1.5-.5*S,-.7,h);q=arm(c,ax+h*.02,ay,1.7+.5*C,.6,h)}
 else if(pose=='sit')q=arm(c,ax,ay,.35,.95,h);else if(pose=='lie'){arm(c,ax,ay,-.35,.1,h);q=arm(c,ax,ay,.5,.9,h)}
 else if(o.push)q=arm(c,ax,ay,.62,.6,h);else if(o.phone||o.umb||o.cup||pose=='phone'){arm(c,ax,ay,-.18+S*.12,.15,h);q=arm(c,ax,ay,.2,1.75,h)}
 else{const m=run?.95:o.rush?.5:.34;arm(c,ax,ay,-S*m,run?1.35:.22,h);q=arm(c,ax,ay,S*m,run?1.35:.22,h)}
 if(o.pack){const a=P(.3,-.05),b=P(.09,-.055);blob(c,g=>{g.moveTo(...a);g.quadraticCurveTo(a[0]-h*.1,a[1]+h*.02,b[0]-h*.075,b[1]-h*.02);g.quadraticCurveTo(b[0]-h*.03,b[1]+h*.03,b[0],b[1])})}
 return q}
function person(c,h,pose,ph,o,P,col){
 const q=body(c,h,pose,ph,o,col),w=h*.088;
 if(o.bag){c.fillStyle=col;blob(c,g=>{g.moveTo(q[0]-h*.05,q[1]+h*.05);g.lineTo(q[0]+h*.06,q[1]+h*.05);g.lineTo(q[0]+h*.075,q[1]+h*.16);g.quadraticCurveTo(q[0],q[1]+h*.18,q[0]-h*.07,q[1]+h*.16)})}
 if(o.umb&&P.rain>.12){const x=q[0],y=-h*1.12;line(c,h*.025,x,q[1],x,y-h*.1);c.beginPath();c.arc(x,y+h*.06,h*.36,Math.PI,0);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=h*.03+FAT;c.stroke()}
 if(o.phone&&P.n>.5){c.fillStyle=P.ink;c.fillRect(q[0]-.05,q[1]-.12,.1,.17)}
 if(o.scarf){c.strokeStyle=P.red;line(c,h*.06,-h*.05,-h*.82,h*.07,-h*.8);line(c,h*.055,-h*.04,-h*.8,-h*.13-Math.sin(ph)*.05,-h*.66)}
 if(o.flag){c.strokeStyle=col;line(c,h*.025,q[0],q[1],q[0]+.1,q[1]-h*.8);c.fillStyle=P.red;const s=Math.sin(ph)*.1;shape(c,[q[0]+.1,q[1]-h*.8,q[0]+.1-h*.55,q[1]-h*.72+s,q[0]+.05,q[1]-h*.45])}
 if(o.cane)line(c,h*.03,q[0],q[1],q[0]+.12,0);
 if(o.binoc){c.fillStyle=col;c.fillRect(h*.06,-h*.95,h*.09,h*.05)}
 return q}
function stroller(c,x,col,P){c.strokeStyle=col;c.fillStyle=P.paper;c.lineWidth=.05;c.beginPath();c.moveTo(x-.3,-.85);c.arc(x+.12,-.72,.36,Math.PI,0);c.lineTo(x+.36,-.45);c.lineTo(x-.2,-.45);c.closePath();c.fill();c.stroke();line(c,.05,x-.24,-.72,x-.52,-.98);line(c,.05,x-.1,-.45,x+.25,-.12);line(c,.05,x+.25,-.45,x-.14,-.12);c.fillStyle=col;disc(c,x-.16,-.11,.11);disc(c,x+.28,-.11,.11)}
// four legs, a spine and a tail. k: dog jackal porc mong
const BEAST={dog:[.52,.27,.115,.3,.62],jackal:[.62,.34,.1,.5,.62],porc:[.5,.13,.17,.0,.6],mong:[.5,.19,.085,.62,.7]};
function beast(c,k,ph,col,P){const[l,lg,r,tl]=BEAST[k],y=-lg-r,S=Math.sin(ph),C=Math.cos(ph);c.fillStyle=c.strokeStyle=col;const L=(x,s,b)=>{const a=s*.42,kx=x+Math.sin(a+b*.25)*lg*.55,ky=y+r*.3+lg*.45;tap(c,x,y+r*.1,r*.5,kx,ky,r*.26);tap(c,kx,ky,r*.26,x+Math.sin(a)*lg*.95,-.012-Math.max(0,Math.cos(ph+(s==S?0:3.1)))*.03,r*.15)};
 L(-l*.42,S,1);L(-l*.36,-S,1);L(l*.4,-S,-1);L(l*.44,S,-1);
 blob(c,g=>{g.moveTo(-l*.55,y-r*.2);g.quadraticCurveTo(-l*.2,y-r*(k=='porc'?2:1.35),l*.35,y-r*1.05);g.quadraticCurveTo(l*.62,y-r*.8,l*.56,y+r*.2);g.quadraticCurveTo(l*.35,y+r*1.05,0,y+r*.55);g.quadraticCurveTo(-l*.4,y+r*.75,-l*.55,y-r*.2)});
 const hx=l*(k=='porc'?.72:.82),hy=y-(k=='dog'?r*1.9:k=='jackal'?r*1.5+S*.012:r*.1);tap(c,l*.45,y-r*.3,r*.72,hx,hy,r*.5);tap(c,hx,hy,r*.52,hx+r*(k=='porc'?1:1.9),hy+r*.45,r*.17);
 if(k=='dog'||k=='jackal'){blob(c,g=>{g.moveTo(hx-r*.35,hy-r*.2);g.lineTo(hx-r*.25,hy-r*1.5);g.lineTo(hx+r*.25,hy-r*.35)});blob(c,g=>{g.moveTo(hx,hy-r*.2);g.lineTo(hx+r*.22,hy-r*1.35);g.lineTo(hx+r*.5,hy-r*.2)})}
 if(k=='porc'){c.lineCap='round';for(let i=0;i<17;i++){const u=i/16,x=lerp(l*.36,-l*.5,u),a=-1.9-u*.9+(rnd(i)-.5)*.3;line(c,.016,x,y-r*.8,x+Math.cos(a)*(.26+.12*u),y-r*.6+Math.sin(a)*(.3-.05*u))}}
 if(tl){const u=k=='dog'?-.18+S*.05:k=='jackal'?.3:.12;c.lineCap='round';tap(c,-l*.5,y-r*.3,r*.3,-l*.5-tl*.5,y+u*.5,r*(k=='jackal'?.52:.24));tap(c,-l*.5-tl*.5,y+u*.5,r*(k=='jackal'?.52:.24),-l*.5-tl*.82,y+u+.02,r*.12)}
 if(P&&k=='jackal'){c.fillStyle=P.red;disc(c,hx+r*.55,hy-r*.08,.02)}}
// a small ground bird: wagtail with its long tail, or a hoopoe with a crest
function smallbird(c,ph,col,crest){c.fillStyle=c.strokeStyle=col;c.lineCap='round';const w=Math.sin(ph)*.05;line(c,.018,-.02,-.16,-.03,0);line(c,.018,.05,-.16,.07,0);blob(c,g=>{g.moveTo(-.2,-.22);g.quadraticCurveTo(-.08,-.4,.16,-.37);g.quadraticCurveTo(.24,-.2,.04,-.13);g.quadraticCurveTo(-.1,-.12,-.2,-.22)});tap(c,-.16,-.24,.045,-.52,-.2+w,.018);tap(c,.1,-.34,.06,.19,-.44,.062);tap(c,.22,-.45,.022,crest?.44:.31,crest?-.41:-.44,.006);if(crest)for(let i=0;i<4;i++)tap(c,.16,-.48,.02,.1-i*.05,-.66+i*.05,.008)}
function dog(c,x,ph,col){c.save();c.translate(x,0);beast(c,'dog',ph,col);c.restore()}
// a line cut-out from the collage, its white and black recoloured
const IM={},CS={};for(const k in CUT){const m=IM[k]=new Image();m.src=CUT[k]}
// Seen from afar it becomes a clean outlined silhouette with only a hint of the inner line
function cut(c,k,h,fill,ink){const m=IM[k];if(!m.complete||!m.width)return;const px=h*Math.abs(c.getTransform().d),q=Math.min(m.height,Math.max(8,Math.round(8*1.18**Math.round(Math.log(px/8)/Math.log(1.18))))),id=k+fill+ink+q;let s=CS[id];if(!s){
 let a=m,w=m.width,g=m.height;while(g/2>q){const b=mk(w=Math.ceil(w/2),g=Math.ceil(g/2)),z=b.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(a,0,0,w,g);a=b}
 const P=3,W=Math.max(2,Math.round(m.width*q/m.height)),far=clamp((130-q)/70,0,1),tint=f=>{const b=mk(W,q),z=b.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(a,0,0,W,q);const D=z.getImageData(0,0,W,q),v=D.data;for(let i=0;i<v.length;i+=4)f(v,i);z.putImageData(D,0,0);return b},hx=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),f=hx(fill),n=hx(ink);
 const full=(v,i)=>{v[i+3]=Math.min(255,v[i+3]*1.5)},sil=tint((v,i)=>{full(v,i);v[i]=n[0];v[i+1]=n[1];v[i+2]=n[2]}),fig=tint((v,i)=>{full(v,i);const u=1-(1-clamp((v[i]-60)/170,0,1))*(1-.72*far);for(let j=0;j<3;j++)v[i+j]=n[j]+(f[j]-n[j])*u});
 s=CS[id]=mk(W+2*P,q+2*P);const z=s.getContext('2d'),o=.55+.55*far;for(let i=0;i<12;i++)z.drawImage(sil,P+Math.cos(i/6*Math.PI)*o,P+Math.sin(i/6*Math.PI)*o);z.drawImage(fig,P,P);s.u=h=>h/q}
 const u=h/q;c.imageSmoothingQuality='high';c.drawImage(s,-s.width/2*u,-h-3*u,s.width*u,s.height*u)}
function bike(c,ph,o,col,h=1.7){c.strokeStyle=col;c.fillStyle=col;const R=.34;for(const x of[-.52,.52]){c.lineWidth=.045;c.beginPath();c.arc(x,-R,R,0,TAU);c.stroke();const a=-ph*1.2;line(c,.015,x-Math.cos(a)*R,-R-Math.sin(a)*R,x+Math.cos(a)*R,-R+Math.sin(a)*R)}
 line(c,.045,-.52,-R,-.18,-.8,.38,-.82,.52,-R);line(c,.045,-.52,-R,.02,-R,-.18,-.8);line(c,.045,.02,-R,.38,-.82);line(c,.04,.36,-1,.38,-.82);line(c,.05,.3,-1.02,.48,-1.02);
 const px=.02+Math.cos(ph)*.16,py=-R+Math.sin(ph)*.16,qx=.02-Math.cos(ph)*.16,qy=-R-Math.sin(ph)*.16;for(const[a,b]of[[px,py],[qx,qy]]){const kx=(a-.2)/2+.21,ky=(b-.93)/2-.08;tap(c,-.2,-.95,.075,kx,ky,.05);tap(c,kx,ky,.05,a,b,.025);tap(c,a,b,.026,a+.13,b+.02,.018)}
 tap(c,-.2,-.97,.09,.06,-1.32,.1);tap(c,.06,-1.32,.1,.16,-1.43,.06);tap(c,.14,-1.4,.045,.24,-1.16,.03);tap(c,.24,-1.16,.03,.42,-1.04,.02);tap(c,.18,-1.47,.035,.23,-1.53,.03);c.beginPath();c.ellipse(.27,-1.61,.085,.11,.3,0,TAU);c.fill();if(o.cap)line(c,.05,.24,-1.7,.42,-1.66)}
function bird(c,s,ph,col){const f=Math.sin(ph)*.45;c.strokeStyle=c.fillStyle=col;c.lineCap='round';c.beginPath();c.moveTo(-.05*s,0);c.quadraticCurveTo(-.3*s,-.35*s-f*s*.5,-.72*s,-.1*s-f*s);c.quadraticCurveTo(-.32*s,-.12*s-f*s*.4,.02*s,.1*s);c.quadraticCurveTo(.3*s,-.12*s-f*s*.4,.62*s,-.14*s-f*s);c.quadraticCurveTo(.3*s,-.34*s-f*s*.5,.08*s,0);c.fill();line(c,.07*s,-.1*s,.08*s,.38*s,.02*s);line(c,.03*s,-.1*s,.08*s,-.4*s,.14*s)}
function duck(c,ph,col,P){c.fillStyle=P.paper;c.strokeStyle=col;c.lineWidth=.05;c.beginPath();c.moveTo(-.42,-.16);c.quadraticCurveTo(-.2,.12,.16,.02);c.quadraticCurveTo(.3,-.1,.2,-.24);c.quadraticCurveTo(-.05,-.3,-.42,-.16);c.fill();c.stroke();const d=Math.max(0,Math.sin(ph*.35)-.85)*3;c.fillStyle=col;line(c,.09,.17,-.18,.24+d*.1,-.4+d*.5);disc(c,.27+d*.1,-.44+d*.5,.1);shape(c,[.33+d*.1,-.48+d*.5,.5+d*.05,-.42+d*.6,.33,-.4+d*.5]);shape(c,[-.28,-.2,.08,-.22,-.02,-.08])}
function frog(c,col){c.fillStyle=col;shape(c,[-.14,0,-.1,-.1,.04,-.15,.13,-.08,.12,0]);disc(c,.07,-.15,.035)}
function fish(c,col){c.fillStyle=col;c.beginPath();c.ellipse(0,0,.3,.1,0,0,TAU);c.fill();shape(c,[-.25,0,-.44,-.12,-.44,.12])}
function dragonfly(c,ph,col){c.strokeStyle=col;line(c,.03,-.16,0,.1,0);const f=Math.sin(ph*9)*.05;line(c,.018,0,0,-.05,-.16-f);line(c,.018,.03,0,.08,-.16+f)}
