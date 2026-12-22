// signs-name-the-corner-ahead.js
function signBoard(x,y,w,title,sub,bg,fg){
  ctx.fillStyle='#6e4212'; ctx.fillRect(x-5,y,10,58);
  rr(x-w/2,y-74,w,78,9); ctx.fillStyle=bg||'#17301f'; ctx.fill();
  ctx.strokeStyle='#fff6d6'; ctx.lineWidth=4; ctx.stroke();
  txt(title,x,y-38,fitSize(title,w-18,27),fg||'#ffd23f','center');
  txt(sub,x,y-12,fitSize(sub,w-16,16,800),fg||'#fff6d6','center',800);
}
