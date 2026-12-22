// the cover brakes thirty three early
function drawCover(){
  renderWorld({curve:-0.34,heroX:700,heroW:302,speedLines:0.55,heroBraking:true,toBoard:23,
    brakeBand:[S.player.dist-26,S.player.dist+34],
    decor:[
      {kind:'stack',dz:21,lane:1.42,s:0.94,label:'+66',sub:'KM/H HARVEST'},
      {kind:'stack',dz:48,lane:0.52,s:0.54,label:'+24',sub:'PIP · 12 M'},
      {kind:'sign',dz:23,lane:-1.58,w:196,title:'THE STEM',sub:'BRAKE BEFORE THE BOARD'},
      {kind:'chev',dz:38,lane:-1.26,s:0.85,dir:-1},
      {kind:'chiliPick',dz:30,lane:-0.18,s:0.55},
      {kind:'chiliPick',dz:58,lane:0.14,s:0.4},
      {kind:'box',dz:72,lane:-0.5,s:0.5}
    ]});
  titleBlock(); trackMap();
  bottomHUD({pos:'3RD',posW:104,posSub:'/12',lap:'LAP 3/3',lapSub:'0.8 KM TO GO',
    leftFoot:'WINNER TAKES THE HARVEST',
    mid1:'BRAKED 33 M EARLY · BOARD IN 23 M · LATE = NO HARVEST',
    mid2:'33 M EARLY x 2 = +66 KM/H',
    mid3:'OR 12 M LIKE PIP: 1ST NOW, +24 KM/H',
    gapA:'PIP 0.1 S',gapB:'MAIZ 0.2 S',gapAVal:0.1,gapBVal:0.2,lapNum:3,
    rpm:0.78,charge:1,itemLabel:'+66 ARMED',gear:4,speed:125});
}
