// the simulation steps the race
function step(dt){
  S.t+=dt;
  if(S.msgT>0)S.msgT-=dt;
  const P=S.player;
  if(S.mode==='grid'){
    S.countdown-=dt;
    if(S.countdown<=0){S.mode='race'; S.msg='LIGHTS OUT! BRAKE 33 M EARLY'; S.msgT=2.4;}
    return;
  }
  if(S.mode!=='race') return;
  S.raceTime+=dt;
  const lapPos=((P.dist%LAP_LEN)+LAP_LEN)%LAP_LEN;
  const ci=nextCorner(lapPos), board=CORNER_Z[ci]-110;
  const toBoard=board-lapPos;
  // brake verb: first brake press near the board sets the harvest
  const braking=keys.down||keys.space;
  if(braking && !P.braking && toBoard>-14 && toBoard<95){
    P.earlyM=Math.max(0,Math.round(toBoard));
    P.harvest=Math.min(90,P.earlyM*2);
    P.harvestCorner=ci;
    S.msg='BRAKED '+P.earlyM+' M EARLY → HARVEST +'+P.harvest+' AT THE EXIT';
    S.msgT=2.2;
  }
  P.braking=braking;
  // exit harvest
  const exitZ=CORNER_Z[ci]+70;
  if(P.harvest>0 && lapPos>exitZ-6 && lapPos<exitZ+30 && Math.abs(P.x-0.72)<0.85){
    P.boost=P.harvest; P.boostT=3.0;
    S.msg='HARVEST +'+P.harvest+' KM/H AT THE EXIT';
    S.msgT=2.2; P.harvest=0; P.earlyM=0;
  }
  if(P.boostT>0)P.boostT-=dt; else P.boost=0;
  P.offroad=Math.abs(P.x)>1.15;
  const tyre=TYRE_COMPOUNDS[P.tyre||0];
  const cruise=(P.offroad?88:152)+tyre.grip+(P.boostT>0?P.boost:0);
  if(keys.up||(!keys.down&&!keys.space)) P.speed+=(cruise-P.speed)*Math.min(1,dt*0.8);
  if(braking) P.speed=Math.max(0,P.speed-105*dt);
  if(P.speed>cruise+4) P.speed-=(P.speed-cruise)*dt*0.8;
  const steer=(keys.left?-1:0)+(keys.right?1:0);
  P.x+=steer*dt*1.55*(0.4+P.speed/160)*(1+tyre.grip/100);
  P.x-=curveAt(lapPos)*dt*(P.speed/150)*0.4;
  P.x=Math.max(-1.35,Math.min(1.35,P.x));
  P.dist+=P.speed/3.6*dt;
  P.lap=Math.floor(P.dist/LAP_LEN)+1;
  // rivals AI with mild rubber-banding, no free passes
  for(const r of S.rivals){
    const gap=r.dist-P.dist;
    let target=r.base+(gap<-260?9:gap>260?-7:0);
    r.speed+=(target-r.speed)*Math.min(1,dt*0.7);
    r.dist+=r.speed/3.6*dt;
    r.x+=Math.sin(S.t*0.7+r.wob)*dt*0.22;
    r.x=Math.max(-0.85,Math.min(0.85,r.x));
    r.lap=Math.floor(r.dist/LAP_LEN)+1;
    if(r.dist-P.dist>0 && r.dist-P.dist<4.2 && Math.abs(r.x-P.x)<0.30 && P.speed>r.speed){
      P.speed=r.speed*0.97; S.shake=0.25;
    }
  }
  // pickups
  for(const p of S.pickups){
    if(!p.taken && Math.abs(p.dist-P.dist)<3.4 && Math.abs(p.x-P.x)<0.38){
      p.taken=true; P.item++;
      S.msg=p.kind==='box'?'ITEM BOX: +66 CHILI — 1 EAT NOW · 2 BANK':'CHILI PICKED UP +66 — 1 EAT · 2 BANK';
      S.msgT=2.2;
    }
  }
  if(P.dist>=LAPS*LAP_LEN && !P.finished){
    P.finished=true; P.finishPos=playerPos(); S.mode='finished';
    S.msg='CROSSED THE LINE '+ORD[P.finishPos]+' OF 12'; S.msgT=4;
  }
}
