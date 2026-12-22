// the-footer-multiplies-honestly.js
function footer(){
  ctx.fillStyle='#17301f'; ctx.fillRect(0,FOOT_Y,W,H-FOOT_Y);
  try{ctx.letterSpacing='1px';}catch(e){}
  txt(FOOTER,W/2,FOOT_Y+22,17,'#fff6d6','center',800);
  try{ctx.letterSpacing='0px';}catch(e){}
}
