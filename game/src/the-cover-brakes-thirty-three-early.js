// the cover brakes thirty three early
/* v19 declutter after round 1 #2.009/3.712 win 48,5918%: wok called v18
   amburadul. One verb, said once in-world: 33 M board -> heat ribbon ->
   +66 gate. No decision rail, no STEM sign, no +24 stack, no chevrons.
   Bottom strip carries the arithmetic; scene carries the racing. */
function drawCover(){
  renderWorld({curve:-0.85,heroX:500,heroW:212,heroTilt:0.05,speedLines:0.4,heroBraking:true,
    brakeBand:[S.player.dist-26,S.player.dist+34],
    extra:()=>coverDepthAndHarvestGate(-0.85,500),
    decor:[
      {kind:'stack',dz:21,lane:-1.42,s:0.9,label:'+66',sub:'KM/H HARVEST'},
      {kind:'chiliPick',dz:34,lane:0.22,s:0.5}
    ]});
  topStrip();
  bottomHUD({pos:'3RD',posW:104,posSub:'/12',lap:'LAP 3/3',lapSub:'0.8 KM TO GO',
    leftFoot:'WINNER TAKES THE HARVEST',
    mid1:'BRAKED 33 M EARLY · LATE = NO HARVEST',
    mid2:'33 M EARLY x 2 = +66 KM/H',
    mid3:'PIP BRAKED 12 M: 1ST NOW, ONLY +24',
    gapA:'PIP 0.1 S',gapB:'MAIZ 0.2 S',gapAVal:0.1,gapBVal:0.2,lapNum:3,
    rpm:0.78,charge:1,itemLabel:'+66 ARMED',gear:4,speed:125});
}
