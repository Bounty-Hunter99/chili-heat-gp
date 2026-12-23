// mechanics ready the refit
/* Detailed crew standing BESIDE the kart in the paddock. The driver is
   not seated during refit: one mechanic works at the kart with a wrench,
   the other checks the refit sheet. Full bodies, two arms, legs, shoes. */
function mechanic(x,y,s,shirt,skin,flip,tool){
  ctx.save();ctx.translate(x,y);ctx.scale((flip?-1:1)*s,s);
  shadow(2,5,52,11,0.38);
  // legs: trousers with cuffs, knees, shoes with soles
  poly([[-25,-82],[-4,-82],[-7,-12],[-29,-12]],'#2b3a4a','rgba(0,0,0,.35)',3);
  poly([[3,-82],[25,-82],[31,-12],[8,-12]],'#34465a','rgba(0,0,0,.35)',3);
  ctx.fillStyle='#1d2a38';ctx.fillRect(-29,-24,22,10);ctx.fillRect(8,-24,23,10);
  rr(-36,-12,38,12,5);ctx.fillStyle='#14171b';ctx.fill();ctx.strokeStyle='#fff6d6';ctx.lineWidth=2;ctx.stroke();
  rr(2,-12,40,12,5);ctx.fillStyle='#14171b';ctx.fill();ctx.stroke();
  ctx.fillStyle='#e8321e';ctx.fillRect(-34,-5,34,3);ctx.fillRect(4,-5,36,3);
  // torso: work shirt, collar, zip, belt, pockets, team chili badge
  poly([[-34,-158],[34,-158],[29,-76],[-29,-76]],shirt,'rgba(0,0,0,.38)',3);
  poly([[-15,-158],[0,-140],[15,-158],[8,-164],[-8,-164]],'#fff6d6');
  ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(0,-140);ctx.lineTo(0,-82);ctx.stroke();
  ctx.fillStyle='#17301f';ctx.fillRect(-30,-86,60,12);
  rr(-8,-84,16,9,2);ctx.fillStyle='#ffd23f';ctx.fill();
  rr(-27,-118,19,20,3);ctx.fillStyle='rgba(0,0,0,.16)';ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.stroke();
  chili(18,-124,0.27,0.3,'#fff6d6','#7d1408');
  ctx.save();ctx.translate(-18,-102);if(flip)ctx.scale(-1,1);txt('7',0,0,15,'#fff6d6','center',900);ctx.restore();
  // rear arm hanging with glove
  ctx.strokeStyle=shirt;ctx.lineWidth=20;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-27,-146);ctx.quadraticCurveTo(-48,-116,-43,-84);ctx.stroke();
  ell(-42,-78,11,12,skin,'rgba(0,0,0,.3)',2);
  // working arm reaching toward the kart / sheet
  ctx.strokeStyle=shirt;ctx.lineWidth=21;
  ctx.beginPath();ctx.moveTo(27,-146);ctx.quadraticCurveTo(58,-130,72,-104);ctx.stroke();
  ell(74,-100,12,12,skin,'rgba(0,0,0,.3)',2);
  if(tool==='wrench'){
    ctx.strokeStyle='#c8d2da';ctx.lineWidth=9;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(74,-100);ctx.lineTo(112,-126);ctx.stroke();
    ell(118,-130,13,13,null,'#c8d2da',8);
    ctx.strokeStyle='#6e7a84';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(80,-105);ctx.lineTo(108,-124);ctx.stroke();
  }
  if(tool==='clip'){
    rr(62,-150,52,68,5);ctx.fillStyle='#fff6d6';ctx.fill();ctx.strokeStyle='#6e4212';ctx.lineWidth=4;ctx.stroke();
    rr(78,-158,22,12,3);ctx.fillStyle='#9aa7b1';ctx.fill();
    ctx.save();ctx.translate(88,-130);if(flip)ctx.scale(-1,1);txt('REFIT',0,0,11,'#a31a0d','center',900);ctx.restore();
    ctx.strokeStyle='#17301f';ctx.lineWidth=3;
    for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(70,-116+i*14);ctx.lineTo(106,-116+i*14);ctx.stroke();}
    ctx.save();ctx.translate(74,-102);if(flip)ctx.scale(-1,1);txt('✓',0,0,15,'#2f7d32','center',900);ctx.restore();
    ctx.strokeStyle='#e8321e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(74,-100);ctx.lineTo(98,-122);ctx.stroke();
  }
  // head: ears, face, nose, smile, hair under team cap
  ell(-29,-184,8,11,skin,'rgba(60,30,5,.35)',2);
  ell(29,-184,8,11,skin,'rgba(60,30,5,.35)',2);
  ell(0,-186,31,34,skin,'rgba(60,30,5,.45)',4);
  ctx.beginPath();ctx.arc(0,-198,32,Math.PI,Math.PI*2);ctx.fillStyle='#3a2415';ctx.fill();
  ctx.beginPath();ctx.arc(0,-204,33,Math.PI,Math.PI*2);ctx.fillStyle='#e8321e';ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;ctx.stroke();
  poly([[8,-208],[58,-200],[58,-190],[10,-194]],'#a31a0d','rgba(0,0,0,.35)',2);
  ell(0,-218,10,6,'#ffd23f','#a31a0d',2);
  ctx.save();ctx.translate(-12,-202);if(flip)ctx.scale(-1,1);txt('7',0,0,15,'#fff6d6','center',900);ctx.restore();
  ell(11,-184,4,6,'#17301f');ell(25,-184,4,6,'#17301f');
  ell(12,-186,1.5,2,'#fff');ell(26,-186,1.5,2,'#fff');
  ctx.strokeStyle='#5a3a1e';ctx.lineWidth=3;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(5,-196);ctx.lineTo(16,-198);ctx.stroke();
  ctx.beginPath();ctx.moveTo(20,-198);ctx.lineTo(30,-196);ctx.stroke();
  ctx.beginPath();ctx.moveTo(19,-182);ctx.quadraticCurveTo(24,-174,19,-170);ctx.stroke();
  ctx.beginPath();ctx.arc(14,-164,10,0.2,Math.PI-0.5);ctx.stroke();
  ell(-14,-168,8,5,'rgba(255,138,92,.55)');
  ctx.restore();
}
