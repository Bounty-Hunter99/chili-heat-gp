// the finish line waits ahead
function drawFinish(){
  renderWorld({curve:0.10,heroX:500,heroW:300,heroBoost:true,speedLines:1,confetti:true,
    rivals:[],skipNearProps:true,
    decor:[],
    extra:function(){
      // rivals beaten, behind on both sides
      kart(218,566,204,1,{t:S.t,phase:1,name:'PIP',plate:'2'});
      kart(758,560,196,2,{t:S.t,phase:2,name:'MAIZ',plate:'3'});
      // checkered line crossing the foreground
      for(let rI=0;rI<2;rI++)for(let cI=0;cI<14;cI++){
        const x0=70+cI*82, y0=548+rI*24;
        poly([[x0,y0],[x0+82,y0],[x0+88,y0+24],[x0-6,y0+24]],(rI+cI)%2?'#17301f':'#fff6d6');
      }
      gantry('FINISH — CROSSED FIRST','CHILI HEAT GP · EMBER ROW · GOLD MEDAL');
    }});
  rr(24,24,330,34,17); ctx.fillStyle='rgba(255,246,214,.94)'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=3; ctx.stroke();
  txt('P1 · THE 33 M BRAKE PAID +66',40,47,17,'#17301f','left',900);
  trackMap(); resultBoard();
  bottomHUD({pos:'1ST',posW:96,posSub:'/12',lap:'LAP 3/3',lapSub:'CROSSED FIRST',
    leftFoot:'GOLD MEDAL · EMBER ROW',
    mid1:'DEBRIEF: THE EARLY BRAKE WON THE RACE',
    mid2:'33 M EARLY x 2 = +66 · PIP 12 M = +24',
    mid3:'TOP SPEED 191 KM/H · GAP +0.1 S · 12 KARTS IN 2.8 S',
    gapA:'YOU P1',gapB:'PIP 0.1 S',gapAVal:0,gapBVal:0.1,lapNum:3,
    rpm:0.96,charge:1,itemLabel:'GOLD +66',gear:5,speed:191});
}
