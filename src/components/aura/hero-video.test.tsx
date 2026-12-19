import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroVideo } from "./hero-video";

describe("HeroVideo", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows the poster immediately until the video frame is available", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

    render(
      <HeroVideo src="/media/hero-aura-20261219.mp4" poster="/media/hero-aura-20261219-poster.jpg" label="Vídeo do hero" />,
    );
    const poster = screen.getByTestId("hero-poster");
    const video = screen.getByTestId("hero-video");

    expect(poster).toBeVisible();
    expect(poster).toHaveAttribute("src", "/media/hero-aura-20261219-poster.jpg");
    expect(video).toHaveAttribute("poster", "/media/hero-aura-20261219-poster.jpg");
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

    render(
      <HeroVideo src="/media/hero-aura-20261219.mp4" poster="/media/hero-aura-20261219-poster.jpg" label="Vídeo do hero" />,
    );

    expect(screen.getByTestId("hero-video")).toHaveClass("opacity-100");
  });
});
