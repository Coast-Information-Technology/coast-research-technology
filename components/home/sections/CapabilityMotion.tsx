'use client';

import { useEffect, useRef, useState } from 'react';
import type { CapabilityAnimation } from './capability-animation';
import styles from './hero.module.css';

const DESKTOP_QUERY = '(min-width: 901px)';
const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export default function CapabilityMotion() {
  const visual = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<CapabilityAnimation | null>(null);
  const [desktop, setDesktop] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setReady(false);
    setPlaying(false);
    if (!desktop || !visual.current || !canvas.current) return;
    const panel = visual.current;
    const surface = canvas.current;
    let disposed = false;
    let current: CapabilityAnimation | null = null;
    // Phones do not mount a canvas or download the rendering module.
    void import('./capability-animation').then(({createCapabilityAnimation}) => {
      if (disposed) return;
      current = createCapabilityAnimation(panel, surface, {
        onPlaying: (value) => { if (!disposed) setPlaying(value); },
        onReady: () => { if (!disposed) setReady(true); },
      });
      animation.current = current;
    }).catch(() => {
      // Keep the matching original poster visible if animation cannot load.
    });

    return () => {
      disposed = true;
      current?.destroy();
      if (animation.current === current) animation.current = null;
    };
  }, [desktop]);

  return (
    <div ref={visual} className={styles.visual} data-ready={ready}>
      <picture className={styles.poster} aria-hidden="true">
        <source media={DESKTOP_QUERY} srcSet="/media/home/crt-sculpture-poster.webp" type="image/webp" />
        {/* The desktop-only source provides a real frame immediately, not a spinner. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EMPTY_IMAGE} alt="" width={720} height={720} loading="eager" decoding="async" fetchPriority="high" />
      </picture>
      {desktop && (
        <button
          type="button"
          className={styles.sculpture}
          aria-label={playing ? 'Pause decorative sculpture animation' : 'Play decorative sculpture animation'}
          title={playing ? 'Pause animation' : 'Play animation'}
          disabled={!ready}
          onClick={() => animation.current?.togglePlaying()}
        >
          <canvas ref={canvas} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
