"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizedPath } from "@/lib/routes";
import { useDraw } from "@/hooks/useDraw";
import Arrow from "@/components/ui/Arrow";

const serviceKeys = ["store", "mobile", "automation", "dashboard", "consulting", "support"] as const;

export default function ServicesSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("services");
  const locale = useLocale();
  const ref = useDraw<HTMLDivElement>();

  return (
    <section className="on-paper section">
      <div className="wrap">
        {!hideHeader && (
          <div className="mb-[clamp(2.5rem,6vw,4.5rem)]">
            <h2 className="h2 max-w-[20ch]">{t("title")}</h2>
            <p className="lead mt-6">{t("subtitle")}</p>
          </div>
        )}

        <div ref={ref}>
          {serviceKeys.map((key) => (
            <div key={key}>
              <hr className="rule" />
              <div className="grid gap-x-14 gap-y-5 py-8 md:grid-cols-12 md:py-10">
                <div className="md:col-span-7">
                  <h3 className="h2 !text-[clamp(1.5rem,3vw,2.25rem)]">{t(`items.${key}.title`)}</h3>
                  <p className="body mt-3 text-lg">{t(`items.${key}.desc`)}</p>
                </div>
                <ul className="m-0 list-none p-0 md:col-span-5 md:pt-2">
                  {(t.raw(`items.${key}.features`) as string[]).map((feature) => (
                    <li key={feature} className="flex items-baseline gap-3 py-1.5 text-soft">
                      <span aria-hidden="true" className="h-2 w-2 shrink-0 translate-y-[-0.1em] bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <hr className="rule" />
        </div>

        <Link href={localizedPath(locale, "contact")} className="btn btn-solid mt-10">
          {t("cta")}
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
