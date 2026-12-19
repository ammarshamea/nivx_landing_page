"use client";

import { useTranslations } from "next-intl";
import { useDraw } from "@/hooks/useDraw";

const cardKeys = ["store", "mobile", "bots", "time"] as const;

export default function CapabilitiesSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("capabilities");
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
          {cardKeys.map((key) => (
            <div key={key}>
              <hr className="rule" />
              <div className="grid gap-x-14 gap-y-3 py-7 md:grid-cols-12 md:items-baseline md:py-9">
                <h3 className="h2 !text-[clamp(1.5rem,3vw,2.25rem)] md:col-span-4">
                  {t(`cards.${key}.title`)}
                </h3>
                <p className="body text-lg md:col-span-5">{t(`cards.${key}.desc`)}</p>
                <p className="m-0 font-bold text-accent md:col-span-3 md:text-end">
                  {t(`cards.${key}.metric`)}
                </p>
              </div>
            </div>
          ))}
          <hr className="rule" />
        </div>
      </div>
    </section>
  );
}
