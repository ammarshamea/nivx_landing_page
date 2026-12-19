"use client";

import { useTranslations } from "next-intl";

export type PageKey =
  | "products"
  | "services"
  | "capabilities"
  | "process"
  | "about"
  | "contact"
  | "academy";

export default function PageBanner({ page }: { page: PageKey }) {
  const t = useTranslations(`pages.${page}`);

  return (
    <section className="on-ink">
      <div className="wrap pb-[clamp(3rem,7vw,5.5rem)] pt-[clamp(2.75rem,7vw,6rem)]">
        <h1 className="display max-w-[18ch] !text-[clamp(2.25rem,6.4vw,4.75rem)]">{t("title")}</h1>
        <p className="lead mt-7">{t("subtitle")}</p>
      </div>
    </section>
  );
}
