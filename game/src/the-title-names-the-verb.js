// the-title-names-the-verb.js
/* ---------- HUD: zoned edges, arithmetic strip, multiplication footer ---------- */
function titleBlock(sub){
  txt('CHILI HEAT GP',26,64,56,'#ffd23f','left',900,'#17301f',10);
  txt('CHILI HEAT GP',23,61,56,'#ffd23f','left',900,'#a31a0d',3);
  rr(24,78,512,34,17); ctx.fillStyle='rgba(23,48,31,.92)'; ctx.fill();
  txt(sub||'BRAKE 33 M EARLY · HARVEST +66 AT THE EXIT',40,101,19,'#fff6d6','left',900);
  rr(24,120,456,30,15); ctx.fillStyle='rgba(255,246,214,.94)'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=3; ctx.stroke();
  txt(WEATHERS[0].name+' · GRIP '+WEATHERS[0].grip+' · TRACK 41°C · TIRES 92°C',40,141,15,'#17301f','left',900);
}
