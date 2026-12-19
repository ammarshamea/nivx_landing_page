export type ProductKey = "store" | "time" | "bots" | "mobile";

export type Product = {
  key: ProductKey;
  image: string;
  width: number;
  height: number;
  tags: string[];
};

export const products: Product[] = [
  {
    key: "store",
    image: "/images/product-store.webp",
    width: 1100,
    height: 1375,
    tags: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    key: "time",
    image: "/images/product-time.webp",
    width: 1100,
    height: 1375,
    tags: ["React Native", "TypeScript", "Firebase"],
  },
  {
    key: "bots",
    image: "/images/product-bots.webp",
    width: 1100,
    height: 1375,
    tags: ["Node.js", "Telegram API", "WhatsApp API"],
  },
  {
    key: "mobile",
    image: "/images/product-mobile.webp",
    width: 1400,
    height: 788,
    tags: ["React Native", "Expo", "TypeScript"],
  },
];

export const skillKeys = [
  "reactNative",
  "typescript",
  "nodejs",
  "postgresql",
  "nextjs",
  "telegram",
  "whatsapp",
  "uiux",
] as const;
