"use client";

import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, type Locale } from "@/lib/site-config";
import { useDraw } from "@/hooks/useDraw";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Item = { title: string; desc: string };

export default function ContactInfoSection() {
  const t = useTranslations("contactInfo");
  const locale = useLocale() as Locale;
  const items = t.raw("items") as Item[];
  const ref = useDraw<HTMLDivElement>();

  return (
    <section className="on-ink section">
      <div className="wrap">
        <h2 className="h2 max-w-[18ch]">{t("title")}</h2>

        <div ref={ref} className="mt-[clamp(2.5rem,6vw,4.5rem)]">
          {items.map((item) => (
            <div key={item.title}>
              <hr className="rule" />
              <div className="grid gap-x-14 gap-y-2 py-6 md:grid-cols-12 md:items-baseline md:py-8">
                <h3 className="h2 !text-[clamp(1.5rem,3vw,2.25rem)] md:col-span-5">{item.title}</h3>
                <p className="body text-lg md:col-span-7">{item.desc}</p>
              </div>
            </div>
          ))}
          <hr className="rule" />
        </div>

        <a
          href={getWhatsAppUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line mt-10"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {t("whatsappCta")}
        </a>
      </div>
    </section>
  );
}
