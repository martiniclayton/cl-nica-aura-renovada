import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** Share of the frame's height the photo extends beyond it on each side. */
const OVERSCAN = 0.15;

/**
 * Background photo that drifts slower than the page while its frame crosses
 * the viewport. The parent must be `relative overflow-hidden`. Stays still for
 * visitors who prefer reduced motion.
 */
export function ParallaxImage({
  src,
  width,
  height,
  className,
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
}) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const frame = image?.parentElement;
    if (!image || !frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let request = 0;
    const update = () => {
      request = 0;
      const rect = frame.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < 0 || rect.top > viewport) return;
      const progress = (viewport - rect.top) / (viewport + rect.height);
      const shift = (progress - 0.5) * 2 * OVERSCAN * rect.height;
      image.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (request === 0) request = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (request !== 0) window.cancelAnimationFrame(request);
    };
  }, []);

  return (
    <img
      ref={imageRef}
      data-testid="parallax-image"
      src={src}
      alt=""
      loading="lazy"
      width={width}
      height={height}
      className={cn(
        "absolute inset-x-0 -top-[15%] -z-20 h-[130%] w-full object-cover will-change-transform",
        className,
      )}
    />
  );
}
