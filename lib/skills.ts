/** Colored brand SVGs from https://simpleicons.org — downloaded to /public/icons/skills/ */
export const skillBrandColors = {
  reactNative: "#61DAFB",
  typescript: "#3178C6",
  nodejs: "#339933",
  postgresql: "#4169E1",
  nextjs: "#FFFFFF",
  telegram: "#26A5E4",
  whatsapp: "#25D366",
  uiux: "#F24E1E",
} as const;

export const skillIcons = {
  reactNative: "/icons/skills/react-native.svg",
  typescript: "/icons/skills/typescript.svg",
  nodejs: "/icons/skills/nodejs.svg",
  postgresql: "/icons/skills/postgresql.svg",
  nextjs: "/icons/skills/nextjs.svg",
  telegram: "/icons/skills/telegram.svg",
  whatsapp: "/icons/skills/whatsapp.svg",
  uiux: "/icons/skills/uiux.svg",
} as const;

export type SkillKey = keyof typeof skillIcons;

export const skillKeys: SkillKey[] = [
  "reactNative",
  "typescript",
  "nodejs",
  "postgresql",
  "nextjs",
  "telegram",
  "whatsapp",
  "uiux",
];
