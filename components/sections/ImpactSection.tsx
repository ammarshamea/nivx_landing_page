"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizedPath } from "@/lib/routes";
import StatRow from "@/components/sections/StatRow";

type Stat = { value: string; label: string };

export default function ImpactSection() {
  const t = useTranslations("impact");
  const locale = useLocale();

  return (
    <section className="on-ink section">
      <div className="wrap">
        <h2 className="h2 max-w-[18ch]">{t("title")}</h2>
        <p className="lead mb-[clamp(2.5rem,6vw,4.5rem)] mt-6">{t("subtitle")}</p>
        <StatRow stats={t.raw("stats") as Stat[]} />
        <Link href={localizedPath(locale, "process")} className="link mt-10 inline-block">
          {t("link")}
        </Link>
      </div>
    </section>
  );
}
