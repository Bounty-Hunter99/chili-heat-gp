// mechanics ready the refit
function mechanic(x,y,s,shirt,skin,flip,tool){
  ctx.save();ctx.translate(x,y);ctx.scale((flip?-1:1)*s,s);
  shadow(0,4,44,10,0.35);
  poly([[-17,-72],[15,-72],[20,0],[-22,0]],'#2b3a4a'); // legs
  rr(-24,-6,28,10,4);ctx.fillStyle='#14171b';ctx.fill();rr(2,-6,28,10,4);ctx.fill();
  poly([[-30,-150],[30,-150],[24,-68],[-24,-68]],shirt,'rgba(0,0,0,.35)',3);
  chili(0,-112,0.34,0.3,'#fff6d6','#7d1408');
  ctx.beginPath();ctx.moveTo(24,-140);ctx.quadraticCurveTo(58,-118,66,-88);
  ctx.strokeStyle=shirt;ctx.lineWidth=21;ctx.lineCap='round';ctx.stroke();
  ell(68,-84,11,11,skin,'rgba(0,0,0,.3)',2);
  if(tool==='wrench'){ctx.strokeStyle='#9aa4ae';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(68,-84);ctx.lineTo(96,-112);ctx.stroke();ell(100,-116,11,11,null,'#9aa4ae',7);}
  if(tool==='tire'){ell(84,-52,34,34,'#1d2126','#0c0e11',5);ell(84,-52,16,16,'#f3ead8','#0c0e11',3);}
  if(tool==='clip'){rr(52,-128,44,58,5);ctx.fillStyle='#fff6d6';ctx.fill();ctx.strokeStyle='#6e4212';ctx.lineWidth=4;ctx.stroke();
    ctx.strokeStyle='#17301f';ctx.lineWidth=3;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(60,-112+i*13);ctx.lineTo(88,-112+i*13);ctx.stroke();}}
  ell(0,-182,30,32,skin,'rgba(60,30,5,.45)',4);
  ctx.beginPath();ctx.arc(0,-190,31,Math.PI,Math.PI*2);ctx.fillStyle='#e8321e';ctx.fill();
  ctx.fillRect(8,-194,42,9); // cap brim toward work
  ell(12,-182,4,5,'#17301f');ell(24,-168,8,4,'rgba(163,26,13,.7)');
  ctx.restore();
}
