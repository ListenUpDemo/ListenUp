import type { CSSProperties } from "react";
import type { ThemeId } from "../../types/theme";

const images = import.meta.glob<string>("../../assets/themes/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
});

const embeddedImages = import.meta.glob<string>("../../assets/themes/*.avif", {
  eager: true,
  import: "default",
  query: "?inline",
});

export const hasSeasonalArtwork =
  Object.keys(images).length > 0 || Object.keys(embeddedImages).length > 0;

export function themeArtwork(id: ThemeId): CSSProperties | undefined {
  const url =
    images[`../../assets/themes/${id}.jpg`] ??
    embeddedImages[`../../assets/themes/${id}.avif`];
  return url
    ? ({ "--theme-image": `url("${url}")` } as CSSProperties)
    : undefined;
}
