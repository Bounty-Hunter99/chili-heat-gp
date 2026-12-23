// the state remembers the race
/* ---------- state ---------- */
const params = new URLSearchParams(location.search);
const SCENE = params.get('scene') || 'play';
const S = {
  mode:'grid', t:0, raceTime:0, countdown:3.2,
  player:{dist:0, x:0.18, speed:0, lap:1, boost:0, boostT:0, item:0, banked:0,
          braking:false, harvest:0, harvestCorner:-1, earlyM:0, finished:false, finishPos:0, offroad:false, tyre:0},
  rivals:[], pickups:[], confetti:[], msg:'', msgT:0, shake:0, decision:0
};
const RIVAL_NAMES = ['PIP','MAIZ','LIMA','ZANA','CEBO','TOMA','AJO','ROJA','VERDE','SOL','LUNA'];
/* racer identity: spoiler name + wing colour per racer, locked to the race
   result board (YOU EMBER red, PIP eggplant purple, MAIZ corn yellow,
   LIMA lime green, ZANA carrot orange, CEBO onion lavender) */
