import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Continuous horizontal loop. `children(isCopy)` is rendered twice so the track
 * can slide by exactly half its width; the copy is hidden from assistive tech.
 *
 * Default mode is a pure CSS loop: it only runs for visitors without a
 * reduced-motion preference, who get a horizontally scrollable row instead.
 *
 * With `draggable`, the loop is driven from script so visitors can also drag it
 * with the mouse or a finger. Auto-scroll pauses while dragging (and on mouse
 * hover) and resumes shortly after release. Under reduced motion it never moves
 * on its own, but can still be dragged.
 */
export function Marquee({
  children,
  label,
  durationSeconds,
  className,
  buttonClassName,
  fadeEdges = false,
  draggable = false,
}: {
  children: (isCopy: boolean) => ReactNode;
  label: string;
  durationSeconds: number;
  className?: string;
  buttonClassName?: string;
  fadeEdges?: boolean;
  draggable?: boolean;
}) {
  const [playing, setPlaying] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  useEffect(() => {
    const track = trackRef.current;
    if (!draggable || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const RESUME_DELAY_MS = 900;
    let offset = 0;
    let last = performance.now();
    let resumeAt = 0;
    let hovering = false;
    let frame = 0;
    let drag: { pointerId: number; startX: number; startOffset: number } | null = null;

    const apply = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) offset = ((offset % half) + half) % half;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    };

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 64);
      last = now;
      if (!reduced && playingRef.current && !drag && !hovering && now >= resumeAt) {
        offset += (track.scrollWidth / 2 / durationSeconds) * (elapsed / 1000);
        apply();
      }
      frame = requestAnimationFrame(tick);
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag = { pointerId: event.pointerId, startX: event.clientX, startOffset: offset };
      track.setPointerCapture(event.pointerId);
      track.dataset["dragging"] = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      offset = drag.startOffset - (event.clientX - drag.startX);
      apply();
    };
    const onEnd = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      drag = null;
      resumeAt = performance.now() + RESUME_DELAY_MS;
      track.dataset["dragging"] = "false";
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onEnd);
    track.addEventListener("pointercancel", onEnd);
    track.addEventListener("pointerenter", onEnter);
    track.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onEnd);
      track.removeEventListener("pointercancel", onEnd);
      track.removeEventListener("pointerenter", onEnter);
      track.removeEventListener("pointerleave", onLeave);
    };
  }, [draggable, durationSeconds]);

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "overflow-hidden",
          !draggable && "motion-reduce:overflow-x-auto",
          fadeEdges &&
            "[mask-image:linear-gradient(to_right,transparent,black_7%,black_86%,transparent_95%)]",
        )}
      >
        <div
          ref={trackRef}
          data-testid="marquee-track"
          data-paused={!playing}
          style={draggable ? undefined : { animationDuration: `${durationSeconds}s` }}
          className={
            draggable
              ? "flex w-max cursor-grab touch-pan-y will-change-transform select-none data-[dragging=true]:cursor-grabbing"
              : "marquee-track flex w-max hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] data-[paused=true]:[animation-play-state:paused]"
          }
        >
          <div className="flex shrink-0">{children(false)}</div>
          <div
            className={cn("flex shrink-0", !draggable && "motion-reduce:hidden")}
            aria-hidden="true"
          >
            {children(true)}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? `Pausar ${label}` : `Retomar ${label}`}
        className={cn(
          "absolute flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-[background-color,transform] duration-300 ease-calm hover:bg-card focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-95 motion-reduce:hidden",
          buttonClassName,
        )}
      >
        {playing ? (
          <Pause className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Play className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
