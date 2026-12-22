// one draw call picks the scene
function draw(){
  ctx.clearRect(0,0,W,H);
  if(SCENE==='cover') drawCover();
  else if(SCENE==='grid') drawGrid();
  else if(SCENE==='item') drawItem();
  else if(SCENE==='finish') drawFinish();
  else if(SCENE==='paddock') drawPaddock();
  else if(SCENE==='result') drawResultMap();
  else drawPlay();
}

