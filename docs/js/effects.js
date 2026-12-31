import { warpParticles } from './settings.js';

export function sparkle(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x - radius, y, radius * 2 + 1, 1);
  ctx.fillRect(x, y - radius, 1, radius * 2 + 1);
}

export function drawEffects(screen, layer, layout, power, time) {
  if (!power) {
    screen.drawImage(layer, 0, 0);
    return;
  }

  const { width, height, top } = layout;
  const ctx = layer.getContext('2d');
  ctx.save();
  ctx.translate(width / 2, top + 134);
  for (let i = 0; i < warpParticles; i++) {
    const angle = i * 2.4 + time / 5300;
    const radius = ((i * 0.379 + time / 3150) % 1) ** 2;
    const x = Math.round(Math.cos(angle) * radius * width * 0.72);
    const y = Math.round(Math.sin(angle) * radius * height * 0.73);
    ctx.globalAlpha = power * Math.sqrt(Math.sin(radius * Math.PI));
    sparkle(ctx, x, y, i % 4 ? 1 : 3, i % 2 ? '#ffe2ee' : '#fff2b0');
  }

  ctx.scale(1, 0.76);
  for (let i = 0; i < 3; i++) {
    const phase = (time / 2900 + i / 3) % 1;
    ctx.globalAlpha = power * 0.28 * Math.sin(phase * Math.PI);
    ctx.strokeStyle = i % 2 ? '#ffd2ef' : '#bdefff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 42 + phase * width * 0.67, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Offset narrow strips, then fill each exposed edge with its nearest pixel.
  for (let y = 0; y < height; y += 2) {
    const wave = 2.7 * Math.sin(y * 0.078 - time / 310) + 1.65 * Math.cos(y * 0.033 + time / 420);
    const shift = Math.round(power * wave);
    screen.drawImage(layer, 0, y, width, 2, shift, y, width, 2);
    if (!shift) continue;
    const source = shift > 0 ? 0 : width - 1;
    const target = shift > 0 ? 0 : width + shift;
    screen.drawImage(layer, source, y, 1, 2, target, y, Math.abs(shift), 2);
  }
}
