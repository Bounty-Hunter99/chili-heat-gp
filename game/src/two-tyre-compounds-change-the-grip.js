// two tyre compounds change the grip
/* ---------- tyre compounds: a real refit decision, counted in RACES ----------
   SOFT HEAT is the hot tyre the cover story runs on (92C, grip +6%);
   HARD SMOKE trades grip for a compound that lasts all 3 laps.
   Pick 1 / 2 on the grid or in the paddock; grip feeds the simulation. */
const TYRE_COMPOUNDS = [
  {name:'SOFT HEAT',  grip:6,  temp:92, wear:'FAST WEAR',    color:'#e8321e'},
  {name:'HARD SMOKE', grip:-2, temp:78, wear:'LASTS 3 LAPS', color:'#ffd23f'}];
function chooseTyre(i){
  S.player.tyre = i;
  const ty = TYRE_COMPOUNDS[i];
  S.msg = 'TYRES: '+ty.name+' · GRIP '+(ty.grip>=0?'+':'')+ty.grip+'% · '+ty.temp+'°C';
  S.msgT = 2.2;
}
