"use client";

import { useState } from "react";
import styles from "./panels.module.css";

export default function Panels() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div aria-hidden="true" className={styles.panelWall} data-paused={paused}>
        <div className={styles.panelGrid}>
          {Array.from({ length: 15 }, (_, i) => (
            <span key={i} className={styles.panelCell} />
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className={styles.motion}
      >
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </>
  );
}
