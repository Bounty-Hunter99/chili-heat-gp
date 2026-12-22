// the result board locks the order
function resultBoard(){
  const x=884,y=196,w=380,h=388;
  rr(x,y,w,h,14); ctx.fillStyle='rgba(255,246,214,.97)'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=5; ctx.stroke();
  rr(x,y,w,58,14); ctx.fillStyle='#17301f'; ctx.fill();
  txt('RACE RESULT',x+18,y+38,30,'#ffd23f','left');
  txt('EMBER ROW',x+w-18,y+38,17,'#fff6d6','right',900);
  const rows=[
    ['1','YOU · EMBER','2:41.08','GOLD','#e8321e'],
    ['2','PIP · EGGPLANT','+0.10','SILVER','#7b3fa0'],
    ['3','MAIZ · CORN','+0.20','BRONZE','#f5b921'],
    ['4','LIMA · LIME','+1.84','','#58b531'],
    ['5','ZANA · CARROT','+2.37','','#f97316'],
    ['6','CEBO · ONION','+3.05','','#a98fc4']];
  rows.forEach((r,i)=>{
    const ry=y+72+i*40;
    if(i===0){rr(x+10,ry-26,w-20,36,9);ctx.fillStyle='#ffd23f';ctx.fill();
      ctx.strokeStyle='#a31a0d';ctx.lineWidth=3;ctx.stroke();}
    ell(x+34,ry-8,15,15,r[4],'#17301f',2.5);
    txt(r[0],x+34,ry-2,17,'#fff6d6','center',900);
    txt(r[1],x+58,ry-2,fitSize(r[1],190,18),'#17301f','left',900);
    txt(r[2],x+w-78,ry-2,19,'#17301f','right',900);
    if(r[3])txt(r[3],x+w-14,ry-2,13,'#a31a0d','right',900);
  });
  ctx.fillStyle='rgba(23,48,31,.25)'; ctx.fillRect(x+16,y+316,w-32,3);
  txt('BEST LAP 52.41 · LAP 3',x+18,y+344,18,'#17301f','left',900);
  txt('TOP 191 KM/H',x+w-18,y+344,18,'#a31a0d','right',900);
  txt('33 M EARLY x 2 = +66 · PIP 12 M = +24',x+18,y+372,17,'#17301f','left',900);
}
