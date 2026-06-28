/** Featured product shown in the interactive showcase */
export type Project = {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  url?: string;
  tags: string[];
  featured?: boolean;
};

export const featuredProduct: Project = {
  id: "nivx-store",
  title: "NIVX Store System",
  titleAr: "NIVX Store System",
  description:
    "Mobile system for store owners — orders, debts, installments, and daily tasks in one app. Full workflow from order capture to debt tracking and end-of-day reports.",
  descriptionAr:
    "نظام موبايل لأصحاب المحلات — الطلبات والديون والأقساط والمهام اليومية. سير عمل كامل من استلام الطلب إلى متابعة الديون وتقارير نهاية اليوم.",
  image: "/images/store-system-ui.png",
  url: "#products",
  tags: ["TypeScript", "React Native", "Node.js", "PostgreSQL"],
  featured: true,
};

/** All products — shown in "View all products" modal */
export const allProducts: Project[] = [
  featuredProduct,
  {
    id: "nivx-time",
    title: "NIVX Time",
    titleAr: "NIVX Time",
    description: "Gaming lounge management — sessions, bookings, payments, and daily operations.",
    descriptionAr: "إدارة صالات الألعاب — الجلسات والحجوزات والمدفوعات والعمليات اليومية.",
    image: "/images/nivx-time-ui.png",
    tags: ["React Native", "TypeScript", "Firebase"],
  },
  {
    id: "nivx-bots",
    title: "Telegram & WhatsApp Bots",
    titleAr: "بوتات تيليغرام وواتساب",
    description: "Automation bots for orders, notifications, and customer support workflows.",
    descriptionAr: "بوتات أتمتة للطلبات والتنبيهات ودعم العملاء.",
    image: "/images/bots-automation.png",
    tags: ["Node.js", "Telegram API", "Automation"],
  },
  {
    id: "nivx-mobile",
    title: "Custom Mobile Apps",
    titleAr: "تطبيقات موبايل مخصصة",
    description: "iOS and Android apps tailored to your business workflow and brand.",
    descriptionAr: "تطبيقات iOS وAndroid مخصصة لسير عملك وهويتك.",
    image: "/images/mobile-app-ui.png",
    tags: ["React Native", "Expo", "TypeScript"],
  },
];

/** Past projects — replace when you send real data */
export const projects: Project[] = [
  {
    id: "project-1",
    title: "Your Project #1",
    titleAr: "مشروعك الأول",
    description: "Short description — replace with your project copy.",
    descriptionAr: "وصف مختصر — استبدله بمحتوى مشروعك.",
    image: "/images/project-showcase-1.png",
    tags: ["Mobile", "SaaS"],
  },
  {
    id: "project-2",
    title: "Your Project #2",
    titleAr: "مشروعك الثاني",
    description: "Short description — replace with your project copy.",
    descriptionAr: "وصف مختصر — استبدله بمحتوى مشروعك.",
    image: "/images/nivx-time-ui.png",
    tags: ["Automation", "Bot"],
  },
  {
    id: "project-3",
    title: "Your Project #3",
    titleAr: "مشروعك الثالث",
    description: "Short description — replace with your project copy.",
    descriptionAr: "وصف مختصر — استبدله بمحتوى مشروعك.",
    image: "/images/mobile-app-ui.png",
    tags: ["Web App", "Dashboard"],
  },
];
