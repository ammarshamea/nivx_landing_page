"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import {
  Store,
  Smartphone,
  Bot,
  LayoutDashboard,
  Lightbulb,
  HeadphonesIcon,
  Check,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { localizedPath } from "@/lib/routes";

const services = [
  { key: "store", icon: Store, featured: true },
  { key: "mobile", icon: Smartphone, featured: false },
  { key: "automation", icon: Bot, featured: false },
  { key: "dashboard", icon: LayoutDashboard, featured: false },
  { key: "consulting", icon: Lightbulb, featured: true },
  { key: "support", icon: HeadphonesIcon, featured: false },
] as const;

const featureKeys = ["f1", "f2", "f3"] as const;

export default function ServicesSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("services");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".services-header", {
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

      gsap.from(".service-card", {
        opacity: 0,
        y: 36,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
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
      id="services"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 80% 20%, rgba(232,25,44,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {!hideHeader && (
        <div className="services-header text-center mb-14">
          <p className="text-[#e8192c] text-sm font-medium mb-3 tracking-wide">
            {t("eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            {t("title")}
          </h2>
          <p className="text-white/50 text-base max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
        )}

        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ key, icon: Icon, featured }, index) => (
            <article
              key={key}
              className={`service-card group relative rounded-2xl border bg-[#0d0d0d] p-6 flex flex-col gap-5 transition-all duration-300 hover:border-[#e8192c]/35 hover:bg-[#111111] ${
                featured
                  ? "md:col-span-1 lg:col-span-1 border-[#e8192c]/20 bg-gradient-to-br from-[#141414] to-[#0d0d0d]"
                  : "border-white/[0.08]"
              }`}
            >
              {featured && (
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-50"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 60% at 0% 0%, rgba(232,25,44,0.1) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
              )}

              <div className="relative flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#e8192c]/10 border border-[#e8192c]/20 flex items-center justify-center shrink-0 group-hover:bg-[#e8192c]/15 transition-colors">
                  <Icon className="w-5 h-5 text-[#e8192c]" />
                </div>
                <span className="text-white/15 text-2xl font-black tabular-nums leading-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative flex-1">
                <h3 className="text-white font-semibold text-lg mb-2">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {t(`items.${key}.desc`)}
                </p>

                <ul className="flex flex-col gap-2">
                  {featureKeys.map((fKey) => (
                    <li
                      key={fKey}
                      className="flex items-start gap-2 text-white/45 text-xs leading-relaxed"
                    >
                      <Check className="w-3.5 h-3.5 text-[#e8192c] shrink-0 mt-0.5" strokeWidth={2.5} />
                      {t(`items.${key}.${fKey}`)}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={localizedPath(locale, "contact")}
                className="relative inline-flex items-center gap-1.5 text-xs text-white/40 group-hover:text-[#e8192c] transition-colors mt-auto pt-2 border-t border-white/[0.06]"
              >
                {t("learnMore")}
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </article>
          ))}
        </div>

        <div className="services-header text-center mt-12">
          <Link
            href={localizedPath(locale, "contact")}
            className="inline-flex items-center gap-2 bg-[#e8192c] hover:bg-[#c41525] text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-red-900/20"
          >
            {t("cta")}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
