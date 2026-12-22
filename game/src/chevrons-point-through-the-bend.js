// chevrons-point-through-the-bend.js
function chevrons(x,y,s,dir){
  for(let i=0;i<3;i++){
    const cx=x+i*44*s*(dir||1);
    poly([[cx,y-34*s],[cx+30*s*(dir||1),y],[cx,y+34*s],[cx+14*s*(dir||1),y]],'#ffd23f','#17301f',3.5*s);
  }
  ctx.fillStyle='#6e4212'; ctx.fillRect(x-4,y+30*s,8,44*s);
}
