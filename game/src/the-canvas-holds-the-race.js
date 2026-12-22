// the canvas holds the race
/* ============================================================
   CHILI HEAT GP — brake 33 m early, harvest +66 km/h at the exit
   1 verb, causal numbers: metres braked early x 2 = exit boost.
   Rival Pip brakes 12 m early = +24. You brake 33 m = +66.
   Speed 125 + 66 = 191. Gaps 0.1 / 0.2. 12 karts in 2.8 s.
   ============================================================ */
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const W = 1280, H = 720, HUD_Y = 596, FOOT_Y = 688;

