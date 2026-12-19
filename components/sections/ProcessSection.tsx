"use client";

import { useTranslations } from "next-intl";
import { useDraw } from "@/hooks/useDraw";

type Step = { title: string; desc: string };

export default function ProcessSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("process");
  const steps = t.raw("steps") as Step[];
  const ref = useDraw<HTMLOListElement>();

  return (
    <section className="on-paper section">
      <div className="wrap">
        {!hideHeader && (
          <div className="mb-[clamp(2.5rem,6vw,4.5rem)]">
            <h2 className="h2 max-w-[20ch]">{t("title")}</h2>
            <p className="lead mt-6">{t("subtitle")}</p>
          </div>
        )}

        <ol ref={ref} className="m-0 list-none p-0">
          {steps.map((step, index) => (
            <li key={step.title}>
              <hr className="rule" />
              <div className="grid grid-cols-[3.25rem_1fr] gap-x-4 gap-y-2 py-7 md:grid-cols-12 md:items-baseline md:gap-x-14 md:py-9">
                <span
                  aria-hidden="true"
                  className="num font-extrabold leading-none text-accent [font-size:clamp(2.25rem,4.5vw,3.5rem)] [font-stretch:112%] md:col-span-1"
                >
                  {index + 1}
                </span>
                <h3 className="h2 !text-[clamp(1.5rem,3vw,2.25rem)] md:col-span-5">{step.title}</h3>
                <p className="body col-start-2 text-lg md:col-span-6 md:col-start-auto">{step.desc}</p>
              </div>
            </li>
          ))}
          <li aria-hidden="true">
            <hr className="rule" />
          </li>
        </ol>
      </div>
    </section>
  );
}
