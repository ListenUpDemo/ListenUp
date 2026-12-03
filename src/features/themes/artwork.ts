import type { CSSProperties } from "react";
import type { ThemeId } from "../../types/theme";

const images = import.meta.glob<string>("../../assets/themes/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
});

export const hasSeasonalArtwork = Object.keys(images).length > 0;

export function themeArtwork(id: ThemeId): CSSProperties | undefined {
  const url = images[`../../assets/themes/${id}.jpg`];
  return url
    ? ({ "--theme-image": `url("${url}")` } as CSSProperties)
    : undefined;
}
