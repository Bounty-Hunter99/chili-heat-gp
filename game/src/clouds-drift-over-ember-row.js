// clouds-drift-over-ember-row.js
/* ---------- environment: tropical chili garden, poster litho ---------- */
function cloud(x,y,s){
  ctx.fillStyle='rgba(255,252,244,.95)';
  ell(x,y,58*s,24*s,'rgba(255,252,244,.95)');
  ell(x-38*s,y+7*s,38*s,18*s,'rgba(255,252,244,.95)');
  ell(x+40*s,y+7*s,42*s,19*s,'rgba(255,252,244,.95)');
  ell(x+2*s,y-14*s,36*s,20*s,'rgba(255,252,244,.95)');
}
