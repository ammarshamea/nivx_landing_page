"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { skillIcons, skillKeys } from "@/lib/skills";

export default function SkillsSection() {
  const t = useTranslations("skills");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".skills-header", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".skill-item", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      dir={isRTL ? "rtl" : "ltr"}
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#0a0a0a] border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="skills-header text-center mb-10 sm:mb-12">
          <p className="text-[#e8192c] text-sm font-medium mb-3">{t("eyebrow")}</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">{t("title")}</h2>
          <p className="text-white/50 text-sm sm:text-base max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>

        <div className="skills-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {skillKeys.map((key) => (
            <article
              key={key}
              className="skill-item rounded-xl border border-white/[0.08] bg-[#141414] p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-[#1a1a1a] border border-white/[0.08] flex items-center justify-center p-2">
                  <Image
                    src={skillIcons[key]}
                    alt=""
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-white font-semibold text-sm truncate">
                      {t(`items.${key}.name`)}
                    </h3>
                    <span className="text-[#e8192c] text-[11px] font-medium tabular-nums shrink-0">
                      {t(`items.${key}.level`)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-white/45 text-xs leading-relaxed flex-1">
                {t(`items.${key}.desc`)}
              </p>
              <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c41525] to-[#e8192c]"
                  style={{ width: t(`items.${key}.percent`) }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
