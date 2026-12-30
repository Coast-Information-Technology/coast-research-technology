"use client";

import { useEffect, useRef, useState } from "react";

type Scene = "hero" | "lesson" | "room";
type Film = { src: string; poster: string; label: string; width: number; height: number; maxWidth?: string };
// Only the approved classroom walkthrough is available at present.
const films: Partial<Record<Scene, Film>> = {
  room: {
    src: "/media/training/crt-classroom-walkthrough.mp4",
    poster: "/media/training/crt-classroom-walkthrough-poster.webp",
    label: "Walkthrough of CRT's actual Ibadan training classroom",
    width: 848,
    height: 384,
    maxWidth: "680px",
  },
};

export default function TrainingFilm({ scene }: { scene: Scene }) {
  const film = films[scene];
  return film ? <Player film={film} /> : null;
}

function Player({ film }: { film: Film }) {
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
    function update() {
      if (!video) return;
      if (!visible || document.hidden || motion.matches || saveData || userPaused.current) video.pause();
      else void video.play().catch(() => setPlaying(false));
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      update();
    }, { threshold: [0, 0.35] });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
      video.pause();
    };
  }, []);

  return (
    <figure className="relative mx-auto my-8 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm"
      style={film.maxWidth ? { maxWidth: film.maxWidth } : undefined}>
      {!failed && (
        <button type="button" className="absolute inset-0 block h-full w-full appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-purple-500 motion-reduce:hidden"
          aria-label={`${playing ? "Pause" : "Play"} ${film.label}`}
          onClick={() => {
            const video = ref.current;
            if (!video) return;
            userPaused.current = !video.paused;
            if (video.paused) void video.play().catch(() => setPlaying(false));
            else video.pause();
          }}>
          <video ref={ref} className="pointer-events-none block h-full w-full object-cover"
            width={film.width} height={film.height} autoPlay muted loop playsInline preload="metadata" disablePictureInPicture
            poster={film.poster} aria-hidden="true"
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}>
            <source src={film.src} type="video/mp4" />
          </video>
        </button>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${failed ? "block" : "hidden motion-reduce:block"} absolute inset-0 h-full w-full object-cover`}
        width={film.width} height={film.height} src={film.poster} alt={film.label} />
    </figure>
  );
}
