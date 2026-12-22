// Paddock notebook for CHILI HEAT GP: one scruffy page per circuit.
// It remembers surfaces, weather habits, brake boards and four corners
// worth respecting on every track, so a driver can plan a lap before
// the lights go out instead of learning each wall the expensive way.
(function (global) {
  "use strict";

  var TRACKS = {
    "EMBER ROW": {
      surface: "sun-baked brick patches over dusty tarmac",
      weatherBias: "dry heat with a late crosswind off the market roofs",
      brakeBoard: 150,
      corners: [
        { name: "First Ember", direction: "right", brakeAt: 140,
          harvestHint: "brush the chilli crates on exit for a small charge", danger: 2 },
        { name: "Lantern Kink", direction: "left", brakeAt: 95,
          harvestHint: "stay off the painted bricks, they give nothing back", danger: 3 },
        { name: "Coal Yard Hairpin", direction: "right", brakeAt: 175,
          harvestHint: "a long slide here fills the meter before the straight", danger: 4 },
        { name: "Ash Gate", direction: "left", brakeAt: 120,
          harvestHint: "clip the ash pile apex for one last top-up", danger: 3 }
      ]
    },
    "VINEYARD": {
      surface: "smooth estate tarmac with gravel dragged onto apexes",
      weatherBias: "morning dew that burns off by the second stint",
      brakeBoard: 135,
      corners: [
        { name: "Trellis Bend", direction: "right", brakeAt: 110,
          harvestHint: "the vine posts mark the safe line through the dew", danger: 2 },
        { name: "Barrel Cellar", direction: "left", brakeAt: 160,
          harvestHint: "brake in a straight line, harvest on the cambered exit", danger: 4 },
        { name: "Grape Press Chicane", direction: "right", brakeAt: 85,
          harvestHint: "short drifts between the presses keep the charge alive", danger: 3 },
        { name: "Harvest Gate", direction: "left", brakeAt: 125,
          harvestHint: "run wide to the straw bales for a forgiving harvest", danger: 2 }
      ]
    },
    "PIRI PASS": {
      surface: "coarse mountain asphalt, patched and rippled under braking",
      weatherBias: "thin cold air, gusts funnelled between the peaks",
      brakeBoard: 185,
      corners: [
        { name: "Lookout Left", direction: "left", brakeAt: 170,
          harvestHint: "the ripples scrub speed, so harvest late and gently", danger: 4 },
        { name: "Goat Track", direction: "right", brakeAt: 105,
          harvestHint: "hug the rock face where the surface stays clean", danger: 3 },
        { name: "Summit Hairpin", direction: "left", brakeAt: 195,
          harvestHint: "a patient rotation here pays out all the way down", danger: 5 },
        { name: "Piri Descent", direction: "right", brakeAt: 150,
          harvestHint: "feather the slide, the drop punishes greedy angles", danger: 4 }
      ]
    },
    "HARBOR": {
      surface: "salt-polished concrete with painted dock markings",
      weatherBias: "sea mist early, slick patches where the cranes drip",
      brakeBoard: 145,
      corners: [
        { name: "Crane Shadow", direction: "right", brakeAt: 130,
          harvestHint: "the dry line under the crane is the harvest line too", danger: 3 },
        { name: "Fish Market Turn", direction: "left", brakeAt: 100,
          harvestHint: "avoid the wet paint, it steals both grip and charge", danger: 3 },
        { name: "Dry Dock Drop", direction: "right", brakeAt: 165,
          harvestHint: "let the slope load the kart before starting the slide", danger: 4 },
        { name: "Lighthouse Sweep", direction: "left", brakeAt: 115,
          harvestHint: "a wide arc past the bollards tops the meter safely", danger: 2 }
      ]
    },
    "JUNCTION": {
      surface: "patched city asphalt crossed by tram rails and drains",
      weatherBias: "stop-start showers that leave the rails gleaming",
      brakeBoard: 140,
      corners: [
        { name: "Signal Box", direction: "left", brakeAt: 125,
          harvestHint: "cross the rails upright, then harvest on plain asphalt", danger: 3 },
        { name: "Tram Crossing", direction: "right", brakeAt: 90,
          harvestHint: "a short hop of drift between rails keeps momentum", danger: 4 },
        { name: "Depot Hairpin", direction: "left", brakeAt: 155,
          harvestHint: "the depot apron is wide, use all of it to charge up", danger: 3 },
        { name: "Rush Hour Bend", direction: "right", brakeAt: 110,
          harvestHint: "stay patient behind the drain covers on the apex", danger: 2 }
      ]
    },
    "CANYON": {
      surface: "red dust over hardpan, polished smooth on the racing line",
      weatherBias: "hot still air, dust devils on the long straights",
      brakeBoard: 175,
      corners: [
        { name: "Echo Wall", direction: "right", brakeAt: 160,
          harvestHint: "the wall throws sound back, the dust throws grip away", danger: 4 },
        { name: "Dry Riverbed", direction: "left", brakeAt: 120,
          harvestHint: "follow the pale stones where the hardpan holds", danger: 3 },
        { name: "Widowmaker Drop", direction: "right", brakeAt: 200,
          harvestHint: "brake early, harvest only once the kart settles", danger: 5 },
        { name: "Cactus Gate", direction: "left", brakeAt: 105,
          harvestHint: "thread the cacti slowly and bank a modest charge", danger: 3 }
      ]
    },
    "TERRACE": {
      surface: "terraced hillside tarmac with stepped camber changes",
      weatherBias: "warm afternoons, irrigation spray near the lower fields",
      brakeBoard: 130,
      corners: [
        { name: "Rice Step One", direction: "left", brakeAt: 115,
          harvestHint: "each terrace step is a chance to reset the slide", danger: 2 },
        { name: "Irrigation Bend", direction: "right", brakeAt: 145,
          harvestHint: "the spray corner harvests best on the dry outside", danger: 4 },
        { name: "Stone Wall Chicane", direction: "left", brakeAt: 80,
          harvestHint: "quick flicks between walls keep the meter ticking", danger: 3 },
        { name: "Upper Terrace", direction: "right", brakeAt: 120,
          harvestHint: "a calm arc here sets up the whole downhill run", danger: 2 }
      ]
    },
    "GORGE": {
      surface: "dark gorge asphalt, damp in shadow even at midday",
      weatherBias: "river fog that clings to the lowest corners",
      brakeBoard: 165,
      corners: [
        { name: "Fog Pocket", direction: "right", brakeAt: 150,
          harvestHint: "trust the brake board, the apex hides in the mist", danger: 4 },
        { name: "Bridge Shadow", direction: "left", brakeAt: 110,
          harvestHint: "the dry strip under the bridge is narrow but honest", danger: 3 },
        { name: "Rapids Hairpin", direction: "right", brakeAt: 180,
          harvestHint: "rotate beside the rapids and harvest the long exit", danger: 5 },
        { name: "Moss Wall", direction: "left", brakeAt: 130,
          harvestHint: "keep a kart width from the moss, it never dries", danger: 4 }
      ]
    },
    "SUMMIT": {
      surface: "fresh alpine asphalt, grippy but cold at altitude",
      weatherBias: "bright sun with sudden cloud shadows chilling the road",
      brakeBoard: 190,
      corners: [
        { name: "Cloud Shadow", direction: "left", brakeAt: 175,
          harvestHint: "cold patches bite back, harvest in the sunlight", danger: 4 },
        { name: "Cable Car Bend", direction: "right", brakeAt: 140,
          harvestHint: "the pylon shadow marks where grip returns", danger: 3 },
        { name: "Peak Hairpin", direction: "left", brakeAt: 205,
          harvestHint: "the slowest corner on the calendar, the richest harvest", danger: 5 },
        { name: "Ridge Run", direction: "right", brakeAt: 155,
          harvestHint: "small slides along the ridge keep charge without risk", danger: 3 }
      ]
    },
    "BASIN": {
      surface: "flat salt-pan concrete, abrasive and blindingly bright",
      weatherBias: "relentless sun, heat shimmer hiding the far boards",
      brakeBoard: 155,
      corners: [
        { name: "Shimmer Straight End", direction: "right", brakeAt: 165,
          harvestHint: "count the boards, the shimmer lies about distance", danger: 4 },
        { name: "Salt Flat Sweep", direction: "left", brakeAt: 125,
          harvestHint: "the abrasive surface harvests fast, so slide briefly", danger: 2 },
        { name: "Mirage Hairpin", direction: "right", brakeAt: 170,
          harvestHint: "brake for the real corner, not the water that is not there", danger: 4 },
        { name: "Dust Bowl", direction: "left", brakeAt: 100,
          harvestHint: "loose salt on the apex rewards a tidy, shallow drift", danger: 3 }
      ]
    },
    "CLIFFS": {
      surface: "coastal cliff tarmac with sand blown across the apexes",
      weatherBias: "onshore wind that strengthens through the afternoon",
      brakeBoard: 160,
      corners: [
        { name: "Gull Rock", direction: "left", brakeAt: 145,
          harvestHint: "sand on the apex means harvest on the clean exit", danger: 4 },
        { name: "Wind Gap", direction: "right", brakeAt: 120,
          harvestHint: "expect a shove from the sea as you turn in", danger: 3 },
        { name: "Cliff Edge Hairpin", direction: "left", brakeAt: 185,
          harvestHint: "all the harvest is on the inside, all the trouble outside", danger: 5 },
        { name: "Smuggler Cove", direction: "right", brakeAt: 110,
          harvestHint: "the sheltered cove corner is the calm place to charge", danger: 2 }
      ]
    },
    "BONNET BAY": {
      surface: "seaside promenade asphalt, smooth with painted crossings",
      weatherBias: "gentle sea breeze, ice-cream crowds watching from the rail",
      brakeBoard: 125,
      corners: [
        { name: "Promenade Bend", direction: "right", brakeAt: 105,
          harvestHint: "the painted crossing is slick, harvest just after it", danger: 2 },
        { name: "Pier Head Turn", direction: "left", brakeAt: 135,
          harvestHint: "brake before the boards, the pier crowd loves a slide", danger: 3 },
        { name: "Beach Hut Chicane", direction: "right", brakeAt: 75,
          harvestHint: "tiny flicks past the huts keep the charge simmering", danger: 2 },
        { name: "Sunset Sweep", direction: "left", brakeAt: 115,
          harvestHint: "a long golden arc to finish the lap fully charged", danger: 3 }
      ]
    }
  };

  function normalizeName(trackName) {
    if (typeof trackName !== "string") {
      return "";
    }
    return trackName.trim().toUpperCase();
  }

  function notebookFor(trackName) {
    var key = normalizeName(trackName);
    var page = TRACKS[key];
    if (!page) {
      return null;
    }
    return {
      track: key,
      surface: page.surface,
      weatherBias: page.weatherBias,
      brakeBoard: page.brakeBoard,
      corners: page.corners.slice()
    };
  }

  function cornerNote(trackName, index) {
    var page = notebookFor(trackName);
    if (!page || page.corners.length === 0) {
      return null;
    }
    var count = page.corners.length;
    var wrapped = ((index % count) + count) % count;
    var corner = page.corners[wrapped];
    return {
      track: page.track,
      index: wrapped,
      name: corner.name,
      direction: corner.direction,
      brakeAt: corner.brakeAt,
      harvestHint: corner.harvestHint,
      danger: corner.danger
    };
  }

  function pickCorner(trackName, wantSafest) {
    var page = notebookFor(trackName);
    if (!page) {
      return null;
    }
    var best = null;
    for (var i = 0; i < page.corners.length; i += 1) {
      var corner = cornerNote(page.track, i);
      if (best === null) {
        best = corner;
      } else if (wantSafest && corner.danger < best.danger) {
        best = corner;
      } else if (!wantSafest && corner.danger > best.danger) {
        best = corner;
      } else if (corner.danger === best.danger &&
                 corner.brakeAt > best.brakeAt) {
        best = corner;
      }
    }
    return best;
  }

  function safestCorner(trackName) {
    return pickCorner(trackName, true);
  }

  function riskiestCorner(trackName) {
    return pickCorner(trackName, false);
  }

  function brakeAdvice(trackName, speedKmh) {
    var page = notebookFor(trackName);
    if (!page) {
      return "No notebook page for that track yet; brake early and learn it gently.";
    }
    var speed = Number(speedKmh);
    if (!isFinite(speed) || speed <= 0) {
      speed = 120;
    }
    var extra = Math.max(0, speed - 120) * 0.6;
    var suggested = Math.round((page.brakeBoard + extra) / 5) * 5;
    var riskiest = riskiestCorner(page.track);
    var mood;
    if (speed >= 180) {
      mood = "that is properly fast, so respect the board";
    } else if (speed >= 140) {
      mood = "a brisk approach, so brake firmly and in a straight line";
    } else if (speed >= 100) {
      mood = "a comfortable approach, so you can trail the brake a little";
    } else {
      mood = "a gentle approach, so focus on the harvest instead";
    }
    return "At " + page.track + ", brake from about " + suggested +
      " m out (board at " + page.brakeBoard + " m) at " +
      Math.round(speed) + " km/h: " + mood + ". Watch " +
      riskiest.name + ", the riskiest corner on the page, where the " +
      "notebook says brake at " + riskiest.brakeAt + " m.";
  }

  function seasonSummary() {
    var lines = [];
    var names = Object.keys(TRACKS);
    for (var i = 0; i < names.length; i += 1) {
      var page = notebookFor(names[i]);
      var riskiest = riskiestCorner(names[i]);
      var safest = safestCorner(names[i]);
      lines.push(
        page.track + ": " + page.surface + "; weather: " +
        page.weatherBias + "; brake board " + page.brakeBoard +
        " m; safest " + safest.name + " (danger " + safest.danger +
        "), riskiest " + riskiest.name + " (danger " + riskiest.danger + ")."
      );
    }
    return lines;
  }

  function validateNotebook() {
    var names = Object.keys(TRACKS);
    if (names.length !== 12) {
      throw new Error("Notebook must hold 12 tracks, found " + names.length);
    }
    var totalCorners = 0;
    for (var i = 0; i < names.length; i += 1) {
      var page = TRACKS[names[i]];
      if (!page.surface || !page.weatherBias) {
        throw new Error(names[i] + " is missing surface or weather notes");
      }
      if (!(page.brakeBoard > 0)) {
        throw new Error(names[i] + " has a non-positive brake board");
      }
      if (!page.corners || page.corners.length !== 4) {
        throw new Error(names[i] + " must have exactly 4 corner notes");
      }
      for (var j = 0; j < page.corners.length; j += 1) {
        var corner = page.corners[j];
        totalCorners += 1;
        if (!(corner.brakeAt > 0)) {
          throw new Error(names[i] + " / " + corner.name +
            " has a non-positive brakeAt");
        }
        if (corner.danger < 1 || corner.danger > 5) {
          throw new Error(names[i] + " / " + corner.name +
            " danger must stay between 1 and 5");
        }
        if (!corner.name || !corner.direction || !corner.harvestHint) {
          throw new Error(names[i] + " has an incomplete corner note");
        }
      }
    }
    if (totalCorners !== 48) {
      throw new Error("Notebook must hold 48 corner notes, found " +
        totalCorners);
    }
    return true;
  }

  function notebookLine(trackName) {
    var page = notebookFor(trackName);
    if (!page) {
      return "No notebook page for that track yet.";
    }
    var riskiest = riskiestCorner(page.track);
    return page.track + " | " + page.surface + " | board " +
      page.brakeBoard + " m | watch " + riskiest.name +
      " (danger " + riskiest.danger + ", brake " + riskiest.brakeAt + " m)";
  }

  global.CHILI_NOTEBOOK = {
    tracks: TRACKS,
    notebookLine: notebookLine,
    notebookFor: notebookFor,
    cornerNote: cornerNote,
    safestCorner: safestCorner,
    riskiestCorner: riskiestCorner,
    brakeAdvice: brakeAdvice,
    seasonSummary: seasonSummary,
    validateNotebook: validateNotebook
  };
})(typeof window !== "undefined" ? window : globalThis);
