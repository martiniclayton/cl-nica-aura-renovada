import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

const SELECTOR = ".reveal, .reveal-mask, .reveal-group";
const GROUP_CLEANUP_MS = 1600;

/** Stagger padrão do sistema de motion Aura. */
export const REVEAL_STAGGER_MS = 80;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Stagger helper: `style={revealDelay(index * REVEAL_STAGGER_MS)}` on a
 * `.reveal` / `.reveal-mask` / `.hero-rise` element. Values snap to the
 * 80ms grid so the whole site keeps one rhythm.
 */
export function revealDelay(ms: number): CSSProperties {
  const snapped = Math.round(ms / REVEAL_STAGGER_MS) * REVEAL_STAGGER_MS;
  return { "--reveal-delay": `${snapped}ms` } as CSSProperties;
}

/**
 * Scroll reveal, once per element. Elements with `.reveal` (fade up) or
 * `.reveal-mask` (bottom-to-top mask) animate the first time they enter the
 * viewport (fade + rise; mask children add a leve scale); `.reveal-mask`
 * children of a `.reveal-group` animate together when
 * the group enters. Styles live in src/styles.css. Anything already on screen
 * when the page loads stays visible, so nothing flashes, and visitors who
 * prefer reduced motion (or have no script) always see the content.
 */
export function useScrollReveal() {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) return;

    const seen = new WeakSet<Element>();
    const timers = new Set<number>();

    const show = (element: Element) => {
      element.setAttribute("data-reveal", "in");
      if (element.classList.contains("reveal-group")) {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          element.removeAttribute("data-reveal");
        }, GROUP_CLEANUP_MS);
        timers.add(timer);
        return;
      }
      const onEnd = (event: Event) => {
        if (event.target !== element) return;
        element.removeEventListener("animationend", onEnd);
        element.removeAttribute("data-reveal");
      };
      element.addEventListener("animationend", onEnd);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          show(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const register = (element: Element) => {
      if (seen.has(element)) return;
      seen.add(element);
      if (element.classList.contains("reveal-mask") && element.closest(".reveal-group")) return;
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.setAttribute("data-reveal", "hidden");
      observer.observe(element);
    };

    const scan = (root: Element) => {
      if (root.matches(SELECTOR)) register(root);
      root.querySelectorAll(SELECTOR).forEach(register);
    };

    scan(document.body);
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      document.querySelectorAll("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal"));
    };
  }, []);
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts from zero up to a value such as "13+" or "5.000+" the first time it
 * scrolls into view. Screen readers always get the final value.
 */
export function CountUp({ value, durationMs = 1800 }: { value: string; durationMs?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    const match = /^([\d.]+)(.*)$/.exec(value);
    const digits = match?.[1];
    if (!element || !digits || !("IntersectionObserver" in window) || prefersReducedMotion()) {
      return;
    }
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const target = Number(digits.replace(/\./g, ""));
    const suffix = match?.[2] ?? "";
    const format = (n: number) => `${Math.round(n).toLocaleString("pt-BR")}${suffix}`;
    let frame = 0;
    setShown(format(0));

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          setShown(progress === 1 ? value : format(target * easeOut(progress)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value, durationMs]);

  return (
    <>
      <span ref={ref} data-testid="count-up" aria-hidden="true" className="tabular-nums">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
