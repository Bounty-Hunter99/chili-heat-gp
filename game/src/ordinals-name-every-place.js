// ordinals name every place
const ORD=['','1ST','2ND','3RD','4TH','5TH','6TH','7TH','8TH','9TH','10TH','11TH','12TH'];

/* ---------- scene presets: 4 real game moments, numbers locked ---------- */
function setRivals(list){
  S.rivals=list.map((r,i)=>({name:r[0],type:r[1],dist:S.player.dist+r[2],x:r[3],
    speed:120,base:122,wob:i*1.7,lap:3,finished:false,boost:!!r[4],braking:!!r[5]}));
}
