// Highlight that travels between navigation links as a block of small squares.
// The canvas is blended in "difference" mode, so labels invert square by square.

const CELL = 7;
const LEAD_MS = 55; // Edge on the side of the movement
const TRAIL_MS = 130; // Opposite edge, which stretches the block behind it

type Span = [start: number, end: number];

interface Options {
  /** Direction the links are laid out in. */
  axis?: "x" | "y";
  /** Remembers the position across pages, so the block travels from one to the next. */
  storageKey: string;
}

/** `track` is the positioned element holding both the links and the canvas. */
export function startNavHighlight(
  track: HTMLElement,
  canvas: HTMLCanvasElement,
  { axis = "x", storageKey }: Options,
) {
  const context = canvas.getContext("2d")!;
  const links = [...track.querySelectorAll("a")];
  const active = links.find((link) => link.ariaCurrent === "page");
  const accent = getComputedStyle(track).getPropertyValue("--color-accent");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let span: Span = [0, 0];
  let target: Span = [0, 0];
  let current: HTMLElement | undefined;
  let last = 0;
  let frame = 0;

  const spanOf = (link: HTMLElement): Span =>
    axis === "x"
      ? [link.offsetLeft, link.offsetLeft + link.offsetWidth]
      : [link.offsetTop, link.offsetTop + link.offsetHeight];

  const paint = (from: number, to: number, across: number, size: number) => {
    if (axis === "x") context.fillRect(from, across, to - from, size);
    else context.fillRect(across, from, size, to - from);
  };

  const draw = () => {
    const width = track.offsetWidth;
    const height = track.offsetHeight;
    const breadth = axis === "x" ? height : width;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#fff";

    // The further the edges have to go, the more they crumble.
    const travel = Math.max(Math.abs(target[0] - span[0]), Math.abs(target[1] - span[1]));
    const loose = Math.min(42, travel * 0.6);
    if (loose < 1) return paint(span[0], span[1], 0, breadth);

    const first = Math.floor((span[0] - loose) / CELL) * CELL;
    for (let along = first; along < span[1] + loose; along += CELL) {
      const center = along + CELL / 2;
      const inside = Math.min(center - span[0], span[1] - center);
      if (inside >= loose) {
        context.fillStyle = "#fff";
        paint(along, along + CELL, 0, breadth);
        continue;
      }
      for (let across = 0; across < breadth; across += CELL) {
        if (inside < (Math.random() * 2 - 1) * loose) continue;
        context.fillStyle = Math.random() < 0.3 ? accent : "#fff";
        paint(along, along + CELL, across, CELL);
      }
    }
  };

  const tick = (now: number) => {
    const dt = Math.min(now - last, 50);
    last = now;
    const forward = target[0] + target[1] > span[0] + span[1];
    span = span.map((edge, i) => {
      const leads = (i === 1) === forward;
      const next = edge + (target[i] - edge) * (1 - Math.exp(-dt / (leads ? LEAD_MS : TRAIL_MS)));
      return Math.abs(target[i] - next) < 0.75 ? target[i] : next;
    }) as Span;
    draw();
    frame = span[0] === target[0] && span[1] === target[1] ? 0 : requestAnimationFrame(tick);
  };

  const moveTo = (link: HTMLElement | undefined, instant = still.matches) => {
    if (link) {
      target = spanOf(link);
      // Coming from nothing: open from the middle of the link.
      if (!current) span = [(target[0] + target[1]) / 2, (target[0] + target[1]) / 2];
    } else {
      target = [(span[0] + span[1]) / 2, (span[0] + span[1]) / 2];
    }
    current = link;
    if (instant) {
      cancelAnimationFrame(frame);
      frame = 0;
      span = target;
      return draw();
    }
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    if (!track.offsetWidth) return;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = track.offsetWidth * scale;
    canvas.height = track.offsetHeight * scale;
    context.scale(scale, scale);
    if (current) target = spanOf(current);
    if (!frame) span = target;
    draw();
  };

  const previous = links[Number(sessionStorage.getItem(storageKey) ?? -1)];
  resize();
  if (previous && previous !== active) moveTo(previous, true);
  moveTo(active, still.matches || previous === active);
  sessionStorage.setItem(storageKey, String(active ? links.indexOf(active) : -1));

  for (const link of links) {
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") moveTo(link);
    });
  }
  track.addEventListener("pointerleave", () => moveTo(active));
  new ResizeObserver(resize).observe(track);
  document.fonts.ready.then(resize);
}
