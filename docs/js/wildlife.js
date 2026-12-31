import { drawRunner } from './wildlife/squirrels.js';
import { drawInsects } from './wildlife/insects.js';
export { drawFlock } from './wildlife/birds.js';

export function drawVisitors(ctx, { left, top }, t, night, flutter) {
  ctx.save();
  ctx.translate(left, top);
  drawRunner(ctx, t, night);
  drawInsects(ctx, t, night, flutter);
  ctx.restore();
}
