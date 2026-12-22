// the-gantry-counts-the-lights.js
function gantry(label,sub,lights){
  for(const gx of [308,972]){
    ctx.fillStyle='#8a5a2b'; ctx.fillRect(gx-13,120,26,300);
    // bunting flags on the posts instead of plants hiding the karts
    for(let i=0;i<5;i++){
      const fy=170+i*46, dir=gx>640?-1:1;
      poly([[gx,fy],[gx+dir*44,fy+13],[gx,fy+26]],['#e8321e','#ffd23f','#58b531','#ff7a1a','#3ec6e0'][i],'rgba(23,48,31,.5)',2);
    }
    chili(gx,150,0.55,gx>640?0.5:-0.5);
  }
  rr(296,66,688,86,14); ctx.fillStyle='#17301f'; ctx.fill();
  ctx.strokeStyle='#ffd23f'; ctx.lineWidth=5; ctx.stroke();
  txt(label,640,116,46,'#ffd23f','center',900,'#a31a0d',2);
  txt(sub,640,142,18,'#fff6d6','center',900);
  if(lights!==undefined){
    rr(516,160,248,58,12); ctx.fillStyle='#14171b'; ctx.fill();
    ctx.strokeStyle='#fff6d6'; ctx.lineWidth=3; ctx.stroke();
    for(let i=0;i<5;i++){
      const on = lights>=5 ? i<5 : i<lights;
      ell(556+i*42,189,16,16, on?(lights>=5?'#58b531':'#e8321e'):'#3a3f45',
          on?'#fff6d6':'#222',2.5);
    }
  }
}

