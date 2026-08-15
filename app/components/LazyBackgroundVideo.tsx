"use client";

import { useEffect, useRef, useState } from "react";

type LazyBackgroundVideoProps = {
  className?: string;
  poster: string;
  src: string;
};

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

export default function LazyBackgroundVideo({ className, poster, src }: LazyBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const savesData = (navigator as NavigatorWithConnection).connection?.saveData;
    if (!video || prefersReducedMotion || savesData) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "240px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;
    video.load();
    void video.play().catch(() => {
      // The poster remains visible if the browser blocks autoplay.
    });
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
    >
      {shouldLoad ? <source src={src} type="video/mp4" /> : null}
    </video>
  );
}
