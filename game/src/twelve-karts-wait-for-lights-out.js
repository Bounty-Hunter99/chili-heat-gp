// twelve karts wait for lights out
function drawGrid(){
  const t=S.t;
  skyAndHills(t,0.06);
  drawRoad(0.06,0,0,null);
  drawProps(0.06,0,0,t,true);
  // painted grid slots
  const rows=[[356,116,566,714],[396,142,528,752],[444,176,480,800],[500,216,420,860],[566,264,348,932]];
  rows.forEach(([ry,rw,lx,rx],ri)=>[lx,rx].forEach((gx,ci2)=>{
    poly([[gx-rw*0.62,ry+6],[gx+rw*0.62,ry+6],[gx+rw*0.5,ry-rw*0.16],[gx-rw*0.5,ry-rw*0.16]],
      'rgba(255,246,214,.28)','rgba(255,246,214,.85)',3);
  }));
  gantry('CHILI HEAT GP','BRAKE 33 M EARLY · HARVEST +66 AT THE EXIT',3);
  const gridKarts=[
    [566,356,84,5,'LUNA'],[714,356,84,6,'TOMA'],[512,396,104,7,'AJO'],[756,396,104,0,'ROJA'],
    [486,442,126,3,'VERDE'],[822,442,126,1,'PIP'],[398,498,152,2,'MAIZ'],[902,494,152,3,'LIMA'],
    [306,562,182,4,'ZANA'],[992,562,182,5,'CEBO']];
  gridKarts.forEach((k,i)=>kart(k[0],k[1],k[2],k[3],{t,phase:i*1.3,name:k[4]}));
  kart(452,HUD_Y-2,246,0,{t,phase:0,name:'EMBER',plate:'7'});
  kart(852,HUD_Y-2,222,2,{t,phase:2.2,name:'SOL',plate:'12'});
  chiliPlant(-52,HUD_Y+14,0.82,false,t);
  chiliPlant(1332,HUD_Y+14,0.82,true,t+2);
  rr(24,24,262,34,17); ctx.fillStyle='rgba(255,246,214,.94)'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=3; ctx.stroke();
  txt(WEATHERS[0].name+' · GRIP '+WEATHERS[0].grip,40,47,17,'#17301f','left',900);
  // launch control panel, left edge clear of gantry + map
  rr(24,72,252,146,12); ctx.fillStyle='rgba(23,48,31,.94)'; ctx.fill();
  ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3.5; ctx.stroke();
  txt('LAUNCH CONTROL',40,98,18,'#ffd23f','left',900);
  const launchBar=(label,val,frac,y,color)=>{
    txt(label,40,y,13,'#fff6d6','left',900);
    txt(val,260,y,13,'#ffd23f','right',900);
    rr(40,y+6,220,9,4); ctx.fillStyle='rgba(255,246,214,.22)'; ctx.fill();
    rr(40,y+6,220*frac,9,4); ctx.fillStyle=color; ctx.fill();
  };
  launchBar('RPM','8,200',0.82,118,'#e8321e');
  launchBar('CLUTCH BITE','62%',0.62,150,'#ffd23f');
  txt('REACTION TARGET 0.18 S',40,186,14,'#fff6d6','left',900);
  txt('TIRES 92°C · GRIP +6%',40,208,14,'#58b531','left',900);
  trackMap();
  bottomHUD({pos:'12TH',posW:118,posSub:'/12',lap:'LAP 1/3',lapSub:'GRID START',
    leftFoot:'START LAST. HARVEST FIRST.',
    mid1:'12 KARTS ON THE GRID · LIGHTS OUT IN 3',
    mid2:'BRAKE 33 M EARLY x 2 = +66 KM/H',
    mid3:'ARROWS / WASD DRIVE · SPACE BRAKE / EAT CHILI',
    lapNum:1,panel:['LIGHTS OUT IN 3','REACTION TARGET 0.18 S · RPM 8,200','FIRST BOARD: BRAKE 33 M EARLY']});
}
