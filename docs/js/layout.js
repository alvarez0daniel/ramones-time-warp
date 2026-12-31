// Calculate in pixel-art coordinates first, then position the HTML button.
export function resize(scene, layer, button) {
  const aspect = scene.clientWidth / scene.clientHeight;
  const width = Math.round(Math.min(443, Math.max(330, aspect * 323)));
  const height = Math.max(271, Math.round(width / aspect));
  const top = Math.round(Math.max(18, (height - 221) * 0.46));
  const left = Math.round((width - 443) / 2);
  const tall = height >= 384;
  const floor = top + 202;
  const space = height - floor;
  const center = floor + space * (space < 175 ? 0.77 : 0.72);
  button.style.top = (tall ? center / height * 100 : 93) + '%';
  button.style.width = Math.min(scene.clientWidth * (tall ? 0.43 : 0.28),
    scene.clientHeight * (tall ? 0.32 : 0.31), 265) + 'px';

  for (const canvas of [scene, layer]) {
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').imageSmoothingEnabled = false;
  }
  return { width, height, top, left };
}
