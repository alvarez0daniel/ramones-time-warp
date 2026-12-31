export const ink = '#361f36';
export function dot(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

// Shuffle each group of three once. Reversing the clock replays the same visit.
export function visits(interval) {
  const groups = new Map();
  return t => {
    const slot = Math.floor(t / interval);
    const group = Math.floor(slot / 3);
    if (!groups.has(group)) {
      const order = [0,1,2];
      for (let i=2;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [order[i],order[j]] = [order[j],order[i]];
      }
      const flip = Math.random()<.5;
      groups.set(group,order.map(type => ({
        type, delay: Math.random()*3, flip,
        altitude: .18 + Math.random()*.22
      })));
      if (groups.size > 32) groups.delete(groups.keys().next().value);
    }
    const visit = groups.get(group)[slot-group*3];
    return {...visit, age:t-slot*interval-visit.delay};
  };
}
