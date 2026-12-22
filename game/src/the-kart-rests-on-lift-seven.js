// the kart rests on lift seven
/* ===== SCENE 3: PADDOCK GARAGE — side view, totally different phase ===== */
function kartSide(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  shadow(0,8,300,26,0.4);
  // rear wing left, nose right: EMBER's own red wing (race result #1), not green
  poly([[-292,-254],[-164,-254],[-174,-212],[-282,-212]],'#e8321e','#7d1408',5);
  poly([[-292,-254],[-164,-254],[-167,-242],[-289,-242]],'#ff6b4a');
  txt('EMBER',-216,-221,25,'#fff6d6','center',900,'rgba(0,0,0,.38)',4);
  poly([[-252,-212],[-214,-212],[-196,-128],[-238,-128]],'#a31a0d','#7d1408',4);
  rr(-302,-264,28,92,8);ctx.fillStyle='#a31a0d';ctx.fill();ctx.strokeStyle='#7d1408';ctx.lineWidth=4;ctx.stroke();
  txt('7',-288,-210,25,'#fff6d6','center',900);
  // floor + body sweeping to nose
  poly([[-258,-54],[252,-54],[330,-86],[318,-112],[120,-118],[-40,-104],[-210,-112],[-258,-88]],'#e8321e','rgba(60,10,5,.6)',5);
  poly([[-258,-54],[252,-54],[330,-86],[300,-70],[-220,-70]],'#a31a0d');
  poly([[96,-118],[318,-112],[330,-86],[150,-86]],'rgba(255,255,255,.28)');
  chili(238,-92,0.42,1.25,'#fff6d6','#7d1408');
  txt('7',-64,-64,38,'#fff6d6','center',900,'rgba(60,10,5,.7)',4);
  txt('HEAT GP',76,-68,23,'#ffd23f','center',900,'rgba(60,10,5,.55)',3);
  // engine + exhaust rear
  rr(-246,-150,118,62,14);ctx.fillStyle='#7d1408';ctx.fill();ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=5;
  for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-232,-132+i*17);ctx.lineTo(-142,-132+i*17);ctx.stroke();}
  poly([[-246,-78],[-306,-64],[-306,-42],[-246,-48]],'#3a3f45','#14171b',4);
  ell(-306,-53,9,12,'#14171b');
  // seat + driver side profile, helmet with visor facing right (direction of travel)
  poly([[-96,-196],[-28,-196],[-8,-104],[-104,-104]],'#23282e','rgba(0,0,0,.45)',4);
  poly([[-78,-190],[-34,-190],[-18,-110],[-84,-110]],'#a31a0d','rgba(0,0,0,.35)',3);
  ctx.beginPath();ctx.moveTo(-52,-168);ctx.quadraticCurveTo(28,-150,74,-140);
  ctx.strokeStyle='#a31a0d';ctx.lineWidth=27;ctx.lineCap='round';ctx.stroke();
  ell(82,-139,13,13,'#14171b','rgba(255,255,255,.4)',3);
  ell(96,-152,30,15,null,'#14171b',9); // steering wheel edge-on
  ell(-56,-228,43,45,'#ffd23f','rgba(60,30,5,.55)',5);
  ctx.beginPath();ctx.arc(-56,-228,43,Math.PI*1.02,Math.PI*1.72);ctx.strokeStyle='#e8321e';ctx.lineWidth=15;ctx.stroke();
  poly([[-30,-252],[14,-238],[12,-216],[-28,-220]],'#17301f','#0c1a10',3); // visor
  poly([[-18,-242],[8,-235],[7,-226],[-16,-230]],'rgba(140,220,240,.85)');
  ell(-78,-250,13,9,'rgba(255,255,255,.85)');
  txt('7',-72,-214,24,'#a31a0d','center',900);
  const swv=Math.sin(S.t*7)*5;
  poly([[-96,-198],[-72,-192],[-108,-172+swv],[-118,-184+swv]],'#ffd23f','#b8860b',3);
  // front wing + wheels (rear bigger)
  poly([[252,-66],[352,-66],[344,-42],[258,-42]],'#a31a0d','#7d1408',4);
  for(const [wx,wr] of [[-178,74],[216,58]]){
    ell(wx,-wr+6,wr,wr,'#1d2126','#0c0e11',6);
    ell(wx,-wr+6,wr*0.52,wr*0.52,'#f3ead8','#0c0e11',4);
    ell(wx,-wr+6,wr*0.24,wr*0.24,'#e8321e','#0c0e11',3);
    ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=6;ctx.lineCap='round';
    for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(wx,-wr+6,wr*0.78,0.4+i*2.1,1.1+i*2.1);ctx.stroke();}
    txt('HEAT',wx,-15,15,'rgba(255,210,63,.98)','center',900,'rgba(0,0,0,.55)',3);
  }
  ctx.restore();
}
