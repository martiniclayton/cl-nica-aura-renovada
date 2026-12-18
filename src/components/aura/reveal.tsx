import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

const SELECTOR = ".reveal, .reveal-mask, .reveal-group";
const GROUP_CLEANUP_MS = 1200;

/** Stagger padrão do sistema de motion Aura. */
export const REVEAL_STAGGER_MS = 70;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Stagger helper: `style={revealDelay(index * REVEAL_STAGGER_MS)}` on a
 * `.reveal` / `.reveal-mask` / `.hero-rise` element. Values snap to the
 * 70ms grid so the whole site keeps one rhythm.
 */
export function revealDelay(ms: number): CSSProperties {
  const snapped = Math.min(350, Math.round(ms / REVEAL_STAGGER_MS) * REVEAL_STAGGER_MS);
  return { "--reveal-delay": `${snapped}ms` } as CSSProperties;
}

/**
 * Scroll reveal padronizado pelo link na bio aprovado (18/12/2026):
 * opacity 0 + translateY(24px), threshold 0.12, rootMargin -8% embaixo,
 * stagger de 70ms (máx. 6 passos), easing premium, uma única vez.
 * Além dos elementos com .reveal/.reveal-mask/.reveal-group, todos os
 * filhos diretos das seções do <main> (fora o hero, primeira seção) e do
 * rodapé entram automaticamente — sem duplicar animação aninhada, sem
 * tocar header/slider e sem esconder nada se o script não rodar (a classe
 * .reveal-auto só existe via JS) ou com prefers-reduced-motion.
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
      const fallback = window.setTimeout(() => {
        timers.delete(fallback);
        element.removeAttribute("data-reveal");
      }, 1400);
      timers.add(fallback);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          // Blocos mais altos que a tela nunca atingem 12% de área visível:
          // para eles basta o topo cruzar a linha de -8% da viewport.
          const tall = entry.boundingClientRect.height > window.innerHeight;
          if (entry.intersectionRatio < 0.12 && !tall) continue;
          observer.unobserve(entry.target);
          show(entry.target);
        }
      },
      { threshold: [0, 0.12], rootMargin: "0px 0px -8% 0px" },
    );

    const EXCLUDED =
      "header, nav, input, [data-no-reveal], [class*='before-after'], [class*='antes-depois'], [class*='slider'], [data-ba]";

    const register = (element: Element, auto: boolean) => {
      if (seen.has(element)) return;
      seen.add(element);
      if (element.classList.contains("reveal-mask") && element.closest(".reveal-group")) return;
      if (auto) {
        if (element.closest(EXCLUDED)) return;
        // Já animado por um ancestral (reveal manual ou auto): não duplicar.
        if (element.parentElement?.closest(".reveal, .reveal-mask, .reveal-group, .reveal-auto")) return;
        // Bloco que já anima por dentro (reveal manual) não anima de novo por fora.
        if (element.querySelector(".reveal, .reveal-mask, .reveal-group")) return;
        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter(
              (child) => !child.closest(EXCLUDED),
            )
          : [element];
        const index = Math.max(0, siblings.indexOf(element));
        element.classList.add("reveal-auto");
        (element as HTMLElement).style.setProperty(
          "--reveal-delay",
          `${(index % 6) * REVEAL_STAGGER_MS}ms`,
        );
      }
      element.setAttribute("data-reveal", "hidden");
      observer.observe(element);
    };

    const scan = (root: Element) => {
      if (root.matches(SELECTOR)) register(root, false);
      root.querySelectorAll(SELECTOR).forEach((el) => register(el, false));
      const autoRoot = root === document.body ? document : root;
      autoRoot
        .querySelectorAll("main section:not(:first-of-type) > *, footer > *")
        .forEach((el) => register(el, true));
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
      document
        .querySelectorAll(".reveal-auto")
        .forEach((el) => el.classList.remove("reveal-auto"));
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
