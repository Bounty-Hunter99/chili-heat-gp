// chibi racers stand on the podium
/* podium people: chibi racers — big head, chunky suit, clean faces.
   Distinct by hair mass + skin + suit colour, locked to race result.
   No clown detail: no wink, freckles, toothy grin or oversized glasses. */
function podiumPerson(x,feetY,s,p,pose){
  ctx.save();ctx.translate(x,feetY);ctx.scale(s,s);
  ctx.lineCap='round';ctx.lineJoin='round';
  const OUT='rgba(23,48,31,.6)';
  // soft shadow on the step
  ell(0,-2,34,6,'rgba(23,48,31,.28)');
  // legs: chunky race pants + boots (not sticks)
  for(const side of [-1,1]){
    ctx.beginPath();
    const lx=side<0?-21:2;
    ctx.roundRect(lx,-50,19,42,8);
    ctx.fillStyle='#23282e';ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle=p.suit;ctx.fillRect(lx+ (side<0?2:13),-48,4,36); // suit stripe
    // boot
    ctx.beginPath();ctx.roundRect(side<0?-26:4,-13,24,11,5);
    ctx.fillStyle='#fff6d6';ctx.fill();ctx.strokeStyle='#17301f';ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle=p.suit;ctx.fillRect(side<0?-26:4,-13,24,4);
    ctx.fillStyle='#23282e';ctx.fillRect(side<0?-26:4,-5,24,3); // boot sole
  }
  // arms behind torso: thick sleeves, bent elbows, glove hands
  const hands = pose===2 ? [[-44,-128],[40,-62]] : (pose===3 ? [[-46,-124],[36,-58]] : [[-44,-126],[44,-128]]);
  for(let i=0;i<2;i++){
    const side=i===0?-1:1, hx=hands[i][0], hy=hands[i][1];
    const ex=side*(pose===3&&i===1?48:40), ey=(pose!==1&&i===1)?-80:-96; // elbow
    ctx.strokeStyle=OUT;ctx.lineWidth=21;
    ctx.beginPath();ctx.moveTo(side*24,-92);ctx.quadraticCurveTo(ex,ey,hx,hy);ctx.stroke();
    ctx.strokeStyle=p.suit;ctx.lineWidth=16;
    ctx.beginPath();ctx.moveTo(side*24,-92);ctx.quadraticCurveTo(ex,ey,hx,hy);ctx.stroke();
    // cuff + glove
    ell(hx,hy,10,10,'#23282e','#10130f',2.5);
    ell(hx-side*7,hy+3,4.5,4,'#23282e','#10130f',2); // glove thumb
    ell(hx-3,hy-4,3.5,2.5,'rgba(255,246,214,.5)'); // glove shine
  }
  // torso: rounded racing suit, wider than head is tall
  ctx.beginPath();
  ctx.moveTo(-30,-100);
  ctx.quadraticCurveTo(-32,-62,-25,-42);
  ctx.lineTo(25,-42);
  ctx.quadraticCurveTo(32,-62,30,-100);
  ctx.quadraticCurveTo(0,-110,-30,-100);
  ctx.closePath();
  ctx.fillStyle=p.suit;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=3;ctx.stroke();
  ctx.save();ctx.clip();
  ctx.fillStyle='rgba(0,0,0,.20)';ctx.fillRect(14,-112,20,72);      // shaded side
  ctx.fillStyle='rgba(255,255,255,.20)';ctx.fillRect(-30,-112,9,72); // lit edge
  ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(-32,-58,64,16);       // waist shadow
  ctx.restore();
  // chest panel + zipper + belt
  poly([[-13,-104],[13,-104],[10,-50],[-10,-50]],'rgba(255,246,214,.92)');
  ctx.strokeStyle='rgba(23,48,31,.55)';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(0,-104);ctx.lineTo(0,-50);ctx.stroke();
  ctx.fillStyle='#17301f';ctx.fillRect(-25,-50,50,9);
  ctx.fillStyle='#ffd23f';ctx.fillRect(-6,-49,12,7);
  // number plate on chest (left), medal centre over panel
  ell(-19,-88,9,9,'#fff6d6','#17301f',2.5);
  txt(p.plate,-19,-83,12,'#17301f','center',900);
  poly([[-9,-104],[0,-84],[9,-104],[4,-104],[0,-92],[-4,-104]],'#17301f');
  const medalCol=p.medal==='GOLD'?'#ffd23f':(p.medal==='SILVER'?'#e8edf2':'#d98a4a');
  ell(0,-79,10,10,medalCol,'#8a5a12',2.5);
  txt('★',0,-74,12,'#8a5a12','center',900);
  // neck + collar
  ctx.fillStyle=p.skin;ctx.fillRect(-7,-116,14,12);
  poly([[-16,-106],[16,-106],[10,-98],[-10,-98]],p.dark);
  // head: big chibi head, one clean face template
  const HY=-132; // head centre
  if(p.face==='bob-wink'){ // PIP: neat purple bob = one hair mass behind face
    ctx.beginPath();ctx.roundRect(-31,HY-30,62,66,26);
    ctx.fillStyle=p.hair;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=2.5;ctx.stroke();
    ell(0,HY+2,23,25,p.skin,OUT,2.5);
    // fringe: smooth cap across the forehead
    ctx.beginPath();ctx.ellipse(0,HY-19,23,12,0,Math.PI,Math.PI*2);ctx.closePath();
    ctx.fillStyle=p.hair;ctx.fill();
    ctx.strokeStyle='rgba(255,246,214,.35)';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(-14,HY-18,10,Math.PI*1.1,Math.PI*1.6);ctx.stroke(); // hair shine
    ell(-24,HY+30,4,4,'#ffd23f','#17301f',1.5); // one small earring, tidy
  }else{
    ell(-26,HY+2,6,8,p.skin,OUT,2);ell(26,HY+2,6,8,p.skin,OUT,2); // ears
    ell(0,HY,26,27,p.skin,OUT,2.5);
    if(p.face==='curly-glasses'){ // MAIZ: short neat curls = tidy bumps on top only
      for(const [hx,hy,hr] of [[-19,-20,10],[-10,-26,11],[1,-28,11],[12,-25,11],[20,-18,9]])
        ell(hx,HY+hy,hr,hr-1,p.hair);
      ell(-24,HY-10,8,8,p.hair);ell(24,HY-10,8,8,p.hair); // curls down the sides
    }else{ // EMBER: soft swept fringe, three gentle bumps — not a crown
      ctx.beginPath();
      ctx.moveTo(-26,HY-6);
      ctx.quadraticCurveTo(-27,HY-28,-12,HY-30);
      ctx.quadraticCurveTo(-6,HY-36,2,HY-31);
      ctx.quadraticCurveTo(12,HY-36,19,HY-28);
      ctx.quadraticCurveTo(27,HY-22,25,HY-5);
      ctx.quadraticCurveTo(14,HY-14,4,HY-11);
      ctx.quadraticCurveTo(-8,HY-15,-16,HY-10);
      ctx.quadraticCurveTo(-22,HY-8,-26,HY-6);
      ctx.closePath();ctx.fillStyle=p.hair;ctx.fill();
      ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.stroke();
    }
  }
  ell(0,HY+24,13,5,'rgba(120,60,20,.18)'); // chin shadow on collar
  if(p.face!=='bob-wink'){ctx.strokeStyle='rgba(255,246,214,.4)';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(-12,HY-20,11,Math.PI*1.05,Math.PI*1.55);ctx.stroke();} // hair shine
  // clean face: dot eyes + highlight, soft brows, tiny nose, closed smile
  const eyeY=HY+3;
  ell(-9,eyeY,3.2,4.4,'#23282e');ell(9,eyeY,3.2,4.4,'#23282e');
  ell(-8,eyeY-1.6,1.2,1.6,'#fff');ell(10,eyeY-1.6,1.2,1.6,'#fff');
  ctx.strokeStyle='rgba(35,40,46,.75)';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.arc(-9,eyeY-6,5.5,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
  ctx.beginPath();ctx.arc(9,eyeY-6,5.5,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
  ctx.strokeStyle='rgba(120,70,35,.7)';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(1,HY+9,2.6,Math.PI*0.1,Math.PI*0.75);ctx.stroke(); // nose
  ctx.strokeStyle='#7a2d12';ctx.lineWidth=3;
  const smileW=p.face==='curly-glasses'?9:(p.face==='bob-wink'?6.5:7.5);
  ctx.beginPath();ctx.arc(0,HY+11,smileW,Math.PI*0.18,Math.PI*0.82);ctx.stroke();
  ell(-16,HY+11,5,3,'rgba(232,90,90,.35)');ell(16,HY+11,5,3,'rgba(232,90,90,.35)');
  if(pose===1){
    // gold trophy held up in the right glove, chili on top
    ctx.save();ctx.translate(54,-142);ctx.rotate(0.06);
    poly([[-16,-22],[16,-22],[11,4],[-11,4]],'#ffd23f','#8a5a12',3);
    ctx.strokeStyle='#8a5a12';ctx.lineWidth=5;
    ctx.beginPath();ctx.arc(-18,-13,8.5,Math.PI*0.5,Math.PI*1.5);ctx.stroke();
    ctx.beginPath();ctx.arc(18,-13,8.5,-Math.PI*0.5,Math.PI*0.5);ctx.stroke();
    ctx.fillStyle='#e8b921';ctx.fillRect(-4,4,8,13);
    rr(-14,17,28,8,3);ctx.fillStyle='#8a5a12';ctx.fill();
    txt('1',0,-4,18,'#8a5a12','center',900);
    chili(0,-36,0.32,0.35);
    ctx.restore();
  }
  ctx.restore();
}
