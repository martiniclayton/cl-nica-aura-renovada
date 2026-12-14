import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroSlideshow } from "./hero-slideshow";

const mockReducedMotion = (matches: boolean) => {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query) =>
      ({
        matches,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as MediaQueryList,
  );
};

describe("HeroSlideshow", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders the four slides with the first image prioritized", () => {
    mockReducedMotion(false);
    render(<HeroSlideshow />);

    const firstImage = screen.getByAltText(
      "Retrato de mulher com expressão serena e pele iluminada.",
    );
    expect(firstImage).toHaveAttribute("loading", "eager");
    expect(firstImage).toHaveAttribute("fetchpriority", "high");
    expect(
      screen.getByRole("heading", { name: "Beleza em equilíbrio, sem exageros." }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Beleza em equilíbrio, sem exageros." }),
    ).toHaveClass("text-hero-ink");
    expect(screen.getAllByRole("button", { name: /Mostrar slide/ })).toHaveLength(4);
    expect(
      screen.getByRole("button", { name: "Agendar avaliação para Harmonização Facial" }),
    ).toHaveClass("bg-hero-accent");
    expect(screen.getByLabelText("Escolher slide")).toHaveClass("bg-white/75");
    expect(screen.getByTestId("hero-light-scrim")).toHaveClass("bg-scrim-hero");
    expect(screen.getByTestId("hero-slide-1")).toHaveAttribute("inert");
  });

  it("advances every 5.5 seconds and pauses while hovered", () => {
    vi.useFakeTimers();
    mockReducedMotion(false);
    render(<HeroSlideshow />);

    fireEvent.mouseEnter(
      screen.getByRole("region", { name: "Slideshow de serviços da Clínica Aura" }),
    );
    act(() => vi.advanceTimersByTime(5_500));
    expect(screen.getByTestId("hero-slide-0")).toHaveAttribute("data-active", "true");

    fireEvent.mouseLeave(
      screen.getByRole("region", { name: "Slideshow de serviços da Clínica Aura" }),
    );
    act(() => vi.advanceTimersByTime(5_500));
    expect(screen.getByTestId("hero-slide-1")).toHaveAttribute("data-active", "true");
  });

  it("lets the dots select slides and keeps reduced-motion visitors on the first slide", () => {
    vi.useFakeTimers();
    mockReducedMotion(true);
    render(<HeroSlideshow />);

    act(() => vi.advanceTimersByTime(5_500));
    expect(screen.getByTestId("hero-slide-0")).toHaveAttribute("data-active", "true");

    fireEvent.click(screen.getByRole("button", { name: "Mostrar slide 3: LASER" }));
    expect(screen.getByTestId("hero-slide-2")).toHaveAttribute("data-active", "true");
  });

  it("keeps the outgoing slide mounted with its zoom while the next slide enters", () => {
    mockReducedMotion(false);
    render(<HeroSlideshow />);

    const outgoingImage = screen.getByAltText(
      "Retrato de mulher com expressão serena e pele iluminada.",
    );
    expect(outgoingImage).toHaveClass("hero-zoom");

    fireEvent.click(screen.getByRole("button", { name: "Mostrar slide 2: BIOESTIMULADORES" }));

    expect(screen.getByTestId("hero-slide-0")).toHaveAttribute("data-active", "false");
    expect(screen.getByAltText("Retrato de mulher com expressão serena e pele iluminada.")).toBe(
      outgoingImage,
    );
    expect(outgoingImage).toHaveClass("hero-zoom");
    expect(
      screen.getByAltText("Retrato de mulher madura com pele natural e expressão serena."),
    ).toHaveClass("hero-zoom");
  });

  it("opens WhatsApp with the active service prefilled", () => {
    mockReducedMotion(false);
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<HeroSlideshow />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Agendar avaliação para Harmonização Facial",
      }),
    );

    const url = open.mock.calls[0]?.[0] as string;
    expect(decodeURIComponent(url)).toContain("Interesse: Harmonização Facial");
    expect(open).toHaveBeenCalledWith(url, "_blank", "noopener,noreferrer");
  });
});
