"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Target, Zap, Handshake, Code2, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { localizedPath } from "@/lib/routes";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const values = [
  { key: "engineering", icon: Code2 },
  { key: "reality", icon: Target },
  { key: "speed", icon: Zap },
  { key: "partnership", icon: Handshake },
] as const;

export default function AboutSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("about");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".about-copy", {
        opacity: 0,
        x: isRTL ? 40 : -40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".about-visual", {
        opacity: 0,
        x: isRTL ? -40 : 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".about-value", {
        opacity: 0,
        y: 28,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-values",
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isRTL]);

  return (
    <section
      ref={sectionRef}
      id="about"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 15% 50%, rgba(232,25,44,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Copy */}
          <div className="about-copy flex flex-col gap-6">
            {!hideHeader && (
            <>
            <p className="text-[#e8192c] text-sm font-medium tracking-wide">
              {t("eyebrow")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {t("title")}
            </h2>
            </>
            )}
            <p className="text-white/55 text-base leading-relaxed">{t("mission")}</p>
            <p className="text-white/45 text-sm leading-relaxed">{t("story")}</p>

            <blockquote className="border-s-2 border-[#e8192c]/50 ps-4 text-white/70 text-sm italic leading-relaxed">
              {t("quote")}
            </blockquote>

            <Link
              href={localizedPath(locale, "process")}
              className="inline-flex items-center gap-1.5 w-fit text-sm text-white/60 hover:text-white transition-colors group"
            >
              {t("link")}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Visual */}
          <div className="about-visual relative">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#0d0d0d] overflow-hidden aspect-[4/3]">
              <Image
                src="/images/about-cover.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-80"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(5,5,5,0.85) 0%, transparent 50%)",
                }}
                aria-hidden="true"
              />

              <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
                    {t("since.label")}
                  </p>
                  <p className="text-2xl font-bold text-white">{t("since.value")}</p>
                </div>
                <Image
                  src={siteConfig.images.logo}
                  alt="NIVX"
                  width={0}
                  height={0}
                  sizes="80px"
                  style={{ width: "auto", height: "32px" }}
                  className="object-contain opacity-90"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="about-values grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="about-value rounded-xl border border-white/[0.08] bg-[#141414] p-5 flex flex-col gap-3 hover:border-[#e8192c]/25 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-[#e8192c]/10 border border-[#e8192c]/20 flex items-center justify-center">
                <Icon className="w-4 h-4 text-[#e8192c]" />
              </div>
              <h3 className="text-white font-semibold text-sm">{t(`values.${key}.title`)}</h3>
              <p className="text-white/45 text-xs leading-relaxed">
                {t(`values.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
