// pit board talks to the driver
/* The pit board is the one conversation a kart driver gets: one board,
   held out over the wall once a lap, read at 191 km/h in under a
   second. This module writes those boards for the whole season.
   Every board answers the same three questions in the same order:
   where am I, who is the fight with, and what does the next braking
   board want from me. The numbers are the game's own: EMBER brakes
   33 m early and banks +66, PIP brakes 12 m and banks +24, the gap
   between them is the 0.10 s the result sheet prints. */

// Board vocabulary. Short words only: a board nobody can read at
// speed is just a coloured rectangle with good intentions.
const PIT_BOARD_WORDS = {
  push: 'PUSH',
  hold: 'HOLD',
  bank: 'BANK +66',
  cover: 'COVER PIP',
  box: 'BOX NEXT LAP',
  last: 'LAST LAP',
};

// The lap-by-lap story of the cover race, exactly as the scenes tell
// it: grid P12 with PIP right ahead, lap 3 running P3 at 125 km/h
// with +66 armed, finish P1 by 0.10 s over PIP and 0.20 s over MAIZ.
const PIT_BOARD_RACE = [
  { lap: 0, pos: 12, gapAhead: null, gapBehind: null,
    word: 'COVER PIP', note: 'PIP is right ahead on the grid' },
  { lap: 1, pos: 4, gapAhead: 0.42, gapBehind: 0.18,
    word: 'BANK +66', note: 'first board decides the harvest' },
  { lap: 2, pos: 3, gapAhead: 0.21, gapBehind: 0.30,
    word: 'PUSH', note: 'SOL is the kart between you and PIP' },
  { lap: 3, pos: 3, gapAhead: 0.10, gapBehind: 0.20,
    word: 'BANK +66', note: 'brake 33 early, spend it at the exit' },
  { lap: 4, pos: 1, gapAhead: null, gapBehind: 0.10,
    word: 'LAST LAP', note: 'photo finish: PIP +0.10, MAIZ +0.20' },
];

// Format a gap the way the result sheet does: two decimals, a plus
// sign for the kart behind, nothing at all when there is no kart.
function pitGapText(gap) {
  if (gap === null || gap === undefined) return '--';
  return '+' + gap.toFixed(2);
}

// One board, three lines, in reading order. Position first because
// that is what the driver looks for; the word last because that is
// what stays in the head through the next corner.
function pitBoardFor(lap) {
  const row = PIT_BOARD_RACE.find((r) => r.lap === lap);
  if (!row) return ['P--', '--', PIT_BOARD_WORDS.hold];
  return [
    'P' + row.pos,
    pitGapText(row.gapBehind),
    row.word,
  ];
}

// The board the cover scene is showing: lap 3, P3, PIP 0.1 s ahead,
// MAIZ 0.2 s behind, +66 armed. If this ever disagrees with the HUD,
// one of them is lying and the playtest should say so.
const PIT_BOARD_COVER = pitBoardFor(3);

// Tyre advice joins the board at the refit: SOFT HEAT grips +6% at
// 92C but wears, HARD SMOKE grips -2% at 78C and lasts all 3 laps.
// The marshal book already counted the punishing corners; the board
// just repeats its verdict in four words or fewer.
function pitTyreWord(trackName) {
  const summary = marshalTrackSummary(trackName);
  return summary.advice === 'HARD SMOKE' ? 'HARD SMOKE' : 'SOFT HEAT';
}

// Season boards: one opening board per track, the word the driver
// sees on the formation lap before the lights. Tracks whose marshal
// book warns of punishing corners open on the tyre word instead of
// the push word, because the first decision there is survival.
const PIT_BOARD_SEASON = TRACKS.map((name) => {
  const summary = marshalTrackSummary(name);
  return {
    track: name,
    opening: summary.punishing > summary.rewarding
      ? pitTyreWord(name)
      : PIT_BOARD_WORDS.push,
    yellows: summary.yellows,
  };
});

// Sanity the playtest asserts: the race story climbs P12 to P1, the
// cover board reads P3, gaps format like the result sheet, and every
// track has an opening board.
function pitBoardIsSound() {
  if (PIT_BOARD_RACE.length !== 5) return false;
  if (PIT_BOARD_RACE[0].pos !== 12) return false;
  if (PIT_BOARD_RACE[4].pos !== 1) return false;
  if (PIT_BOARD_COVER[0] !== 'P3') return false;
  if (PIT_BOARD_COVER[2] !== 'BANK +66') return false;
  if (pitGapText(0.1) !== '+0.10') return false;
  if (pitGapText(null) !== '--') return false;
  if (PIT_BOARD_SEASON.length !== 12) return false;
  for (const row of PIT_BOARD_SEASON) {
    if (!row.opening) return false;
  }
  return true;
}
