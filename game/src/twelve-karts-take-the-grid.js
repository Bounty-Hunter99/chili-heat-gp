// twelve karts take the grid
function resetRace(){
  S.mode='grid'; S.raceTime=0; S.countdown=3.2; S.confetti=[]; S.msg=''; S.decision=0;
  Object.assign(S.player,{dist:0,x:0.18,speed:0,lap:1,boost:0,boostT:0,item:0,banked:0,
    braking:false,harvest:0,harvestCorner:-1,earlyM:0,finished:false,finishPos:0,offroad:false});
  S.rivals = RIVAL_NAMES.map((n,i)=>({
    name:n, type:[1,2,3,4,5,6,7,0,3,2,5][i%11],
    dist: 14 - Math.floor(i/2)*9 + (i%2)*2,       // grid slots ahead/behind
    x: (i%2===0? -0.42 : 0.42) + (Math.sin(i*7.3)*0.08),
    speed:0, base: 114 + ((i*37)%23), wob: i*1.7, lap:1, finished:false
  }));
  S.pickups = [];
  for(let lap=0;lap<LAPS;lap++) for(let i=0;i<26;i++){
    const z = 160 + i*132 + (i%3)*22;
    S.pickups.push({dist:lap*LAP_LEN+z, x:[-0.55,0,0.55][i%3], kind:(i%4===3?'box':'chili'), taken:false});
  }
}
