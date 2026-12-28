'use client';

import { useEffect, useRef, useState } from 'react';
import {
  createCapabilityAnimation,
  type CapabilityAnimation,
} from './capability-animation';
import styles from './hero.module.css';

// Proposed panel copy from the approved prototype; the homepage message stays in HeroSection.
const stages = [
  {
    label: 'Develop',
    phase: '01 / Develop Capability',
    title: 'Ideas take shape.',
    description:
      'Learning, thinking and building the foundations of real systems.',
  },
  {
    label: 'Demonstrate',
    phase: '02 / Demonstrate Capability',
    title: 'Systems come alive.',
    description:
      'Turning practical knowledge and engineering into working solutions.',
  },
  {
    label: 'Extend',
    phase: '03 / Extend Capability',
    title: 'Impact moves outward.',
    description:
      'Connecting developed capability with real-world opportunities.',
  },
];

export default function CapabilityMotion() {
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tracks = useRef<(HTMLElement | null)[]>([]);
  const animation = useRef<CapabilityAnimation | null>(null);
  const [active, setActive] = useState(0);
  const [captionStage, setCaptionStage] = useState(0);
  const [fading, setFading] = useState(false);
  // Static server markup; motion starts only after checking the user's preference.
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!panel.current || !canvas.current) return;
    let captionTimer: ReturnType<typeof setTimeout>;
    animation.current = createCapabilityAnimation(
      panel.current,
      canvas.current,
      tracks.current,
      {
        onStage(stage, animate) {
          setActive(stage);
          clearTimeout(captionTimer);
          setFading(animate);
          if (animate) {
            captionTimer = setTimeout(() => {
              setCaptionStage(stage);
              setFading(false);
            }, 160);
          } else {
            setCaptionStage(stage);
          }
        },
        onPlaying: setPlaying,
      }
    );
    return () => {
      clearTimeout(captionTimer);
      animation.current?.destroy();
      animation.current = null;
    };
  }, []);

  const caption = stages[captionStage];
  return (
    <div
      ref={panel}
      className={styles.visual}
      data-stage={active}
      role="group"
      aria-label="Interactive capability visualization"
    >
      <canvas ref={canvas} aria-hidden="true" />
      <div className={styles.visualTop}>
        <p className={styles.label}>THE CAPABILITY IN MOTION</p>
        <div className={styles.mark} aria-hidden="true">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="14" cy="14" r="10" />
            <ellipse
              cx="14"
              cy="14"
              rx="4.8"
              ry="10"
              transform="rotate(45 14 14)"
            />
            <ellipse
              cx="14"
              cy="14"
              rx="10"
              ry="4.8"
              transform="rotate(45 14 14)"
            />
          </svg>
        </div>
      </div>
      <div className={styles.visualBottom}>
        <div
          id="crt-capability-caption"
          className={`${styles.caption} ${fading ? styles.fading : ''}`}
        >
          <p className={styles.phase}>{caption.phase}</p>
          <h2 className={styles.stageTitle}>{caption.title}</h2>
          <p className={styles.stageDescription}>{caption.description}</p>
        </div>
        <div
          className={styles.tabs}
          role="group"
          aria-label="Capability stages"
        >
          {stages.map((stage, index) => (
            <button
              key={stage.label}
              type="button"
              className={styles.tab}
              aria-pressed={active === index}
              aria-controls="crt-capability-caption"
              onClick={() => animation.current?.selectStage(index)}
            >
              <span className={styles.track} aria-hidden="true">
                <i
                  ref={(element) => {
                    tracks.current[index] = element;
                  }}
                />
              </span>
              {stage.label}
            </button>
          ))}
          <button
            type="button"
            className={styles.pause}
            onClick={() => animation.current?.togglePlaying()}
            aria-label={`${playing ? 'Pause' : 'Play'} motion and automatic transitions`}
            title={`${playing ? 'Pause' : 'Play'} animation`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              {playing ? (
                <>
                  <rect x="7" y="5" width="3" height="14" rx="1" />
                  <rect x="14" y="5" width="3" height="14" rx="1" />
                </>
              ) : (
                <path d="m8 5 12 7-12 7z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
