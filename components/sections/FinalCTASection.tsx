"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, type Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/routes";
import Arrow from "@/components/ui/Arrow";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function FinalCTASection() {
  const t = useTranslations("finalCta");
  const locale = useLocale() as Locale;

  return (
    <section className="on-red section">
      <div className="wrap">
        <h2 className="display max-w-[14ch]">{t("title")}</h2>
        <p className="lead mt-7 !text-fg">{t("subtitle")}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href={localizedPath(locale, "contact")} className="btn btn-solid">
            {t("primary")}
            <Arrow />
          </Link>
          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t("secondary")}
          </a>
        </div>
      </div>
    </section>
  );
}
