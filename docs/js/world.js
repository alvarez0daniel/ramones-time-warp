import { drawFlock, drawVisitors } from './wildlife.js';
import { starCount } from './settings.js';
import { sparkle } from './effects.js';
import { drawTitle } from './lettering.js';

const clamp = value => Math.max(0, Math.min(1, value));
const mix = (a, b, weight) => a.map((v, i) => Math.round(v * (1 - weight) + b[i] * weight));

function orbit(ctx, image, hour, rise, horizon) {
  const progress = ((hour - rise + 24) % 24) / 12;
  if (progress > 1) return;
  // Facing north, east is on the right and west is on the left.
  const x = Math.round(ctx.canvas.width * (0.96 - 0.92 * progress));
  const y = Math.round(horizon - (horizon - 16) * 4 * progress * (1 - progress));
  ctx.drawImage(image, x - 15, y - 15);
}

function drawClouds(ctx, sheet, hour, time, horizon, gold, night) {
  const span = ctx.canvas.width + 105;
  const weights = [(1 - gold) * (1 - night), gold * (1 - night), night];
  for (let i = 0; i < 6; i++) {
    // Whole laps keep the clouds continuous across midnight.
    const laps = i % 2 ? 2 : 1;
    const drift = time / (i % 2 ? 370 : 540);
    const x = Math.floor((i * 157 + drift + span * laps * hour / 24) % span - 95);
    const y = Math.round((0.14 + (i * 31 % 70) / 100) * horizon) - 9;
    weights.forEach((weight, row) => {
      ctx.globalAlpha = 0.52 * weight;
      ctx.drawImage(sheet, 0, 13 * row, 58, 13, x, y, 58, 13);
    });
  }
  ctx.globalAlpha = 1;
}

function drawBakery(ctx, sheet, { top, left, height }, gold, night) {
  // Keep the building at its native size. Only extend the pavement.
  const depth = height - top - 220;
  [1, gold, night].forEach((opacity, row) => {
    if (!opacity) return;
    ctx.globalAlpha = opacity;
    ctx.drawImage(sheet, 0, 421 * row, 443, 220, left, top, 443, 220);
    ctx.drawImage(sheet, 0, 421 * row + 220, 443, Math.min(201, depth), left, top + 220, 443, depth);
  });
  ctx.globalAlpha = 1;
}

let previousHour;
let elapsedHours = 0;

export function drawWorld(ctx, art, layout, hour, time) {
  const { width, height, top } = layout;
  const horizon = top + 42;
  const night = clamp((Math.abs(hour - 12) - 5.5) / 1.6);
  const gold = clamp(1 - Math.abs(Math.abs(hour - 12) - 6) / 1.65);
  const shade = (day, dusk, dark) => 'rgb(' + mix(mix(day, dusk, gold), dark, night) + ')';
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, shade([49,140,243], [166,91,186], [13,15,56]));
  sky.addColorStop(1, shade([158,227,255], [255,170,94], [64,55,127]));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  for (let i = 1; night > 0 && i <= starCount; i++) {
    const x = (i * 137 + i * i * 3) % width;
    const y = (i * 67 + i * i * 13) % horizon;
    ctx.globalAlpha = night * (0.8 + 0.2 * Math.sin(i + time / 540));
    sparkle(ctx, x, y, i % 6 ? 0 : (i % 18 ? 1 : 2), '#fff6d7');
  }
  ctx.globalAlpha = 1;
  orbit(ctx, art.sun, hour, 6, horizon);
  orbit(ctx, art.moon, hour, 18, horizon);
  drawClouds(ctx, art.clouds, hour, time, horizon, gold, night);
  // Unwrap midnight so random visitors stay on their paths during resets.
  previousHour ??= hour;
  elapsedHours += (hour - previousHour + 36) % 24 - 12;
  previousHour = hour;
  const seconds = time / 1000 + elapsedHours * 7.5;
  const flutter = time / 1000 + elapsedHours * 3;
  drawFlock(ctx, horizon, seconds, night, flutter);
  drawBakery(ctx, art.background, layout, gold, night);
  drawVisitors(ctx, layout, seconds, night, flutter);
  drawTitle(ctx, layout);
  return { gold, night };
}
