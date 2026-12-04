import type { ThemeItem } from "../../types/theme";

const seasonalPrice = 60;

export const themes: readonly ThemeItem[] = [
  {
    id: "default",
    name: "Mặc định",
    description: "Xanh rêu và nền kem của ListenUp.",
    nameEn: "Default",
    descriptionEn: "ListenUp’s moss green and cream palette.",
    price: 0,
  },
  {
    id: "spring",
    name: "Mùa xuân",
    description: "Hồng hoa nở trên nền xanh non.",
    nameEn: "Spring",
    descriptionEn: "Pink blossoms against fresh green.",
    price: seasonalPrice,
  },
  {
    id: "summer",
    name: "Mùa hạ",
    description: "Xanh lá và sắc trời mùa hè.",
    nameEn: "Summer",
    descriptionEn: "Leaf green and summer skies.",
    price: seasonalPrice,
  },
  {
    id: "autumn",
    name: "Mùa thu",
    description: "Cam lá thu và nền vàng ấm.",
    nameEn: "Autumn",
    descriptionEn: "Orange leaves and warm gold.",
    price: seasonalPrice,
  },
  {
    id: "winter",
    name: "Mùa đông",
    description: "Xanh băng và trắng tuyết.",
    nameEn: "Winter",
    descriptionEn: "Ice blue and snow white.",
    price: seasonalPrice,
  },
];

export const findTheme = (id?: string) =>
  themes.find((theme) => theme.id === id);
