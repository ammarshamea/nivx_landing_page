"use client";

import { useDraw } from "@/hooks/useDraw";
import Ltr from "@/components/ui/Ltr";

type Stat = { value: string; label: string };

/** A single ledger line of figures, ruled above and below. */
export default function StatRow({ stats, label }: { stats: Stat[]; label?: string }) {
  const ref = useDraw<HTMLDivElement>();

  return (
    <div ref={ref}>
      <hr className="rule" />
      <dl aria-label={label} className="m-0 grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 py-7 pe-4 lg:py-9">
            <dt className="max-w-[18ch] text-[0.95rem] leading-snug text-soft">{stat.label}</dt>
            <dd className="m-0 font-extrabold leading-none [font-size:clamp(2.4rem,5.4vw,4.25rem)] [font-stretch:112%] [letter-spacing:-0.03em]">
              <Ltr>{stat.value}</Ltr>
            </dd>
          </div>
        ))}
      </dl>
      <hr className="rule" />
    </div>
  );
}
