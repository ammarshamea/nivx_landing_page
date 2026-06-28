"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { getWhatsAppUrl } from "@/lib/site-config";

const items = ["what", "store", "timeline", "pricing", "custom", "start", "support"] as const;

export default function FAQSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("faq");
  const locale = useLocale() as "ar" | "en";
  const isRTL = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>("what");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".faq-header", {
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

      gsap.from(".faq-item", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-list",
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const toggle = (key: string) => {
    setOpen((prev) => (prev === key ? null : key));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      dir={isRTL ? "rtl" : "ltr"}
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto">
        {!hideHeader && (
        <div className="faq-header text-center mb-12">
          <p className="text-[#e8192c] text-sm font-medium mb-3 tracking-wide">
            {t("eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            {t("title")}
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
        )}

        <div className="faq-list flex flex-col gap-3">
          {items.map((key) => {
            const isOpen = open === key;
            const panelId = `faq-panel-${key}`;
            const buttonId = `faq-button-${key}`;

            return (
              <div
                key={key}
                className={`faq-item rounded-xl border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#e8192c]/30 bg-[#141414]"
                    : "border-white/[0.08] bg-[#0d0d0d] hover:border-white/[0.14]"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(key)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer"
                >
                  <span className="text-white font-medium text-sm md:text-base leading-snug">
                    {t(`items.${key}.q`)}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#e8192c]/15 border border-[#e8192c]/25 rotate-180"
                        : "bg-white/[0.04] border border-white/[0.08]"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-colors ${isOpen ? "text-[#e8192c]" : "text-white/40"}`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-white/55 text-sm leading-relaxed border-t border-white/[0.06] pt-4 mx-5 mb-0">
                      {t(`items.${key}.a`)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq-header mt-10 text-center">
          <p className="text-white/40 text-sm mb-4">{t("stillHaveQuestions")}</p>
          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white border border-white/10 hover:border-[#25D366]/40 bg-white/[0.03] hover:bg-[#25D366]/5 px-5 py-2.5 rounded-xl transition-all"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
            {t("whatsappCta")}
          </a>
        </div>
      </div>
    </section>
  );
}
