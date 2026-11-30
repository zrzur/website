/**
 * A still murmuration: a few hundred starlings drawn as dots along a folded
 * ribbon, the shape a flock makes when it turns. The site's mark for page
 * headings where the live flock does not fly (legal pages, the report form).
 * The same seed always draws the same flock, so the server render and the
 * page in the browser match.
 */
import { For } from "solid-js";

type Bird = { x: number; y: number; r: number; o: number };

/** A small seeded random number generator (mulberry32) */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The flock in a 600 x 240 box: a ribbon that thickens, folds and thins out */
export function flock(seed = 7, count = 620): Bird[] {
  const random = seeded(seed);
  const birds: Bird[] = [];
  for (let i = 0; i < count; i++) {
    const u = random();
    // along the ribbon, left to right; denser in the middle
    const s = 0.5 + (u - 0.5) * (0.6 + 0.4 * Math.abs(u - 0.5) * 2);
    const x = 30 + s * 540;
    // the centre line folds once, like a flock turning
    const centre = 120 + Math.sin(s * Math.PI * 1.6 + 0.4) * 58 - Math.cos(s * Math.PI * 3.1) * 14;
    // thickest near the fold, thin at the ends
    const width = 10 + 64 * Math.sin(s * Math.PI) ** 1.3;
    const spread = (random() + random() + random() - 1.5) / 1.5;
    const y = centre + spread * width;
    const r = 1 + random() * 1.7;
    const o = 0.35 + random() * 0.65;
    birds.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: Math.round(r * 100) / 100, o: Math.round(o * 100) / 100 });
  }
  return birds;
}

export function Murmur(props: { class?: string; seed?: number }) {
  const birds = flock(props.seed);
  return (
    <svg class={`murmur ${props.class ?? ""}`} viewBox="0 0 600 240" aria-hidden="true">
      <For each={birds}>{(b) => <circle cx={b.x} cy={b.y} r={b.r} opacity={b.o} />}</For>
    </svg>
  );
}
