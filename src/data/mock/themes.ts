import type { ThemeItem } from "../../types/theme";

const seasonalPrice = 60;

export const themes: readonly ThemeItem[] = [
  {
    id: "default",
    name: "Mặc định",
    description: "Xanh rêu và nền kem của ListenUp.",
    price: 0,
  },
  {
    id: "spring",
    name: "Mùa xuân",
    description: "Hồng hoa nở trên nền xanh non.",
    price: seasonalPrice,
  },
  {
    id: "summer",
    name: "Mùa hạ",
    description: "Xanh lá và sắc trời mùa hè.",
    price: seasonalPrice,
  },
  {
    id: "autumn",
    name: "Mùa thu",
    description: "Cam lá thu và nền vàng ấm.",
    price: seasonalPrice,
  },
  {
    id: "winter",
    name: "Mùa đông",
    description: "Xanh băng và trắng tuyết.",
    price: seasonalPrice,
  },
];

export const findTheme = (id?: string) =>
  themes.find((theme) => theme.id === id);
