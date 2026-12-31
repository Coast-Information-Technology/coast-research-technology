// Transparent canvas sculpture adapted from the approved CRT prototype.
// Keep frame state outside React so drawing never causes per-frame component renders.
type Vector = [number, number, number];
export type CapabilityAnimation = {
  togglePlaying: () => void;
  destroy: () => void;
};
type Callbacks = {
  onPlaying: (playing: boolean) => void;
  onReady?: () => void;
};

export function createCapabilityAnimation(
  panel: HTMLDivElement,
  canvas: HTMLCanvasElement,
  callbacks: Callbacks
): CapabilityAnimation | null {
  const context = canvas.getContext('2d');
  if (!context) return null;
  const ctx = context;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2,
    interval = 7300,
    transitionDuration = 1150;
  let active = 0,
    previous = 0,
    elapsed = 0,
    t = 0,
    transition = 1;
  let w = 1,
    h = 1,
    px = 0,
    py = 0,
    dx = 0,
    dy = 0;
  let play = !reduce.matches,
    visible = false,
    destroyed = false;
  let frameId = 0,
    last = 0,
    drawCost = 0,
    desktopInterval = 1000 / 30;
  let firstFrame = false;

  // Reuse rotation coefficients for every vertex in a frame.
  function projector(angle: number, tilt: number) {
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const c = Math.cos(tilt), s = Math.sin(tilt);
    return ([x, y, z]: Vector): Vector => {
      const X = x * ca + z * sa;
      const Z = -x * sa + z * ca;
      const Y = y * c - Z * s;
      const depth = y * s + Z * c;
      const q = 4.2 / (4.2 - depth);
      return [X * q, Y * q, depth];
    };
  }
  function shape(i: number, u: number, v: number, time: number): Vector {
    if (i === 0) {
      let R = 0.9 + 0.09 * Math.sin(3 * u + time * 0.8),
        r = 0.43 + 0.085 * Math.sin(3 * u + v + time * 0.9);
      return [
        (R + r * Math.cos(v)) * Math.cos(u),
        (R + r * Math.cos(v)) * Math.sin(u),
        r * Math.sin(v) + 0.12 * Math.sin(u * 2 + time * 0.55),
      ];
    }
    if (i === 1) {
      const a = (v / TAU - 0.5) * 0.94,
        twist = u * 1.5 + time * 0.6,
        R = 1.03 + a * Math.cos(twist);
      return [
        R * Math.cos(u),
        R * Math.sin(u),
        a * Math.sin(twist) + 0.1 * Math.sin(3 * u + time * 0.4),
      ];
    }
    const lat = v - Math.PI / 2;
    let R = 1.16 + 0.09 * Math.sin(4 * u + lat * 4 + time * 0.7);
    return [
      R * Math.cos(lat) * Math.cos(u),
      R * Math.sin(lat),
      R * Math.cos(lat) * Math.sin(u),
    ];
  }
  function drawShape(i: number, alpha: number) {
    if (alpha < 0.002) return;
    const cx = w * 0.5 + dx * 16,
      cy = h * 0.5 + dy * 12,
      scale = Math.min(w * 0.31, h * 0.31);
    const angle = t * 0.24 + dx * 0.38 + (0.3 + i * 0.3),
      tilt = 0.56 + dy * 0.30;
    const project = projector(angle, tilt);
    const palette = [
      ['#f7d9ff', '#cc91f5', '#7a2fa6'],
      ['#efe1ff', '#aa9af7', '#7655bc'],
      ['#fff1ff', '#eface7', '#ae57ce'],
    ][i];

    // Smooth translucent metallic surface: an original kinetic sculpture, rather than a dashboard.
    const nu = drawCost > 16 ? 32 : w < 480 ? 40 : 48,
      nv = drawCost > 16 ? 12 : i === 1 ? 12 : w < 480 ? 16 : 20,
      vmax = i === 2 ? Math.PI : TAU;
    const faces: { p: Vector[]; z: number; col: number[] }[] = [];
    const base = i === 1 ? [101, 54, 161] : i === 2 ? [137, 49, 147] : [104, 34, 148];
    // Share projected vertices between adjacent faces instead of recomputing them four times.
    const vertices: Vector[][] = Array.from({ length: nu + 1 }, (_, a) =>
      Array.from({ length: nv + 1 }, (_, b) =>
        project(shape(i, (a / nu) * TAU, (b / nv) * vmax, t))
      )
    );
    for (let a = 0; a < nu; a++)
      for (let b = 0; b < nv; b++) {
        const p = [
          vertices[a][b],
          vertices[a + 1][b],
          vertices[a + 1][b + 1],
          vertices[a][b + 1],
        ];
        // Direct vector arithmetic avoids several temporary arrays per face.
        const ax = p[1][0] - p[0][0], ay = p[1][1] - p[0][1], az = p[1][2] - p[0][2];
        const bx = p[3][0] - p[0][0], by = p[3][1] - p[0][1], bz = p[3][2] - p[0][2];
        const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
        const m = Math.hypot(nx, ny, nz) || 1;
        const lit = Math.min(1, Math.abs(-0.48 * nx - 0.71 * ny + 0.52 * nz) / m);
        const edge = 1 - Math.min(1, Math.abs(nz) / m);
        const rim = edge * edge, spec = Math.pow(lit, 8);
        const z = (p[0][2] + p[1][2] + p[2][2] + p[3][2]) / 4;
        const strength = 0.16 + 0.52 * lit + 0.18 * rim;
        const highlight = spec * 0.4 + rim * 0.16;
        const col = [
          Math.min(255, Math.round(base[0] * strength + 154 * lit + 129 * highlight)),
          Math.min(255, Math.round(base[1] * strength + 113 * lit + 143 * highlight)),
          Math.min(255, Math.round(base[2] * strength + 187 * lit + 94 * highlight)),
        ];
        faces.push({ p, z, col });
      }
    faces.sort((a, b) => a.z - b.z);
    ctx.save();
    ctx.globalAlpha = alpha * 0.91;
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = 1.1;
    for (const f of faces) {
      ctx.fillStyle = ctx.strokeStyle = 'rgb(' + f.col.join(',') + ')';
      ctx.beginPath();
      f.p.forEach((p, k) =>
        k
          ? ctx.lineTo(cx + p[0] * scale, cy + p[1] * scale)
          : ctx.moveTo(cx + p[0] * scale, cy + p[1] * scale)
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    // Draw the luminous wire detail from the already projected mesh, rather
    // than recalculating thousands of points for the overlay every frame.
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const bandCount = i === 2 ? nv + 1 : nv;
    for (let b = 0; b < bandCount; b++) {
      let zsum = 0;
      for (let a = 0; a <= nu; a++) zsum += vertices[a][b][2];
      const depth = zsum / (nu + 1);
      ctx.globalAlpha = alpha * (0.13 + 0.14 * (0.5 + depth * 0.25));
      ctx.strokeStyle = b % 5 === 0 ? palette[0] : b % 2 ? palette[1] : palette[2];
      ctx.lineWidth = b % 5 === 0 ? 1.3 : 0.75;
      ctx.beginPath();
      for (let a = 0; a <= nu; a++) {
        const p = vertices[a][b];
        if (a) ctx.lineTo(cx + p[0] * scale, cy + p[1] * scale);
        else ctx.moveTo(cx + p[0] * scale, cy + p[1] * scale);
      }
      ctx.stroke();
    }
    const lines = i === 2 ? (w < 480 ? 20 : 28) : 16;
    for (let j = 0; j < lines; j++) {
      const a = Math.round((j / lines) * nu);
      ctx.globalAlpha = alpha * (i === 2 ? 0.14 : 0.09);
      ctx.strokeStyle = palette[0];
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let b = 0; b <= nv; b++) {
        const p = vertices[a][b];
        if (b) ctx.lineTo(cx + p[0] * scale, cy + p[1] * scale);
        else ctx.moveTo(cx + p[0] * scale, cy + p[1] * scale);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function render() {
    if (destroyed || w <= 1 || h <= 1) return;
    const start = performance.now();
    ctx.clearRect(0, 0, w, h);
    // Ease in/out so the new form arrives gently instead of fading linearly.
    const blend = transition * transition * (3 - 2 * transition);
    if (blend < 1) drawShape(previous, 1 - blend);
    drawShape(active, blend);
    if (!firstFrame) { firstFrame = true; callbacks.onReady?.(); }
    const cost = performance.now() - start;
    drawCost = drawCost ? drawCost * 0.9 + cost * 0.1 : cost;
  }
  function selectStage(stage: number) {
    if (stage < 0 || stage > 2 || !Number.isInteger(stage)) return;
    elapsed = 0;
    if (stage !== active) {
      previous = active;
      active = stage;
      transition = reduce.matches || !play ? 1 : 0;
    }
    render();
    schedule();
  }
  function canAnimate() {
    return play && visible && !document.hidden && !destroyed;
  }
  function schedule() {
    if (!canAnimate()) {
      cancelAnimationFrame(frameId);
      frameId = 0;
      last = 0;
    } else if (!frameId) {
      frameId = requestAnimationFrame(frame);
    }
  }
  function frame(now: number) {
    frameId = 0;
    if (!canAnimate()) {
      last = 0;
      return;
    }
    // Keep the sculpture smooth without monopolizing slower laptops' CPUs.
    if (drawCost > 12) desktopInterval = 1000 / 24;
    else if (drawCost < 8) desktopInterval = 1000 / 30;
    const target = Math.max(desktopInterval, Math.min(100, drawCost * 2.5));
    const dt = last ? now - last : target;
    if (dt >= target - 1) {
      last = now;
      const step = Math.min(dt, 80);
      t += step * 0.001;
      elapsed += step;
      transition = Math.min(1, transition + step / transitionDuration);
      const easing = 1 - Math.exp(-step / 340);
      dx += (px - dx) * easing;
      dy += (py - dy) * easing;
      if (elapsed >= interval) selectStage((active + 1) % 3);
      else render();
    }
    schedule();
  }
  function setPlaying(playing: boolean) {
    play = playing;
    if (!play && reduce.matches) transition = 1;
    callbacks.onPlaying(play);
    render();
    schedule();
  }
  function resize() {
    const bounds = panel.getBoundingClientRect();
    if (w === bounds.width && h === bounds.height) return;
    w = bounds.width;
    h = bounds.height;
    // Lower the canvas pixel budget on high-DPI phones without shrinking it visually.
    const dpr = Math.min(window.devicePixelRatio || 1, w < 480 ? 1.25 : 1.5);
    const pixelWidth = Math.max(1, Math.round(w * dpr));
    const pixelHeight = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Draw immediately; the IntersectionObserver only governs subsequent animation.
    render();
  }
  function pointerMove(event: PointerEvent) {
    if (!play || reduce.matches || event.pointerType === 'touch') return;
    const bounds = panel.getBoundingClientRect();
    px = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
    py = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;
  }
  function pointerLeave() {
    px = 0;
    py = 0;
  }
  function motionChange() {
    if (reduce.matches) setPlaying(false);
  }

  const resizeObserver = new ResizeObserver(resize);
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      // A sliver of the panel below the mobile fold should not run a full animation.
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      if (entry.isIntersecting && !drawCost) render();
      schedule();
    },
    { threshold: [0, 0.5] }
  );
  resizeObserver.observe(panel);
  intersectionObserver.observe(panel);
  panel.addEventListener('pointermove', pointerMove, { passive: true });
  panel.addEventListener('pointerleave', pointerLeave);
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener('change', motionChange);
  callbacks.onPlaying(play);
  resize();

  return {
    togglePlaying: () => setPlaying(!play),
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      panel.removeEventListener('pointermove', pointerMove);
      panel.removeEventListener('pointerleave', pointerLeave);
      document.removeEventListener('visibilitychange', schedule);
      reduce.removeEventListener('change', motionChange);
    },
  };
}
