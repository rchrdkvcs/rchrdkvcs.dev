// Halftone field of small squares drawn in a single WebGL fragment shader.
// Squares react to the pointer through a low-resolution "heat" grid kept on the CPU,
// and an optional photo is assembled out of the same squares.

const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes, uGrid, uFade;
uniform vec3 uInk, uAccent;
uniform vec4 uRect; // photo: center x, center y, size, rotation
uniform float uDpr, uTime, uReveal, uCell, uDensity;
uniform sampler2D uPhoto, uHeat;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(hash(i), hash(i + vec2(1, 0)), f.x),
    mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// Square centered in its cell, snapped to device pixels so edges stay crisp.
float square(vec2 f, float size, float cell) {
  float px = floor(clamp(size, 0., 1.) * cell * uDpr + .5) / (cell * uDpr);
  vec2 d = abs(f - .5);
  return px <= 0. ? 0. : step(max(d.x, d.y), px * .5 + .001);
}

float heatAt(vec2 p) { return texture2D(uHeat, (floor(p / uCell) + .5) / uGrid).r; }

vec4 field(vec2 p) {
  vec2 id = floor(p / uCell);
  float t = uTime;
  vec2 warp = vec2(noise(id * .03 + t * .05), noise(id * .03 - t * .04 + 9.)) * 2.2;
  float w = noise(id * vec2(.022, .045) + warp + vec2(t * .05, 0.));
  float s = smoothstep(.38, .95, w) * uDensity;
  s *= clamp((p.y / uRes.y - uFade.y) / (uFade.x - uFade.y), 0., 1.);
  float heat = heatAt(p);
  float on = step(hash(id), uReveal * 1.6);
  float size = max(s, heat * .85) * on;
  float accent = max(step(.3, heat), step(.9975, hash(id + floor(t * .35 + hash(id) * 9.))));
  float mask = square(fract(p / uCell), size, uCell);
  return vec4(mix(uInk, uAccent, accent), 1.) * mask * mix(.62, 1., accent);
}

vec4 photo(vec2 p) {
  float size = uRect.z;
  if (size <= 0.) return vec4(0.);
  float c = cos(uRect.w), s = sin(uRect.w);
  vec2 d = p - uRect.xy;
  vec2 q = vec2(c * d.x + s * d.y, c * d.y - s * d.x) / size + .5;
  if (q.x > 1. || q.y < 0. || q.y > 1.) return vec4(0.);

  float n = floor(size / uCell + .5);
  float cell = size / n;
  vec2 id = floor(q * n);
  vec4 result = vec4(0.);

  // Debris torn off the left edge, drifting away and shrinking.
  if (q.x < .3) {
    float speed = 1.2 + hash(vec2(id.y, 7.)) * 3.2;
    float x = q.x * n + uTime * speed;
    vec2 did = vec2(floor(x), id.y);
    float away = max(0., .12 - q.x);
    float density = exp(-away * 5.) * .62 * smoothstep(1., .75, away);
    density *= .35 + 1.1 * noise(vec2(id.y * .16, uTime * .12));
    float h = hash(did);
    float body = step(h, density) * step(hash(did + 3.), uReveal * 1.4 - .4);
    float mask = square(vec2(fract(x), fract(q.y * n)), (1. - away * .9) * (.45 + .55 * hash(did + 1.)), cell);
    vec3 color = mix(vec3(.03), uAccent, step(.94, hash(did + 5.)));
    result = vec4(color, 1.) * body * mask;
  }
  if (q.x < 0.) return result;

  // Loading: the picture sharpens in visible steps before the real pixels show.
  float grid = uReveal < .4 ? n / 6. : uReveal < .58 ? n / 4. : uReveal < .76 ? n / 2. : n;
  vec2 gid = floor(q * grid);
  float shown = step(hash(gid + 11.), uReveal * 2.6);

  // Erosion of the left edge.
  float edge = q.x + (noise(vec2(id.y * .16, uTime * .12)) - .5) * .22;
  float eroded = smoothstep(.24, .0, edge);
  shown *= step(eroded, hash(id) * .98 + .01);
  if (shown < .5) return result;

  vec2 mid = ((id + .5) / n - .5) * size;
  vec2 world = vec2(c * mid.x - s * mid.y, s * mid.x + c * mid.y) + uRect.xy;
  float heat = heatAt(world);
  bool sharp = uReveal >= .9 && heat < .06;
  vec2 at = sharp ? q : heat >= .06 ? (id + .5) / n : (gid + .5) / grid;
  vec4 tex = texture2D(uPhoto, at);
  vec3 color = tex.rgb * tex.a;
  if (heat < .06) return vec4(color, 1.);

  float mask = square(fract(q * n), 1. - heat * .75, cell);
  color = mix(color * 1.15, uAccent, step(.55, heat) * step(hash(id + 21.), .4));
  return vec4(color, 1.) * mask;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  vec4 top = photo(p);
  gl_FragColor = top + field(p) * (1. - top.a);
}`;

const CELL = 8;
const TILT = -2 * (Math.PI / 180);
const REVEAL_MS = 1500;

type Rgb = [number, number, number];
const INK: Record<string, Rgb> = { dark: [0.07, 0.07, 0.07], light: [0.8, 0.8, 0.8] };
const ACCENT: Rgb = [15 / 255, 83 / 255, 1];

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function createTexture(gl: WebGLRenderingContext, unit: number, filter: number) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
}

/** Starts the field on a canvas. Resolves to false when WebGL is unavailable. */
export async function startPixelField(canvas: HTMLCanvasElement): Promise<boolean> {
  const host = canvas.parentElement!;
  const slot = host.querySelector<HTMLElement>("[data-field-photo]");
  const img = slot?.querySelector("img");

  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  const program = gl && compile(gl);
  if (!gl || !program) return false;
  if (img) await img.decode();

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    res: uniform("uRes"),
    grid: uniform("uGrid"),
    dpr: uniform("uDpr"),
    time: uniform("uTime"),
    reveal: uniform("uReveal"),
    rect: uniform("uRect"),
    fade: uniform("uFade"),
  };
  const [fadeFrom = 0, fadeTo = 1] = (canvas.dataset.fade ?? "").split(",").map(Number);
  gl.uniform1f(uniform("uCell"), CELL);
  gl.uniform1f(uniform("uDensity"), Number(canvas.dataset.density ?? 0.6));
  gl.uniform3fv(uniform("uInk"), INK[canvas.dataset.tone ?? "dark"]);
  gl.uniform3fv(uniform("uAccent"), ACCENT);
  gl.uniform1i(uniform("uPhoto"), 0);
  gl.uniform1i(uniform("uHeat"), 1);

  createTexture(gl, 0, gl.LINEAR);
  if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  createTexture(gl, 1, gl.NEAREST);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let cols = 1;
  let rows = 1;
  let heat = new Float32Array(1);
  let bytes = new Uint8Array(1);
  let rect = { x: 0, y: 0, size: 0 };
  let ripples: { x: number; y: number; age: number }[] = [];
  let pointer: { x: number; y: number } | null = null;
  let tilt = TILT;
  let tiltTarget = TILT;
  let elapsed = 0;
  let revealed = 0;
  let last = 0;
  let frame = 0;
  let visible = false;

  const resize = () => {
    const { width, height, left, top } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    cols = Math.ceil(width / CELL);
    rows = Math.ceil(height / CELL);
    heat = new Float32Array(cols * rows);
    bytes = new Uint8Array(cols * rows);
    if (slot) {
      const box = slot.getBoundingClientRect();
      rect = {
        x: box.left - left + box.width / 2,
        y: box.top - top + box.height / 2,
        size: box.width,
      };
      // Ends right below the photo, whatever the layout, to keep the text under it clear.
      gl.uniform2f(u.fade, rect.y / height, (rect.y + rect.size * 0.62) / height);
    } else {
      gl.uniform2f(u.fade, fadeFrom, fadeTo);
    }
    gl.uniform2f(u.res, width, height);
    gl.uniform2f(u.grid, cols, rows);
    gl.uniform1f(u.dpr, dpr);
    draw();
  };

  // Heats every cell in reach of a point, with a noisy rim so the trail stays grainy.
  const stamp = (x: number, y: number, radius: number, strength: (distance: number) => number) => {
    const cx = x / CELL;
    const cy = y / CELL;
    for (let j = Math.max(0, Math.floor(cy - radius)); j < Math.min(rows, cy + radius); j++) {
      for (let i = Math.max(0, Math.floor(cx - radius)); i < Math.min(cols, cx + radius); i++) {
        const value =
          strength(Math.hypot(i + 0.5 - cx, j + 0.5 - cy)) * (0.55 + Math.random() * 0.45);
        const index = j * cols + i;
        if (value > heat[index]) heat[index] = value;
      }
    }
  };

  function draw() {
    for (let i = 0; i < heat.length; i++) bytes[i] = Math.min(1, heat[i]) * 255;
    gl!.texImage2D(
      gl!.TEXTURE_2D,
      0,
      gl!.LUMINANCE,
      cols,
      rows,
      0,
      gl!.LUMINANCE,
      gl!.UNSIGNED_BYTE,
      bytes,
    );
    gl!.uniform1f(u.time, elapsed / 1000 + 20);
    gl!.uniform1f(u.reveal, still.matches ? 1 : Math.min(1, revealed / REVEAL_MS));
    gl!.uniform4f(u.rect, rect.x, rect.y, rect.size, tilt);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  const tick = (now: number) => {
    // Clamped so the scene resumes where it paused instead of jumping ahead.
    const dt = Math.min(now - last, 50);
    // Follows the clock more closely, so slow devices do not stay on a coarse portrait.
    revealed += Math.min(now - last, 250);
    last = now;
    elapsed += dt;
    const decay = Math.exp(-dt / 420);
    for (let i = 0; i < heat.length; i++) heat[i] = heat[i] < 0.02 ? 0 : heat[i] * decay;
    ripples = ripples.filter((ripple) => (ripple.age += dt) < 900);
    for (const { x, y, age } of ripples) {
      const radius = age / 22;
      const power = 1 - age / 900;
      stamp(x, y, radius + 2, (d) => (Math.abs(d - radius) < 1.6 ? power : 0));
    }
    tilt += (tiltTarget - tilt) * (1 - Math.exp(-dt / 180));
    draw();
    frame = requestAnimationFrame(tick);
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    if (still.matches) {
      heat.fill(0);
      draw();
    } else if (visible) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const locate = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top, width: box.width };
  };

  host.addEventListener("pointermove", (event) => {
    if (still.matches) return;
    const next = locate(event);
    const from = pointer ?? next;
    const steps = Math.min(
      24,
      Math.ceil(Math.hypot(next.x - from.x, next.y - from.y) / (CELL * 2)),
    );
    for (let i = 1; i <= steps; i++) {
      const k = i / steps;
      stamp(from.x + (next.x - from.x) * k, from.y + (next.y - from.y) * k, 7, (d) =>
        Math.max(0, 1 - d / 7),
      );
    }
    pointer = next;
    tiltTarget = TILT + (next.x / next.width - 0.5) * 0.06;
  });
  host.addEventListener("pointerleave", () => {
    pointer = null;
    tiltTarget = TILT;
  });
  host.addEventListener("pointerdown", (event) => {
    if (!still.matches) ripples.push({ ...locate(event), age: 0 });
  });

  canvas.addEventListener("webglcontextlost", () => {
    cancelAnimationFrame(frame);
    delete host.dataset.fieldReady;
  });
  still.addEventListener("change", sync);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);

  resize();
  host.dataset.fieldReady = "";
  return true;
}
