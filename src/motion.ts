/**
 * The movement of the home page. One loop for everything: it reads how far each
 * marked part has come up the screen, smooths it a little and hands it to the
 * style sheet (src/motion.css) as `--p`, a number from 0 to 1.
 *
 *   data-scrub="1 .4"   0 while the part's top is at the screen's lower edge,
 *                       1 once it has reached 40 % of the screen's height
 *   data-scrub="out"    0 while the part stands at the top, 1 once it has left
 *   data-steps          the children get `is-on` one after another as --p grows
 *   data-play          no --p, but a `scrub` event with the number (src/home-live.tsx)
 *   data-cover          a card of a pile: `--cover` says how far the next card
 *                       of the pile has slid over it
 *   data-run            a row that runs by itself, faster while the page is
 *                       scrolled and the other way when it is scrolled back
 *   data-tilt           leans a little towards the pointer
 *
 * Nothing starts with prefers-reduced-motion, and without script the page
 * simply shows everything in its place.
 */

type Part = { el: HTMLElement; from: number; to: number; at: number; steps: HTMLElement[] | null; play: boolean };
type Card = { el: HTMLElement; from: number; to: number; at: number };
type Row = { el: HTMLElement; width: number; x: number; way: number };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Where a part's movement starts and ends, as scroll positions */
export function scrubRange(rule: string, top: number, height: number, screen: number, end: number): [number, number] {
  if (rule === "out") return [Math.max(0, top - screen * 0.1), Math.max(1, top + height * 0.85)];
  const [a, b] = rule.split(" ").map(Number);
  // a part of the first screen starts from rest; one at the very end still finishes
  const to = Math.min(end, top - b * screen);
  return [Math.max(0, Math.min(top - a * screen, to - 1)), Math.max(1, to)];
}

export function startMotion(root: HTMLElement): () => void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const html = document.documentElement;
  html.classList.add("motion");

  let parts: Part[] = [];
  let cards: Card[] = [];
  let rows: Row[] = [];
  let frame = 0;
  let last = performance.now();
  let lastY = scrollY;
  let speed = 0;
  let first = true;

  // the lines of an icon are drawn by a dash as long as the line itself
  const lines = () =>
    root.querySelectorAll<SVGGeometryElement>(".zx-icon :is(path, circle, rect, line, polyline, ellipse)").forEach((line) => {
      if (!line.hasAttribute("pathLength")) line.setAttribute("pathLength", "1");
    });

  /** Places in the page itself, without sticking and without any movement */
  function measure() {
    html.classList.add("motion-measure");
    const y = scrollY;
    const screen = innerHeight;
    const end = Math.max(1, html.scrollHeight - screen);
    const top = (el: HTMLElement) => {
      let at = 0;
      for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) at += node.offsetTop;
      return at;
    };
    const old = new Map(parts.map((part) => [part.el, part.at]));
    // the name at the foot of the page stands outside the home page itself
    parts = [...document.querySelectorAll<HTMLElement>("[data-scrub]")].map((el) => {
      const [from, to] = scrubRange(el.dataset.scrub!, top(el), el.offsetHeight, screen, end);
      return {
        el, from, to,
        at: old.get(el) ?? clamp((y - from) / (to - from)),
        steps: "steps" in el.dataset ? ([...el.children] as HTMLElement[]) : null,
        play: "play" in el.dataset,
      };
    });
    const pile = [...root.querySelectorAll<HTMLElement>("[data-cover]")];
    // a card taller than the screen stops only once its foot has been seen
    for (const el of pile) el.style.setProperty("--h", `${el.offsetHeight}px`);
    cards = pile.slice(0, -1).map((el, i) => {
      const next = top(pile[i + 1]);
      return { el, from: next - screen, to: next - parseFloat(getComputedStyle(pile[i + 1]).top || "0"), at: 0 };
    });
    const way = getComputedStyle(html).direction === "rtl" ? 1 : -1;
    rows = [...root.querySelectorAll<HTMLElement>("[data-run]")].map((el) => {
      const was = rows.find((row) => row.el === el);
      return { el, width: (el.firstElementChild as HTMLElement).offsetWidth, x: was?.x ?? 0, way: way * Number(el.dataset.run || 1) };
    });
    html.classList.remove("motion-measure");
    first = true;
    lines();
    wake();
  }

  function loop(now: number) {
    frame = 0;
    const dt = Math.min(50, now - last);
    last = now;
    const y = scrollY;
    const k = first ? 1 : 1 - Math.exp(-dt / 90);
    let moving = false;

    for (const part of parts) {
      const goal = clamp((y - part.from) / (part.to - part.from));
      if (!first && part.at === goal) continue;
      part.at = Math.abs(goal - part.at) < 0.0008 ? goal : part.at + (goal - part.at) * k;
      if (part.at !== goal) moving = true;
      if (part.play) {
        part.el.dispatchEvent(new CustomEvent("scrub", { detail: part.at }));
        continue;
      }
      part.el.style.setProperty("--p", part.at.toFixed(4));
      part.steps?.forEach((step, i, all) => step.classList.toggle("is-on", part.at >= (i + 0.2) / all.length));
    }
    for (const card of cards) {
      const at = clamp((y - card.from) / (card.to - card.from));
      if (!first && at === card.at) continue;
      card.at = at;
      card.el.style.setProperty("--cover", at.toFixed(4));
    }

    const push = (y - lastY) / Math.max(1, dt);
    lastY = y;
    speed += (push - speed) * (1 - Math.exp(-dt / 160));
    if (Math.abs(speed) < 0.002) speed = 0;
    for (const row of rows) {
      const box = row.el.getBoundingClientRect();
      if (box.bottom < -80 || box.top > innerHeight + 80 || !row.width) continue;
      moving = true;
      const turn = speed < -0.05 ? -1 : 1;
      row.x += row.way * turn * (0.05 + Math.min(1.6, Math.abs(speed) * 0.55)) * dt;
      row.x %= row.width;
      // the row always covers the start edge, whichever way it runs
      const x = row.x * row.way > 0 ? row.x : row.x + row.way * row.width;
      row.el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) skewX(${(Math.max(-9, Math.min(9, -speed * 4))).toFixed(2)}deg)`;
    }
    first = false;
    if (moving || speed) wake();
  }
  function wake() {
    if (!frame && !document.hidden) {
      if (performance.now() - last > 100) last = performance.now() - 16;
      frame = requestAnimationFrame(loop);
    }
  }

  let leaning: HTMLElement | null = null;
  const rest = () => {
    leaning?.style.removeProperty("--rx");
    leaning?.style.removeProperty("--ry");
    leaning = null;
  };
  const lean = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const el = (event.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
    if (el !== leaning) rest();
    if (!el) return;
    leaning = el;
    const box = el.getBoundingClientRect();
    const most = Number(el.dataset.tilt || 4);
    el.style.setProperty("--ry", `${(((event.clientX - box.left) / box.width - 0.5) * 2 * most).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - (event.clientY - box.top) / box.height) * 2 * most).toFixed(2)}deg`);
  };

  let queued = 0;
  const again = () => {
    clearTimeout(queued);
    queued = window.setTimeout(measure, 120);
  };
  const size = new ResizeObserver(again);
  size.observe(root);
  addEventListener("resize", again, { passive: true });
  addEventListener("scroll", wake, { passive: true });
  document.addEventListener("visibilitychange", wake);
  root.addEventListener("pointermove", lean, { passive: true });
  root.addEventListener("pointerleave", rest);
  measure();

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(queued);
    size.disconnect();
    removeEventListener("resize", again);
    removeEventListener("scroll", wake);
    document.removeEventListener("visibilitychange", wake);
    root.removeEventListener("pointermove", lean);
    root.removeEventListener("pointerleave", rest);
    html.classList.remove("motion", "motion-measure");
  };
}
