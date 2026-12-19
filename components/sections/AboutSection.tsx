"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizedPath } from "@/lib/routes";
import { useDraw } from "@/hooks/useDraw";

type Value = { title: string; desc: string };

export default function AboutSection() {
  const t = useTranslations("about");
  const locale = useLocale();
  const values = t.raw("values") as Value[];
  const ref = useDraw<HTMLDivElement>();

  return (
    <section className="on-paper section">
      <div className="wrap">
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-12">
          <p className="h2 !font-bold md:col-span-7">{t("mission")}</p>
          <div className="md:col-span-5 md:pt-2">
            <p className="body text-lg">{t("story")}</p>
            <Link href={localizedPath(locale, "process")} className="link mt-6 inline-block">
              {t("link")}
            </Link>
          </div>
        </div>

        <blockquote className="mx-0 mb-0 mt-[clamp(3.5rem,8vw,6.5rem)] border-0 p-0">
          <p className="display max-w-[16ch] text-accent !text-[clamp(2.1rem,6vw,4.5rem)]">
            {t("quote")}
          </p>
        </blockquote>

        <div ref={ref} className="mt-[clamp(3.5rem,8vw,6.5rem)]">
          <h2 className="mb-4 text-sm font-bold text-faint">{t("valuesTitle")}</h2>
          {values.map((value) => (
            <div key={value.title}>
              <hr className="rule" />
              <div className="grid gap-x-14 gap-y-2 py-6 md:grid-cols-12 md:items-baseline md:py-8">
                <h3 className="h2 !text-[clamp(1.5rem,3vw,2.25rem)] md:col-span-5">{value.title}</h3>
                <p className="body text-lg md:col-span-7">{value.desc}</p>
              </div>
            </div>
          ))}
          <hr className="rule" />
        </div>
      </div>
    </section>
  );
}
