// rounded panels frame the numbers
/* ---------- drawing helpers ---------- */
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function poly(pts,fill,stroke,lw){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||3;ctx.lineJoin='round';ctx.stroke();}}
function ell(x,y,rx,ry,fill,stroke,lw){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||3;ctx.stroke();}}
function txt(s,x,y,size,color,align,weight,strokeC,strokeW){
  ctx.font=(weight||900)+' '+size+'px "Arial Black",Arial,sans-serif';
  ctx.textAlign=align||'left'; ctx.textBaseline='alphabetic';
  if(strokeC){ctx.strokeStyle=strokeC;ctx.lineWidth=strokeW||5;ctx.lineJoin='round';ctx.strokeText(s,x,y);}
  ctx.fillStyle=color; ctx.fillText(s,x,y);
}
function shadow(x,y,rx,ry,a){ell(x,y,rx,ry,'rgba(20,40,20,'+(a||0.28)+')');}

