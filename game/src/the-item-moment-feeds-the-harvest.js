// the item moment feeds the harvest
function drawItem(){
  renderWorld({curve:0.34,heroX:500,heroW:292,speedLines:0.4,
    decor:[
      {kind:'box',dz:47,lane:-0.72,s:0.70},
      {kind:'box',dz:47,lane:0.0,s:0.70},
      {kind:'box',dz:47,lane:0.72,s:0.70},
      {kind:'sign',dz:24,lane:-1.62,w:192,title:'ITEM ROW',sub:'PICK A CHILI, PICK A PLAN'},
      {kind:'chev',dz:44,lane:1.32,s:0.8,dir:1}
    ]});
  // held chili bubble over hero
  ell(500,252,62,42,'rgba(255,246,214,.96)','#17301f',4);
  poly([[484,288],[516,288],[500,316]],'rgba(255,246,214,.96)');
  chili(472,252,0.58,0.45);
  txt('+66',510,264,30,'#a31a0d','left');
  titleBlock('YOU HOLD A +66 CHILI · EAT IT OR BANK IT?'); trackMap();
  bottomHUD({pos:'4TH',posW:104,posSub:'/12',lap:'LAP 2/3',lapSub:'ITEM IN HAND',
    leftFoot:'PIP IS 0.1 S AHEAD',
    decision:true,
    gapA:'PIP 0.1 S',gapB:'MAIZ 0.2 S',gapAVal:0.1,gapBVal:0.2,lapNum:2,
    rpm:0.78,charge:1,itemLabel:'+66 IN HAND',gear:4,speed:125});
}
