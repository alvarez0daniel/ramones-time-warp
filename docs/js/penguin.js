// Two art pixels per square. The heart-shaped stone sits between the wings.
const colors = {
  k: '#22192c', b: '#35364d', h: '#616487', w: '#fff9ed',
  s: '#e4ddea', o: '#ffad42', p: '#ffacaa', r: '#39313a',
  f: '#999590', l: '#cecac0', d: '#67636a', m: '#f0e7cf'
};
const rows = [
  '.....kkkkkk.....',
  '...kkhhhhbbkk...',
  '..khbbbbbbbbbk..',
  '.khbbbbbbbbbbbk.',
  '.kbbbwwwwbwwwbk.',
  'kbbbwwwwwwwwwwbk',
  'kbbwwkkwwwkkwwbk',
  'kbbwwkkwwwkkwwbk',
  'kbbppwwkoowwppbk',
  '.kbwwwwwowwwwbk.',
  '.kbwwwwwwwwwwbk.',
  '.kkbwwwwwwwwbkk.',
  'kbbkwwwwwwwwkbbk',
  'kbbkwwwwwwwwkbbk',
  '.kkwwwwwwwwwwkk.',
  '..kbwwwwwwwwbk..',
  '..kbwwwwwwwwbk..',
  '...kbswwwwsbk...',
  '....kkkkkkkk....'
];
let start;
let x;

function schedule(now, delay) {
  start = now + delay;
  x = 234 + Math.floor(Math.random() * 80);
}

function ease(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

export function drawPenguin(ctx, layout, now) {
  if (start === undefined) schedule(now, 3000 + Math.random() * 5000);
  const age = now - start;
  if (age < 0) return;
  if (age >= 4500) {
    schedule(now, 9000 + Math.random() * 12000);
    return;
  }

  // Peek just above the parapet, then lift the heart into view.
  const rise = 18 * ease(age / 400) + 20 * ease((age - 950) / 350);
  const height = Math.round(rise * (1 - ease((age - 3950) / 550)));
  const blink = age > 2600 && age < 2750;
  ctx.save();
  ctx.translate(layout.left + x, layout.top + 41);
  ctx.beginPath();
  ctx.rect(-20, -40, 40, 40);
  ctx.clip();
  ctx.translate(0, -height);
  rows.forEach((row, y) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] === '.') continue;
      const eye = y === 6 && row[i] === 'k' && i > 3 && i < 13;
      ctx.fillStyle = colors[blink && eye ? 'w' : row[i]];
      ctx.fillRect(i * 2 - 16, y * 2, 2, 2);
    }
  });
  stone.forEach((row, y) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] === ".") continue;
      ctx.fillStyle = colors[row[i]];
      ctx.fillRect(i * 2 - 11, 19 + y * 2, 2, 2);
    }
  });
  ctx.restore();
}

const stone = [
  '.rrr...rrr.',
  'rlmlr.rlflr',
  'rlfffrfffdr',
  'rffflfffddr',
  '.rffffdfdr.',
  '..rfflfdr..',
  '...rfddr...',
  '....rdr....',
  '.....r.....'
];
