import { font } from './font.js';
import { dateLabel, locationLabel } from './settings.js';

function pixels(ctx, rows, width, x, y, color, size) {
  ctx.fillStyle = color;
  rows.forEach((bits, row) => {
    for (let col = 0; col < width; col++) {
      if (bits & (1 << (width - col - 1))) {
        ctx.fillRect(x + col * size, y + row * size, size, size);
      }
    }
  });
}

function text(ctx, words, x, y, color, size = 1) {
  for (const letter of words) {
    pixels(ctx, font[letter] || [], 5, x, y, color, size);
    x += 6 * size;
  }
}

function heart(ctx, x, y, color) {
  pixels(ctx, [54,127,127,62,28,8], 7, x, y, color, 2);
}

function label(ctx, words, center, y, size, color = '#fff4dc') {
  const left = Math.round(center - (words.length * 6 - 1) * size / 2);
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 2; dy++) {
      text(ctx, words, left + dx, y + dy, '#342039', size);
    }
  }
  text(ctx, words, left, y, color, size);
}

export function drawTitle(ctx, { top, width }) {
  if (top <= 98) return;
  const scale = top > 165 ? 3 : 2;
  const y = Math.round(top / 2 - 9 * scale);
  label(ctx, "RAMONE'S", width / 2, y, scale, '#fff7dc');
  label(ctx, 'TIME WARP', width / 2, y + 10 * scale, scale, '#ffd0dc');
}

export function drawCaption(ctx, { width, height, top }) {
  const floor = top + 202;
  const space = height - floor;
  const center = Math.floor(width / 2);
  if (height >= 384) {
    const y = Math.round(floor + space * (space < 175 ? 0.12 : 0.21));
    label(ctx, dateLabel, center, y, 2);
    label(ctx, locationLabel, center, y + 23, 2);
    if (space > 172) heart(ctx, center - 7, y - 24, '#ff84a8');
  } else {
    const y = Math.round(height * 0.93) - 4;
    label(ctx, dateLabel, Math.round(width * 0.202), y, 1);
    label(ctx, locationLabel, Math.round(width * 0.798), y, 1);
  }
}

export function drawButton(button, active) {
  const ctx = button.querySelector('canvas').getContext('2d');
  function box(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x + 4, y, width - 8, height);
    ctx.fillRect(x + 2, y + 2, width - 4, height - 4);
    ctx.fillRect(x, y + 4, width, height - 8);
  }
  ctx.clearRect(0, 0, 107, 29);
  box(0, 0, 107, 29, '#351934');
  box(2, 2, 103, 25, '#b83b65');
  box(2, 2, 103, 22, '#fff5df');
  box(4, 4, 99, 18, active ? '#ffc0dc' : '#ff90ae');
  heart(ctx, 9, 7, '#6d1940');
  heart(ctx, 9, 6, '#ff395d');
  ctx.fillStyle = 'white';
  ctx.fillRect(12, 9, 2, 2);
  text(ctx, 'TIME WARP', 28, 10, '#fff1cf');
  text(ctx, 'TIME WARP', 28, 9, '#401b39');
  ctx.fillStyle = '#561d3a';
  for (const x of [86, 92]) {
    for (let i = 0; i < 7; i++) {
      ctx.fillRect(x + (active ? -1 : 1) * Math.min(i, 6 - i), 9 + i, 3, 1);
    }
  }
  button.setAttribute('aria-pressed', active);
  button.title = active ? 'Return to local time' : 'Time Warp';
}
