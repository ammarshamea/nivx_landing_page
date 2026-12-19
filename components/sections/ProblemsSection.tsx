"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizedPath } from "@/lib/routes";
import { useDraw } from "@/hooks/useDraw";

type Row = { problem: string; problemDesc: string; solution: string; solutionDesc: string };

export default function ProblemsSection() {
  const t = useTranslations("problems");
  const locale = useLocale();
  const rows = t.raw("rows") as Row[];
  const ref = useDraw<HTMLDivElement>();

  return (
    <section className="on-paper section">
      <div className="wrap">
        <h2 className="h2 max-w-[20ch]">{t("title")}</h2>
        <p className="lead mt-6">{t("subtitle")}</p>

        <div ref={ref} className="mt-[clamp(2.5rem,6vw,4.5rem)]">
          <div className="hidden pb-3 text-sm font-bold md:grid md:grid-cols-2 md:gap-x-12">
            <p className="m-0 text-faint">{t("colProblem")}</p>
            <p className="m-0 text-accent">{t("colSolution")}</p>
          </div>

          {rows.map((row) => (
            <div key={row.problem}>
              <hr className="rule" />
              <div className="grid gap-x-12 gap-y-6 py-7 md:grid-cols-2 md:py-9">
                <div>
                  <p className="mb-2 text-sm font-bold text-faint md:hidden">{t("colProblem")}</p>
                  <h3 className="h3 text-soft line-through decoration-accent decoration-2">
                    {row.problem}
                  </h3>
                  <p className="body mt-2">{row.problemDesc}</p>
                </div>
                <div>
                  <p className="mb-2 text-sm font-bold text-accent md:hidden">{t("colSolution")}</p>
                  <h3 className="h3">{row.solution}</h3>
                  <p className="body mt-2">{row.solutionDesc}</p>
                </div>
              </div>
            </div>
          ))}
          <hr className="rule" />
        </div>

        <Link href={localizedPath(locale, "process")} className="link mt-10 inline-block">
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
