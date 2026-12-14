import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroVideo } from "./hero-video";

describe("HeroVideo", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("keeps the solid background visible until the video frame is available", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

    const { container } = render(<HeroVideo src="/media/hero.mp4" label="Vídeo do hero" />);
    const video = screen.getByTestId("hero-video");

    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(video).not.toHaveAttribute("poster");
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("preload", "auto");
    expect(video).toHaveProperty("autoplay", true);
    expect(video).toHaveClass("opacity-0");
    expect(play).toHaveBeenCalled();

    fireEvent.loadedData(video);

    expect(video).toHaveClass("opacity-100");
  });

  it("reveals a video frame that loaded before the component effect", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "readyState", "get").mockReturnValue(
      HTMLMediaElement.HAVE_CURRENT_DATA,
    );

    render(<HeroVideo src="/media/hero.mp4" label="Vídeo do hero" />);

    expect(screen.getByTestId("hero-video")).toHaveClass("opacity-100");
  });
});
