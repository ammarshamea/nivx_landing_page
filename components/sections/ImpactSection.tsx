"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { localizedPath } from "@/lib/routes";

export default function ImpactSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("impact");
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);

  const stats = ["monitoring", "verticals", "speed", "automation"] as const;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".impact-stat", {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          {!hideHeader && (
          <>
          <p className="text-[#e8192c] text-sm font-medium mb-3">{t("eyebrow")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            {t("title")}
          </h2>
          <p className="text-white/55 text-base leading-relaxed mb-6">{t("subtitle")}</p>
          <Link
            href={localizedPath(locale, "process")}
            className="text-sm text-white/60 hover:text-white border-b border-[#e8192c]/50 pb-0.5 transition-colors"
          >
            {t("link")}
          </Link>
          </>
          )}
          {hideHeader && (
            <p className="text-white/55 text-base leading-relaxed mb-6">{t("subtitle")}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((key) => (
            <div
              key={key}
              className="impact-stat rounded-xl border border-white/[0.08] bg-[#141414] p-6 text-center"
            >
              <span className="block text-2xl md:text-3xl font-bold text-white mb-1">
                {t(`stats.${key}.value`)}
              </span>
              <span className="text-white/45 text-xs leading-snug">
                {t(`stats.${key}.label`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
