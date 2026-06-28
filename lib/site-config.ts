export const siteConfig = {
  images: {
    logo: "/images/brand-ambient.png",
  },
  /** رقم واتساب — أرقام فقط بدون + أو مسافات (مثال سوريا: 9639xxxxxxxx) */
  whatsappPhone: "963900000000",
  whatsappMessage: {
    ar: "مرحباً، أريد الاستفسار عن NIVX",
    en: "Hi, I'd like to inquire about NIVX",
  },
  /** @deprecated استخدم getWhatsAppUrl() */
  whatsapp: "#",
  telegram: "#",
  demos: {
    store: "#",
    time: "#",
    bots: "#",
  },
  social: {
    youtube: "#",
    instagram: "#",
    linkedin: "#",
    github: "#",
    telegram: "#",
  },
} as const;

export function getWhatsAppUrl(locale: "ar" | "en"): string {
  const phone = siteConfig.whatsappPhone.replace(/\D/g, "");
  const text = encodeURIComponent(siteConfig.whatsappMessage[locale]);
  return `https://wa.me/${phone}?text=${text}`;
}
