'use client';

import { useEffect, useRef, useState } from 'react';
import {
  createCapabilityAnimation,
  type CapabilityAnimation,
} from './capability-animation';
import styles from './hero.module.css';

export default function CapabilityMotion() {
  const visual = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<CapabilityAnimation | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!visual.current || !canvas.current) return;
    animation.current = createCapabilityAnimation(visual.current, canvas.current, {
      onPlaying: setPlaying,
    });
    return () => {
      animation.current?.destroy();
      animation.current = null;
    };
  }, []);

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
