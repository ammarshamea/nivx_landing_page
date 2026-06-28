"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const STAT_KEYS = ["releases", "uptime", "reduction", "timeline"] as const;

/** Parse numeric part for counter animation (EN only) */
function parseStatValue(raw: string): { prefix: string; num: number; suffix: string } | null {
  const match = raw.match(/^([^0-9]*)([\d.]+)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], num: parseFloat(match[2]), suffix: match[3] };
}

export default function StatsBar() {
  const t = useTranslations("stats");
  const sectionRef = useRef<HTMLElement>(null);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".stat-item", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });

      // Counter animation on scroll (works for EN numeric stats)
      STAT_KEYS.forEach((key, i) => {
        const el = valueRefs.current[i];
        if (!el) return;
        const raw = t(`items.${key}.value`);
        const parsed = parseStatValue(raw);
        if (!parsed) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: parsed.num,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            const n =
              parsed.num % 1 === 0
                ? Math.round(obj.val)
                : obj.val.toFixed(2);
            el.textContent = `${parsed.prefix}${n}${parsed.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [t]);

  return (
    <section ref={sectionRef} className="py-16 px-6 border-y border-white/[0.06] bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {STAT_KEYS.map((key, i) => (
          <div key={key} className="stat-item flex flex-col items-center text-center gap-1">
            <span
              ref={(el) => {
                valueRefs.current[i] = el;
              }}
              className="text-3xl md:text-4xl font-bold text-white tabular-nums"
            >
              {t(`items.${key}.value`)}
            </span>
            <span className="text-white/45 text-xs md:text-sm leading-snug max-w-[140px]">
              {t(`items.${key}.label`)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
