"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { localizedPath } from "@/lib/routes";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const metrics = ["releases", "timeline", "reduction"] as const;
const heroServices = ["store", "mobile", "automation", "dashboard"] as const;

export default function HeroSection() {
  const t = useTranslations("hero");
  const tServices = useTranslations("services");
  const locale = useLocale();
  const isAr = locale === "ar";
  const isRTL = isAr;

  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.from(".hero-badge", { opacity: 0, y: -16, duration: 0.6, ease: "power3.out" })
        .from(
          ".hero-line",
          { opacity: 0, y: 48, duration: 0.85, stagger: 0.12, ease: "power4.out" },
          "-=0.25"
        )
        .from(
          ".hero-story",
          { opacity: 0, y: 24, duration: 0.7, ease: "power3.out" },
          "-=0.45"
        )
        .from(
          ".hero-metric",
          { opacity: 0, y: 16, duration: 0.5, stagger: 0.08, ease: "power3.out" },
          "-=0.4"
        )
        .from(
          ".hero-cta",
          { opacity: 0, y: 20, duration: 0.55, stagger: 0.1, ease: "power3.out" },
          "-=0.35"
        )
        .from(
          ".hero-service-chip",
          { opacity: 0, y: 12, duration: 0.45, stagger: 0.06, ease: "power3.out" },
          "-=0.3"
        )
        .from(
          ".hero-visual",
          { opacity: 0, scale: 0.88, duration: 1, ease: "power3.out" },
          "-=0.9"
        );

      gsap.to(".hero-bg-image", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(visualRef.current, {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isRTL]);

  return (
    <section
      ref={sectionRef}
      id="home"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative min-h-screen min-h-[100dvh] flex items-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24"
    >
      {/* Background image */}
      <div className="hero-bg absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="hero-bg-image absolute inset-0 scale-[1.12] sm:scale-[1.1] md:scale-105">
          <Image
            src="/images/mobile-app-ui.png"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[center_28%] sm:object-[center_32%] md:object-[60%_center] lg:object-[68%_center]"
          />
        </div>

        {/* Base dim — stronger on mobile for text readability */}
        <div className="absolute inset-0 bg-[#050505]/55 sm:bg-[#050505]/45 md:bg-[#050505]/35" />

        {/* Directional scrim — keeps copy readable on desktop */}
        <div
          className={`absolute inset-0 ${
            isRTL
              ? "bg-gradient-to-l from-[#050505] via-[#050505]/92 to-[#050505]/15 md:via-[#050505]/78 md:to-transparent"
              : "bg-gradient-to-r from-[#050505] via-[#050505]/92 to-[#050505]/15 md:via-[#050505]/78 md:to-transparent"
          }`}
        />

        {/* Vertical fades */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-transparent to-transparent h-32" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <div className="flex flex-col gap-7 text-center lg:text-start">
            <div className="hero-badge inline-flex items-center gap-2 mx-auto lg:mx-0 w-fit rounded-full border border-white/10 bg-[#050505]/50 backdrop-blur-md px-4 py-2">
              <Sparkles className="w-3.5 h-3.5 text-[#e8192c]" />
              <span className="text-white/75 text-sm">{t("badge")}</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold text-white leading-[1.08] tracking-tight"
              {...(isAr ? { lang: "ar" } : {})}
            >
              <span className="hero-line block">{t("h1Line1")}</span>
              <span className="hero-line block">
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#e8192c]">{t("h1Accent")}</span>
                  <span
                    className="absolute -inset-x-2 bottom-1 h-3 md:h-4 -z-0 opacity-30"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(232,25,44,0.5), rgba(232,25,44,0.05))",
                    }}
                    aria-hidden="true"
                  />
                </span>
              </span>
              <span className="hero-line block text-white/90">{t("h1Line2")}</span>
            </h1>

            <p className="hero-story text-white/55 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t("story")}
            </p>

            {/* Inline metrics */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4">
              {metrics.map((key) => (
                <div
                  key={key}
                  className="hero-metric flex flex-col rounded-xl border border-white/[0.08] bg-[#050505]/75 backdrop-blur-sm px-4 py-3 min-w-[100px]"
                >
                  <span className="text-lg md:text-xl font-bold text-white">
                    {t(`metrics.${key}.value`)}
                  </span>
                  <span className="text-[11px] text-white/40 leading-tight mt-0.5">
                    {t(`metrics.${key}.label`)}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 pt-1">
              <Link
                href={localizedPath(locale, "contact")}
                className="hero-cta group inline-flex items-center justify-center gap-2 bg-[#e8192c] hover:bg-[#c41525] text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-red-900/25 hover:shadow-red-900/40 min-w-[200px]"
              >
                {t("cta")}
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link
                href={localizedPath(locale, "products")}
                className="hero-cta inline-flex items-center justify-center gap-2 border border-white/12 hover:border-white/25 bg-white/[0.03] hover:bg-white/[0.06] text-white/85 hover:text-white font-medium px-7 py-3.5 rounded-xl transition-all min-w-[200px]"
              >
                <Play className="w-4 h-4 fill-current opacity-70" />
                {t("ctaSecondary")}
              </Link>
            </div>

            {/* Service chips */}
            <div className="flex flex-col gap-2.5">
              <p className="text-white/40 text-xs uppercase tracking-widest">
                {t("servicesLabel")}
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {heroServices.map((key) => (
                  <Link
                    key={key}
                    href={localizedPath(locale, "services")}
                    className="hero-service-chip text-xs text-white/65 hover:text-white border border-white/10 hover:border-[#e8192c]/40 bg-[#050505]/60 hover:bg-[#e8192c]/10 backdrop-blur-sm px-3.5 py-2 rounded-lg transition-all"
                  >
                    {tServices(`items.${key}.title`)}
                  </Link>
                ))}
                <Link
                  href={localizedPath(locale, "services")}
                  className="hero-service-chip text-xs text-[#e8192c]/80 hover:text-[#e8192c] px-2 py-2 transition-colors"
                >
                  {isRTL ? `← ${t("servicesMore")}` : `${t("servicesMore")} →`}
                </Link>
              </div>
            </div>

            <p className="text-white/30 text-xs">{t("trust")}</p>
          </div>

          {/* Visual — logo only */}
          <div ref={visualRef} className="hero-visual relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] aspect-square">
              <div
                className="absolute inset-[-15%] rounded-full blur-[80px] md:blur-[100px] opacity-70"
                style={{ background: "rgba(232,25,44,0.35)" }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-[-8%] rounded-full border border-[#e8192c]/20 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[-4%] rounded-full border border-[#e8192c]/10 pointer-events-none animate-pulse"
                aria-hidden="true"
              />
              <Image
                src={siteConfig.images.logo}
                alt="NIVX"
                fill
                priority
                sizes="(max-width: 640px) 280px, 400px"
                className="object-contain drop-shadow-[0_0_40px_rgba(232,25,44,0.55)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 md:h-48 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-[5]"
        aria-hidden="true"
      />
    </section>
  );
}
