// Fills an element with small squares spreading from a point.

interface Options {
  size?: number;
  enter?: number;
  leave?: number;
  /** Paints over the content instead of behind it. */
  above?: boolean;
  onCleared?: () => void;
}

export function createPixelFill(
  element: HTMLElement,
  { size = 12, enter = 340, leave = 220, above = false, onCleared }: Options = {},
) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = `absolute inset-0 size-full pointer-events-none ${above ? "z-1" : "-z-1"}`;
  element.prepend(canvas);
  const context = canvas.getContext("2d")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let cols = 0;
  let thresholds = new Float32Array(0);
  let progress = 0;
  let target = 0;
  let last = 0;
  let frame = 0;

  // Viewport coordinates of the point the squares spread from.
  const measure = (clientX: number, clientY: number) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    canvas.width = Math.ceil(width);
    canvas.height = Math.ceil(height);
    const style = getComputedStyle(element);
    context.fillStyle =
      style.getPropertyValue("--pixel-fill") || style.getPropertyValue("--ui-bg-inverted");
    cols = Math.ceil(width / size);
    const rows = Math.ceil(height / size);
    const x = (clientX - left) / size;
    const y = (clientY - top) / size;
    const reach = Math.hypot(Math.max(x, cols - x), Math.max(y, rows - y));
    thresholds = Float32Array.from({ length: cols * rows }, (_, i) => {
      const distance = Math.hypot((i % cols) + 0.5 - x, Math.floor(i / cols) + 0.5 - y);
      return (distance / reach) * 0.65 + Math.random() * 0.35;
    });
  };

  const draw = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    thresholds.forEach((threshold, i) => {
      if (threshold > progress) return;
      context.fillRect((i % cols) * size, Math.floor(i / cols) * size, size, size);
    });
    element.toggleAttribute("data-filled", progress > 0.3);
    if (!target && !progress) onCleared?.();
  };

  const tick = (now: number) => {
    const step = (now - last) / (target ? enter : leave);
    last = now;
    progress = target ? Math.min(1, progress + step) : Math.max(0, progress - step);
    draw();
    if (progress !== target) frame = requestAnimationFrame(tick);
  };

  const run = (value: number) => {
    target = value;
    cancelAnimationFrame(frame);
    if (still.matches) {
      progress = value;
      return draw();
    }
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  return {
    fill(clientX: number, clientY: number) {
      if (progress === 0) measure(clientX, clientY);
      run(1);
    },
    clear: () => run(0),
    /** Covers the whole element at once, ready to be cleared. */
    cover() {
      const { left, top, width, height } = element.getBoundingClientRect();
      measure(left + width / 2, top + height / 2);
      progress = 1;
      draw();
    },
  };
}

export function attachPixelFill(element: HTMLElement) {
  const pixels = createPixelFill(element);
  element.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") pixels.fill(event.clientX, event.clientY);
  });
  element.addEventListener("pointerleave", pixels.clear);
}
