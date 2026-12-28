'use client';

import { useEffect, useRef, useState } from 'react';
import type { CapabilityAnimation } from './capability-animation';
import styles from './hero.module.css';

// Keep this in sync with the hero's desktop split-layout breakpoint.
const DESKTOP_QUERY = '(min-width: 901px)';

export default function CapabilityMotion() {
  const visual = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<CapabilityAnimation | null>(null);
  const [desktop, setDesktop] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!desktop || !visual.current || !canvas.current) return;
    const panel = visual.current;
    const surface = canvas.current;
    let disposed = false;
    let current: CapabilityAnimation | null = null;
    setPlaying(false);
    // Phones never mount a canvas or download the sculpture rendering module.
    void import('./capability-animation')
      .then(({ createCapabilityAnimation }) => {
        if (disposed) return;
        current = createCapabilityAnimation(panel, surface, { onPlaying: setPlaying });
        animation.current = current;
      })
      .catch(() => {
        // A decorative asset is optional; the hero's text and links stay available.
      });

    return () => {
      disposed = true;
      current?.destroy();
      if (animation.current === current) animation.current = null;
    };
  }, [desktop]);

  if (!desktop) return null;

  return (
    <div ref={visual} className={styles.visual}>
      <button
        type="button"
        className={styles.sculpture}
        aria-label={playing ? 'Pause decorative sculpture animation' : 'Play decorative sculpture animation'}
        title={playing ? 'Pause animation' : 'Play animation'}
        onClick={() => animation.current?.togglePlaying()}
      >
        <canvas ref={canvas} aria-hidden="true" />
      </button>
    </div>
  );
}
