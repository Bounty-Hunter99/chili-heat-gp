// the title names the verb
/* ---------- HUD top: thin brand strip (VENTO class), mini map in the strip,
   and the brake decision cards with their costs (Tapir class).
   No giant logo, no map box eating the sky: the scene stays the hero. ---------- */
const BRAKE_DECISIONS = [
  {n:1, title:'BRAKE 33 M EARLY',    harvest:66, line:'+66 HARVEST · LOSE 0.1 S NOW',  accent:'#e8321e'},
  {n:2, title:'BRAKE 12 M LIKE PIP', harvest:24, line:'+24 HARVEST · KEEP THE LEAD',   accent:'#7b3fa0'},
  {n:3, title:'BRAKE LATE',          harvest:0,  line:'+0 · HARVEST LOST',             accent:'#5b6b7a'}];
function miniMap(x,y,w,h){
  rr(x,y,w,h,8); ctx.fillStyle='rgba(255,246,214,.97)'; ctx.fill();
  ctx.strokeStyle='#ffd23f'; ctx.lineWidth=2.5; ctx.stroke();
  txt('MAP',x+22,y+h/2+4,11,'#a31a0d','center',900);
  const cx=x+w/2+16, cy=y+h/2;
  const loop=()=>{ctx.beginPath(); ctx.ellipse(cx,cy,w/2-30,h/2-7,0,0,Math.PI*2);};
  loop(); ctx.strokeStyle='#17301f'; ctx.lineWidth=6; ctx.stroke();
  loop(); ctx.strokeStyle='#fff6d6'; ctx.lineWidth=1.6; ctx.setLineDash([4,4]); ctx.stroke(); ctx.setLineDash([]);
  // story-locked dots: MAIZ behind, YOU mid, PIP ahead (gaps 0.2 / 0.1)
  ell(cx-34,cy+7,4.5,4.5,'#f5b921','#17301f',1.5);
  ell(cx-8,cy+10,5.5,5.5,'#e8321e','#fff6d6',1.5);
  ell(cx+36,cy-6,4.5,4.5,'#7b3fa0','#fff6d6',1.5);
}
function topStrip(sub,lapLabel){
  ctx.fillStyle='rgba(23,48,31,.96)'; ctx.fillRect(0,0,W,48);
  ctx.fillStyle='#e8321e'; ctx.fillRect(0,48,W,4);
  chili(28,24,0.34,0.35);
  txt('CHILI HEAT GP',50,32,24,'#ffd23f','left');
  ctx.fillStyle='rgba(255,246,214,.35)'; ctx.fillRect(262,10,2,28);
  const verb=sub||'BRAKE 33 M EARLY · HARVEST +66 AT THE EXIT';
  txt(verb,545,31,fitSize(verb,548,20),'#fff6d6','center',900);
  ctx.fillStyle='rgba(255,246,214,.35)'; ctx.fillRect(828,10,2,28);
  const right=(lapLabel||'LAP 3/3')+' · '+WEATHERS[0].name+' · GRIP '+WEATHERS[0].grip;
  txt(right,1110,31,fitSize(right,268,16),'#ffe9b8','right',900);
  miniMap(1122,6,146,36);
}
function titleBlock(sub){ topStrip(sub); } // legacy callers get the thin strip
function brakeDecisionCards(){
  BRAKE_DECISIONS.forEach((d,i)=>{
    const x=24+i*416, y=58, w=400, h=58, chosen=i===0;
    rr(x,y,w,h,12);
    ctx.fillStyle=chosen?'#e8321e':'rgba(255,246,214,.96)'; ctx.fill();
    ctx.strokeStyle=chosen?'#ffd23f':'#17301f'; ctx.lineWidth=chosen?5:3.5; ctx.stroke();
    ctx.fillStyle=d.accent; ctx.fillRect(x+16,y+7,56,5); // accent tick, clear of text
    ell(x+34,y+34,19,19,chosen?'#fff6d6':'#17301f',chosen?'#7d1408':'#ffd23f',3);
    txt(String(d.n),x+34,y+42,22,chosen?'#a31a0d':'#ffd23f','center');
    txt(d.title+(chosen?' ✓':''),x+64,y+30,fitSize(d.title+(chosen?' ✓':''),322,21),
        chosen?'#ffffff':'#17301f','left');
    txt(d.line,x+64,y+50,fitSize(d.line,322,15),chosen?'#ffe9b8':'#a31a0d','left',900);
  });
}

function brakeDecisionRail(railX){
  // compact left rail: costs stay judge-visible, scene keeps the frame
  BRAKE_DECISIONS.forEach((d,i)=>{
    const x=(railX===undefined?16:railX),y=64+i*50,w=248,h=44,chosen=i===0;
    rr(x,y,w,h,10);
    ctx.fillStyle=chosen?'rgba(232,50,30,.96)':'rgba(255,246,214,.92)'; ctx.fill();
    ctx.strokeStyle=chosen?'#ffd23f':'#17301f'; ctx.lineWidth=chosen?4:3; ctx.stroke();
    ell(x+24,y+22,15,15,chosen?'#fff6d6':'#17301f',chosen?'#7d1408':'#ffd23f',2.5);
    txt(String(d.n),x+24,y+29,18,chosen?'#a31a0d':'#ffd23f','center');
    txt(d.title+(chosen?' \u2713':''),x+48,y+20,fitSize(d.title,192,15),chosen?'#ffffff':'#17301f','left');
    txt(d.line,x+48,y+37,fitSize(d.line,192,12),chosen?'#ffe9b8':'#a31a0d','left',900);
  });
}
