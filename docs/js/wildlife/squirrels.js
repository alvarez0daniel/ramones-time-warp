import { ink, dot, visits } from './shared.js';

// Side view, measured from the ground. Each row places the hip, shoulder,
// back toes, front toes and the tail tip through one complete bound.
const bounds = [
  [-4,9, 5,7, 4,1,  2,4,  -22,24],
  [-6,10,6,10,0,1,  7,6,  -25,21],
  [-7,11,7,13,-5,1, 13,9, -29,16],
  [-8,12,8,14,-16,6,17,9, -32,10],
  [-8,13,8,12,-18,9,16,5, -33,8],
  [-7,13,7,9,-14,8,11,1,  -31,12],
  [-5,12,5,7,-7,5, 6,1,   -28,17],
  [-4,11,4,6, 2,3, 1,1,   -24,22]
];

function paintPose(ctx, gray, frame, twitch) {
  const [hx,hy,sx,sy,bx,by,fx,fy,tx,ty] = bounds[frame];
  const { coat, shade, cream } = gray
    ? { coat: '#99929b', shade: '#756d7c', cream: '#d5cacf' }
    : { coat: '#c46943', shade: '#994632', cream: '#efd0a3' };
  const paused = twitch !== null;
  // Integer spans keep every edge on the scene's pixel grid.
  function oval(x,y,w,h,color) {
    for(let i=-h;i<=h;i++) {
      const r=Math.floor(w*Math.sqrt(1-(i/(h+.35))**2));
      dot(ctx,x-r,-y+i,r*2+1,1,color);
    }
  }
  function limb(x,y,u,v,r,color) {
    const n=Math.max(1,Math.abs(u-x),Math.abs(v-y));
    for(let i=0;i<=n;i++) oval(x+(u-x)*i/n,y+(v-y)*i/n,r,r,color);
  }
  const tipX=paused?-16:tx, tipY=paused?27+twitch:ty;
  for(const border of [1,0]) {
    for(let i=0;i<=18;i++) {
      const f=i/18, x=hx+(tipX-hx)*f, y=hy+(tipY-hy)*f+5*Math.sin(f*Math.PI);
      const r=border+Math.round(1+4*Math.sin(f*2.9));
      oval(x,y,r,r,border?ink:coat);
    }
  }
  for(const far of [true,false]) {
    const offset=far?-3:0, color=far?shade:coat;
    for(const b of [1,0]) {
      const c=b?ink:color;
      limb(sx,sy,fx+offset,fy+1,1+b,c);
      limb(fx+offset,fy,fx+offset+3,fy,b,c);
      const knee= hx+5, heel=bx-4+offset;
      limb(knee,hy-2,heel,by+2,1+b,c);
      limb(heel,by+2,bx+offset,by,1+b,c);
    }
    if(far) {
      for(const b of [1,0]) {
        limb(hx,hy,sx,sy,4+b,b?ink:coat);
        oval(hx,hy,6+b,5+b,b?ink:coat);
      }
      limb(hx+2,hy-3,sx,sy-3,1,cream);
    }
  }
  oval(hx+1,hy-1,5,5,coat);

  const x=sx+5,y=sy+3+(paused?twitch:0);
  oval(x-3,y+5,3,4,ink);
  oval(x-3,y+5,1,3,shade);
  oval(x,y,7,6,ink);
  oval(x,y,6,5,coat);
  oval(x+4,y-2,4,3,ink);
  oval(x+3,y-1,4,3,coat);
  oval(x+3,y-3,4,1,cream);
  oval(x+8,y-1,1,1,ink);
  oval(x+2,y+1,2,2,ink);
}

// Each coat needs eight running poses and three idle poses.
const sprites = new Map();
function sprite(gray, frame, twitch) {
  const key = [gray, frame, twitch].join(':');
  if (!sprites.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 40;
    const brush = canvas.getContext('2d');
    brush.translate(38, 37);
    paintPose(brush, gray, frame, twitch);
    sprites.set(key, canvas);
  }
  return sprites.get(key);
}

const interval = 42;
const runs = visits(interval);
export const routes = [
  { name: 'bike', seconds: 5, stop: .38, rest: .20, from: [-36,179], to: [160,179], strides: 5 },
  { name: 'car', seconds: 5.8, stop: .30, rest: .26, from: [480,216], to: [254,204], strides: 6 },
  { name: 'crosswalk', seconds: 7, stop: .46, rest: .16, from: [254,198], to: [-38,208], strides: 8 }
];

export function sampleRoute(route, age) {
  const { seconds, stop, rest, from, to, strides } = route;
  const p = age / seconds;
  if (p < 0 || p >= 1) return null;
  const paused = p >= stop && p < stop + rest;
  const progress = (p - Math.min(rest, Math.max(0, p - stop))) / (1 - rest);
  const x = from[0] + (to[0] - from[0]) * progress;
  const y = from[1] + (to[1] - from[1]) * progress;
  const leap = route.name === 'crosswalk' ? 12 * Math.max(0, 1 - ((progress - .7) / .1) ** 2) : 0;
  const frame = paused ? 0 : Math.floor(progress * strides * bounds.length) % bounds.length;
  return { x, y, leap, frame, paused, direction: Math.sign(to[0] - from[0]) };
}

export function drawRunner(ctx, t, night) {
  const { type, age } = runs(t);
  const pose = sampleRoute(routes[type], age);
  if (!pose) return;
  const gray = Math.floor(t / interval) % 2 !== 0;
  const twitch = pose.paused ? Math.round(Math.sin(age * 5)) : null;
  ctx.save();
  ctx.translate(Math.round(pose.x), Math.round(pose.y));
  ctx.scale(pose.direction, 1);
  dot(ctx, -10, 0, 22, 2, '#41204066');
  ctx.globalAlpha = 1 - night * .25;
  ctx.drawImage(sprite(gray, pose.frame, twitch), -38, -37 - Math.round(pose.leap));
  ctx.restore();
}
