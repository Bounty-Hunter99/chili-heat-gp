// play puts you in the kart
function drawPlay(){
  const P=S.player, lapPos=((P.dist%LAP_LEN)+LAP_LEN)%LAP_LEN;
  const ci=nextCorner(lapPos), board=CORNER_Z[ci]-110;
  const curve=curveAt(lapPos);
  renderWorld({curve,heroTilt:(keys.left?-0.05:0)+(keys.right?0.05:0),
    toBoard:board-lapPos,
    speedLines:P.speed>150?0.9:(P.speed>112?0.4:0),
    brakeBand:[P.dist+(board-lapPos)-70,P.dist+(board-lapPos)],
    pickups:true, confetti:S.mode==='finished',
    decor:[
      {kind:'sign',dz:Math.max(8,CORNER_Z[ci]-lapPos),lane:-1.5,w:210,
       title:CORNERS[ci].name,sub:'BRAKE BEFORE THE BOARD'},
      {kind:'stack',dz:Math.max(10,CORNER_Z[ci]+70-lapPos),lane:0.72,
       s:0.9,label:'+'+(P.harvest||66),sub:'KM/H HARVEST'}
    ]});
  topStrip(null,'LAP '+Math.min(LAPS,S.player.lap)+'/3');
  const g=gaps(), pos=playerPos();
  const toGo=Math.max(0,(LAPS*LAP_LEN-P.dist)/1000).toFixed(1);
  bottomHUD({pos:ORD[pos],posW:pos<10?104:118,posSub:'/12',
    lap:'LAP '+Math.min(LAPS,P.lap)+'/3',lapSub:toGo+' KM TO GO',
    leftFoot:P.item>0?'CHILI IN HAND: 1 EAT · 2 BANK':(P.banked>0?'BANKED x'+P.banked+' · 1 TO EAT':'WINNER TAKES THE HARVEST'),
    mid1:S.mode==='grid'?'LIGHTS OUT IN '+Math.ceil(S.countdown)+' · 12 KARTS ON THE GRID':
         (P.harvest>0?'BRAKED '+P.earlyM+' M EARLY · HARVEST ARMED':'BRAKE BEFORE THE BOARD. LATE = NO HARVEST'),
    mid2:(P.earlyM||33)+' M EARLY x 2 = +'+(P.harvest||66)+' KM/H',
    mid3:'ARROWS / WASD DRIVE · SPACE BRAKE / EAT CHILI · R RESTART',
    gapA:(g.ahead?g.ahead.name+' '+g.aheadS.toFixed(1)+' S':'YOU LEAD'),
    gapB:(g.behind?g.behind.name+' '+g.behindS.toFixed(1)+' S':'NO ONE BEHIND'),
    gapAVal:g.aheadS,gapBVal:g.behindS,lapNum:Math.min(LAPS,P.lap),
    rpm:S.mode==='grid'?0.82:Math.min(1,P.speed/198),
    charge:P.boostT>0?1:(P.harvest>0?P.harvest/66:(P.item>0||P.banked>0?1:0)),
    itemLabel:P.boostT>0?'+'+P.boost+' BOOST':(P.harvest>0?'+'+P.harvest+' ARMED':
      (P.item>0?'+66 IN HAND':(P.banked>0?'BANKED x'+P.banked:'NO ITEM YET'))),
    gear:P.speed<2?'N':Math.min(5,1+Math.floor(P.speed/42)),speed:Math.round(P.speed)});
  if(S.mode==='grid') gantry('CHILI HEAT GP','BRAKE 33 M EARLY · HARVEST +66 AT THE EXIT',
    S.countdown>0.4?Math.max(0,3-Math.floor(S.countdown)):5);
  if(S.msgT>0){
    rr(390,168,500,52,14); ctx.fillStyle='rgba(23,48,31,.94)'; ctx.fill();
    ctx.strokeStyle='#ffd23f'; ctx.lineWidth=4; ctx.stroke();
    txt(S.msg,640,203,26,'#ffd23f','center');
  }
  if(S.mode==='finished'){
    rr(340,196,600,120,16); ctx.fillStyle='rgba(255,246,214,.97)'; ctx.fill();
    ctx.strokeStyle='#17301f'; ctx.lineWidth=5; ctx.stroke();
    txt('FINISH '+ORD[P.finishPos||pos]+' OF 12',640,248,42,'#a31a0d','center');
    txt('33 M EARLY x 2 = +66 · TOP SPEED 191 · PRESS R TO RACE AGAIN',640,288,19,'#17301f','center',900);
  }
}
