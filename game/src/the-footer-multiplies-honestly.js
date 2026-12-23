// the-footer-multiplies-honestly.js
function footer(){
  ctx.fillStyle='#17301f'; ctx.fillRect(0,FOOT_Y,W,H-FOOT_Y);
  try{ctx.letterSpacing='1px';}catch(e){}
  txt(FOOTER,W/2,FOOT_Y+22,fitSize(FOOTER,1240,17,800),'#fff6d6','center',800);
  try{ctx.letterSpacing='0px';}catch(e){}
}
