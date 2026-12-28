// Canvas geometry, lighting, particles and orbit lines adapted from the approved CRT prototype.
// Keep frame state outside React so drawing never causes per-frame component renders.
type Vector = [number, number, number];
export type CapabilityAnimation = {
  selectStage: (stage: number) => void;
  togglePlaying: () => void;
  destroy: () => void;
};
type Callbacks = {
  onStage: (stage: number, animate: boolean) => void;
  onPlaying: (playing: boolean) => void;
};

export function createCapabilityAnimation(
  panel: HTMLDivElement,
  canvas: HTMLCanvasElement,
  tracks: (HTMLElement | null)[],
  callbacks: Callbacks
): CapabilityAnimation | null {
  const context = canvas.getContext('2d');
  if (!context) return null;
  const ctx = context;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2,
    interval = 6500;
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
    last = 0;

  function project(p: Vector, angle: number, tilt: number): Vector {
    let [x, y, z] = p;
    let ca = Math.cos(angle),
      sa = Math.sin(angle);
    let X = x * ca + z * sa,
      Z = -x * sa + z * ca;
    const c = Math.cos(tilt),
      s = Math.sin(tilt),
      Y = y * c - Z * s;
    Z = y * s + Z * c;
    const q = 4.2 / (4.2 - Z);
    return [X * q, Y * q, Z];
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
    const cx = w * 0.51 + dx * 35,
      // Leave the original sculpture room above the captions on narrow panels.
      cy = h * (w < 480 ? 0.36 : 0.395) + dy * 25,
      scale = Math.min(w * (w < 480 ? 0.22 : 0.25), h * 0.215);
    let angle = t * 0.28 + dx * 0.45 + (0.3 + i * 0.3),
      tilt = 0.56 + dy * 0.36;
    let palette = [
      ['#f7d9ff', '#cc91f5', '#7a2fa6'],
      ['#efe1ff', '#aa9af7', '#7655bc'],
      ['#fff1ff', '#eface7', '#ae57ce'],
    ][i];

    // Smooth translucent metallic surface: an original kinetic sculpture, rather than a dashboard.
    const nu = 64,
      nv = i === 1 ? 12 : 24,
      vmax = i === 2 ? Math.PI : TAU;
    const faces: { p: Vector[]; z: number; col: number[] }[] = [];
    // Share projected vertices between adjacent faces instead of recomputing them four times.
    const vertices: Vector[][] = Array.from({ length: nu + 1 }, (_, a) =>
      Array.from({ length: nv + 1 }, (_, b) =>
        project(shape(i, (a / nu) * TAU, (b / nv) * vmax, t), angle, tilt)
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
        const A = p[1].map((n, k) => n - p[0][k]),
          B = p[3].map((n, k) => n - p[0][k]);
        const N = [
            A[1] * B[2] - A[2] * B[1],
            A[2] * B[0] - A[0] * B[2],
            A[0] * B[1] - A[1] * B[0],
          ],
          m = Math.hypot(...N) || 1;
        const normal = N.map((n) => n / m);
        const lit = Math.max(
          0,
          Math.abs(-0.48 * normal[0] - 0.71 * normal[1] + 0.52 * normal[2])
        );
        const rim = Math.pow(1 - Math.min(1, Math.abs(normal[2])), 2),
          spec = Math.pow(lit, 8),
          z = p.reduce((sum, q) => sum + q[2], 0) / 4;
        let base =
          i === 1 ? [101, 54, 161] : i === 2 ? [137, 49, 147] : [104, 34, 148];
        const strength = 0.16 + 0.52 * lit + 0.18 * rim,
          highlight = spec * 0.4 + rim * 0.16;
        const col = base.map((v, k) =>
          Math.min(
            255,
            Math.round(
              v * strength +
                [154, 113, 187][k] * lit +
                [129, 143, 94][k] * highlight
            )
          )
        );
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
    const bands = i === 2 ? 20 : 30;
    const points = 80;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let j = 0; j < bands; j++) {
      let v = i === 2 ? (j / (bands - 1)) * Math.PI : (j / bands) * TAU;
      let zsum = 0,
        arr = [];
      for (let k = 0; k <= points; k++) {
        let u = (k / points) * TAU;
        const p = project(shape(i, u, v, t), angle, tilt);
        arr.push(p);
        zsum += p[2];
      }
      let depth = zsum / (points + 1);
      ctx.globalAlpha = alpha * (0.13 + 0.14 * (0.5 + depth * 0.25));
      ctx.strokeStyle =
        j % 5 === 0 ? palette[0] : j % 2 ? palette[1] : palette[2];
      ctx.lineWidth = j % 5 === 0 ? 1.3 : 0.75;
      ctx.beginPath();
      arr.forEach((p, k) =>
        k
          ? ctx.lineTo(cx + p[0] * scale, cy + p[1] * scale)
          : ctx.moveTo(cx + p[0] * scale, cy + p[1] * scale)
      );
      ctx.stroke();
    }
    const lines = i === 2 ? 36 : 16;
    for (let j = 0; j < lines; j++) {
      const u = (j / lines) * TAU;
      ctx.globalAlpha = alpha * (i === 2 ? 0.14 : 0.09);
      ctx.strokeStyle = palette[0];
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let k = 0; k <= 54; k++) {
        let v = ((i === 2 ? Math.PI : TAU) * k) / 54;
        const p = project(shape(i, u, v, t), angle, tilt);
        k
          ? ctx.lineTo(cx + p[0] * scale, cy + p[1] * scale)
          : ctx.moveTo(cx + p[0] * scale, cy + p[1] * scale);
      }
      ctx.stroke();
    }
    // A handful of luminous particles run along the geometry.
    for (let j = 0; j < 29; j++) {
      let u = (j * 2.399 + t * 0.23) % TAU,
        v = i === 2 ? (j * 0.77) % Math.PI : (j * 0.77) % TAU;
      const p = project(shape(i, u, v, t), angle, tilt),
        r = 1.25 + Math.max(0, p[2]) * 0.9;
      ctx.globalAlpha = alpha * (0.35 + Math.max(0, p[2]) * 0.3);
      ctx.fillStyle = palette[0];
      ctx.shadowBlur = 7;
      ctx.shadowColor = palette[1];
      ctx.beginPath();
      ctx.arc(cx + p[0] * scale, cy + p[1] * scale, r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawBackground() {
    const cx = w * 0.51,
      cy = h * 0.405,
      r = Math.min(w, h) * 0.63;
    let bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
    bg.addColorStop(0, 'rgba(184,102,229,.16)');
    bg.addColorStop(0.48, 'rgba(107,52,155,.10)');
    bg.addColorStop(1, 'rgba(70,20,102,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.strokeStyle = 'rgba(230,190,247,.105)';
    ctx.lineWidth = 0.6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        Math.min(w * 0.42, 295) - i * 15,
        h * 0.25 - i * 9,
        -0.34,
        0,
        TAU
      );
      ctx.stroke();
    }
    for (let i = 0; i < 63; i++) {
      let z = Math.sin(i * 8.57 + 1.2) * 0.5 + 0.5,
        x = ((((Math.sin(i * 19.347) * 43758) % 1) + 1) % 1) * w,
        y = ((((Math.cos(i * 13.713) * 27358) % 1) + 1) % 1) * h * 0.76;
      ctx.fillStyle = 'rgba(232,195,255,' + (0.06 + z * 0.26) + ')';
      ctx.beginPath();
      ctx.arc(x, y, i % 7 === 0 ? 1.4 : 0.65, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function updateProgress() {
    tracks.forEach((track, index) => {
      if (track)
        track.style.transform =
          'scaleX(' +
          (index === active ? (play ? elapsed / interval : 1) : 0) +
          ')';
    });
  }
  function render() {
    if (destroyed || w <= 1 || h <= 1) return;
    ctx.clearRect(0, 0, w, h);
    drawBackground();
    if (transition < 1) drawShape(previous, 1 - transition);
    drawShape(active, transition);
    updateProgress();
  }
  function selectStage(stage: number) {
    if (stage < 0 || stage > 2 || !Number.isInteger(stage)) return;
    elapsed = 0;
    if (stage !== active) {
      previous = active;
      active = stage;
      transition = reduce.matches || !play ? 1 : 0;
      callbacks.onStage(stage, !reduce.matches && play);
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
    // Cap drawing to 30fps while retaining the prototype's timing and 750ms shape crossfade.
    const dt = last ? now - last : 1000 / 30;
    if (dt >= 1000 / 30 - 1) {
      last = now;
      const step = Math.min(dt, 80);
      t += step * 0.001;
      elapsed += step;
      transition = Math.min(1, transition + step / 750);
      dx += (px - dx) * 0.09;
      dy += (py - dy) * 0.09;
      if (elapsed >= interval) selectStage((active + 1) % 3);
      else render();
    }
    schedule();
  }
  function setPlaying(playing: boolean) {
    play = playing;
    if (!play) {
      transition = 1;
      // Finish a pending caption fade immediately when motion is stopped.
      callbacks.onStage(active, false);
    }
    callbacks.onPlaying(play);
    render();
    schedule();
  }
  function resize() {
    const bounds = panel.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = bounds.width;
    h = bounds.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (visible) render();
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
      if (entry.isIntersecting) render();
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
    selectStage,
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
