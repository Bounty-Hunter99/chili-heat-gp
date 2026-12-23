// the karts are built in three dimensions
/* v25: wok said v20 composition was already good, just change it to 3D.
   Same scenes, same HUD, same locked numbers (33x2=66, PIP 12x2=24,
   125+66=191, 1536 races, spoiler EMBER 7 / PIP 2 / MAIZ 3) — but the
   world is now real low-poly 3D geometry: shaded boxes, wedges,
   cylinders, faceted spheres and cones, projected through a camera
   and painter-sorted. No library, no CDN. */
const _drawPaddock2D = drawPaddock2D;
const _drawResult2D = drawResultMap2D;

/* ---------- tiny 3D engine ---------- */
let CAM = {x:0,y:3.2,z:-10,yaw:0,pitch:0.16,f:840,cx:640,cy:318};
let FACES = [], LABELS = [];
function setCam(c){ CAM = Object.assign({x:0,y:3.2,z:-10,yaw:0,pitch:0.16,f:840,cx:640,cy:318}, c); FACES=[]; LABELS=[]; }
function camPt(p){
  let x=p[0]-CAM.x, y=p[1]-CAM.y, z=p[2]-CAM.z;
  const cy=Math.cos(CAM.yaw), sy=Math.sin(CAM.yaw);
  let x1=x*cy-z*sy, z1=x*sy+z*cy;
  const cp=Math.cos(CAM.pitch), sp=Math.sin(CAM.pitch);
  let y2=y*cp+z1*sp, z2=-y*sp+z1*cp;
  return [x1,y2,z2];
}
function proj3(p){
  const c=camPt(p); if(c[2]<0.4) return null;
  return [CAM.cx + c[0]*CAM.f/c[2], CAM.cy - c[1]*CAM.f/c[2], c[2]];
}
function shade(hex,k){
  const n=parseInt(hex.slice(1),16);
  const r=Math.min(255,((n>>16)&255)*k), g=Math.min(255,((n>>8)&255)*k), b=Math.min(255,(n&255)*k);
  return `rgb(${r|0},${g|0},${b|0})`;
}
function face(pts,color,alpha){
  const cs=pts.map(camPt); if(cs.some(c=>c[2]<0.4)) return;
  // flat shading from face normal vs sun direction
  const a=pts[0],b=pts[1],c=pts[2];
  const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
  let nx=u[1]*v[2]-u[2]*v[1], ny=u[2]*v[0]-u[0]*v[2], nz=u[0]*v[1]-u[1]*v[0];
  const L=Math.hypot(nx,ny,nz)||1; nx/=L;ny/=L;nz/=L;
  const diff=Math.abs(nx*-0.45+ny*0.85+nz*-0.35);
  const k=0.58+0.55*diff;
  FACES.push({pts,cs,color:color.startsWith('#')?shade(color,k):color,alpha:alpha??1,
    z:cs.reduce((s,q)=>s+q[2],0)/cs.length});
}
function render3D(){
  FACES.sort((a,b)=>b.z-a.z);
  for(const f of FACES){
    ctx.globalAlpha=f.alpha; ctx.beginPath();
    f.cs.forEach((c,i)=>{
      const sx=CAM.cx+c[0]*CAM.f/c[2], sy2=CAM.cy-c[1]*CAM.f/c[2];
      i?ctx.lineTo(sx,sy2):ctx.moveTo(sx,sy2);
    });
    ctx.closePath(); ctx.fillStyle=f.color; ctx.fill();
    ctx.strokeStyle='rgba(20,26,18,.28)'; ctx.lineWidth=1; ctx.stroke();
  }
  ctx.globalAlpha=1;
  for(const l of LABELS){
    const p=proj3(l.pos); if(!p) continue;
    const s=l.size*840/p[2];
    if(s<7) continue;
    txt(l.text,p[0],p[1],s,l.color||'#fff6d6','center',900,l.outline||'rgba(0,0,0,.45)',Math.max(2,s/7));
  }
  FACES=[]; LABELS=[];
}
function xf(p,origin,yaw){
  const c=Math.cos(yaw||0), s=Math.sin(yaw||0);
  return [origin[0]+p[0]*c+p[2]*s, origin[1]+p[1], origin[2]-p[0]*s+p[2]*c];
}
function box3(o,yaw,cx,cy2,cz,sx,sy2,sz,color){
  const x0=cx-sx/2,x1=cx+sx/2,y0=cy2-sy2/2,y1=cy2+sy2/2,z0=cz-sz/2,z1=cz+sz/2;
  const V=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]
    .map(p=>xf(p,o,yaw));
  [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]
    .forEach(f=>face(f.map(i=>V[i]),color));
}
function wedge3(o,yaw,cx,cy2,cz,sx,sy2,sz,color){ // nose: low at front (+z)
  const x0=cx-sx/2,x1=cx+sx/2,y0=cy2-sy2/2,y1=cy2+sy2/2,z0=cz-sz/2,z1=cz+sz/2;
  const V=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y0+sy2*0.22,z1],[x0,y0+sy2*0.22,z1]]
    .map(p=>xf(p,o,yaw));
  [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]
    .forEach(f=>face(f.map(i=>V[i]),color));
}
function tube3(o,yaw,a,b,r,color,seg=8){
  const A=xf(a,o,yaw), B=xf(b,o,yaw);
  let d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]]; const L=Math.hypot(...d)||1; d=d.map(v=>v/L);
  const ref=Math.abs(d[1])>0.9?[1,0,0]:[0,1,0];
  let u=[d[1]*ref[2]-d[2]*ref[1],d[2]*ref[0]-d[0]*ref[2],d[0]*ref[1]-d[1]*ref[0]];
  const ul=Math.hypot(...u)||1; u=u.map(v=>v/ul);
  const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
  const ring=(P)=>Array.from({length:seg},(_,i)=>{
    const t=i/seg*Math.PI*2;
    return [P[0]+(u[0]*Math.cos(t)+v[0]*Math.sin(t))*r,
            P[1]+(u[1]*Math.cos(t)+v[1]*Math.sin(t))*r,
            P[2]+(u[2]*Math.cos(t)+v[2]*Math.sin(t))*r];
  });
  const ra=ring(A), rb=ring(B);
  for(let i=0;i<seg;i++){const j=(i+1)%seg; face([ra[i],ra[j],rb[j],rb[i]],color);}
  face(ra.slice().reverse(),color); face(rb,color);
}
function sphere3(o,yaw,c,r,color,syScale=1,seg=10){
  const rings=6;
  for(let i=0;i<rings;i++){
    const p0=-Math.PI/2+i/rings*Math.PI, p1=-Math.PI/2+(i+1)/rings*Math.PI;
    for(let j=0;j<seg;j++){
      const t0=j/seg*Math.PI*2, t1=(j+1)/seg*Math.PI*2;
      const P=(p,t)=>xf([c[0]+r*Math.cos(p)*Math.cos(t),c[1]+r*syScale*Math.sin(p),c[2]+r*Math.cos(p)*Math.sin(t)],o,yaw);
      face([P(p0,t0),P(p0,t1),P(p1,t1),P(p1,t0)],color);
    }
  }
}
function cone3(o,yaw,c,r,h,color,seg=9){
  const apex=xf([c[0],c[1]+h,c[2]],o,yaw);
  const base=Array.from({length:seg},(_,i)=>{
    const t=i/seg*Math.PI*2;
    return xf([c[0]+r*Math.cos(t),c[1],c[2]+r*Math.sin(t)],o,yaw);
  });
  for(let i=0;i<seg;i++) face([base[i],base[(i+1)%seg],apex],color);
}
function wheel3(o,yaw,x,y,z,r,w,hub){
  tube3(o,yaw,[x-w/2,y,z],[x+w/2,y,z],r,'#1d2126',12);
  tube3(o,yaw,[x-w/2-0.02,y,z],[x+w/2+0.02,y,z],r*0.45,hub,10);
}

/* ---------- the 3D kart ---------- */
function kart3D(origin,yaw,name,opt={}){
  const id=RACER_IDENTITY[name];
  const type=KART_TYPES[TYPE_IDENTITY.indexOf(name)]||{body:id.body||id.wing,dark:id.dark||id.wingDark,skin:'#f2b183',helm:id.helm||'#ffd23f'};
  const body=opt.body||type.body, dark=opt.dark||type.dark;
  const bob=opt.bob||0, o=[origin[0],origin[1]+bob,origin[2]];
  // ground shadow
  const sh=[[-0.95,0.02,-1.25],[0.95,0.02,-1.25],[0.85,0.02,1.35],[-0.85,0.02,1.35]].map(p=>xf(p,[origin[0],origin[1],origin[2]],yaw));
  face(sh,'#14532d',0.35);
  // chassis, nose, sidepods, engine
  box3(o,yaw,0,0.34,0,1.0,0.16,2.3,dark);
  wedge3(o,yaw,0,0.46,0.95,0.82,0.38,0.95,body);
  box3(o,yaw,-0.55,0.48,-0.15,0.3,0.38,1.1,body);
  box3(o,yaw, 0.55,0.48,-0.15,0.3,0.38,1.1,body);
  box3(o,yaw,0,0.58,-0.95,0.8,0.48,0.46,dark);            // engine
  box3(o,yaw,0,0.82,-0.52,0.66,0.78,0.16,'#23282e');      // seat back
  // front wing + nose stripe
  box3(o,yaw,0,0.24,1.48,1.5,0.09,0.34,dark);
  box3(o,yaw,0,0.62,1.02,0.3,0.1,0.8,'#fff6d6');
  // wheels (rear bigger, spoiler side nearest camera in chase view)
  wheel3(o,yaw,-0.82,0.42,-0.78,0.42,0.4,'#c8d2da');
  wheel3(o,yaw, 0.82,0.42,-0.78,0.42,0.4,'#c8d2da');
  wheel3(o,yaw,-0.7,0.3,0.88,0.3,0.26,'#c8d2da');
  wheel3(o,yaw, 0.7,0.3,0.88,0.3,0.26,'#c8d2da');
  // axles + exhausts
  tube3(o,yaw,[-0.82,0.42,-0.78],[0.82,0.42,-0.78],0.05,'#6e7a84');
  tube3(o,yaw,[-0.28,0.55,-1.18],[-0.34,0.62,-1.5],0.07,'#9aa7b1');
  tube3(o,yaw,[ 0.28,0.55,-1.18],[ 0.34,0.62,-1.5],0.07,'#9aa7b1');
  if(opt.boost){ // exhaust flame chain, not floating balls
    for(const ex of [-0.34,0.34]) for(let i=0;i<3;i++)
      tube3(o,yaw,[ex,0.62,-1.52-i*0.2],[ex,0.64,-1.72-i*0.2],0.075-i*0.02,['#ffd23f','#ff8a1e','#e8321e'][i],8);
  }
  // rear detail readable from chase camera: engine vents, bumper, brake glow
  for(let i=0;i<3;i++) box3(o,yaw,0,0.78-i*0.16,-1.22,0.66,0.07,0.06,'#14171b');
  tube3(o,yaw,[-0.85,0.34,-1.28],[0.85,0.34,-1.28],0.06,'#303842',8);
  tube3(o,yaw,[-0.85,0.34,-1.28],[-0.85,0.34,-0.8],0.05,'#303842',8);
  tube3(o,yaw,[ 0.85,0.34,-1.28],[ 0.85,0.34,-0.8],0.05,'#303842',8);
  box3(o,yaw,-0.62,0.66,0.28,0.36,0.2,0.5,'#14171b');   // sidepod intakes
  box3(o,yaw, 0.62,0.66,0.28,0.36,0.2,0.5,'#14171b');
  for(const sx of [-0.82,0.82]){ // hub cap + lug nuts only, tyre stays black
    tube3(o,yaw,[sx-0.21,0.42,-0.78],[sx+0.21,0.42,-0.78],0.16,'#8a97a3',12);
    tube3(o,yaw,[sx-0.22,0.42,-0.78],[sx+0.22,0.42,-0.78],0.07,'#303842',8);
  }
  if(opt.driver===false){
    // Paddock refit: seat is visibly EMPTY. No torso, arms or helmet in kart.
    box3(o,yaw,0,0.58,-0.28,0.72,0.16,0.72,'#151a20');       // seat cushion
    box3(o,yaw,-0.42,0.78,-0.38,0.16,0.62,0.62,'#23282e');   // side bolsters
    box3(o,yaw, 0.42,0.78,-0.38,0.16,0.62,0.62,'#23282e');
    box3(o,yaw,0,1.08,-0.55,0.62,0.22,0.12,'#303842');       // headrest pad
    tube3(o,yaw,[-0.28,1.02,-0.46],[0.18,0.62,-0.05],0.055,'#e8321e',6); // loose harness
    tube3(o,yaw,[ 0.28,1.02,-0.46],[-0.18,0.62,-0.05],0.055,'#e8321e',6);
    box3(o,yaw,0,0.64,-0.03,0.2,0.1,0.14,'#c8d2da');         // harness buckle
    // exposed steering column + proper wheel ring, pedals and fuel tank
    tube3(o,yaw,[0,0.48,0.72],[0,0.88,0.36],0.045,'#9aa7b1',8);
    for(let i=0;i<12;i++){
      const a=i/12*Math.PI*2,b=(i+1)/12*Math.PI*2;
      tube3(o,yaw,[Math.cos(a)*0.3,0.9+Math.sin(a)*0.3,0.34],
                  [Math.cos(b)*0.3,0.9+Math.sin(b)*0.3,0.34],0.035,'#151a20',6);
    }
    tube3(o,yaw,[-0.3,0.9,0.34],[0.3,0.9,0.34],0.03,'#6e7a84',6);
    box3(o,yaw,-0.18,0.42,0.78,0.2,0.28,0.06,'#9aa7b1');
    box3(o,yaw, 0.18,0.42,0.78,0.2,0.28,0.06,'#c8d2da');
    tube3(o,yaw,[0,0.62,0.08],[0,0.86,0.08],0.2,'#f5b921',12); // fuel tank
    box3(o,yaw,0,0.9,0.08,0.24,0.08,0.24,'#23282e');
  }else{
    // driver: torso, arms to wheel, helmet sphere + visor
    sphere3(o,yaw,[0,0.9,-0.28],0.34,body,1.15);
    sphere3(o,yaw,[-0.38,1.08,-0.24],0.19,body,1,9);        // shoulders
    sphere3(o,yaw,[ 0.38,1.08,-0.24],0.19,body,1,9);
    box3(o,yaw,0,0.98,-0.62,0.2,0.55,0.1,'#fff6d6');        // suit back stripe
    box3(o,yaw,0,0.72,-0.6,0.62,0.12,0.1,'#17301f');        // belt
    tube3(o,yaw,[-0.36,1.02,-0.2],[-0.24,0.86,0.32],0.12,body);
    tube3(o,yaw,[ 0.36,1.02,-0.2],[ 0.24,0.86,0.32],0.12,body);
    sphere3(o,yaw,[-0.24,0.87,0.34],0.11,'#23282e',1,8);    // gloves on wheel
    sphere3(o,yaw,[ 0.24,0.87,0.34],0.11,'#23282e',1,8);
    tube3(o,yaw,[-0.3,0.88,0.38],[0.3,0.88,0.38],0.045,'#23282e'); // steering bar
    sphere3(o,yaw,[0,1.36,-0.3],0.26,type.helm,1.05,14);
    box3(o,yaw,0,1.44,-0.02,0.44,0.16,0.2,'#17301f');       // visor
    box3(o,yaw,0,1.60,-0.32,0.13,0.05,0.4,body);              // helmet stripe, flush
    box3(o,yaw,0,1.34,-0.58,0.34,0.14,0.08,'#23282e');      // rear helmet vent
    sphere3(o,yaw,[-0.16,1.58,-0.5],0.07,'#fff6d6',1,7);    // helmet shine
  }
  // workshop-readable detail: stripes, number plates, chain, brake, radiator
  box3(o,yaw,-0.8,0.62,-0.15,0.04,0.12,1.02,'#fff6d6');
  box3(o,yaw, 0.8,0.62,-0.15,0.04,0.12,1.02,'#fff6d6');
  box3(o,yaw,-0.81,0.48,-0.15,0.035,0.34,0.46,'#fff6d6');
  box3(o,yaw, 0.81,0.48,-0.15,0.035,0.34,0.46,'#fff6d6');
  tube3(o,yaw,[0.48,0.58,-0.72],[0.48,0.38,-0.98],0.035,'#c8d2da',6); // chain run
  tube3(o,yaw,[0.42,0.36,-0.78],[0.58,0.36,-0.78],0.2,'#9aa7b1',14); // brake disc
  box3(o,yaw,-0.52,0.72,-0.72,0.12,0.42,0.42,'#303842');              // radiator
  for(const sx of [-0.83,0.83]) for(const rz of [-0.58,-0.15,0.28])
    sphere3(o,yaw,[sx,0.68,rz],0.035,'#23282e',1,6);
  if(opt.label!==false){
    LABELS.push({pos:xf([-0.86,0.5,-0.15],o,yaw),text:id.plate,size:0.2,color:'#17301f'});
    LABELS.push({pos:xf([ 0.86,0.5,-0.15],o,yaw),text:id.plate,size:0.2,color:'#17301f'});
  }
  // rear spoiler: wing + endplates + supports, name locked to result
  tube3(o,yaw,[-0.3,0.8,-0.95],[-0.3,1.12,-1.12],0.05,'#23282e');
  tube3(o,yaw,[ 0.3,0.8,-0.95],[ 0.3,1.12,-1.12],0.05,'#23282e');
  box3(o,yaw,0,1.24,-1.14,1.5,0.07,0.4,id.wing);
  box3(o,yaw,-0.78,1.14,-1.14,0.08,0.34,0.48,id.wingDark);
  box3(o,yaw, 0.78,1.14,-1.14,0.08,0.34,0.48,id.wingDark);
  if(opt.label!==false){
    LABELS.push({pos:xf([0,1.26,-1.38],o,yaw),text:name,size:0.2,color:id.ink});
    LABELS.push({pos:xf([-0.84,1.14,-1.14],o,yaw),text:id.plate,size:0.17,color:'#fff6d6'});
    LABELS.push({pos:xf([0.84,1.14,-1.14],o,yaw),text:id.plate,size:0.17,color:'#fff6d6'});
  }
}

/* ---------- 3D world: track, fields, hills, trees ---------- */
function sky3D(dusk){
  const g=ctx.createLinearGradient(0,0,0,HUD_Y);
  if(dusk){ g.addColorStop(0,'#2b2a5e');g.addColorStop(0.45,'#b84a6e');g.addColorStop(0.75,'#ff9a4d');g.addColorStop(1,'#ffd98a'); }
  else{ g.addColorStop(0,'#7fd4e8');g.addColorStop(0.5,'#cdeeb8');g.addColorStop(0.8,'#ffe9a8');g.addColorStop(1,'#fff3c4'); }
  ctx.fillStyle=g; ctx.fillRect(0,0,W,HUD_Y);
  ell(640,dusk?300:292,62,62,'rgba(255,243,176,.55)');
  ell(640,dusk?300:292,44,44,'#fff3b0');
  ctx.fillStyle='rgba(255,255,255,.92)';
  for(const [cx,cy2,s] of [[240,86,1],[1030,74,1.2],[820,120,0.7]]){
    ell(cx,cy2,58*s,17*s,'rgba(255,255,255,.92)'); ell(cx-34*s,cy2+6*s,36*s,13*s,'rgba(255,255,255,.92)');
    ell(cx+38*s,cy2+6*s,40*s,14*s,'rgba(255,255,255,.92)');
    ell(cx+6*s,cy2+11*s,46*s,10*s,'rgba(180,205,225,.55)');
  }
  ctx.strokeStyle='rgba(23,48,31,.75)';ctx.lineWidth=3;ctx.lineCap='round';
  for(const [bx,by] of [[430,92],[478,78],[902,96],[950,82]]){
    ctx.beginPath();ctx.arc(bx-11,by,11,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
    ctx.beginPath();ctx.arc(bx+11,by,11,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
  }
}
function track3D(bend=0){
  const cx=z=>bend*Math.pow(Math.max(0,z),1.55)*0.012;
  // grass: subtle mowed bands, close tones (no harsh stripes)
  for(let z=-8;z<110;z+=1){
    const c=Math.floor(z/4)%2===0?'#54ac2e':'#51a52c';
    face([[cx(z)-70,-0.01,z],[cx(z)+70,-0.01,z],[cx(z+1)+70,-0.01,z+1],[cx(z+1)-70,-0.01,z+1]],c);
  }
  // asphalt: ONE continuous ribbon in fine segments so near-camera
  // segments never drop out and leave grass gaps / slab look
  for(let z=-8;z<110;z+=1){
    const a=cx(z),b=cx(z+1),w=4.3;
    face([[a-w,0.02,z],[a+w,0.02,z],[b+w,0.02,z+1],[b-w,0.02,z+1]],
      Math.floor(z/6)%2===0?'#3b444f':'#3e4753');
    // gravel runoff shoulders
    face([[a-w-0.85,0.015,z],[a-w-0.32,0.015,z],[b-w-0.32,0.015,z+1],[b-w-0.85,0.015,z+1]],'#9c7a4a');
    face([[a+w+0.32,0.015,z],[a+w+0.85,0.015,z],[b+w+0.85,0.015,z+1],[b+w+0.32,0.015,z+1]],'#9c7a4a');
    // kerbs attached to asphalt edge, 2 m red/white blocks
    const kc=Math.abs(Math.floor(z/2))%2===0?'#d92c1c':'#f3ead8';
    face([[a-w-0.32,0.03,z],[a-w,0.03,z],[b-w,0.03,z+1],[b-w-0.32,0.03,z+1]],kc);
    face([[a+w,0.03,z],[a+w+0.32,0.03,z],[b+w+0.32,0.03,z+1],[b+w,0.03,z+1]],kc);
    // solid white edge lines just inside the kerbs
    face([[a-w+0.08,0.035,z],[a-w+0.24,0.035,z],[b-w+0.24,0.035,z+1],[b-w+0.08,0.035,z+1]],'#e8e2d2');
    face([[a+w-0.24,0.035,z],[a+w-0.08,0.035,z],[b+w-0.08,0.035,z+1],[b+w-0.24,0.035,z+1]],'#e8e2d2');
    // centre dashes, 2 m on / 2 m off
    if(z>2&&Math.abs(Math.floor(z/2))%2===0)
      face([[a-0.09,0.04,z+0.15],[a+0.09,0.04,z+0.15],[b+0.09,0.04,z+0.85],[b-0.09,0.04,z+0.85]],'#e8e2d2');
    if(z>0&&Math.abs(Math.floor(z/2))%2===0) for(const lx of [-2.15,2.15])
      face([[a+lx-0.07,0.04,z+0.2],[a+lx+0.07,0.04,z+0.2],[b+lx+0.07,0.04,z+0.8],[b+lx-0.07,0.04,z+0.8]],'rgba(232,226,210,.75)');
    if(z%9===4) face([[a-3.4,0.032,z],[a-1.2,0.032,z+0.4],[b-1.4,0.032,z+1.6],[b-3.2,0.032,z+1.2]],'#313943',0.55);
    if(z%11===7) face([[a+1.4,0.032,z],[a+3.5,0.032,z+0.3],[b+3.3,0.032,z+1.5],[b+1.6,0.032,z+1.1]],'#454f5a',0.5);
    // rubbered racing line, translucent so asphalt texture shows through
    const rl=Math.sin(z*0.14)*1.5;
    face([[a+rl-0.5,0.033,z],[a+rl+0.5,0.033,z],[b+rl+0.5,0.033,z+1],[b+rl-0.5,0.033,z+1]],'#232a32',0.32);
  }
  // sponsor boards + fence posts along both shoulders
  for(let i=0;i<8;i++){
    const z=24+i*8, a=cx(z);
    for(const side of [-1,1]){
      const bx=a+side*7.4, col=['#e8321e','#17301f','#ffd23f','#3ec6e0'][(i+(side>0?2:0))%4];
      box3([bx,0,z],side*0.18,0,0.62,0,2.7,0.9,0.16,col);
      box3([bx,0,z],side*0.18,0,1.12,0,2.8,0.12,0.2,'#fff6d6');
      if(z<40) LABELS.push({pos:[bx,0.65,z-0.14],text:i%2?'HEAT +66':'CHILI GP',size:0.44,
        color:col==='#ffd23f'?'#17301f':'#fff6d6',outline:'rgba(0,0,0,.25)'});
    }
  }
  // village + church tower on the horizon, both sides
  for(const [hx,hz,hc] of [[-22,64,'#fff3d6'],[-17,70,'#ffd9a8'],[20,66,'#fff3d6'],[26,72,'#f7c9a0'],[-28,76,'#f7c9a0'],[15,78,'#ffd9a8']]){
    box3([hx,0,hz],0,0,1.5,0,4.2,3,3.6,hc);
    cone3([hx,0,hz],0,[0,3,0],3.1,2.2,'#a31a0d',4);
    box3([hx,0,hz],0,0,1.3,-1.85,0.9,1.6,0.1,'#54371e');
    box3([hx,0,hz],0,-1.2,2.1,-1.85,0.8,0.8,0.1,'#ffe9a8');
    box3([hx,0,hz],0, 1.2,2.1,-1.85,0.8,0.8,0.1,'#ffe9a8');
  }
  box3([-13,0,82],0,0,4.5,0,3,9,3,'#e8dcc0');
  cone3([-13,0,82],0,[0,9,0],2.6,4.5,'#35751c',4);
  sphere3([-13,14,82],0,[0,0,0],0.5,'#ffd23f',1,8);
  // hills + trees + chili plants
  for(const [hx,hz,r,h,c] of [[-34,86,26,10,'#3e8f35'],[30,92,30,12,'#35751c'],[-8,104,36,13,'#2f6b2a'],[52,78,20,8,'#3e8f35'],[-56,74,22,8,'#35751c']])
    sphere3([hx,0,hz],0,[0,0,0],r,c,h/r,12);
  for(let i=0;i<26;i++){
    const side=i%2?1:-1, z=4+i*4.1, x=cx(z)+side*(8.5+(i*37)%7);
    tube3([x,0,z],0,[0,0,0],[0,1.3,0],0.16,'#7a4a21',6);
    tube3([x,0,z],0,[0,0.9,0],[side*0.55,1.6,0],0.08,'#7a4a21',5);
    if(i%3===0){ // pine: stacked cones
      cone3([x,0,z],0,[0,0.8,0],1.15,1.7,'#1e5c2a',9);
      cone3([x,0,z],0,[0,1.9,0],0.9,1.6,'#2f7d32',9);
      cone3([x,0,z],0,[0,3.0,0],0.6,1.4,'#3e9c3a',9);
    }else{ // round tree: clustered canopy
      sphere3([x,2.6,z],0,[0,0,0],1.0,i%3?'#3e9c3a':'#58b531',1,10);
      sphere3([x-0.7,2.1,z+0.3],0,[0,0,0],0.68,'#2f7d32',1,9);
      sphere3([x+0.7,2.2,z-0.2],0,[0,0,0],0.72,'#6abe30',1,9);
      sphere3([x,3.3,z],0,[0,0,0],0.62,'#7ed957',1,9);
      for(let f=0;f<4;f++) sphere3([x-0.7+f*0.45,2.0+(f%2)*0.7,z-0.85],0,[0,0,0],0.13,'#e8321e',1.4,6);
    }
    // grass tufts + flowers near the shoulder
    cone3([cx(z)+side*5.6,0,z+1.4],0,[0,0,0],0.34,0.62,'#2f7d32',6);
    cone3([cx(z)+side*6.1,0,z-0.8],0,[0,0,0],0.26,0.5,'#58b531',6);
    sphere3([cx(z)+side*5.9,0.34,z+0.4],0,[0,0,0],0.12,i%2?'#ffd23f':'#fff6d6',1,6);
    if(i%2===0){ // chili bush: green mound, hanging red chilis
      sphere3([x+side*1.7,0.5,z+1.2],0,[0,0,0],0.55,'#2f7d32',0.9,9);
      for(let cix=0;cix<4;cix++)
        cone3([x+side*1.7-0.4+cix*0.27,0,z+0.75],0,[0,0.85,0],0.11,0.5,'#e8321e',6);
    }
  }
  return cx;
}
function sign3D(x,z,big,small,bg='#ffd23f',ink='#17301f'){
  tube3([x,0,z],0,[-0.7,0,0],[-0.7,2.5,0],0.07,'#54371e',6);
  tube3([x,0,z],0,[0.7,0,0],[0.7,2.5,0],0.07,'#54371e',6);
  box3([x,0,z],0,0,2.85,0.05,2.15,1.15,0.1,'#17301f');
  box3([x,0,z],0,0,2.85,0,1.98,0.98,0.14,bg);
  tube3([x,0,z],0,[-0.7,1.1,0],[0.7,1.1,0],0.05,'#54371e',6);
  LABELS.push({pos:[x,3.05,z-0.12],text:big,size:0.46,color:ink,outline:'rgba(255,246,214,.0)'});
  if(small) LABELS.push({pos:[x,2.62,z-0.12],text:small,size:0.25,color:ink,outline:'rgba(255,246,214,.0)'});
}
function heatRibbon(from,to,t){
  // v30: verb as a thick particle stream (WAKEHARBOR class), not a thin line.
  // Two braided streams of glowing heat motes run from EMBER's tyres to the
  // +66 gate, growing toward the exit so the harvest reads at thumbnail size.
  let prev=null;
  for(let i=0;i<=26;i++){
    const k=i/26, x=from[0]+(to[0]-from[0])*k+Math.sin(k*9+t*6)*0.2*(1-k);
    const y=0.35+Math.sin(k*Math.PI)*0.7, z=from[2]+(to[2]-from[2])*k;
    if(prev) tube3([0,0,0],0,prev,[x,y,z],0.09+0.06*Math.sin(k*Math.PI),'#ff8a1e',7);
    prev=[x,y,z];
    for(const off of [-0.34,0.34]){
      const px2=x+off*(1-k*0.55), py=y+Math.sin(k*14+t*8+off*9)*0.14;
      sphere3([px2,py,z],0,[0,0,0],0.055+0.075*k,['#ffd23f','#ff8a1e','#e8321e'][i%3],1,7);
    }
    if(i%3===0) sphere3([x,y+0.22,z],0,[0,0,0],0.04+0.05*k,'#fff3b0',1,6);
  }
}
function harvestGate(x,z){
  for(let i=0;i<14;i++){
    const a0=Math.PI*i/14,a1=Math.PI*(i+1)/14;
    tube3([x,0,z],0,[Math.cos(a0)*4.6,Math.sin(a0)*3.6,0],[Math.cos(a1)*4.6,Math.sin(a1)*3.6,0],0.09,'#35751c',6);
    if(i%2===0) sphere3([x+Math.cos(a0)*4.6,Math.sin(a0)*3.6+0.28,z],0,[0,0,0],0.3,'#58b531',0.55,7);
  }
  for(let i=0;i<=14;i++){
    const a=Math.PI*i/14;
    sphere3([x+Math.cos(a)*4.6,Math.sin(a)*3.6,z],0,[0,0,0],0.21,i%2?'#e8321e':'#ff6b4a',1.35,8);
  }
  tube3([x-4.6,0,z],0,[0,0,0],[0,0.8,0],0.18,'#35751c',7);
  tube3([x+4.6,0,z],0,[0,0,0],[0,0.8,0],0.18,'#35751c',7);
}

/* ---------- scenes: v20 composition, 3D render ---------- */
function drawCover(){
  // v30 recompose after round 3 #874 win 52,8473%: v28 cover was a straight
  // road, centred boxy hero, noon flat green, verb invisible. Now: dusk,
  // diagonal bend, hero drifting 3/4 offset left, particle heat stream to
  // the gate, standings locked to the bottom gaps (PIP -0.1, MAIZ +0.2).
  sky3D(true);
  setCam({x:-2.4,y:2.9,z:-8.6,yaw:0.20,pitch:0.15,f:920,cy:332});
  const cx=track3D(-1.9);
  harvestGate(cx(18),18);
  sign3D(cx(22)-6.4,22,'+66','KM/H HARVEST');
  sign3D(-7.4,6,'33 M','BRAKED HERE');
  sign3D(cx(13)+7.0,13,'12 M','PIP BRAKED','#7b3fa0','#fff6d6');
  // grandstand + crowd foreground right, depth the noon cover lacked
  box3([12.5,0,16],-0.25,0,1.7,0,10,3.4,4,'#17301f');
  box3([12.5,0,16],-0.25,0,3.8,0,11,0.5,5,'#7d1408');
  for(let r=0;r<3;r++)for(let i=0;i<16;i++)
    sphere3([8.6+i*0.52,1.2+r*0.85,13.9],0,[0,0,0],0.18,['#ffd23f','#fff6d6','#ff8a5c','#7dd3fc'][(i+r*2)%4],1,6);
  kart3D([cx(8.5)+0.7,0,8.5],0.16,'PIP',{bob:Math.sin(S.t*9)*0.02});
  kart3D([cx(12)-2.2,0,12],0.02,'SOL',{bob:Math.cos(S.t*8)*0.02});
  kart3D([-1.55,0,0],0.62,'EMBER',{});
  // skid marks curving with the drift + brake smoke: cost visible
  for(const sx of [-1.85,-0.45])
    face([[sx-0.16,0.045,-7],[sx+0.16,0.045,-7],[sx+0.55,0.045,-0.6],[sx+0.23,0.045,-0.6]],'#14171b',0.75);
  // glowing chili item waiting at the exit
  sphere3([cx(12)+3.4,1.2,12],0,[0,0,0],0.46,'#e8321e',1.5,10);
  cone3([cx(12)+3.4,0,12],0,[0,1.62,0],0.32,0.55,'#35751c',7);
  heatRibbon([-0.5,0.35,2.0],[cx(18),0.45,17.4],S.t);
  render3D();
  // standings, right edge, gaps lock to bottom HUD
  rr(1024,64,240,118,12); ctx.fillStyle='rgba(23,48,31,.92)'; ctx.fill();
  ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3; ctx.stroke();
  txt('STANDINGS · LAP 3/3',1144,88,15,'#ffd23f','center',900);
  [['P1  PIP','-0.10','#b388ff'],['P2  SOL','-0.05','#7dd3fc'],
   ['P3  YOU · EMBER','0.00','#ff8a5c'],['P4  MAIZ','+0.20','#ffd23f']]
   .forEach((row,i)=>{
     txt(row[0],1038,114+i*20,15,row[2],'left',900);
     txt(row[1],1250,114+i*20,15,'#fff6d6','right',900);
   });
  for(const [sx,sy2,sr] of [[420,552,34],[462,566,44],[650,540,30],[612,556,40]])
    ell(sx,sy2,sr,sr*0.42,'rgba(226,235,240,.42)');
  ctx.strokeStyle='rgba(255,246,214,.5)';ctx.lineCap='round';
  for(const [lx,ly,len] of [[210,470,120],[150,520,150],[1070,470,120],[1130,520,150],[300,420,80],[980,420,80]]){
    ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx+(lx<640?-len:len),ly);ctx.stroke();
  }
  topStrip();
  bottomHUD({pos:'3RD',posW:104,posSub:'/12',lap:'LAP 3/3',lapSub:'0.8 KM TO GO',
    leftFoot:'WINNER TAKES THE HARVEST',
    mid1:'BRAKED 33 M EARLY · LATE = NO HARVEST',
    mid2:'33 M EARLY x 2 = +66 KM/H',
    mid3:'PIP BRAKED 12 M: 1ST NOW, ONLY +24',
    gapA:'PIP 0.1 S',gapB:'MAIZ 0.2 S',gapAVal:0.1,gapBVal:0.2,lapNum:3,
    rpm:0.78,charge:1,itemLabel:'+66 ARMED',gear:4,speed:125});
}
function drawGrid(){
  sky3D(true);
  setCam({x:-1.6,y:3.6,z:-11.5,yaw:0.10,pitch:0.17,f:840,cy:326});
  track3D(0.12);
  // grandstands with crowd
  for(const side of [-1,1]){
    box3([side*13,0,26],0,0,1.6,0,11,3.2,4,'#17301f');
    box3([side*13,0,26],0,0,3.6,0,12,0.5,5,'#7d1408');
    for(let r=0;r<3;r++)for(let i=0;i<18;i++)
      sphere3([side*13-4.6+i*0.54,1.1+r*0.8,23.8],0,[0,0,0],0.17,['#ffd23f','#fff6d6','#ff8a5c','#7dd3fc'][(i+r*2)%4],1,6);
    LABELS.push({pos:[side*13,4.35,23.4],text:side<0?'1 SOFT HEAT +6%':'2 HARD SMOKE -2%',size:0.62,color:'#fff6d6'});
  }
  const rows=[['EMBER','SOL'],['PIP','MAIZ'],['LIMA','ZANA'],['CEBO','TOMA'],['VERDE','ROJA'],['AJO','LUNA']];
  // grid slots painted on asphalt
  rows.forEach((row,ri)=>{
    for(const lane of [-1.75,1.75]){
      const z=ri*6.2;
      face([[lane-1.15,0.05,z-1.7],[lane+1.15,0.05,z-1.7],[lane+1.15,0.05,z+1.9],[lane-1.15,0.05,z+1.9]],'#fff6d6',0.16);
      if(ri===0) LABELS.push({pos:[lane+(lane<0?-1.35:1.35),0.22,z-1.3],
        text:String(12-ri*2-(lane>0?1:0)),size:0.36,color:'#fff6d6'});
    }
  });
  // checker start line ahead of pole row
  for(let i=0;i<10;i++)for(let j=0;j<2;j++)
    face([[-4.3+i*0.86,0.05,34+j*0.8],[-3.44+i*0.86,0.05,34+j*0.8],
          [-3.44+i*0.86,0.05,34.8+j*0.8],[-4.3+i*0.86,0.05,34.8+j*0.8]],
         (i+j)%2?'#14171b':'#fff6d6');
  [...rows].reverse().forEach((row,ri)=>{
    const r=rows.length-1-ri;
    kart3D([-1.75,0,r*6.2],0,row[0],{label:r<3});
    kart3D([ 1.75,0,r*6.2],0,row[1],{label:r<3});
  });
  // tyre stacks foreground
  for(const side of [-1,1])for(let i=0;i<3;i++)
    tube3([side*6.4,0.24+i*0.42,-0.5],0,[0,-0.19,0],[0,0.19,0],0.48,i===1?'#e8321e':'#23282e',12);
  // idle exhaust smoke behind front row
  // floodlight poles flanking the grid
  for(const side of [-1,1]){
    tube3([side*8.6,0,14],0,[0,0,0],[0,7.4,0],0.16,'#303842',7);
    box3([side*8.6,0,14],0,0,7.6,0,1.7,0.8,0.3,'#23282e');
    for(let li=0;li<3;li++) sphere3([side*8.6-0.5+li*0.5,7.6,13.8],0,[0,0,0],0.19,'#fff3b0',1,8);
  }
  // gantry overhead with start lights, EMBER ROW beam + truss diagonals
  tube3([-6.8,0,5],0,[0,0,0],[0,6.1,0],0.22,'#23282e',8);
  tube3([ 6.8,0,5],0,[0,0,0],[0,6.1,0],0.22,'#23282e',8);
  for(let i=0;i<7;i++){
    tube3([-6.3+i*2.1,5.45,5],0,[0,0,0],[1.05,0.8,0],0.06,'#6e7a84',5);
    tube3([-5.25+i*2.1,6.25,5],0,[0,0,0],[1.05,-0.8,0],0.06,'#6e7a84',5);
  }
  for(const side of [-1,1])for(let i=0;i<4;i++)
    tube3([side*6.8,0.6+i*1.4,5],0,[0,0,0],[side*-0.9,1.4,0],0.05,'#6e7a84',5);
  box3([0,0,5],0,0,5.85,0,14.4,0.75,0.5,'#17301f');
  box3([0,0,5],0,0,4.62,0,7.0,1.55,0.45,'#14171b');
  box3([0,0,5],0,0,5.48,0,7.0,0.18,0.5,'#ffd23f');
  render3D();
  for(let i=0;i<5;i++){
    const p=proj3([-2.4+i*1.2,4.62,4.72]); if(!p) continue;
    const r=0.44*840/p[2];
    if(i<3) ell(p[0],p[1],r*1.55,r*1.55,'rgba(232,50,30,.30)');
    ell(p[0],p[1],r,r,i<3?'#ff2d1e':'#2c3138','#fff6d6',4);
    ell(p[0]-r*0.3,p[1]-r*0.35,r*0.28,r*0.28,i<3?'rgba(255,255,255,.85)':'rgba(255,255,255,.14)');
  }
  { const sp=proj3([0,3.72,4.72]); if(sp) txt('START · 3 RED · LIGHTS OUT IN 3',sp[0],sp[1],19,'#fff6d6','center',900,'rgba(0,0,0,.55)',4); }
  for(const [sx,sy2,sr] of [[452,492,26],[486,502,32],[796,492,26],[762,502,32]])
    ell(sx,sy2,sr,sr*0.42,'rgba(226,235,240,.4)');
  // crew beside the front row, holding the karts
  mechanic(336,596,0.58,'#e8321e','#f2b183',false,'wrench');
  mechanic(944,596,0.58,'#3ec6e0','#8a5a3b',true,'clip');
  topStrip('GRID START · START LAST, HARVEST FIRST','LAP 1/3');
  { const bp=proj3([0,5.85,4.7]); if(bp) txt('EMBER ROW',bp[0],bp[1]+8,24,'#ffd23f','center',900); }
  bottomHUD({pos:'12TH',posW:118,posSub:'/12',lap:'LAP 1/3',lapSub:'GRID START',
    leftFoot:'START LAST. HARVEST FIRST.',
    mid1:'PIP IS RIGHT AHEAD · FIRST BOARD IS THE RACE',
    mid2:'BRAKE 33 M EARLY x 2 = +66 KM/H',
    mid3:'ARROWS / WASD DRIVE · SPACE BRAKE / EAT CHILI',
    lapNum:1,startLights:3,rpm:0.82,panel:['LIGHTS OUT IN 3','GEAR N · BRAKE HELD · REACTION 0.18 S','TYRES 1 SOFT HEAT · 2 HARD SMOKE']});
}
function drawPaddock(){
  _drawPaddock2D();
  /* v26: wok flagged the paddock detail and said the person must not be
     riding the kart during refit. Seat is now visibly empty (harness,
     steering wheel, pedals, fuel tank exposed); helmet rests on a crate,
     crew stand beside the lift working. Workshop gets real detail:
     tool cabinet, shelves, spare wing/nose, work light, hose, toolbox,
     cones, floor markings, dawn-door scenery. Panels/HUD/numbers kept. */
  // --- dawn door scenery detail (inside the open roller door) ---
  ctx.save(); ctx.beginPath(); ctx.rect(26,106,272,406); ctx.clip();
  ell(82,176,42,13,'rgba(255,255,255,.85)'); ell(238,150,50,15,'rgba(255,255,255,.8)');
  poly([[26,392],[86,322],[150,392]],'#2f6b2a'); poly([[150,392],[224,306],[298,392]],'#35751c');
  for(let i=0;i<7;i++){ const tx=48+i*38; poly([[tx,392],[tx+11,356],[tx+22,392]],'#1e4d24'); }
  for(let i=0;i<5;i++){ const kx=104+i*28, ky=452+i*14;
    poly([[kx,ky],[kx+16,ky],[kx+12,ky+10],[kx-2,ky+10]],i%2?'#fff6d6':'#e8321e');
    poly([[224-i*8,ky],[240-i*8,ky],[244-i*8,ky+10],[228-i*8,ky+10]],i%2?'#e8321e':'#fff6d6'); }
  ctx.strokeStyle='#54371e';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(52,392);ctx.lineTo(52,318);ctx.stroke();
  ctx.beginPath();ctx.moveTo(272,392);ctx.lineTo(272,318);ctx.stroke();
  for(let i=0;i<6;i++) poly([[56+i*36,322+Math.sin(i)*5],[88+i*36,322+Math.sin(i+1)*5],[72+i*36,344]],
    ['#e8321e','#ffd23f','#58b531','#3ec6e0','#f97316','#7b3fa0'][i]);
  ctx.restore();
  ctx.strokeStyle='#14101f';ctx.lineWidth=8;ctx.strokeRect(16,96,292,426);
  // --- centre workshop stage ---
  ctx.save(); ctx.beginPath(); ctx.rect(310,330,710,HUD_Y-330); ctx.clip();
  const g=ctx.createLinearGradient(0,330,0,HUD_Y);
  g.addColorStop(0,'#3a2a52'); g.addColorStop(1,'#241a33');
  ctx.fillStyle=g; ctx.fillRect(310,330,710,HUD_Y-330);
  ctx.strokeStyle='rgba(255,246,214,.10)';ctx.lineWidth=3;
  for(let x=330;x<1020;x+=86){ctx.beginPath();ctx.moveTo(x,330);ctx.lineTo(x,522);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(310,426);ctx.lineTo(1020,426);ctx.stroke();
  // pegboard with tools, left of kart
  rr(318,338,104,96,8);ctx.fillStyle='#4a3421';ctx.fill();ctx.strokeStyle='#2b1d12';ctx.lineWidth=4;ctx.stroke();
  txt('TOOLS',370,356,13,'#ffd23f','center',900);
  for(let i=0;i<4;i++){ const tx=338+i*22;
    ctx.strokeStyle='#c8d2da';ctx.lineWidth=6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(tx,376);ctx.lineTo(tx+7,406);ctx.stroke();
    ell(tx,370,6,6,null,'#c8d2da',5); }
  for(let i=0;i<3;i++){ rr(334+i*30,412,22,14,3);
    ctx.fillStyle=['#e8321e','#ffd23f','#3ec6e0'][i];ctx.fill();ctx.strokeStyle='#17301f';ctx.lineWidth=2;ctx.stroke(); }
  // shelf with bottles + spare nose, right of kart
  ctx.fillStyle='#54371e';ctx.fillRect(848,386,118,9);ctx.fillRect(848,430,118,9);
  for(let i=0;i<4;i++){ const bx=856+i*28;
    rr(bx,354,18,32,4);ctx.fillStyle=['#3ec6e0','#58b531','#ffd23f','#f97316'][i];ctx.fill();
    ctx.strokeStyle='#17301f';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#17301f';ctx.fillRect(bx+5,346,8,9); }
  poly([[856,430],[906,398],[962,430]],'#e8321e','#7d1408',3);
  txt('SPARE NOSE',909,424,11,'#fff6d6','center',900);
  // floor: perspective tiles, painted box, oil sheen, cable
  ctx.fillStyle='#262b31'; ctx.fillRect(310,522,710,HUD_Y-522);
  ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=3;
  for(let x=310;x<=1020;x+=90){ctx.beginPath();ctx.moveTo(x,522);ctx.lineTo(x-46,HUD_Y);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(310,556);ctx.lineTo(1020,556);ctx.stroke();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=5;ctx.setLineDash([18,12]);
  ctx.strokeRect(430,530,500,54);ctx.setLineDash([]);
  ell(812,574,58,10,'rgba(62,198,224,.20)');
  ctx.strokeStyle='#14171b';ctx.lineWidth=7;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(452,588);ctx.quadraticCurveTo(560,566,668,586);ctx.stroke();
  // 3D kart on lift, EMPTY seat
  setCam({x:0,y:2.5,z:-8.4,pitch:0.12,f:1240,cx:700,cy:514});
  box3([0,0,0],0,0,0.55,0,5.9,0.28,2.5,'#e8b921');
  box3([0,0,0],0,0,0.72,0,5.9,0.08,2.5,'#303842');
  for(const lx of [-2.5,2.5]) for(const lz of [-0.9,0.9])
    box3([lx,0,lz],0,0,0.2,0,0.42,0.72,0.42,'#8a5a2b');
  tube3([-2.5,0.12,0],0,[0,0,-0.9],[0,0,0.9],0.07,'#6e7a84',6);
  tube3([ 2.5,0.12,0],0,[0,0,-0.9],[0,0,0.9],0.07,'#6e7a84',6);
  kart3D([0,0.78,0],1.30,'EMBER',{label:false,driver:false});
  // jack stands + removed rear wheel leaning on lift (refit in progress)
  cone3([-3.4,0,1.1],0,[0,0,0],0.42,0.85,'#e8321e',10);
  cone3([ 3.5,0,1.1],0,[0,0,0],0.42,0.85,'#f97316',10);
  tube3([3.15,0.62,1.25],0,[0,0,-0.16],[0,0,0.16],0.58,'#1d2126',14);
  tube3([3.15,0.62,1.25],0,[0,0,-0.2],[0,0,0.2],0.27,'#f3ead8',12);
  render3D();
  // toolbox + impact gun + cones on floor
  rr(852,548,84,36,7);ctx.fillStyle='#a31a0d';ctx.fill();ctx.strokeStyle='#5c0d05';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=5;ctx.beginPath();ctx.arc(894,548,21,Math.PI,Math.PI*2);ctx.stroke();
  txt('PIT KIT',894,572,13,'#fff6d6','center',900);
  poly([[946,582],[962,540],[978,582]],'#f97316','#7d3c05',3);
  ctx.fillStyle='#fff6d6';ctx.fillRect(954,560,16,8);
  // hanging work lamp over the empty seat
  poly([[600,330],[744,330],[820,522],[524,522]],'rgba(255,243,176,.10)');
  ctx.strokeStyle='#14171b';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(672,330);ctx.lineTo(672,352);ctx.stroke();
  poly([[632,378],[712,378],[692,350],[652,350]],'#17301f','#ffd23f',3);
  ell(672,380,18,11,'#fff3b0','#e8b921',2);
  rr(590,540,164,26,8); ctx.fillStyle='#e8b921'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=3; ctx.stroke();
  txt('LIFT 7 · SEAT EMPTY',672,559,15,'#17301f','center',900);
  ctx.restore();
  // crew standing beside the lift, full bodies, not on the kart
  mechanic(356,592,0.76,'#3ec6e0','#8a5a3b',false,'wrench');
  mechanic(1012,592,0.76,'#58b531','#f2b183',true,'clip');
  // redraw tyre decision stacks over stage edges so costs stay readable
  const stack=(cx,ty,chosen)=>{
    for(let i=0;i<3;i++){
      ell(cx,566-i*36,56,26,'#1d2126','#0c0e11',4);
      ell(cx,562-i*36,34,15,ty.stack,'#17301f',3);
      ell(cx,560-i*36,17,8,'#262b31');
      ctx.strokeStyle='rgba(255,246,214,.75)';ctx.lineWidth=3;
      for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(cx+k*20-7,574-i*36);ctx.lineTo(cx+k*20+5,552-i*36);ctx.stroke();}
    }
    rr(cx-104,404,208,64,10);ctx.fillStyle=chosen?'#e8321e':'#fff6d6';ctx.fill();
    ctx.strokeStyle=chosen?'#ffd23f':'#17301f';ctx.lineWidth=chosen?4:3;ctx.stroke();
    txt(ty.tag,cx,430,fitSize(ty.tag,196,19),chosen?'#ffffff':'#17301f','center',900);
    txt(ty.cost,cx,454,fitSize(ty.cost,196,14),chosen?'#ffe9b8':'#a31a0d','center',900);
    if(chosen){rr(cx-52,376,104,22,11);ctx.fillStyle='#17301f';ctx.fill();ctx.strokeStyle='#9fe870';ctx.lineWidth=2;ctx.stroke();txt('✓ FITTED',cx,392,13,'#9fe870','center',900);}
  };
  stack(150,{stack:'#e8321e',tag:'1 SOFT HEAT',cost:'GRIP +6% · 92°C · FAST WEAR'},(S.player.tyre||0)===0);
  stack(1130,{stack:'#5b6b7a',tag:'2 HARD SMOKE',cost:'GRIP -2% · 78°C · LASTS 3 LAPS'},(S.player.tyre||0)===1);
}
function racer3D(cx,baseY,s,skin,hair,suit,plate,medal){
  setCam({x:0,y:1.6,z:-10,pitch:0.05,f:900,cx,cy:baseY});
  const o=[0,0,0];
  tube3(o,0,[-0.28,0,0],[-0.3,0.95*s,0],0.17*s,'#23282e',8);       // legs
  tube3(o,0,[ 0.28,0,0],[ 0.3,0.95*s,0],0.17*s,'#23282e',8);
  sphere3(o,0,[0,1.45*s,0],0.62*s,suit,1.25,12);                    // torso
  tube3(o,0,[-0.55*s,1.75*s,0],[-1.05*s,2.5*s,0],0.15*s,suit,8);   // arms up
  tube3(o,0,[ 0.55*s,1.75*s,0],[ 1.05*s,2.5*s,0],0.15*s,suit,8);
  sphere3(o,0,[-1.08*s,2.58*s,0],0.19*s,skin,1,8);
  sphere3(o,0,[ 1.08*s,2.58*s,0],0.19*s,skin,1,8);
  sphere3(o,0,[0,2.55*s,0],0.52*s,skin,1.05,14);                    // head
  sphere3(o,0,[0,2.82*s,0.14*s],0.54*s,hair,0.8,14);                // hair cap (back/top)
  box3(o,0,-0.3*s,0.09*s,-0.12*s,0.42*s,0.18*s,0.72*s,'#14171b');   // shoes
  box3(o,0, 0.3*s,0.09*s,-0.12*s,0.42*s,0.18*s,0.72*s,'#14171b');
  box3(o,0,-0.3*s,0.03*s,-0.12*s,0.46*s,0.07*s,0.76*s,'#fff6d6');
  box3(o,0, 0.3*s,0.03*s,-0.12*s,0.46*s,0.07*s,0.76*s,'#fff6d6');
  box3(o,0,0,1.05*s,-0.55*s,0.85*s,0.16*s,0.12*s,'#17301f');        // belt
  sphere3(o,0,[-1.08*s,2.58*s,0],0.21*s,'#23282e',1,8);              // gloves
  sphere3(o,0,[ 1.08*s,2.58*s,0],0.21*s,'#23282e',1,8);
  const hp=proj3([0,2.55*s,0]), tp=proj3([0,1.45*s,0]);
  render3D();
  // face + medal + plate in screen space, locked to head/torso
  const hy=hp[1], hr=0.52*s*900/hp[2];
  ell(cx-hr*0.98,hy+hr*0.05,hr*0.16,hr*0.24,skin,'rgba(60,30,5,.35)',2); // ears
  ell(cx+hr*0.98,hy+hr*0.05,hr*0.16,hr*0.24,skin,'rgba(60,30,5,.35)',2);
  ell(cx-hr*0.34,hy,hr*0.1,hr*0.15,'#23282e'); ell(cx+hr*0.34,hy,hr*0.1,hr*0.15,'#23282e');
  ell(cx-hr*0.3,hy-hr*0.05,hr*0.035,hr*0.05,'#fff'); ell(cx+hr*0.38,hy-hr*0.05,hr*0.035,hr*0.05,'#fff');
  ctx.strokeStyle=hair;ctx.lineWidth=Math.max(3,hr*0.07);ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(cx-hr*0.5,hy-hr*0.3);ctx.quadraticCurveTo(cx-hr*0.34,hy-hr*0.42,cx-hr*0.16,hy-hr*0.3);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx+hr*0.16,hy-hr*0.3);ctx.quadraticCurveTo(cx+hr*0.34,hy-hr*0.42,cx+hr*0.5,hy-hr*0.3);ctx.stroke();
  ctx.strokeStyle='rgba(90,58,30,.8)';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(cx,hy+hr*0.08);ctx.quadraticCurveTo(cx+hr*0.09,hy+hr*0.24,cx,hy+hr*0.3);ctx.stroke();

  ctx.strokeStyle='#8a4a2b'; ctx.lineWidth=3; ctx.beginPath();
  ctx.arc(cx,hy+hr*0.22,hr*0.34,0.25,Math.PI-0.25); ctx.stroke();
  ell(cx-hr*0.62,hy+hr*0.3,hr*0.17,hr*0.11,'rgba(255,138,92,.65)');
  ell(cx+hr*0.62,hy+hr*0.3,hr*0.17,hr*0.11,'rgba(255,138,92,.65)');
  const my=tp[1];
  ctx.strokeStyle='rgba(255,246,214,.85)';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(cx,my-58*s);ctx.lineTo(cx,my+52*s);ctx.stroke();
  ell(cx,my,17*s+6,17*s+6,medal,'#8a5a12',3);
  txt('★',cx,my+6*s+2,18*s+6,'#7a4d00','center',900);
  ell(cx-52*s,my-34*s,15*s+5,15*s+5,'#fff6d6','#17301f',3);
  txt(plate,cx-52*s,my-28*s,16*s+5,'#17301f','center',900);
}
function drawResultMap(){
  _drawResult2D();
  // repaint left half: 3D podium + volumetric racers, right half untouched
  ctx.save(); ctx.beginPath(); ctx.rect(0,0,640,HUD_Y); ctx.clip();
  const g=ctx.createLinearGradient(0,0,0,HUD_Y);
  g.addColorStop(0,'#4a1030'); g.addColorStop(0.6,'#6e1430'); g.addColorStop(1,'#3a0d24');
  ctx.fillStyle=g; ctx.fillRect(0,0,640,HUD_Y);
  for(let i=0;i<16;i++){ // bunting
    const x=i*42, y=18+Math.sin(i*0.9)*10;
    poly([[x,y],[x+36,y+4],[x+18,y+34]],['#e8321e','#ffd23f','#58b531','#3ec6e0','#f97316'][i%5]);
  }
  // spotlight beams + crowd tiers behind the podium
  poly([[40,0],[150,0],[470,596],[180,596]],'rgba(255,243,176,.10)');
  poly([[600,0],[490,0],[170,596],[460,596]],'rgba(255,243,176,.10)');
  for(let r=0;r<4;r++)for(let i=0;i<22;i++){
    const cxp=18+i*29+(r%2)*14, cyp=448+r*28;
    ell(cxp,cyp,11,13,['#2b1030','#3a1438','#241026','#451a3a'][(i+r)%4]);
    ell(cxp,cyp-16,8,8,['#5a3a4a','#6e4a3a','#4a2f3f'][(i*2+r)%3]);
  }
  for(let i=0;i<46;i++){ // confetti
    const fx=(i*137)%640, fy=120+(i*89)%330;
    ctx.save();ctx.translate(fx,fy);ctx.rotate(i*0.7);
    ctx.fillStyle=['#ffd23f','#e8321e','#58b531','#3ec6e0','#fff6d6'][i%5];
    ctx.fillRect(-6,-2,12,4);ctx.restore();
  }
  ctx.fillStyle='#2a0a1c';ctx.fillRect(0,556,640,40);
  ctx.fillStyle='rgba(255,210,63,.5)';ctx.fillRect(0,556,640,4);
  rr(150,58,340,56,28); ctx.fillStyle='#17301f'; ctx.fill();
  ctx.strokeStyle='#ffd23f'; ctx.lineWidth=4; ctx.stroke();
  txt('★ PODIUM ★',320,96,34,'#ffd23f','center',900);
  txt('EMBER ROW',320,140,19,'#fff6d6','center',900);
  // 3D podium blocks
  setCam({x:0,y:2.4,z:-13,pitch:0.12,f:900,cx:320,cy:532});
  box3([-3.1,0,0],0,0,0.85,0,2.9,1.7,2.4,'#dbe7f5');   // PIP 2
  box3([0,0,0.4],0,0,1.25,0,3.1,2.5,2.6,'#ffd23f');   // EMBER 1
  box3([3.1,0,0],0,0,0.65,0,2.9,1.3,2.4,'#e8a56b');   // MAIZ 3
  LABELS.push({pos:[-4.05,1.05,-1.25],text:'2',size:0.95,color:'#17301f',outline:'rgba(255,255,255,0)'});
  LABELS.push({pos:[-1.05,1.55,-0.95],text:'1',size:1.15,color:'#17301f',outline:'rgba(255,255,255,0)'});
  LABELS.push({pos:[2.15,0.85,-1.25],text:'3',size:0.9,color:'#17301f',outline:'rgba(255,255,255,0)'});
  LABELS.push({pos:[-3.1,0.38,-1.25],text:'PIP',size:0.5,color:'#7b3fa0',outline:'rgba(255,255,255,0)'});
  LABELS.push({pos:[0,0.55,-0.95],text:'EMBER',size:0.55,color:'#a31a0d',outline:'rgba(255,255,255,0)'});
  LABELS.push({pos:[3.1,0.3,-1.25],text:'MAIZ',size:0.5,color:'#7a4d00',outline:'rgba(255,255,255,0)'});
  render3D();
  podiumPerson(140,442,1.32,PODIUM[0],2);
  podiumPerson(320,388,1.45,PODIUM[1],1);
  podiumPerson(500,458,1.32,PODIUM[2],3);
  // trophy in EMBER hand
  ell(438,196,30,24,'#ffd23f','#8a5a12',4);
  poly([[422,214],[454,214],[446,240],[430,240]],'#e8b921','#8a5a12',3);
  txt('1',438,205,24,'#7a4d00','center',900);
  ctx.strokeStyle='#e8b921';ctx.lineWidth=6;
  ctx.beginPath();ctx.arc(406,196,15,Math.PI*0.5,Math.PI*1.5);ctx.stroke();
  ctx.beginPath();ctx.arc(470,196,15,Math.PI*1.5,Math.PI*0.5);ctx.stroke();
  ell(438,182,34,8,'#ffe9a8','#8a5a12',3);
  ctx.restore();
}
function drawPlay(){
  sky3D(false);
  setCam({x:0.3,y:2.7,z:-8.2,pitch:0.14,f:900,cy:330});
  const cx=track3D(-0.55);
  harvestGate(cx(17),17);
  kart3D([cx(7.5)-1.8,0,7.5],0.1,'PIP',{});
  kart3D([0,0,0],0.05,'EMBER',{boost:(S.player.speed||0)>150});
  heatRibbon([0,0.35,2.2],[cx(17),0.4,16.4],S.t);
  render3D();
  topStrip();
  bottomHUD({pos:'3RD',posW:104,posSub:'/12',lap:'LAP 3/3',lapSub:'0.8 KM TO GO',
    leftFoot:'WINNER TAKES THE HARVEST',mid1:'BRAKED 33 M EARLY · LATE = NO HARVEST',
    mid2:'33 M EARLY x 2 = +66 KM/H',mid3:'PIP BRAKED 12 M: 1ST NOW, ONLY +24',
    gapA:'PIP 0.1 S',gapB:'MAIZ 0.2 S',gapAVal:0.1,gapBVal:0.2,lapNum:3,
    rpm:0.78,charge:1,itemLabel:'+66 ARMED',gear:4,speed:Math.round(S.player.speed||125)});
}
