import { Pause, Play } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Continuous horizontal loop. `children(isCopy)` is rendered twice so the track
 * can slide by exactly half its width; the copy is hidden from assistive tech.
 * Motion only runs for visitors without a reduced-motion preference, who get a
 * horizontally scrollable row instead.
 */
export function Marquee({
  children,
  label,
  durationSeconds,
  className,
  buttonClassName,
  fadeEdges = false,
}: {
  children: (isCopy: boolean) => ReactNode;
  label: string;
  durationSeconds: number;
  className?: string;
  buttonClassName?: string;
  fadeEdges?: boolean;
}) {
  const [playing, setPlaying] = useState(true);

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "overflow-hidden motion-reduce:overflow-x-auto",
          fadeEdges &&
            "[mask-image:linear-gradient(to_right,transparent,black_7%,black_86%,transparent_95%)]",
        )}
      >
        <div
          data-testid="marquee-track"
          data-paused={!playing}
          style={{ animationDuration: `${durationSeconds}s` }}
          className="marquee-track flex w-max hover:[animation-play-state:paused] data-[paused=true]:[animation-play-state:paused]"
        >
          <div className="flex shrink-0">{children(false)}</div>
          <div className="flex shrink-0 motion-reduce:hidden" aria-hidden="true">
            {children(true)}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? `Pausar ${label}` : `Retomar ${label}`}
        className={cn(
          "absolute flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-colors duration-200 hover:bg-card focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:hidden",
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
