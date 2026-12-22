// four scenes lock their numbers
function setupScene(name){
  resetRace();
  if(name==='cover'){
    S.mode='race'; S.t=1.37;
    Object.assign(S.player,{dist:2*LAP_LEN+2760,x:0.10,speed:125,lap:3,earlyM:33,harvest:66,item:1});
    setRivals([['PIP',1,9.5,-0.54,false,true],['SOL',2,27,0.10],['MAIZ',2,-4,-0.8],
      ['LIMA',3,-9,0.7],['ZANA',4,-15,-0.3],['CEBO',5,-21,0.4],['TOMA',6,-28,-0.6],
      ['AJO',7,-35,0.2],['ROJA',0,-43,-0.4],['VERDE',3,-52,0.6],['LUNA',5,-62,-0.2]]);
  }else if(name==='grid'){
    S.mode='grid'; S.t=0.8; S.countdown=2.4;
    Object.assign(S.player,{dist:0,x:0,speed:0,lap:1});
  }else if(name==='item'){
    S.mode='race'; S.t=2.1;
    Object.assign(S.player,{dist:LAP_LEN+1740,x:-0.08,speed:125,lap:2,item:1,earlyM:33,harvest:66});
    setRivals([['PIP',1,17,0.82],['MAIZ',2,-6,-0.88],['LIMA',3,-5,0.8],
      ['ZANA',4,-11,-0.7],['CEBO',5,-18,0.3],['TOMA',6,-26,-0.4],['AJO',7,-34,0.6],
      ['ROJA',0,-43,-0.2],['VERDE',3,-53,0.4],['SOL',2,-64,-0.6],['LUNA',5,-76,0.1]]);
  }else if(name==='paddock'){
    S.mode='grid'; S.t=1.1; S.countdown=3.2;
    Object.assign(S.player,{dist:0,x:0,speed:0,lap:1,item:1});
  }else if(name==='result'||name==='finish'){
    S.mode='finished'; S.t=3.3;
    Object.assign(S.player,{dist:3*LAP_LEN-6,x:0.02,speed:191,lap:3,boost:66,boostT:2,
      earlyM:33,harvest:66,finished:true,finishPos:1});
    setRivals([['PIP',1,-7,-0.72],['MAIZ',2,-13,0.78],['LIMA',3,-20,-0.3],
      ['ZANA',4,-28,0.4],['CEBO',5,-37,-0.6],['TOMA',6,-47,0.2],['AJO',7,-58,-0.4],
      ['ROJA',0,-70,0.6],['VERDE',3,-84,-0.2],['SOL',2,-99,0.4],['LUNA',5,-115,-0.5]]);
  }
}
