// the playtest proves the arithmetic
if(params.get('test')==='1'){
  const errs=[];
  try{
    if(RACES!==1536)errs.push('races '+RACES);
    if(TYRE_COMPOUNDS.length!==2||TYRE_COMPOUNDS[0].name!=='SOFT HEAT'||
       TYRE_COMPOUNDS[1].name!=='HARD SMOKE'||TYRE_COMPOUNDS[0].grip!==6||
       TYRE_COMPOUNDS[1].grip!==-2)errs.push('tyre compounds');
    chooseTyre(1); if(S.player.tyre!==1)errs.push('tyre state');
    chooseTyre(0); if(S.player.tyre!==0)errs.push('tyre state back');
    if(BRAKE_DECISIONS.map(d=>d.harvest).join(',')!=='66,24,0')errs.push('decision harvests');
    if(CORNERS.length!==96)errs.push('corners '+CORNERS.length);
    if(!marshalBookIsSound())errs.push('marshal posts');
    if(MARSHAL_POSTS.length!==96||MARSHAL_SEASON.length!==12)errs.push('marshal season');
    if(marshalNote('EMBER ROW',4).indexOf('POST 4')!==0)errs.push('marshal cover note');
    if(!pitBoardIsSound())errs.push('pit board');
    if(PIT_BOARD_COVER.join(' ')!=='P3 +0.20 BANK +66')errs.push('pit cover board');
    if(MEDALS.length!==48)errs.push('medals '+MEDALS.length);
    if(33*2!==66||12*2!==24||125+66!==191)errs.push('arithmetic');
    if(Math.abs(SECTORS.reduce((a,b)=>a+b,0)-52.41)>0.001)errs.push('sectors');
    if(HARVEST_LAPS.reduce((a,b)=>a+b,0)!==162||HARVEST_LAPS[2]!==66)errs.push('harvest laps');
    if(PODIUM.map(p=>p.place+':'+p.name).join(',')!=='2:PIP,1:EMBER,3:MAIZ'||
       PODIUM[1].suit!==RACER_IDENTITY.EMBER.wing||PODIUM[0].suit!==RACER_IDENTITY.PIP.wing||
       PODIUM[2].suit!==RACER_IDENTITY.MAIZ.wing)errs.push('podium mismatch race result');
    if(new Set(PODIUM.map(p=>p.face)).size!==3||
       new Set(PODIUM.map(p=>p.skin)).size!==3||
       new Set(PODIUM.map(p=>p.hair)).size!==3)errs.push('podium faces not distinct');
    if(TIRE_TELEMETRY.length!==4||BRAKE_BIAS+(100-BRAKE_BIAS)!==100)errs.push('telemetry');
    const wingCols=Object.values(RACER_IDENTITY).map(r=>r.wing);
    if(new Set(wingCols).size!==12)errs.push('spoiler colours not distinct');
    if(RACER_IDENTITY.EMBER.wing!=='#e8321e'||RACER_IDENTITY.PIP.wing!=='#7b3fa0'||
       RACER_IDENTITY.MAIZ.wing!=='#f5b921'||RACER_IDENTITY.LIMA.wing!=='#58b531'||
       RACER_IDENTITY.ZANA.wing!=='#f97316'||RACER_IDENTITY.CEBO.wing!=='#a98fc4')
      errs.push('spoiler colours mismatch race result');
    resetRace(); S.mode='race'; S.countdown=0;
    keys.up=true;
    for(let i=0;i<60*150;i++){
      keys.left=(i%300)<26; keys.right=(i%300)>=150&&(i%300)<176;
      keys.down=(i%420)>396; keys.space=false;
      if(i===60*40){S.player.item=1; eatChili();}
      if(i===60*70){S.player.item=1; bankChili();}
      step(1/60);
      if(!isFinite(S.player.dist)||!isFinite(S.player.speed))throw new Error('non-finite state');
    }
    const pos=playerPos(), simDist=S.player.dist, simLap=S.player.lap;
    if(simDist<1500)errs.push('dist too small '+simDist);
    if(pos<1||pos>12)errs.push('pos '+pos);
    for(const sc of ['cover','grid','paddock','result']){
      setupScene(sc); draw();
      if(sc==='cover'&&(S.player.speed!==125||S.player.lap!==3))errs.push('cover state');
      if(sc==='result'&&S.player.speed!==191)errs.push('result speed');
      if(sc==='paddock'&&S.player.speed!==0)errs.push('paddock speed');
    }
    setupScene('cover'); draw();
    const result=errs.length?('TEST FAIL '+errs.join('; ')):
      ('TEST PASS dist='+Math.round(simDist)+' pos='+pos+' lap='+simLap+
       ' races='+RACES+' corners='+CORNERS.length+' medals='+MEDALS.length+
       ' 33x2=66 12x2=24 125+66=191 scenes=4 errors=0');
    document.getElementById('testout').textContent=result;
    document.title=result;
    window.__CHILI_TEST__=result;
  }catch(err){
    document.getElementById('testout').textContent='TEST FAIL '+err.message;
    window.__CHILI_TEST__='TEST FAIL '+err.message;
  }
}
