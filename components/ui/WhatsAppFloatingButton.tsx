"use client";

import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl } from "@/lib/site-config";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function WhatsAppFloatingButton() {
  const locale = useLocale() as "ar" | "en";
  const t = useTranslations("whatsapp");
  const isRTL = locale === "ar";
  const href = getWhatsAppUrl(locale);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("ariaLabel")}
      title={t("ariaLabel")}
      className={`fixed bottom-6 z-[60] flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all hover:scale-105 active:scale-95 ${
        isRTL ? "right-6 sm:right-auto sm:left-6" : "left-6"
      }`}
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
