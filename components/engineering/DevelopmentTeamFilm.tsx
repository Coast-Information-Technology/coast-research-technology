"use client";

import { useEffect, useRef, useState } from "react";

export default function DevelopmentTeamFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let visible = false;
    const update = () => {
      if (visible && !motion.matches && !document.hidden && !saveData && !userPaused.current) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      update();
    }, { threshold: [0, 0.35] });
    observer.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);

  return (
    <figure className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950 shadow-xl">
      {!failed && <button type="button" className="block w-full appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-purple-300 motion-reduce:hidden"
        aria-label={playing ? "Pause development team footage" : "Play development team footage"}
        onClick={() => {
          const video = ref.current;
          if (!video) return;
          userPaused.current = !video.paused;
          if (video.paused) void video.play().catch(() => {});
          else video.pause();
        }}>
        <video ref={ref}
          className="pointer-events-none block aspect-video h-auto w-full object-cover"
          width={1024} height={576}
          muted loop playsInline preload="metadata" disablePictureInPicture
          poster="/media/engineering/crt-development-team-original-poster.webp"
          aria-hidden="true"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}>
          <source src="/media/engineering/crt-development-team-original.mp4" type="video/mp4" />
        </video>
      </button>}
      {/* A still for reduced-motion viewers or browsers unable to play the file. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${failed ? "block" : "hidden motion-reduce:block"} aspect-video h-auto w-full object-cover`}
        width={1024} height={576} src="/media/engineering/crt-development-team-original-poster.webp"
        alt="CRT development team working at their computers in the office" />
    </figure>
  );
}
