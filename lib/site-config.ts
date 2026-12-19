export type Locale = "ar" | "en";

export const siteConfig = {
  url: "https://nivx.org",
  images: {
    mark: "/images/nivx-mark.webp",
    /** Full-size logo artwork, used for social sharing. */
    logo: "/images/brand-ambient.png",
  },
  /** رقم واتساب — أرقام فقط بدون + أو مسافات (مثال سوريا: 9639xxxxxxxx) */
  whatsappPhone: "963900000000",
  whatsappMessage: {
    ar: "مرحباً، أريد الاستفسار عن NIVX",
    en: "Hi, I'd like to inquire about NIVX",
  },
  whatsappAcademyMessage: {
    ar: "مرحباً، أريد الاستفسار عن مسارات أكاديمية NIVX",
    en: "Hi, I'd like to ask about NIVX Academy tracks",
  },
  /** Leave a link as "#" to keep it out of the footer until it is real. */
  social: {
    youtube: "#",
    instagram: "#",
    linkedin: "#",
    github: "#",
    telegram: "#",
  },
} as const;

export function getWhatsAppUrl(locale: Locale, text?: string): string {
  const phone = siteConfig.whatsappPhone.replace(/\D/g, "");
  const message = encodeURIComponent(text ?? siteConfig.whatsappMessage[locale]);
  return `https://wa.me/${phone}?text=${message}`;
}
