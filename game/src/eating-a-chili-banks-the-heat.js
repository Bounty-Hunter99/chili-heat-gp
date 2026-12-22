// eating a chili banks the heat
/* ---------- simulation ---------- */
const keys={left:false,right:false,up:false,down:false,space:false};
function eatChili(){
  const P=S.player;
  if(P.item>0){P.item--; P.boost=66; P.boostT=3.2; S.msg='EAT NOW: 125 + 66 = 191 KM/H'; S.msgT=2;}
  else if(P.banked>0){P.banked--; P.boost=66; P.boostT=3.2; S.msg='BANKED CHILI: +66 KM/H'; S.msgT=2;}
}
function bankChili(){
  const P=S.player;
  if(P.item>0){P.item--; P.banked++; S.msg='BANKED FOR THE FINAL LAP +66'; S.msgT=2;}
}
