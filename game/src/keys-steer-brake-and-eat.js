// keys steer brake and eat
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
  if(k==='arrowleft'||k==='a')keys.left=true;
  if(k==='arrowright'||k==='d')keys.right=true;
  if(k==='arrowup'||k==='w')keys.up=true;
  if(k==='arrowdown'||k==='s')keys.down=true;
  if(k===' '){
    const P=S.player, lapPos=((P.dist%LAP_LEN)+LAP_LEN)%LAP_LEN;
    const toBoard=(CORNER_Z[nextCorner(lapPos)]-110)-lapPos;
    if(P.item>0 && (toBoard>95||toBoard<-14) && !keys.space) eatChili();
    else keys.space=true;
  }
  if(S.mode==='grid'&&(k==='1'||k==='2'))chooseTyre(Number(k)-1); // refit before lights out
  else if(k==='1')eatChili();
  else if(k==='2')bankChili();
  if(k==='t'&&S.mode==='grid')chooseTyre(1-(S.player.tyre||0));
  if(k==='r'){setupScene(SCENE==='play'?'play':SCENE); if(SCENE==='play')resetRace();}
  if(k==='enter'&&S.mode==='finished')resetRace();
});
addEventListener('keyup',e=>{
  const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.left=false;
  if(k==='arrowright'||k==='d')keys.right=false;
  if(k==='arrowup'||k==='w')keys.up=false;
  if(k==='arrowdown'||k==='s')keys.down=false;
  if(k===' ')keys.space=false;
});

