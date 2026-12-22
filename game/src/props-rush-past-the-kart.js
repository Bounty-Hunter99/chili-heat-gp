// props-rush-past-the-kart.js
function drawProps(curve,dist,playerX,t,skipNear){
  // fence + plants + signs along both sides, far -> near
  const items=[];
  for(let k=0;k<16;k++){
    const base=Math.floor(dist/26)*26 + k*26;
    const dz=base-dist;
    if(dz<-6||dz>300) continue;
    items.push({dz,side:-1,k:Math.floor(base/26)});
    items.push({dz:dz+13,side:1,k:Math.floor(base/26)+500});
  }
  items.sort((a,b)=>b.dz-a.dz);
  for(const it of items){
    if(skipNear && it.dz<16) continue;
    const pr=proj(it.dz,it.side*1.32,curve,playerX);
    if(pr.x<-160||pr.x>W+160) continue;
    const s=pr.p*1.55;
    // fence post + rail stub
    ctx.fillStyle='#8a5a2b';
    ctx.fillRect(pr.x-3*s,pr.y-52*s,7*s,52*s);
    ctx.fillRect(pr.x-(it.side>0?46:0)*s,pr.y-46*s,46*s,7*s);
    ctx.fillRect(pr.x-(it.side>0?46:0)*s,pr.y-28*s,46*s,7*s);
    if(it.k%3===0) chiliPlant(pr.x+it.side*36*s,pr.y,Math.max(0.14,s*0.92),it.side>0,t+it.k);
    else if(it.k%3===1){ chili(pr.x+it.side*26*s,pr.y-34*s,Math.max(0.1,s*0.55),it.side*0.4);
      chili(pr.x+it.side*52*s,pr.y-20*s,Math.max(0.08,s*0.4),-it.side*0.5,'#ff7a1a','#9a3d05'); }
    // tire stack / crate pile / distance board alternating, clear of the road
    if(it.k%5===2){
      for(let ti=0;ti<3;ti++){
        ell(pr.x+it.side*64*s,pr.y-12*s-ti*21*s,25*s,12*s,ti%2?'#fff6d6':'#e8321e','#17301f',2.5*s);
        ell(pr.x+it.side*64*s,pr.y-15*s-ti*21*s,12*s,5.5*s,'#262b31');
      }
    }else if(it.k%5===4){
      for(const [ox,oy] of [[58,0],[98,0],[78,-34]]){
        rr(pr.x+it.side*ox*s-19*s,pr.y-36*s+oy*s,38*s,36*s,3*s);
        ctx.fillStyle='#b5762f'; ctx.fill(); ctx.strokeStyle='#6e4212'; ctx.lineWidth=3*s; ctx.stroke();
        chili(pr.x+it.side*ox*s,pr.y-18*s+oy*s,Math.max(0.06,s*0.26),0.4);
      }
    }
    // second crop row further out so the fields are never empty
    const pr2=proj(it.dz+9,it.side*1.95,curve,playerX);
    if(pr2.x>-140&&pr2.x<W+140)
      chiliPlant(pr2.x,pr2.y,Math.max(0.1,pr2.p*1.05),it.side>0,t+it.k*2);
  }
}
