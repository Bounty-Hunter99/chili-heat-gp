// CHILI HEAT GP race commentary: the booth calls every harvest, early brake,
// and lunging overtake as the field cooks itself alive on a pepper-hot circuit.
// Lines are picked deterministically from a seed so replays call the same race.
// Plain script, no modules: everything hangs off window.CHILI_COMMENTARY.
(function (global) {
  'use strict';

  var LINES = {
    lightsOut: [
      'Lights out and the whole grid launches like seeds popping in a dry pan!',
      '{name} gets the jump and the heat is on before turn one!',
      'Away they go, twenty karts chasing glory at {speed} and climbing!',
      'The start gantry blinks out and the harvest run begins in earnest!',
      'A clean getaway at the front, but the midfield is already boiling!',
      '{name} bogs down off the line and the pack swallows the gap whole!',
      'Engines scream, tyres chirp, and somebody is going home with a story!',
      'That launch was pure chili oil on a hot stove, instant and violent!',
      'Into turn one they funnel, elbows out and mirrors full of rivals!',
      'The pole sitter defends the inside like the last pepper on the vine!',
      '{name} threads the needle on lap {lap} and somehow comes out ahead!',
      'Smoke, noise, and a first corner that will be argued about all week!',
      'Nobody lifted, nobody blinked, and the race is properly alive now!',
      'From a standing start to full harvest pace in the blink of an eye!'
    ],
    earlyBrake: [
      '{name} brakes early, and that caution just cost a whole handful of heat!',
      'An early brake into the hairpin, the kart behind nearly collects the lot!',
      'That is a lift nobody expected, the gap {gap} just melted away!',
      'Braking early keeps the harvest safe, but it invites every rival past!',
      'A timid pedal at {speed} and the corner belongs to somebody else now!',
      '{name} settles for survival there, the chili patch will have to wait!',
      'Early on the brakes, late on the throttle, that lap is bleeding time!',
      'The kart squirms under braking and the driver backs out of the fight!',
      'That early brake reads like a white flag waved at full racing speed!',
      'Caution at the apex, and the harvest line goes begging for another lap!',
      '{name} checks up early and watches the podium train rumble on by!',
      'A gentle brake where bravery was priced in, the crowd felt that one!',
      'Lap {lap} and still braking like the pedals owe somebody money!',
      'The early brake saves the tyres and spends the position, fair trade?'
    ],
    harvest: [
      '{name} sweeps through the chili patch and the harvest counter jumps!',
      'Another armful of peppers gathered at {speed}, the heat meter loves it!',
      'That harvest line was inch perfect, not a single chili left behind!',
      'The kart dances through the crop and comes out glowing with heat!',
      '{name} picks the patch clean, lap {lap} is turning into a masterclass!',
      'Peppers flying, counter climbing, this is how championships get seasoned!',
      'A greedy harvest through the esses and the gap {gap} starts to shrink!',
      'Every chili counts and that haul just changed the maths of this race!',
      'The harvest rhythm is relentless, corner after corner of pure picking!',
      '{name} clips the last pepper on the apex and the boost gauge sings!',
      'That is a full basket of heat gathered without lifting once!',
      'Through the crop at full chat, the harvest total keeps on cooking!',
      'A brave line over the chili beds pays out in raw, usable heat!',
      'The patch is stripped bare behind them, nothing left but stems and envy!'
    ],
    overtake: [
      '{name} lunges down the inside and steals the place with inches to spare!',
      'A bold overtake at {speed}, the defender never saw the chili coming!',
      'Side by side through the kink and the braver kart takes the harvest line!',
      'That pass was cooked to perfection, late brake and a clean exit!',
      'The gap {gap} evaporates and suddenly there is a new kart in front!',
      '{name} sells the dummy, cuts back underneath, and drives off laughing!',
      'An overtake around the outside, that takes heat in every sense!',
      'Wheel to wheel on lap {lap} and the crowd is on its feet!',
      'A switchback through the pepper beds and the position changes hands!',
      'That move had no business working, yet here we are, applauding it!',
      'The defender brakes early, the attacker smells blood and pounces!',
      '{name} drafts, pulls out, and the overtake is done before the apex!',
      'Three karts, one corner, and somehow everybody survives the squeeze!',
      'A harvest-fuelled charge turns into a pass the replay will love!'
    ],
    itemPickup: [
      '{name} snatches the item box and the whole booth leans forward!',
      'An item pickup at {speed}, fortune favours the kart that dares!',
      'That box could be a shield, a boost, or pure bottled chaos!',
      'The item roulette spins while the gap {gap} hangs in the balance!',
      '{name} grabs the pickup on lap {lap} and arms something spicy!',
      'A clean item grab through the chili dust, no lift required!',
      'Somebody just picked up a problem for everyone else on track!',
      'The item icon flashes and rival mirrors suddenly look very busy!',
      'That pickup was contested by three karts and won by the bravest!',
      '{name} pockets the item and saves the surprise for the final lap!',
      'A lucky box at exactly the wrong moment for the kart ahead!',
      'Item secured, heat rising, this race just grew another subplot!',
      'The pickup line cost a tenth and might buy back a whole second!',
      'Grabbed on the run, that item could season the entire podium fight!'
    ],
    finalLap: [
      'Final lap, the bell rings, and every chili on track suddenly matters!',
      '{name} starts the last lap with the gap {gap} and no room for mercy!',
      'One lap to settle it, harvest what you can and defend the rest!',
      'The final lap board is out and the heat in this race is peaking!',
      'Last time through the pepper beds, make the harvest count now!',
      '{name} crosses the line at {speed} with rivals filling the mirrors!',
      'Everything learned over this race gets spent in the next sixty seconds!',
      'Final lap nerves: an early brake now would echo all winter!',
      'The leader defends, the chaser harvests, the crowd holds its breath!',
      'Lap {lap}, the last one, and the podium is still not decided!',
      'One more tour of fire, and somebody is about to become a legend!',
      'The final lap turns every item box into a loaded decision!',
      '{name} needs a perfect last lap and the track offers no discounts!',
      'Down to the wire we go, heat high and harvests on the line!'
    ],
    photoFinish: [
      'Photo finish, the timing screen blinks and nobody dares to breathe!',
      '{name} and the rival cross together, the gap {gap} is a rumour now!',
      'That finish was decided by a chili stem, maybe less!',
      'Side by side to the line at {speed}, what a way to end a race!',
      'The cameras will settle this one, the naked eye simply cannot!',
      'A dead heat at the stripe, the harvest totals might break the tie!',
      '{name} lunges for the line and the kart ahead lunges right back!',
      'Thousandths of a second after a whole race of fire, incredible!',
      'The finish gantry flashes and both drivers think they have won it!',
      'That is the closest finish this circuit has ever cooked up!',
      'Lap {lap} ends in a blur of colour, heat, and disbelief!',
      'Two karts, one line, and a photo that belongs in a museum!',
      'The transponders argue while the crowd argues even louder!',
      'A photo finish for the ages, seasoned to absolute perfection!'
    ],
    podium: [
      '{name} climbs the podium and the chili crown finally finds its head!',
      'Trophies raised, harvests counted, what a harvest of a race that was!',
      'The podium trio earned every drop of that celebration champagne!',
      'From lights out to the top step, that drive was pure heat management!',
      '{name} waves to the crowd, gap {gap} at the flag and glory secured!',
      'Second place smiles through the burn, the rematch cannot come soon enough!',
      'A podium built on brave harvests and braver braking zones!',
      'The third step belongs to a driver who never stopped picking peppers!',
      'Confetti, chili garlands, and a winner who cooked the field alive!',
      '{name} lifts the trophy at the end of lap {lap} and the season turns!',
      'That podium photo will hang in the paddock all year long!',
      'Heat, harvest, heart: the podium tells the whole story of this race!',
      'The winners spray, the losers plot, and the circuit cools at last!',
      'A champion crowned in chili red, the perfect end to a fiery day!'
    ]
  };

  var CATEGORIES = [
    'lightsOut',
    'earlyBrake',
    'harvest',
    'overtake',
    'itemPickup',
    'finalLap',
    'photoFinish',
    'podium'
  ];

  var EVENT_TO_CATEGORY = {
    'lights-out': 'lightsOut',
    lightsOut: 'lightsOut',
    start: 'lightsOut',
    'early-brake': 'earlyBrake',
    earlyBrake: 'earlyBrake',
    brake: 'earlyBrake',
    harvest: 'harvest',
    pickupChili: 'harvest',
    overtake: 'overtake',
    pass: 'overtake',
    item: 'itemPickup',
    itemPickup: 'itemPickup',
    pickup: 'itemPickup',
    'final-lap': 'finalLap',
    finalLap: 'finalLap',
    'photo-finish': 'photoFinish',
    photoFinish: 'photoFinish',
    finish: 'photoFinish',
    podium: 'podium',
    trophy: 'podium'
  };

  function normalizeSeed(seed) {
    var n = Number(seed);
    if (!isFinite(n)) {
      return 0;
    }
    return Math.floor(Math.abs(n)) >>> 0;
  }

  function hashSeed(seed) {
    var x = (normalizeSeed(seed) ^ 0x9e3779b9) >>> 0;
    x = Math.imul(x ^ (x >>> 16), 2246822519);
    x = Math.imul(x ^ (x >>> 13), 3266489917);
    x = (x ^ (x >>> 16)) >>> 0;
    return x;
  }

  function bankFor(category) {
    if (Object.prototype.hasOwnProperty.call(LINES, category)) {
      return LINES[category];
    }
    return LINES.harvest;
  }

  function pickLine(category, seed) {
    var bank = bankFor(category);
    var index = hashSeed(seed) % bank.length;
    return bank[index];
  }

  function formatValue(key, value) {
    if (value === undefined || value === null || value === '') {
      if (key === 'name') { return 'the driver'; }
      if (key === 'gap') { return '0.0s'; }
      if (key === 'speed') { return 'full speed'; }
      if (key === 'lap') { return '1'; }
      return '';
    }
    if (key === 'gap' && typeof value === 'number') {
      return value.toFixed(1) + 's';
    }
    if (key === 'speed' && typeof value === 'number') {
      return Math.round(value) + ' km/h';
    }
    return String(value);
  }

  function fillLine(template, values) {
    var data = values || {};
    return String(template).replace(/\{(name|gap|speed|lap)\}/g, function (match, key) {
      return formatValue(key, data[key]);
    });
  }

  function categoryForEvent(event) {
    if (Object.prototype.hasOwnProperty.call(EVENT_TO_CATEGORY, event)) {
      return EVENT_TO_CATEGORY[event];
    }
    if (Object.prototype.hasOwnProperty.call(LINES, event)) {
      return event;
    }
    return 'harvest';
  }

  function seedFromState(state) {
    var data = state || {};
    if (data.seed !== undefined && data.seed !== null) {
      return normalizeSeed(data.seed);
    }
    var lap = normalizeSeed(data.lap || 0);
    var gapSeed = Math.round(Math.abs(Number(data.gap) || 0) * 10);
    var speedSeed = Math.round(Math.abs(Number(data.speed) || 0));
    return (lap * 100003 + gapSeed * 101 + speedSeed) >>> 0;
  }

  function commentaryFor(event, state) {
    var data = state || {};
    var category = categoryForEvent(event);
    var template = pickLine(category, seedFromState(data));
    return fillLine(template, {
      name: data.name,
      gap: data.gap,
      speed: data.speed,
      lap: data.lap
    });
  }

  function streakLine(harvestTotal) {
    var total = Math.max(0, Math.floor(Number(harvestTotal) || 0));
    if (total < 60) {
      return 'Only ' + total + ' chilies harvested so far, the patch is still ' +
        'winning this argument and the heat gauge wants much more.';
    }
    if (total < 120) {
      return total + ' chilies in the basket, a respectable harvest, but the ' +
        'front runners are seasoning their lead with every single lap.';
    }
    if (total < 162) {
      return total + ' chilies gathered, that is a serious harvest streak, ' +
        'the kart is glowing and the podium maths just got very spicy.';
    }
    return total + ' chilies, a mountain of heat, this harvest will be talked ' +
      'about long after the tyres cool and the garlands wilt.';
  }

  function validateCommentary() {
    var seen = {};
    var total = 0;
    for (var i = 0; i < CATEGORIES.length; i += 1) {
      var category = CATEGORIES[i];
      var bank = LINES[category];
      if (!bank || bank.length < 12) {
        throw new Error('CHILI_COMMENTARY: category ' + category +
          ' needs at least 12 lines');
      }
      for (var j = 0; j < bank.length; j += 1) {
        var line = bank[j];
        if (typeof line !== 'string' || line.length === 0) {
          throw new Error('CHILI_COMMENTARY: empty line in ' + category);
        }
        if (Object.prototype.hasOwnProperty.call(seen, line)) {
          throw new Error('CHILI_COMMENTARY: duplicate line in ' + category +
            ': ' + line);
        }
        seen[line] = category;
        total += 1;
      }
    }
    return { ok: true, categories: CATEGORIES.length, lines: total };
  }

  validateCommentary();

  global.CHILI_COMMENTARY = {
    lines: LINES,
    categories: CATEGORIES.slice(),
    pickLine: pickLine,
    fillLine: fillLine,
    commentaryFor: commentaryFor,
    streakLine: streakLine,
    validateCommentary: validateCommentary
  };
})(typeof window !== 'undefined' ? window : globalThis);
