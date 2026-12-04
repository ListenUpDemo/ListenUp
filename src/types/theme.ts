export type ThemeId = "default" | "spring" | "summer" | "autumn" | "winter";

export interface ThemeItem {
  id: ThemeId;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
}
