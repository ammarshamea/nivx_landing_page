"use client";

import { useLocale, useTranslations } from "next-intl";

type PageKey =
  | "services"
  | "capabilities"
  | "products"
  | "process"
  | "about"
  | "contact";

type Props = {
  page: PageKey;
};

export default function PageBanner({ page }: Props) {
  const t = useTranslations(`pageContent.${page}.banner`);
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative pt-28 sm:pt-32 pb-10 sm:pb-14 px-4 sm:px-6 overflow-hidden border-b border-white/[0.06]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(232,25,44,0.12) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="text-[#e8192c] text-sm font-medium mb-3 tracking-wide">{t("eyebrow")}</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          {t("title")}
        </h1>
        <p className="text-white/55 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
      </div>
    </section>
  );
}
