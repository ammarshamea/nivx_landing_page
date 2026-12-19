"use client";

import { useTranslations } from "next-intl";
import StatRow from "@/components/sections/StatRow";

type Stat = { value: string; label: string };

export default function NumbersSection() {
  const t = useTranslations("numbers");

  return (
    <section className="on-ink">
      <div className="wrap pb-[clamp(3.5rem,8vw,7rem)]">
        <StatRow stats={t.raw("items") as Stat[]} label={t("label")} />
      </div>
    </section>
  );
}
