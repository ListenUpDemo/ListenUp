import { findTheme } from "../../data/mock/themes.ts";
import type { AdventureState } from "../../types/adventure";
import type { ThemeId } from "../../types/theme";

export const themeInventoryKey = (id: ThemeId) => `theme-${id}`;

export function ownsTheme(state: AdventureState, id: ThemeId) {
  return id === "default" || state.inventory[themeInventoryKey(id)] > 0;
}

export function activeTheme(state: AdventureState): ThemeId {
  const theme = findTheme(state.themeId);
  return theme && ownsTheme(state, theme.id) ? theme.id : "default";
}
