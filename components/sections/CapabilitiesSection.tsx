"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Smartphone, Store, Bot, Clock } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { localizedPath } from "@/lib/routes";

const icons = [Store, Smartphone, Bot, Clock];

export default function CapabilitiesSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("capabilities");
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const cards = ["store", "mobile", "bots", "time"] as const;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".cap-card", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="capabilities" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {!hideHeader && (
        <div className="text-center mb-14">
          <p className="text-[#e8192c] text-sm font-medium mb-3 tracking-wide">
            {t("eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t("title")}
          </h2>
          <p className="text-white/50 text-base max-w-2xl mx-auto mb-6">
            {t("subtitle")}
          </p>
          <Link
            href={localizedPath(locale, "products")}
            className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-[#e8192c] transition-colors group"
          >
            {t("exploreAll")}
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((key, i) => {
            const Icon = icons[i];
            return (
              <div
                key={key}
                className="cap-card glow-card rounded-xl border border-white/[0.08] bg-[#141414] p-6 flex flex-col gap-4 cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-[#e8192c]/10 border border-[#e8192c]/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#e8192c]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-2">
                    {t(`cards.${key}.title`)}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {t(`cards.${key}.desc`)}
                  </p>
                </div>
                <span className="mt-auto text-[#e8192c]/80 text-xs font-medium border-t border-white/[0.06] pt-3">
                  {t(`cards.${key}.metric`)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
