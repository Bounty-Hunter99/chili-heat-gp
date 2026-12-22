// the wing sits nearest the camera
/* ---------- kart, TRUE rear chase view: nose far ahead, wing nearest camera ---------- */
function kart(x,y,w,typeIdx,opt){
  opt = opt||{};
  const ID = RACER_IDENTITY[opt.name||TYPE_IDENTITY[typeIdx%KART_TYPES.length]] || RACER_IDENTITY.EMBER;
  const T = Object.assign({}, KART_TYPES[typeIdx%KART_TYPES.length],
    ID.body?{body:ID.body,dark:ID.dark,helm:ID.helm}:{});
  const s = w/320, bob = Math.sin((opt.t||0)*9 + (opt.phase||0))*3.0*s*(opt.speedF||1);
  ctx.save(); ctx.translate(x,y+bob); ctx.rotate(opt.tilt||0); ctx.scale(s,s);
  shadow(0,5,172,27,0.36);
  // braking: tire smoke trailing toward camera + skid marks, verb made visible
  if(opt.braking){
    ctx.strokeStyle='rgba(16,20,26,.55)'; ctx.lineWidth=17; ctx.lineCap='round';
    for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(side*124,-6);ctx.lineTo(side*134,44);ctx.stroke();}
    for(let i=0;i<7;i++){
      const px2=(i%2?132:-132)+Math.sin((opt.t||0)*6+i*2.4)*16, py2=-14+i*8;
      ell(px2,py2,20+i*4,12+i*2.4,'rgba(245,242,235,'+(0.5-i*0.055)+')');
    }
  }
  // exhaust flames point BACK toward camera (down-screen)
  if(opt.boost){
    for(const ex of [-42,42]){
      const fl = 52+Math.sin((opt.t||0)*34+ex)*16;
      poly([[ex-15,-30],[ex+15,-30],[ex,-30+fl]],'#ff8a1e');
      poly([[ex-8,-30],[ex+8,-30],[ex,-30+fl*0.62]],'#ffd23f');
    }
  }
  // === FAR AHEAD (small, beyond the driver): front wing, nose, front tires ===
  poly([[-72,-166],[72,-166],[58,-150],[-58,-150]],T.dark,'rgba(0,0,0,.45)',3);
  for(const side of [-1,1]){
    rr(side*98-17,-182,34,54,12); ctx.fillStyle='#262b31'; ctx.fill();
    ctx.strokeStyle='#0c0e11'; ctx.lineWidth=4; ctx.stroke();
    ell(side*98,-152,8,11,'#f3ead8','#0c0e11',3);
    // suspension arms converging from chassis to front tires
    ctx.strokeStyle='#14171b'; ctx.lineWidth=6; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(side*34,-132); ctx.lineTo(side*92,-148); ctx.stroke();
  }
  // nose cone tapering away from camera
  poly([[-34,-100],[34,-100],[15,-178],[-15,-178]],T.body,'rgba(40,10,5,.55)',4);
  poly([[-30,-104],[0,-104],[-4,-166],[-13,-166]],'rgba(255,255,255,.28)');
  chili(0,-138,0.30,0.15,'#fff6d6','#7d1408');
  // steering wheel seen from behind, hands gripping its near rim
  ell(0,-158,34,17,null,'#14171b',8);
  ell(0,-158,34,17,null,'rgba(255,255,255,.25)',2.5);
  // === MID: floor + side pods angling away ===
  poly([[-104,-34],[104,-34],[72,-126],[-72,-126]],'#23282e','rgba(0,0,0,.4)',3);
  for(const side of [-1,1]){
    poly([[side*58,-118],[side*108,-88],[side*112,-36],[side*60,-28]],T.body,'rgba(40,10,5,.5)',4);
    poly([[side*58,-118],[side*108,-88],[side*110,-72],[side*60,-100]],'rgba(255,255,255,.30)');
    poly([[side*60,-28],[side*112,-36],[side*112,-24],[side*62,-18]],T.dark);
    chili(side*84,-70,0.30,side*0.45,'#fff6d6','#7d1408');
    txt('GP',side*86,-44,15,'rgba(255,246,214,.95)','center',900);
  }
  // kind decorations on pods
  if(T.kind==='corn'){for(const side of [-1,1])for(let i=0;i<3;i++)ell(side*(72+i*14),-92+i*4,6,7,'rgba(255,240,170,.9)');}
  if(T.kind==='lime'){for(const side of [-1,1])ell(side*84,-84,15,15,'#eaf7c8','#35751c',4);}
  if(T.kind==='carrot'){ctx.strokeStyle='rgba(140,60,5,.55)';ctx.lineWidth=5;ctx.lineCap='round';
    for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(side*64,-96);ctx.lineTo(side*104,-76);ctx.stroke();}}
  // === NEAR: huge rear tires ===
  for(const side of [-1,1]){
    rr(side*124-39,-110,78,110,22); ctx.fillStyle='#1d2126'; ctx.fill();
    ctx.strokeStyle='#0c0e11'; ctx.lineWidth=5; ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.20)'; ctx.lineWidth=6; ctx.lineCap='round';
    for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(side*124-27,-90+i*24);ctx.lineTo(side*124+27,-82+i*24);ctx.stroke();}
    ell(side*124,-50,23,28,'#f3ead8','#0c0e11',4);
    ell(side*124,-50,10,12,T.body,'#0c0e11',3);
    txt('HEAT',side*124,-17,12,'rgba(255,210,63,.98)','center',900,'rgba(0,0,0,.55)',3);
  }
  // axle + diffuser + rain light (all rear-facing details)
  ctx.strokeStyle='#3a3f45'; ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(-120,-46); ctx.lineTo(120,-46); ctx.stroke();
  for(let i=-2;i<=2;i++) poly([[i*26-7,-36],[i*26+7,-36],[i*31,-6],[i*31-13,-6]],'#23282e','rgba(0,0,0,.4)',2);
  const rainOn = Math.floor((opt.t||0)*3+(opt.phase||0))%2===0;
  rr(-13,-58,26,34,6); ctx.fillStyle=rainOn?'#ff3b30':'#8f1f1a'; ctx.fill();
  ctx.strokeStyle='#14171b'; ctx.lineWidth=3; ctx.stroke();
  if(rainOn) ell(0,-41,26,20,'rgba(255,59,48,.30)');
  if(opt.braking){ // full-width brake light bar lit while braking early
    rr(-86,-24,172,13,6); ctx.fillStyle='#ff3b30'; ctx.fill();
    ctx.strokeStyle='#7d1408'; ctx.lineWidth=3; ctx.stroke();
    ell(0,-17,96,17,'rgba(255,59,48,.28)');
  }
  // engine block behind seat, exhausts either side of rain light
  rr(-58,-104,116,58,12); ctx.fillStyle=T.dark; ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.5)'; ctx.lineWidth=4; ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.28)'; ctx.lineWidth=4;
  for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-48,-92+i*14);ctx.lineTo(48,-92+i*14);ctx.stroke();}
  for(const side of [-1,1]){
    ell(side*42,-34,15,11,'#3a3f45','#0c0e11',3);
    ell(side*42,-34,7,5,'#14171b');
    rr(side*70-19,-76,38,17,8); ctx.fillStyle='#ff3b30'; ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.4)'; ctx.lineWidth=3; ctx.stroke();
  }
  // === driver from BEHIND: seat back, suit back, arms forward, helmet back ===
  const suit=opt.suit||ID.suit||T.dark;
  poly([[-52,-196],[52,-196],[60,-108],[-60,-108]],'#23282e','rgba(0,0,0,.45)',3); // seat shell
  poly([[-44,-190],[44,-190],[52,-114],[-52,-114]],suit,'rgba(0,0,0,.35)',3);       // suit back
  poly([[-44,-190],[0,-190],[-4,-114],[-52,-114]],'rgba(255,255,255,.16)');
  chili(0,-158,0.36,0.3,'#fff6d6','#7d1408');
  ctx.fillStyle='#ffd23f'; ctx.fillRect(-46,-176,92,9);                              // HANS strap line
  for(const side of [-1,1]){
    // upper arm + forearm reaching FORWARD (up-screen) to the wheel
    ctx.beginPath(); ctx.moveTo(side*40,-176); ctx.quadraticCurveTo(side*72,-176,side*62,-158);
    ctx.strokeStyle=suit; ctx.lineWidth=24; ctx.lineCap='round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(side*62,-158); ctx.quadraticCurveTo(side*48,-162,side*30,-158);
    ctx.strokeStyle=suit; ctx.lineWidth=18; ctx.stroke();
    ell(side*28,-158,11,11,'#14171b','rgba(255,255,255,.35)',2.5);                    // glove on wheel
  }
  // scarf trailing BACK toward camera
  const swv = Math.sin((opt.t||0)*7+(opt.phase||0))*8;
  poly([[-16,-198],[18,-194],[52,-166+swv],[20,-158],[-10,-176]],'#ffd23f','#b8860b',3);
  // helmet BACK: no visor, no face — stripe, vents, spoiler lip
  ell(0,-224,38,40,T.helm,'rgba(40,20,5,.55)',5);
  ctx.beginPath(); ctx.arc(0,-224,38,Math.PI*1.05,Math.PI*1.95);
  ctx.strokeStyle=T.body; ctx.lineWidth=14; ctx.stroke();
  ctx.fillStyle=T.body; ctx.fillRect(-9,-264,18,58);                                  // centre stripe over the back
  ell(-15,-244,12,8,'rgba(255,255,255,.8)');
  for(const vx of [-24,-12,12,24]) ell(vx,-214,4.5,3.2,'rgba(23,48,31,.55)');        // rear vents
  poly([[-34,-196],[34,-196],[40,-186],[-40,-186]],T.dark,'rgba(0,0,0,.4)',3);       // helmet spoiler lip
  txt(opt.plate||ID.plate,0,-226,24,'#fff6d6','center',900,'rgba(23,48,31,.8)',4);         // number on helmet back
  // === REAR WING: nearest the camera, mounted behind seat over the engine ===
  ctx.fillStyle=ID.wingDark; ctx.fillRect(-9,-134,18,42);                               // pylon to engine
  // spoiler identity is the read: each racer's own wing colour + name, locked
  // to the race result (EMBER red 7, PIP purple 2, MAIZ yellow 3, LIMA green 4,
  // ZANA orange 5, CEBO lavender 6) — never a shared green EMBER wing
  poly([[-130,-148],[130,-148],[118,-106],[-118,-106]],ID.wing,ID.wingDark,4);
  poly([[-130,-148],[130,-148],[124,-136],[-124,-136]],ID.wingLight);
  poly([[-118,-114],[118,-114],[118,-106],[-118,-106]],'rgba(0,0,0,.22)');            // flap shadow line
  for(const side of [-1,1]){
    poly([[side*130,-162],[side*130,-94],[side*110,-94],[side*110,-162]],ID.wingDark,'rgba(0,0,0,.45)',3.5);
    txt(String(opt.plate||ID.plate),side*120,-118,String(opt.plate||ID.plate).length>1?15:19,'#fff6d6','center',900,'rgba(0,0,0,.45)',3);
  }
  txt(ID.label,0,-116,fitSize(ID.label,204,28),ID.ink,'center',900,
      ID.ink==='#fff6d6'?'rgba(0,0,0,.38)':'rgba(255,246,214,.65)',4);
  for(const bx of [-100,100]) ell(bx,-141,3.4,3.4,'rgba(23,48,31,.75)');
  ctx.restore();
}

