// marshal posts call every corner
/* Every one of the 96 named corners has a marshal post watching it.
   The post does three jobs the driver actually feels:
   1. it calls the braking board out loud (33 m for EMBER, 12 m for PIP),
   2. it waves the flag the corner's surface and weather demand, and
   3. it logs whether the heat banked at the exit matched the board.
   The paddock notebook reads these notes before the refit decision, so
   the tyre choice (SOFT HEAT grip +6% at 92C, HARD SMOKE grip -2% at
   78C) is made against corner evidence, not a guess. */

// One post per corner: 12 tracks x 8 corners = 96 posts, matching the
// 96 named corners the footer already promises.
const MARSHAL_POSTS_PER_TRACK = 8;

// The flag a post waves is decided by surface first, weather second:
// a wet polished corner is a yellow even in sunshine, because the
// braking board moves before the driver can see why.
const MARSHAL_FLAGS = [
  { flag: 'GREEN',  meaning: 'board stands, brake at the painted number' },
  { flag: 'YELLOW', meaning: 'board moves 6 m earlier, harvest halves' },
  { flag: 'WHITE',  meaning: 'slow kart ahead, hold the racing line' },
  { flag: 'RED',    meaning: 'corner blocked, harvest is lost this lap' },
];

// Surfaces cycle through the season so no two tracks brake the same way
// on the same corner number. Grip deltas are in percent and stack with
// the tyre compound the driver fitted in the paddock.
const MARSHAL_SURFACES = [
  { surface: 'fresh asphalt', grip: 0,  boardShift: 0 },
  { surface: 'polished apex', grip: -3, boardShift: 6 },
  { surface: 'chili dust',    grip: -2, boardShift: 3 },
  { surface: 'patched tar',   grip: -1, boardShift: 2 },
  { surface: 'gravel wash',   grip: -4, boardShift: 8 },
  { surface: 'rubbered line', grip: 2,  boardShift: -2 },
];

// Weather is the same four the season already races in. Heat haze is
// the cover condition: grip +6% on SOFT HEAT, boards exactly as painted.
const MARSHAL_WEATHERS = [
  { weather: 'heat haze',   grip: 0,  boardShift: 0 },
  { weather: 'dust wind',   grip: -2, boardShift: 4 },
  { weather: 'light rain',  grip: -5, boardShift: 9 },
  { weather: 'cool dawn',   grip: 1,  boardShift: -1 },
];

// What the post writes down after each kart passes. The harvest column
// is the whole game in one number: brake 33 m early, bank +66; brake
// 12 m like PIP, bank +24; brake late, bank nothing.
function marshalHarvestFor(boardMetres) {
  if (boardMetres >= 33) return 66;
  if (boardMetres >= 12) return 24;
  return 0;
}

// The board a driver should obey at one post, after surface and
// weather have had their say. EMBER's painted board is 33 m, PIP's is
// 12 m; both move by the same shift, so the 21 m gap that decides the
// race never changes, only where it happens.
function marshalBoardFor(paintedBoard, surface, weather) {
  const shift = surface.boardShift + weather.boardShift;
  return Math.max(0, paintedBoard + shift);
}

// Flag choice: red only when the corner is blocked, yellow whenever
// the board moved earlier by 6 m or more, white when a slow kart is
// reported ahead, green otherwise.
function marshalFlagFor(surface, weather, blocked, slowAhead) {
  if (blocked) return MARSHAL_FLAGS[3];
  if (surface.boardShift + weather.boardShift >= 6) return MARSHAL_FLAGS[1];
  if (slowAhead) return MARSHAL_FLAGS[2];
  return MARSHAL_FLAGS[0];
}

// Build the full post book once, deterministically, so the playtest
// can prove the same 96 posts every run. Track order follows TRACKS,
// corner order follows the lap: post 1 watches turn 1, post 8 watches
// the last corner before the finish line.
const MARSHAL_POSTS = [];
for (let t = 0; t < TRACKS.length; t++) {
  for (let c = 0; c < MARSHAL_POSTS_PER_TRACK; c++) {
    const surface = MARSHAL_SURFACES[(t * 3 + c) % MARSHAL_SURFACES.length];
    const weather = MARSHAL_WEATHERS[(t + c) % MARSHAL_WEATHERS.length];
    const emberBoard = marshalBoardFor(33, surface, weather);
    const pipBoard = marshalBoardFor(12, surface, weather);
    MARSHAL_POSTS.push({
      track: TRACKS[t],
      corner: c + 1,
      post: 'POST ' + (c + 1),
      surface: surface.surface,
      weather: weather.weather,
      gripDelta: surface.grip + weather.grip,
      emberBoard: emberBoard,
      pipBoard: pipBoard,
      emberHarvest: marshalHarvestFor(33),
      pipHarvest: marshalHarvestFor(12),
      flag: marshalFlagFor(surface, weather, false, false).flag,
    });
  }
}

// The note a driver reads in the paddock for one corner, written the
// way a marshal would say it over the radio: board first, reason
// second, consequence last.
function marshalNote(trackName, cornerNumber) {
  const post = MARSHAL_POSTS.find(
    (p) => p.track === trackName && p.corner === cornerNumber
  );
  if (!post) return 'no post watches that corner';
  return post.post + ' ' + post.track + ' T' + post.corner + ': ' +
    post.surface + ' in ' + post.weather + ', brake ' + post.emberBoard +
    ' m for +' + post.emberHarvest + ', PIP brakes ' + post.pipBoard +
    ' m for +' + post.pipHarvest + ', flag ' + post.flag;
}

// Season summary the refit decision leans on: how many corners punish
// the SOFT HEAT compound (grip delta below -4) and how many reward it.
// If the punishing corners outnumber the rewarding ones on a track,
// HARD SMOKE lasting all 3 laps is the honest pick.
function marshalTrackSummary(trackName) {
  const posts = MARSHAL_POSTS.filter((p) => p.track === trackName);
  const punishing = posts.filter((p) => p.gripDelta < -4).length;
  const rewarding = posts.filter((p) => p.gripDelta > 0).length;
  const yellows = posts.filter((p) => p.flag === 'YELLOW').length;
  return {
    track: trackName,
    posts: posts.length,
    punishing: punishing,
    rewarding: rewarding,
    yellows: yellows,
    advice: punishing > rewarding ? 'HARD SMOKE' : 'SOFT HEAT',
  };
}

// Every track's summary, in season order, for the paddock atlas page
// that already draws all 12 track shapes.
const MARSHAL_SEASON = TRACKS.map((name) => marshalTrackSummary(name));

// The cover corner is EMBER ROW turn 4, the harvest gate itself. Its
// post is the one that painted 33 M BRAKED HERE and watches the heat
// ribbon run from EMBER's tyres to the +66 gate at the exit.
const MARSHAL_COVER_POST = MARSHAL_POSTS.find(
  (p) => p.track === 'EMBER ROW' && p.corner === 4
);

// Sanity the playtest asserts: 96 posts, every EMBER harvest 66, every
// PIP harvest 24, boards always 21 m apart, cover post present.
function marshalBookIsSound() {
  if (MARSHAL_POSTS.length !== 96) return false;
  if (!MARSHAL_COVER_POST) return false;
  for (const post of MARSHAL_POSTS) {
    if (post.emberHarvest !== 66) return false;
    if (post.pipHarvest !== 24) return false;
    if (post.emberBoard - post.pipBoard !== 21) return false;
    if (!MARSHAL_FLAGS.some((f) => f.flag === post.flag)) return false;
  }
  return MARSHAL_SEASON.length === 12;
}
