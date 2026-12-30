"use client";

import { useEffect, useRef, useState } from "react";

export default function AsanchaHomepagePreview({className = ""}: {className?: string}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [isPlaying, setIsPlaying] = useState(true);
  function togglePreview() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) { userPaused.current = false; video.play().catch(() => {}); }
    else { userPaused.current = true; video.pause(); }
  }
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !motion.matches && !document.hidden && !userPaused.current) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.35 });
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
    <figure className={className}>
      <button type="button" className="block w-full appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-purple-500 motion-reduce:hidden" aria-label={isPlaying ? "Pause Asancha homepage preview" : "Play Asancha homepage preview"} onClick={togglePreview}>
        <video ref={videoRef} className="pointer-events-none block aspect-[1280/588] h-auto w-full object-cover" width={1280} height={588} poster="/media/projects/asancha-homepage-recorded-poster.webp" preload="metadata" autoPlay muted loop playsInline aria-hidden="true" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}>
          <source src="/media/projects/asancha-homepage-recorded.mp4" type="video/mp4" />
        </video>
      </button>
      <img className="hidden aspect-[1280/588] h-auto w-full object-cover motion-reduce:block" src="/media/projects/asancha-homepage-recorded-poster.webp" width={1280} height={588} alt="Asancha live homepage" />
    </figure>
  );
}
