"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { getWhatsAppUrl } from "@/lib/site-config";
import { localizedPath } from "@/lib/routes";

export default function FinalCTASection() {
  const t = useTranslations("finalCta");
  const locale = useLocale() as "ar" | "en";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".final-cta-inner", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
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
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(232,25,44,0.12) 0%, transparent 65%)",
        }}
      />
      <div className="final-cta-inner relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
          {t("title")}
        </h2>
        <p className="text-white/55 text-base md:text-lg max-w-xl leading-relaxed">
          {t("subtitle")}
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          <Link
            href={localizedPath(locale, "contact")}
            className="bg-[#e8192c] hover:bg-[#c41525] text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-red-900/25 min-w-[200px]"
          >
            {t("primary")}
          </Link>
          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 hover:border-white/30 text-white/90 hover:text-white font-medium px-8 py-4 rounded-xl transition-colors min-w-[200px]"
          >
            {t("secondary")}
          </a>
        </div>
      </div>
    </section>
  );
}
