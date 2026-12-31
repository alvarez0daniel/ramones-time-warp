import { withHoops } from './hoops.js';
import { drawMail } from './mail.js';
import { drawPenguin } from './penguin.js';
import { createClock } from './clock.js';
import { resize } from './layout.js';
import { drawButton, drawCaption } from './lettering.js';
import { drawWorld } from './world.js';
import { drawEffects } from './effects.js';
import { beatMs, daniel, roz } from './settings.js';

const scene = document.querySelector('#scene');
const button = document.querySelector('button');
const screen = scene.getContext('2d');
// The scenery has its own canvas so ripples never distort the cats.
const layer = document.createElement('canvas');
const world = layer.getContext('2d');
const clock = createClock();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let layout;
let art;
let lastFrame = -100;

async function loadArt() {
  const names = ['daniel', 'roz', 'clouds', 'background', 'sun', 'moon'];
  const images = {};
  await Promise.all(names.map(async name => {
    const image = new Image();
    image.src = './assets/' + name + '.png';
    await image.decode();
    images[name] = name === 'roz' ? withHoops(image) : image;
  }));
  return images;
}

function drawCharacter(sheet, track, x, now) {
  const beat = Math.floor(now / beatMs);
  const pose = track[beat % track.length];
  screen.fillStyle = "rgba(33, 22, 54, 0.42)";
  screen.beginPath();
  screen.ellipse(layout.left + x + 56, layout.top + 212, 33, 4, 0, 0, Math.PI * 2);
  screen.fill();
  screen.drawImage(sheet, pose * 112, 0, 112, 134, layout.left + x, layout.top + 80, 112, 134);
}

function animate(now) {
  requestAnimationFrame(animate);
  if (now - lastFrame < 39) return;
  lastFrame = now;

  const light = drawWorld(world, art, layout, clock.hour(now), now);
  drawMail(world, layout, clock.mailTime(now), reducedMotion.matches, light, scene.clientWidth);
  const strength = reducedMotion.matches ? 0 : clock.intensity(now);
  drawEffects(screen, layer, layout, strength, now);
  drawPenguin(screen, layout, now);

  // The conversation uses elapsed milliseconds, independent of the sky.
  drawCharacter(art.daniel, daniel, 72, now);
  drawCharacter(art.roz, roz, 258, now);
  drawCaption(screen, layout);
}

function fitScreen() {
  layout = resize(scene, layer, button);
}

async function start() {
  art = await loadArt();
  fitScreen();
  window.addEventListener('resize', fitScreen);
  drawButton(button, false);
  button.disabled = false;
  button.addEventListener('click', () => {
    drawButton(button, clock.toggle(performance.now()));
  });
  requestAnimationFrame(animate);
}

start().catch(error => {
  console.error(error);
  const message = document.querySelector('#error');
  message.hidden = false;
  message.textContent = 'The artwork could not load. Check the assets folder and reload.';
});
