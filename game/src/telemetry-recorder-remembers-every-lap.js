// CHILI HEAT GP telemetry recorder: remembers every lap of the race.
// Captures speed, position, heat and chili harvest so the debrief
// screen can explain exactly where the race was won or lost.
// Plain script, no modules: exposes window.CHILI_TELEMETRY.
(function () {
  'use strict';

  function isFiniteNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function safeNumber(value, fallback) {
    return isFiniteNumber(value) ? value : fallback;
  }

  function clamp(value, low, high) {
    if (value < low) return low;
    if (value > high) return high;
    return value;
  }

  function roundTo(value, places) {
    var factor = Math.pow(10, places);
    return Math.round(value * factor) / factor;
  }

  function createRecorder() {
    return {
      samples: [],
      laps: [],
      harvestEvents: [],
      startedAt: null,
      lastSampleAt: null
    };
  }

  function recordSample(rec, t, speedKmh, position, heat) {
    if (!rec || !Array.isArray(rec.samples)) return null;
    var sample = {
      t: safeNumber(t, 0),
      speedKmh: Math.max(0, safeNumber(speedKmh, 0)),
      position: Math.max(1, Math.round(safeNumber(position, 1))),
      heat: clamp(safeNumber(heat, 0), 0, 100)
    };
    if (rec.startedAt === null) rec.startedAt = sample.t;
    rec.lastSampleAt = sample.t;
    rec.samples.push(sample);
    return sample;
  }

  function recordHarvest(rec, lap, amount, cornerName) {
    if (!rec || !Array.isArray(rec.harvestEvents)) return null;
    var event = {
      lap: Math.max(1, Math.round(safeNumber(lap, 1))),
      amount: Math.max(0, safeNumber(amount, 0)),
      cornerName: typeof cornerName === 'string' && cornerName
        ? cornerName
        : 'Unnamed Corner'
    };
    rec.harvestEvents.push(event);
    return event;
  }

  function closeLap(rec, lap, lapTimeSec, bestSector) {
    if (!rec || !Array.isArray(rec.laps)) return null;
    var summary = {
      lap: Math.max(1, Math.round(safeNumber(lap, rec.laps.length + 1))),
      lapTimeSec: Math.max(0, safeNumber(lapTimeSec, 0)),
      bestSector: Math.max(0, safeNumber(bestSector, 0)),
      harvest: 0,
      topSpeedKmh: 0,
      endPosition: null
    };
    rec.harvestEvents.forEach(function (event) {
      if (event.lap === summary.lap) summary.harvest += event.amount;
    });
    summary.harvest = roundTo(summary.harvest, 2);
    if (rec.samples.length) {
      summary.endPosition = rec.samples[rec.samples.length - 1].position;
    }
    rec.laps.push(summary);
    return summary;
  }

  function topSpeed(rec) {
    if (!rec || !rec.samples.length) return 0;
    var best = 0;
    rec.samples.forEach(function (sample) {
      if (sample.speedKmh > best) best = sample.speedKmh;
    });
    return roundTo(best, 1);
  }

  function averageSpeed(rec) {
    if (!rec || !rec.samples.length) return 0;
    var total = 0;
    rec.samples.forEach(function (sample) {
      total += sample.speedKmh;
    });
    return roundTo(total / rec.samples.length, 1);
  }

  function averageHeat(rec) {
    if (!rec || !rec.samples.length) return 0;
    var total = 0;
    rec.samples.forEach(function (sample) {
      total += sample.heat;
    });
    return roundTo(total / rec.samples.length, 1);
  }

  function harvestTotal(rec) {
    if (!rec || !rec.harvestEvents.length) return 0;
    var total = 0;
    rec.harvestEvents.forEach(function (event) {
      total += event.amount;
    });
    return roundTo(total, 2);
  }

  function harvestByLap(rec) {
    var byLap = {};
    if (!rec) return byLap;
    rec.harvestEvents.forEach(function (event) {
      if (!byLap[event.lap]) byLap[event.lap] = 0;
      byLap[event.lap] = roundTo(byLap[event.lap] + event.amount, 2);
    });
    return byLap;
  }

  function bestHarvestCorner(rec) {
    if (!rec || !rec.harvestEvents.length) return null;
    var totals = {};
    rec.harvestEvents.forEach(function (event) {
      if (!totals[event.cornerName]) totals[event.cornerName] = 0;
      totals[event.cornerName] += event.amount;
    });
    var bestName = null;
    var bestAmount = -1;
    Object.keys(totals).forEach(function (name) {
      if (totals[name] > bestAmount) {
        bestAmount = totals[name];
        bestName = name;
      }
    });
    return { cornerName: bestName, amount: roundTo(bestAmount, 2) };
  }

  function bestLap(rec) {
    if (!rec || !rec.laps.length) return null;
    var best = null;
    rec.laps.forEach(function (lap) {
      if (lap.lapTimeSec > 0 && (!best || lap.lapTimeSec < best.lapTimeSec)) {
        best = lap;
      }
    });
    return best;
  }

  function totalRaceTime(rec) {
    if (!rec || !rec.laps.length) return 0;
    var total = 0;
    rec.laps.forEach(function (lap) {
      total += lap.lapTimeSec;
    });
    return roundTo(total, 3);
  }

  function consistencyScore(rec) {
    if (!rec || rec.laps.length < 2) return 100;
    var times = rec.laps
      .map(function (lap) { return lap.lapTimeSec; })
      .filter(function (time) { return time > 0; });
    if (times.length < 2) return 100;
    var mean = times.reduce(function (a, b) { return a + b; }, 0) / times.length;
    if (mean <= 0) return 0;
    var variance = times.reduce(function (sum, time) {
      return sum + Math.pow(time - mean, 2);
    }, 0) / times.length;
    var deviation = Math.sqrt(variance);
    var relativeSpread = deviation / mean;
    var score = 100 - relativeSpread * 400;
    return Math.round(clamp(score, 0, 100));
  }

  function positionTrace(rec) {
    if (!rec) return [];
    return rec.laps.map(function (lap) {
      return {
        lap: lap.lap,
        position: lap.endPosition,
        lapTimeSec: lap.lapTimeSec,
        harvest: lap.harvest
      };
    });
  }

  function positionsGained(rec) {
    if (!rec || rec.samples.length < 2) return 0;
    var first = rec.samples[0].position;
    var last = rec.samples[rec.samples.length - 1].position;
    return first - last;
  }

  function formatTime(seconds) {
    var total = Math.max(0, safeNumber(seconds, 0));
    var minutes = Math.floor(total / 60);
    var rest = total - minutes * 60;
    var wholeSeconds = Math.floor(rest);
    var millis = Math.round((rest - wholeSeconds) * 1000);
    if (millis === 1000) {
      millis = 0;
      wholeSeconds += 1;
    }
    var secondText = wholeSeconds < 10 ? '0' + wholeSeconds : '' + wholeSeconds;
    var milliText = ('00' + millis).slice(-3);
    return minutes + ':' + secondText + '.' + milliText;
  }

  function debriefLines(rec) {
    var best = bestLap(rec);
    var corner = bestHarvestCorner(rec);
    var gained = positionsGained(rec);
    var gainedText = gained > 0
      ? '+' + gained + ' places gained'
      : gained < 0
        ? gained + ' places lost'
        : 'held position all race';
    var lines = [
      'WINNING TIME   ' + formatTime(totalRaceTime(rec)),
      'BEST LAP       ' + (best
        ? 'Lap ' + best.lap + '  ' + formatTime(best.lapTimeSec)
        : 'no lap recorded'),
      'CHILI HARVEST  ' + harvestTotal(rec) + ' pods' + (corner
        ? '  (richest: ' + corner.cornerName + ', ' + corner.amount + ')'
        : ''),
      'TOP SPEED      ' + topSpeed(rec) + ' km/h' +
        '  (average ' + averageSpeed(rec) + ' km/h)',
      'CONSISTENCY    ' + consistencyScore(rec) + '/100' +
        '  across ' + (rec ? rec.laps.length : 0) + ' laps',
      'HEAT LOAD      ' + averageHeat(rec) + '% average spice pressure',
      'POSITION       ' + gainedText
    ];
    return lines;
  }

  // Sector benchmark targets in seconds: [sector1, sector2, sector3].
  // A clean championship lap should sit close to these numbers;
  // drifting far above them means heat or traffic cost real time.
  var SECTOR_BENCHMARKS = {
    'Scoville Sprint': [18.4, 21.2, 17.9],
    'Habanero Heights': [22.1, 19.6, 20.3],
    'Ghost Pepper Gorge': [24.8, 23.5, 21.7],
    'Jalapeno Junction': [16.9, 18.3, 15.8],
    'Carolina Reaper Ring': [26.2, 24.9, 23.1],
    'Serrano Shoreline': [19.7, 20.8, 18.6],
    'Cayenne Canyon': [23.4, 22.0, 20.9],
    'Poblano Plateau': [20.5, 19.1, 21.4],
    'Tabasco Bayou': [17.6, 19.9, 16.7],
    'Bird Eye Boulevard': [15.8, 17.2, 16.1],
    'Chipotle Chimneys': [21.9, 23.8, 19.4],
    'Aji Amarillo Alps': [25.6, 22.7, 24.2]
  };

  function benchmarkTracks() {
    return Object.keys(SECTOR_BENCHMARKS);
  }

  function sectorBenchmark(trackName) {
    var sectors = SECTOR_BENCHMARKS[trackName];
    return sectors ? sectors.slice() : null;
  }

  function sectorDelta(trackName, sectors) {
    var benchmark = SECTOR_BENCHMARKS[trackName];
    if (!benchmark || !Array.isArray(sectors)) return null;
    var deltas = benchmark.map(function (target, index) {
      var actual = safeNumber(sectors[index], target);
      return roundTo(actual - target, 3);
    });
    var totalDelta = deltas.reduce(function (a, b) { return a + b; }, 0);
    var weakest = 0;
    deltas.forEach(function (delta, index) {
      if (delta > deltas[weakest]) weakest = index;
    });
    return {
      trackName: trackName,
      deltas: deltas,
      totalDelta: roundTo(totalDelta, 3),
      weakestSector: weakest + 1,
      verdict: totalDelta <= 0
        ? 'at or under benchmark pace'
        : totalDelta <= 1.5
          ? 'close to benchmark, one sector to polish'
          : 'well off benchmark, review heat management'
    };
  }

  function sectorDeltaLines(trackName, sectors) {
    var result = sectorDelta(trackName, sectors);
    if (!result) return ['No benchmark for ' + trackName];
    return result.deltas.map(function (delta, index) {
      var sign = delta > 0 ? '+' : '';
      return 'SECTOR ' + (index + 1) + '  ' + sign + delta.toFixed(3) + 's';
    }).concat([
      'TOTAL     ' + (result.totalDelta > 0 ? '+' : '') +
        result.totalDelta.toFixed(3) + 's vs benchmark',
      'VERDICT   ' + result.verdict +
        ' (weakest: sector ' + result.weakestSector + ')'
    ]);
  }

  function assertEqual(actual, expected, label) {
    if (actual !== expected) {
      throw new Error(
        'validateTelemetry: ' + label +
        ' expected ' + expected + ' but got ' + actual
      );
    }
  }

  function validateTelemetry() {
    var rec = createRecorder();
    recordSample(rec, 0, 0, 12, 10);
    recordSample(rec, 20, 148.5, 9, 44);
    recordSample(rec, 40, 172.2, 6, 63);
    recordSample(rec, 58, 161.0, 4, 71);
    recordHarvest(rec, 1, 6, 'Ember Hairpin');
    recordHarvest(rec, 1, 4, 'Salsa Chicane');
    closeLap(rec, 1, 58.412, 18.203);
    recordSample(rec, 80, 180.4, 3, 78);
    recordSample(rec, 100, 155.9, 2, 66);
    recordHarvest(rec, 2, 9, 'Ember Hairpin');
    closeLap(rec, 2, 56.987, 17.845);
    recordSample(rec, 140, 166.3, 1, 82);
    recordHarvest(rec, 3, 5, 'Smokehouse Bend');
    closeLap(rec, 3, 57.530, 18.011);

    assertEqual(harvestTotal(rec), 24, 'harvestTotal');
    assertEqual(harvestByLap(rec)[1], 10, 'harvestByLap lap 1');
    assertEqual(harvestByLap(rec)[2], 9, 'harvestByLap lap 2');
    assertEqual(bestLap(rec).lap, 2, 'bestLap lap number');
    assertEqual(bestLap(rec).lapTimeSec, 56.987, 'bestLap time');
    assertEqual(topSpeed(rec), 180.4, 'topSpeed');
    assertEqual(positionTrace(rec).length, 3, 'positionTrace length');
    assertEqual(positionsGained(rec), 11, 'positionsGained');
    assertEqual(benchmarkTracks().length, 12, 'benchmark track count');
    var delta = sectorDelta('Scoville Sprint', [18.4, 21.2, 17.9]);
    assertEqual(delta.totalDelta, 0, 'sectorDelta at benchmark');
    if (consistencyScore(rec) < 0 || consistencyScore(rec) > 100) {
      throw new Error('validateTelemetry: consistencyScore out of range');
    }
    if (debriefLines(rec).length < 5) {
      throw new Error('validateTelemetry: debriefLines too short');
    }
    return true;
  }

  var api = {
    createRecorder: createRecorder,
    recordSample: recordSample,
    recordHarvest: recordHarvest,
    closeLap: closeLap,
    topSpeed: topSpeed,
    averageSpeed: averageSpeed,
    averageHeat: averageHeat,
    harvestTotal: harvestTotal,
    harvestByLap: harvestByLap,
    bestHarvestCorner: bestHarvestCorner,
    bestLap: bestLap,
    totalRaceTime: totalRaceTime,
    consistencyScore: consistencyScore,
    positionTrace: positionTrace,
    positionsGained: positionsGained,
    formatTime: formatTime,
    debriefLines: debriefLines,
    SECTOR_BENCHMARKS: SECTOR_BENCHMARKS,
    benchmarkTracks: benchmarkTracks,
    sectorBenchmark: sectorBenchmark,
    sectorDelta: sectorDelta,
    sectorDeltaLines: sectorDeltaLines,
    validateTelemetry: validateTelemetry
  };

  if (typeof window !== 'undefined') {
    window.CHILI_TELEMETRY = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})();
