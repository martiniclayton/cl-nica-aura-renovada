import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroVideo } from "./hero-video";

describe("HeroVideo", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("keeps the poster visible until the first video frame is available", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

    const { container } = render(
      <HeroVideo src="/media/hero.mp4" poster="/media/hero-poster.jpg" label="Vídeo do hero" />,
    );
    const video = screen.getByTestId("hero-video");
    const poster = container.querySelector("img");

    expect(poster).toHaveAttribute("src", "/media/hero-poster.jpg");
    expect(video).toHaveClass("opacity-0");

    fireEvent.loadedData(video);

    expect(video).toHaveClass("opacity-100");
  });

  it("reveals a video frame that loaded before the component effect", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "readyState", "get").mockReturnValue(
      HTMLMediaElement.HAVE_CURRENT_DATA,
    );

    render(
      <HeroVideo src="/media/hero.mp4" poster="/media/hero-poster.jpg" label="Vídeo do hero" />,
    );

    expect(screen.getByTestId("hero-video")).toHaveClass("opacity-100");
  });
});
