"use client";

import { useLocale, useTranslations } from "next-intl";
import { Check } from "lucide-react";

type PageKey =
  | "home"
  | "services"
  | "capabilities"
  | "products"
  | "process"
  | "about"
  | "contact";

type Props = {
  page: PageKey;
};

const highlightKeys: Record<PageKey, string[]> = {
  home: ["store", "automation", "support"],
  services: ["scope", "delivery", "support"],
  capabilities: ["mobile", "backend", "automation"],
  products: ["store", "time", "custom"],
  process: ["discovery", "build", "launch"],
  about: ["focus", "approach", "commitment"],
  contact: ["response", "consultation", "followup"],
};

const checklistKeys: Record<PageKey, string[]> = {
  home: ["c1", "c2", "c3", "c4"],
  services: ["c1", "c2", "c3", "c4", "c5"],
  capabilities: ["c1", "c2", "c3", "c4"],
  products: ["c1", "c2", "c3", "c4"],
  process: ["c1", "c2", "c3", "c4", "c5"],
  about: ["c1", "c2", "c3", "c4"],
  contact: ["c1", "c2", "c3", "c4"],
};

export default function PageEnrichment({ page }: Props) {
  const t = useTranslations(`pageContent.${page}`);
  const locale = useLocale();
  const isRTL = locale === "ar";
  const highlights = highlightKeys[page];
  const checklist = checklistKeys[page];

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#080808] border-t border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div>
            <p className="text-[#e8192c] text-sm font-medium mb-3">{t("details.eyebrow")}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
              {t("details.title")}
            </h2>
            <p className="text-white/55 text-sm sm:text-base leading-relaxed mb-4">
              {t("details.intro")}
            </p>
            <p className="text-white/45 text-sm leading-relaxed">{t("details.body")}</p>
          </div>

          <ul className="flex flex-col gap-3">
            {checklist.map((key) => (
              <li
                key={key}
                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#111111] px-4 py-3.5"
              >
                <Check className="w-4 h-4 text-[#e8192c] shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="text-white/70 text-sm leading-relaxed">{t(`checklist.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
          {highlights.map((key) => (
            <article
              key={key}
              className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-5 flex flex-col gap-2"
            >
              <h3 className="text-white font-semibold text-base">{t(`highlights.${key}.title`)}</h3>
              <p className="text-white/45 text-sm leading-relaxed">
                {t(`highlights.${key}.desc`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
