"use client";

import { useEffect, useRef } from "react";

export default function AsanchaHomepagePreview({className = ""}: {className?: string}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !motion.matches && !document.hidden) {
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
      <video ref={videoRef} className="block aspect-video h-auto w-full object-cover motion-reduce:hidden" width={1280} height={720} poster="/media/projects/asancha-homepage-poster.webp" preload="metadata" autoPlay muted loop playsInline controls aria-label="Silent scrolling preview of the live Asancha homepage">
        <source src="/media/projects/asancha-homepage.mp4" type="video/mp4" />
      </video>
      <img className="hidden aspect-video h-auto w-full object-cover motion-reduce:block" src="/media/projects/asancha-homepage-poster.webp" width={1280} height={720} alt="Asancha live homepage" />
    </figure>
  );
}
