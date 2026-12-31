import { cycleSeconds, fallbackHour } from './settings.js';

export function localHour(date) {
  try {
    date ??= new Date();
    const hour = date.getHours() + date.getMinutes()/60 + date.getSeconds()/3600 + date.getMilliseconds()/3600000;
    return Number.isFinite(hour) ? hour : fallbackHour;
  } catch {
    return fallbackHour;
  }
}

export function shortestPath(from, to) {
  const forward = (to - from + 24) % 24;
  return forward > 12 ? forward - 24 : forward;
}

export function createClock(readHour = localHour) {
  let active = false;
  let start = null;
  let origin = 0;
  let distance = 0;
  let duration = 0;
  // Track extra delivery time separately so returning to local time never rewinds it.
  let bonusMs = 0;
  function mailTime(now) {
    return now + bonusMs + (active ? 2 * Math.max(0, now - start) : 0);
  }
  const speed = 24 / (cycleSeconds * 1000);

  function hour(now) {
    const elapsed = Math.max(0, now - start);
    if (active) return (origin + elapsed * speed) % 24;
    if (elapsed >= duration) return readHour();

    // Ease toward the moving local clock without jumping at midnight.
    const progress = elapsed / duration;
    const ease = progress ** 2 * (3 - 2 * progress);
    const drift = shortestPath((origin + distance + 24) % 24, readHour());
    const momentum = Math.sign(distance) * duration * speed * progress * (1 - progress) ** 2;
    return (origin + distance * ease + momentum + drift + 24) % 24;
  }

  function toggle(now) {
    bonusMs = mailTime(now) - now;
    origin = hour(now);
    active = !active;
    start = now;
    distance = shortestPath(origin, readHour());
    const length = Math.abs(distance);
    duration = Math.min(length * 0.65 / speed, 550 + length * 98);
    return active;
  }

  function intensity(now) {
    if (start === null) return 0;
    const elapsed = Math.max(0, now - start);
    if (active) return Math.min(1, elapsed / 450);
    return Math.max(0, 1 - (elapsed / Math.max(350, duration)) ** 3);
  }

  return { hour, toggle, intensity, mailTime };
}
