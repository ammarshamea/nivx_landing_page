"use client";

import { useTranslations } from "next-intl";
import type { PageKey } from "@/components/sections/PageBanner";

type Props = {
  page: PageKey;
  tone?: "ink" | "paper";
};

/** The page's supporting argument: one claim, its explanation, and the specifics. */
export default function PageMore({ page, tone = "ink" }: Props) {
  const t = useTranslations(`pages.${page}.more`);
  const points = t.raw("points") as string[];

  return (
    <section className={`${tone === "ink" ? "on-ink" : "on-paper"} section`}>
      <div className="wrap grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h2">{t("title")}</h2>
          <p className="body mt-6 text-lg">{t("body")}</p>
        </div>
        <ul className="m-0 list-none border-b border-rule p-0 lg:col-span-6">
          {points.map((point) => (
            <li key={point} className="flex items-baseline gap-4 border-t border-rule py-4 text-lg">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 translate-y-[-0.15em] bg-accent" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
