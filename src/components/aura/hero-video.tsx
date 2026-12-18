import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Silent looping background video served from the site's own `public/` folder.
 * Playback starts after load only for visitors without a reduced-motion
 * preference; everyone gets a pause/play button.
 */
export function HeroVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const revealVideo = () => setVideoReady(true);
    video.addEventListener("loadeddata", revealVideo);
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) revealVideo();
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => video.removeEventListener("loadeddata", revealVideo);
    }
    video.autoplay = true;
    video.play().catch(() => {
      // Autoplay may be blocked; the hero background remains visible.
    });
    return () => video.removeEventListener("loadeddata", revealVideo);
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <>
      <img
        data-testid="hero-poster"
        src={poster}
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        draggable={false}
        className="hero-zoom absolute inset-0 -z-20 size-full object-cover"
      />
      <video
        ref={videoRef}
        data-testid="hero-video"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={cn(
          "absolute inset-0 -z-20 size-full object-cover transition-opacity duration-700 ease-calm",
          videoReady ? "opacity-100" : "opacity-0",
          className,
        )}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
        className="absolute right-3 bottom-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-[background-color,transform] duration-300 ease-calm hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden motion-safe:active:scale-95 sm:right-5 sm:bottom-5"
      >
        {playing ? (
          <Pause className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Play className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
