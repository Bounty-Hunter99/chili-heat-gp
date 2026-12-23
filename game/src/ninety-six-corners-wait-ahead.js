// ninety six corners wait ahead
const CORNER_ROOTS = ['THE STEM','EMBER BEND','PIP TURN','SCORCH GATE','THE VINE','HOT SEAT','ASH HAIRPIN','THE POD'];
const CORNERS = [];
TRACKS.forEach((t,ti)=>CORNER_ROOTS.forEach((c,ci)=>CORNERS.push({track:t, name:c, code:'T'+(ci+1)})));
const MEDALS = [];
TRACKS.forEach(t=>['GOLD','SILVER','BRONZE','HEAT'].forEach(m=>MEDALS.push(t+' '+m)));
const RACES = TRACKS.length * WAYS.length * WEATHERS.length * KART_TYPES.length * TYRE_COMPOUNDS.length; // 12*2*4*8*2 = 1536
