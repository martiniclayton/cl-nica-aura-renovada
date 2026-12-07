import { ChevronsLeftRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const moveTo = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    moveTo(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo(event.clientX);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === "ArrowLeft") setPosition((p) => clamp(p - step));
    else if (event.key === "ArrowRight") setPosition((p) => clamp(p + step));
    else if (event.key === "Home") setPosition(0);
    else if (event.key === "End") setPosition(100);
    else return;
    event.preventDefault();
  };

  return (
    <div
      ref={frameRef}
      data-testid="before-after"
      className="relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[20px] bg-muted select-none sm:aspect-square lg:aspect-[6/5]"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <img
        src={afterSrc}
        alt={afterAlt}
        loading="lazy"
        draggable={false}
        width={1152}
        height={1440}
        className="absolute inset-0 size-full object-cover object-[50%_30%]"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          loading="lazy"
          draggable={false}
          width={1152}
          height={1440}
          className="absolute inset-0 size-full object-cover object-[50%_30%]"
        />
      </div>

      <span className="type-eyebrow pointer-events-none absolute top-4 left-4 rounded-full bg-card/80 px-3 py-1.5 text-foreground backdrop-blur-md">
        Antes
      </span>
      <span className="type-eyebrow pointer-events-none absolute top-4 right-4 rounded-full bg-card/80 px-3 py-1.5 text-foreground backdrop-blur-md">
        Depois
      </span>

      <div
        className="absolute inset-y-0 w-px -translate-x-1/2 bg-card shadow-[0_0_0_1px_color-mix(in_oklab,var(--primary)_10%,transparent)]"
        style={{ left: `${position}%` }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes e depois"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% da imagem mostra o antes`}
          onKeyDown={onKeyDown}
          className={`absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground shadow-lg transition-transform duration-200 ease-calm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${dragging ? "scale-110" : "hover:scale-105"}`}
        >
          <ChevronsLeftRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
