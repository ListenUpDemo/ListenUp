export type ThemeId = "default" | "spring" | "summer" | "autumn" | "winter";

export interface ThemeItem {
  id: ThemeId;
  name: string;
  description: string;
  price: number;
}
