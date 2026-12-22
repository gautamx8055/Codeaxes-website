// Original abstract engineering backdrop. Coordinates describe routed traces
// around a central processor; the periodic phase makes the video loop seamless.
export function drawEngineeringSignal(ctx, width, height, phase) {
  const scale = width / 1280;
  ctx.save(); ctx.scale(scale, height / 720);
  const w=1280,h=720,t=phase*Math.PI*2;
  ctx.fillStyle='#071a2d';ctx.fillRect(0,0,w,h);
  const glow=ctx.createRadialGradient(900,350,25,900,350,610);
  glow.addColorStop(0,'#174e68');glow.addColorStop(0.5,'#102e49');glow.addColorStop(1,'#071a2d');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  // Perspective board grid, kept quiet behind the page copy.
  ctx.strokeStyle='rgba(102,166,195,.075)';ctx.lineWidth=1;
  for(let x=-100;x<1400;x+=52){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-190,h);ctx.stroke();}
  for(let y=30;y<h;y+=52){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  const routes=[
    [[1280,78],[1120,78],[1010,188],[1010,282],[946,346]],
    [[1260,220],[1160,220],[1110,270],[1110,370],[946,370]],
    [[1280,500],[1150,500],[1080,430],[946,430]],
    [[1280,660],[1050,660],[990,600],[990,500],[932,442]],
    [[760,0],[760,140],[838,218],[838,282]],
    [[500,35],[620,35],[670,85],[670,180],[806,316]],
    [[230,170],[460,170],[540,250],[700,250],[806,356]],
    [[0,360],[370,360],[440,430],[620,430],[700,350],[806,350]],
    [[0,600],[350,600],[430,520],[680,520],[806,394]],
    [[500,720],[500,650],[600,550],[780,550],[846,484]],
    [[820,720],[820,580],[880,520],[880,484]],
    [[1130,0],[1130,120],[1080,170],[1080,240],[946,374]],
  ];
  const point=(points,d)=>{
    const lens=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
    let length=lens.reduce((a,b)=>a+b,0),left=d*length;
    for(let i=0;i<lens.length;i++){if(left<=lens[i]){const f=left/lens[i];return [points[i][0]+(points[i+1][0]-points[i][0])*f,points[i][1]+(points[i+1][1]-points[i][1])*f];}left-=lens[i];}
    return points.at(-1);
  };
  routes.forEach((points,i)=>{
    ctx.beginPath();points.forEach((p,j)=>j?ctx.lineTo(...p):ctx.moveTo(...p));
    ctx.lineWidth=i%3===0?2:1;ctx.strokeStyle=i%3===0?'rgba(102,186,208,.34)':'rgba(100,153,191,.22)';ctx.stroke();
    const d=(phase+(i*0.137))%1;
    for(let s=9;s>=0;s--){const p=point(points,(d-s*0.005+1)%1);ctx.beginPath();ctx.arc(...p,s===0?2.6:1.6,0,Math.PI*2);ctx.fillStyle=`rgba(${i%3===0?'135,222,211':'111,181,233'},${(1-s/11)*0.82})`;ctx.fill();}
    const [x,y]=points[0];ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.strokeStyle='rgba(150,199,219,.35)';ctx.stroke();
  });
  // Processor and pins: meaningful system geometry rather than floating labels.
  ctx.fillStyle='#0b2137';ctx.strokeStyle='rgba(146,200,219,.55)';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.roundRect(808,284,140,200,12);ctx.fill();ctx.stroke();
  for(let n=0;n<11;n++){const y=301+n*16;ctx.strokeStyle='rgba(145,201,221,.45)';ctx.beginPath();ctx.moveTo(794,y);ctx.lineTo(808,y);ctx.moveTo(948,y);ctx.lineTo(962,y);ctx.stroke();}
  for(let n=0;n<6;n++){const x=826+n*20;ctx.beginPath();ctx.moveTo(x,270);ctx.lineTo(x,284);ctx.moveTo(x,484);ctx.lineTo(x,498);ctx.stroke();}
  ctx.strokeStyle='rgba(108,178,202,.38)';ctx.strokeRect(829,310,98,148);
  for(let row=0;row<6;row++)for(let col=0;col<4;col++){
    const a=.10+.12*(1+Math.sin(t+(row+col)*.8));ctx.fillStyle=`rgba(147,221,218,${a})`;ctx.fillRect(839+col*22,322+row*21,12,10);
  }
  // Quiet equipment indicators on the right edge.
  for(let rack=0;rack<3;rack++)for(let row=0;row<8;row++){
    const x=1138+rack*42,y=312+row*20;
    ctx.fillStyle='rgba(113,164,190,.15)';ctx.fillRect(x,y,25,4);
    ctx.fillStyle=`rgba(134,211,186,${.28+.16*(1+Math.sin(t+row+rack))})`;ctx.fillRect(x+29,y,3,4);
  }
  ctx.restore();
}
