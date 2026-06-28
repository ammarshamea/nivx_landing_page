"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { X, Check, ArrowDown, ArrowRight } from "lucide-react";
import { localizedPath } from "@/lib/routes";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const pairs = ["whatsapp", "debts", "tasks", "reports"] as const;

export default function ProblemsSection() {
  const t = useTranslations("problems");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".problems-header", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".problems-pair", {
        opacity: 0,
        y: 36,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".problems-grid",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problems"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background — before/after showcase */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/project-showcase-1.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#050505]/25 sm:bg-[#050505]/90 md:bg-[#050505]/90" />
        <div
          className={`absolute inset-0 ${
            isRTL
              ? "bg-gradient-to-l from-[#050505]/95 via-[#050505]/50 to-[#050505]/20"
              : "bg-gradient-to-r from-[#050505]/95 via-[#050505]/50 to-[#050505]/20"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/85 via-[#050505]/15 to-[#050505]/92" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="problems-header text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-[#e8192c] text-sm font-medium mb-3 tracking-wide">
            {t("eyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight px-2">
            {t("title")}
          </h2>
          <p className="text-white/55 text-sm sm:text-base max-w-2xl mx-auto px-2">
            {t("subtitle")}
          </p>
          <p className="mt-3 text-white/35 text-xs sm:text-sm">{t("visualCaption")}</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="problems-header hidden md:grid grid-cols-[1fr_auto_1fr] gap-4 mb-5 px-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/35">
              {t("problemLabel")}
            </span>
            <span className="w-10" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#e8192c]/80">
              {t("solutionLabel")}
            </span>
          </div>

          <div className="problems-grid flex flex-col gap-3 sm:gap-4">
            {pairs.map((key) => (
              <article
                key={key}
                className="problems-pair grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-4 items-stretch"
              >
                <div className="rounded-xl border border-white/[0.08] bg-[#0d0d0d]/70 backdrop-blur-md p-4 sm:p-5 flex gap-3 sm:gap-4 items-start">
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                    <X className="w-4 h-4 text-white/35" strokeWidth={2.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="md:hidden text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-1.5">
                      {t("problemLabel")}
                    </p>
                    <h3 className="text-white/90 font-semibold text-sm md:text-base mb-1.5">
                      {t(`pairs.${key}.problemTitle`)}
                    </h3>
                    <p className="text-white/45 text-sm leading-relaxed">
                      {t(`pairs.${key}.problemDesc`)}
                    </p>
                  </div>
                </div>

                <div className="hidden md:flex flex-col items-center justify-center py-2">
                  <div className="w-px flex-1 bg-gradient-to-b from-transparent via-white/10 to-transparent min-h-[8px]" />
                  <div className="w-8 h-8 rounded-full border border-[#e8192c]/30 bg-[#e8192c]/10 flex items-center justify-center shrink-0">
                    <ArrowRight
                      className={`w-3.5 h-3.5 text-[#e8192c] ${isRTL ? "rotate-180" : ""}`}
                    />
                  </div>
                  <div className="w-px flex-1 bg-gradient-to-b from-transparent via-[#e8192c]/20 to-transparent min-h-[8px]" />
                </div>

                <div className="flex md:hidden justify-center -my-1">
                  <div className="w-8 h-8 rounded-full border border-[#e8192c]/30 bg-[#e8192c]/10 flex items-center justify-center">
                    <ArrowDown className="w-3.5 h-3.5 text-[#e8192c]" />
                  </div>
                </div>

                <div className="rounded-xl border border-[#e8192c]/20 bg-[#141414]/70 backdrop-blur-md p-4 sm:p-5 flex gap-3 sm:gap-4 items-start relative overflow-hidden">
                  <div
                    className="absolute inset-0 pointer-events-none opacity-40"
                    style={{
                      background:
                        "radial-gradient(ellipse 80% 80% at 0% 50%, rgba(232,25,44,0.08) 0%, transparent 70%)",
                    }}
                  />
                  <div className="relative shrink-0 w-9 h-9 rounded-lg bg-[#e8192c]/15 border border-[#e8192c]/25 flex items-center justify-center">
                    <Check className="w-4 h-4 text-[#e8192c]" strokeWidth={2.5} />
                  </div>
                  <div className="relative min-w-0">
                    <p className="md:hidden text-[10px] font-semibold uppercase tracking-widest text-[#e8192c]/70 mb-1.5">
                      {t("solutionLabel")}
                    </p>
                    <h3 className="text-white font-semibold text-sm md:text-base mb-1.5">
                      {t(`pairs.${key}.solutionTitle`)}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed">
                      {t(`pairs.${key}.solutionDesc`)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="problems-header text-center mt-10 sm:mt-12">
            <Link
              href={localizedPath(locale, "products")}
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white border border-white/10 hover:border-[#e8192c]/40 bg-[#050505]/60 hover:bg-[#e8192c]/5 backdrop-blur-sm px-5 py-2.5 rounded-xl transition-all"
            >
              {t("cta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
