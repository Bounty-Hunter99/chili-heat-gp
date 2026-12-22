// text-shrinks-to-fit-its-panel.js
function fitSize(s,maxW,start,weight){
  let size=start;
  ctx.font=(weight||900)+' '+size+'px "Arial Black",Arial,sans-serif';
  while(ctx.measureText(s).width>maxW && size>11){size-=1;
    ctx.font=(weight||900)+' '+size+'px "Arial Black",Arial,sans-serif';}
  return size;
}
