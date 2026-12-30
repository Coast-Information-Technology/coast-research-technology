'use client';

import { useEffect, useRef, useState } from 'react';
import type { CapabilityAnimation } from './capability-animation';
import styles from './sculpture.module.css';

export default function CapabilityMotion() {
  const visual = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<CapabilityAnimation | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);


  useEffect(() => {
    setReady(false);
    setPlaying(false);
    if (!visual.current || !canvas.current) return;
    const panel = visual.current;
    const surface = canvas.current;
    let disposed = false;
    let current: CapabilityAnimation | null = null;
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
  }, []);

  return (
    <div ref={visual} className={styles.visual} data-ready={ready}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.poster} src="/media/home/crt-sculpture-poster.webp" alt="" width={720} height={720} decoding="async" />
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
    </div>
  );
}
