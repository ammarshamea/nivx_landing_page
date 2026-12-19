"use client";

import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, type Locale } from "@/lib/site-config";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function WhatsAppFloatingButton() {
  const locale = useLocale() as Locale;
  const t = useTranslations("whatsapp");

  return (
    <a
      href={getWhatsAppUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("ariaLabel")}
      title={t("ariaLabel")}
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
