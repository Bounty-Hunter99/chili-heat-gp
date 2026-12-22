// the harvest stacks at the exit
/* stack of chilies = the harvest item, giant at the exit */
function chiliStack(x,y,s,pulse,label,sub){
  const p = 1 + Math.sin(pulse*4)*0.03;
  shadow(x,y+6,86*s,15*s,0.3);
  // crate
  poly([[x-78*s,y],[x+78*s,y],[x+64*s,y-44*s],[x-64*s,y-44*s]],'#b5762f','#6e4212',4*s);
  ctx.strokeStyle='rgba(90,50,10,.65)'; ctx.lineWidth=3*s;
  for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*30*s,y-2*s);ctx.lineTo(x+i*26*s,y-42*s);ctx.stroke();}
  chili(x-44*s,y-78*s,1.05*s*p,-0.5);
  chili(x+46*s,y-80*s,1.1*s*p,0.55,'#f04a1d','#8f1f08');
  chili(x-6*s,y-112*s,1.3*s*p,-0.12);
  chili(x+24*s,y-66*s,0.85*s*p,0.9,'#ff7a1a','#9a3d05');
  chili(x-34*s,y-58*s,0.8*s*p,-1.0,'#ff7a1a','#9a3d05');
  // sign
  const sw=156*s, sh=66*s, sx=x-sw/2, sy=y-262*s;
  ctx.fillStyle='#6e4212'; ctx.fillRect(x-4*s,sy+sh,8*s,64*s);
  rr(sx,sy,sw,sh,8*s); ctx.fillStyle='#ffd23f'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=4*s; ctx.stroke();
  txt(label,x,sy+36*s,36*s,'#17301f','center');
  txt(sub,x,sy+58*s,18*s,'#17301f','center',900);
  // harvest charge bar under the sign: +66 full, +24 only 24/66 full
  const charge = label==='+66'?1:(label==='+24'?24/66:0.8);
  rr(sx,sy+sh+4*s,sw,9*s,4*s); ctx.fillStyle='rgba(23,48,31,.85)'; ctx.fill();
  rr(sx+2*s,sy+sh+6*s,(sw-4*s)*charge,5*s,2.5*s);
  ctx.fillStyle=charge>=1?'#58b531':'#ff8a1e'; ctx.fill();
}
