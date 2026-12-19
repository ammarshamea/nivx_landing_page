"use client";

import { useLocale, useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { getWhatsAppUrl, type Locale } from "@/lib/site-config";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Item = { q: string; a: string };

export default function FAQSection() {
  const t = useTranslations("faq");
  const locale = useLocale() as Locale;
  const items = t.raw("items") as Item[];

  return (
    <section className="on-paper section">
      <div className="wrap grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h2">{t("title")}</h2>
          <p className="body mt-8">{t("more")}</p>
          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line mt-4"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t("whatsappCta")}
          </a>
        </div>

        <div className="border-b border-rule lg:col-span-8">
          {items.map((item) => (
            <details key={item.q} className="group border-t border-rule">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="h3">{item.q}</h3>
                <Plus
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45"
                />
              </summary>
              <p className="body pb-7 text-lg">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
