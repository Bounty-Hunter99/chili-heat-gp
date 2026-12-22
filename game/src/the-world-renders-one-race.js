// the world renders one race
/* ---------- world render (shared by play + scenes) ---------- */
function renderWorld(o){
  const t=S.t, curve=o.curve, dist=S.player.dist, px=S.player.x;
  skyAndHills(t,curve);
  drawRoad(curve,dist,px,o.brakeBand);
  drawProps(curve,dist,px,t,o.skipNearProps);
  // signs / stacks / boxes + rivals merged far -> near, true depth order
  const decor=(o.decor||[]).slice();
  const rivalList=(o.rivals||S.rivals).filter(r=>r.dist>dist-3 && r.dist<dist+190);
  const drawList=decor.map(d=>({dz:d.dz,decor:d}))
    .concat(rivalList.map(r=>({dz:r.dist-dist,rival:r})))
    .sort((a,b)=>b.dz-a.dz);
  for(const item of drawList){
    if(item.decor){
      const d=item.decor, pr=proj(d.dz,d.lane,curve,px);
      if(d.kind==='stack') chiliStack(pr.x,pr.y,d.s,t,d.label,d.sub);
      else if(d.kind==='sign') signBoard(pr.x,pr.y,d.w,d.title,d.sub,d.bg,d.fg);
      else if(d.kind==='chev') chevrons(pr.x,pr.y,d.s,d.dir);
      else if(d.kind==='box') itemBox(pr.x,pr.y,d.s,t);
      else if(d.kind==='chiliPick'){ chili(pr.x,pr.y-26*d.s,d.s,0.4);
        ell(pr.x,pr.y,30*d.s,8*d.s,'rgba(255,210,63,.55)'); }
    }else{
      const r=item.rival, dz=item.dz, pr=proj(dz,r.x,curve,px);
      const w=Math.max(38,298*Math.pow(pr.p,0.92));
      kart(pr.x,pr.y+8,w,r.type,{t,phase:r.wob,tilt:curve*0.05,speedF:1,
        name:r.name, plate:(RACER_IDENTITY[r.name]||{}).plate, boost:!!r.boost, braking:!!r.braking});
      if(dz<-99){const nw=Math.max(44,w*0.30);rr(pr.x-nw/2,pr.y-w*0.98-17,nw,23,11);
        const rid=RACER_IDENTITY[r.name]||RACER_IDENTITY.EMBER;
        ctx.fillStyle=rid.wing;ctx.fill();ctx.strokeStyle='#fff6d6';ctx.lineWidth=2;ctx.stroke();
        txt(r.name,pr.x,pr.y-w*0.98,Math.max(12,w*0.058),rid.ink,'center',900);}
    }
  }
  drawBrakeTape(curve,dist,px,o.toBoard);
  if(o.pickups){
    const vis=S.pickups.filter(p=>!p.taken && p.dist>dist-4 && p.dist<dist+170)
      .sort((a,b)=>b.dist-a.dist);
    for(const p of vis){
      const pr=proj(p.dist-dist,p.x,curve,px);
      if(p.kind==='box') itemBox(pr.x,pr.y,Math.max(0.16,pr.p*1.15),t);
      else { chili(pr.x,pr.y-30*pr.p,Math.max(0.14,pr.p*0.85),0.4);
             ell(pr.x,pr.y,34*pr.p,9*pr.p,'rgba(255,210,63,.55)'); }
    }
  }
  if(o.extra) o.extra();
  // hero
  if(!o.noHero){
    const hx=o.heroX!==undefined?o.heroX:640+px*120;
    const hy=o.heroY!==undefined?o.heroY:HUD_Y-2;
    kart(hx,hy,o.heroW||300,0,{t,phase:0,tilt:o.heroTilt||0,speedF:1.15,
      name:'EMBER',plate:'7',boost:S.player.boostT>0||o.heroBoost,suit:'#a31a0d',
      braking:o.heroBraking!==undefined?o.heroBraking:S.player.braking});
  }
  if(o.speedLines) speedLines(t,o.speedLines);
  // foreground chili plants fill the corners
  chiliPlant(-86,HUD_Y+16,0.74,false,t);
  chiliPlant(1366,HUD_Y+16,0.74,true,t+2);
  if(o.confetti) confettiDraw(t);
}
