"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { MessageCircle, Clock, MapPin, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { getWhatsAppUrl } from "@/lib/site-config";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { localizedPath } from "@/lib/routes";

const cards = ["whatsapp", "response", "coverage"] as const;

export default function ContactInfoSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("contactInfo");
  const locale = useLocale() as "ar" | "en";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".contact-info-card", {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.1,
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
    <section ref={sectionRef} className="py-16 sm:py-20 px-4 sm:px-6 bg-[#0a0a0a] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        {!hideHeader && (
        <div className="text-center mb-12">
          <p className="text-[#e8192c] text-sm font-medium mb-3">{t("eyebrow")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t("title")}</h2>
          <p className="text-white/50 text-base max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {cards.map((key) => {
            const Icon =
              key === "whatsapp" ? MessageCircle : key === "response" ? Clock : MapPin;
            return (
              <article
                key={key}
                className="contact-info-card rounded-2xl border border-white/[0.08] bg-[#141414] p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#e8192c]/10 border border-[#e8192c]/25 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#e8192c]" />
                </div>
                <h3 className="text-white font-semibold">{t(`cards.${key}.title`)}</h3>
                <p className="text-white/50 text-sm leading-relaxed flex-1">
                  {t(`cards.${key}.desc`)}
                </p>
              </article>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 hover:border-[#25D366]/50 text-[#25D366] font-medium px-6 py-3 rounded-xl transition-all"
          >
            <WhatsAppIcon className="w-5 h-5" />
            {t("whatsappCta")}
          </a>
          <Link
            href={localizedPath(locale, "process")}
            className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors"
          >
            {t("processLink")}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
