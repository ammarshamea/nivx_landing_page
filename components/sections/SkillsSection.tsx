"use client";

import { useTranslations } from "next-intl";
import { skillKeys } from "@/lib/products";
import { useDraw } from "@/hooks/useDraw";
import Ltr from "@/components/ui/Ltr";

export default function SkillsSection() {
  const t = useTranslations("skills");
  const ref = useDraw<HTMLDivElement>();

  return (
    <section className="on-ink section">
      <div className="wrap">
        <h2 className="h2 max-w-[18ch]">{t("title")}</h2>
        <p className="lead mt-6">{t("subtitle")}</p>

        <div ref={ref} className="mt-[clamp(2.5rem,6vw,4.5rem)]">
          <div className="hidden pb-3 text-sm font-bold text-faint md:grid md:grid-cols-12 md:gap-x-10">
            <p className="m-0 md:col-span-4">{t("colSkill")}</p>
            <p className="m-0 md:col-span-5">{t("colUse")}</p>
            <p className="m-0 md:col-span-3">{t("colLevel")}</p>
          </div>

          {skillKeys.map((key) => {
            const percent = t(`items.${key}.percent`);
            return (
              <div key={key}>
                <hr className="rule" />
                <div className="grid gap-x-10 gap-y-2 py-5 md:grid-cols-12 md:items-center md:py-6">
                  <h3 className="h3 md:col-span-4">{t(`items.${key}.name`)}</h3>
                  <p className="m-0 text-soft md:col-span-5">{t(`items.${key}.desc`)}</p>
                  <div className="md:col-span-3">
                    <p className="m-0 flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-soft">{t(`items.${key}.level`)}</span>
                      <Ltr className="font-bold">{percent}%</Ltr>
                    </p>
                    <div className="mt-2 h-1 bg-rule" aria-hidden="true">
                      <div className="h-full bg-red" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <hr className="rule" />
        </div>
      </div>
    </section>
  );
}
