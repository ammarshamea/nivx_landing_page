"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  PlaySquare,
  Camera,
  Briefcase,
  Code2,
  Send,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { localizedPath, switchLocalePath, type RouteKey } from "@/lib/routes";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const exploreLinks: { key: string; route: RouteKey }[] = [
  { key: "services", route: "services" },
  { key: "capabilities", route: "capabilities" },
  { key: "products", route: "products" },
];

const companyLinks: { key: string; route: RouteKey }[] = [
  { key: "about", route: "about" },
  { key: "process", route: "process" },
  { key: "faq", route: "contact" },
  { key: "start", route: "contact" },
];

const socialLinks = [
  { icon: PlaySquare, label: "YouTube", href: siteConfig.social.youtube },
  { icon: Camera, label: "Instagram", href: siteConfig.social.instagram },
  { icon: Briefcase, label: "LinkedIn", href: siteConfig.social.linkedin },
  { icon: Code2, label: "GitHub", href: siteConfig.social.github },
  { icon: Send, label: "Telegram", href: siteConfig.social.telegram },
] as const;

export default function Footer() {
  const locale = useLocale() as "ar" | "en";
  const pathname = usePathname();
  const t = useTranslations("footer");
  const isRTL = locale === "ar";
  const otherLocale = isRTL ? "en" : "ar";
  const otherLocaleLabel = isRTL ? "English" : "العربية";

  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        opacity: 0,
        y: 32,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".footer-watermark", {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      dir={isRTL ? "rtl" : "ltr"}
      className="relative bg-[#050505] w-full overflow-hidden"
    >
      {/* Top accent */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(232,25,44,0.6) 50%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="footer-reveal lg:col-span-5 flex flex-col gap-5">
            <Link href={localizedPath(locale, "home")} aria-label="NIVX Home">
              <Image
                src={siteConfig.images.logo}
                alt="NIVX"
                width={0}
                height={0}
                sizes="120px"
                style={{ width: "auto", height: "36px" }}
                className="object-contain"
              />
            </Link>
            <p className="text-white/55 text-sm leading-relaxed max-w-sm">
              {t("tagline")}
            </p>
            <a
              href={getWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 w-fit bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 hover:border-[#25D366]/50 text-[#25D366] text-sm font-medium px-4 py-2.5 rounded-xl transition-all group"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              {t("whatsappCta")}
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>

          {/* Explore */}
          <div className="footer-reveal lg:col-span-2">
            <h3 className="text-white/90 text-xs font-semibold uppercase tracking-widest mb-4">
              {t("explore")}
            </h3>
            <ul className="flex flex-col gap-3">
              {exploreLinks.map(({ key, route }) => (
                <li key={key}>
                  <Link
                    href={localizedPath(locale, route)}
                    className="text-white/45 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    {t(`links.${key}`)}
                    <span className="opacity-0 group-hover:opacity-60 transition-opacity text-[#e8192c]">
                      {isRTL ? "←" : "→"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-reveal lg:col-span-2">
            <h3 className="text-white/90 text-xs font-semibold uppercase tracking-widest mb-4">
              {t("company")}
            </h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map(({ key, route }) => (
                <li key={key}>
                  <Link
                    href={localizedPath(locale, route)}
                    className="text-white/45 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    {t(`links.${key}`)}
                    <span className="opacity-0 group-hover:opacity-60 transition-opacity text-[#e8192c]">
                      {isRTL ? "←" : "→"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-reveal lg:col-span-3">
            <h3 className="text-white/90 text-xs font-semibold uppercase tracking-widest mb-4">
              {t("connect")}
            </h3>
            <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-xs">
              {t("connectDesc")}
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href !== "#" ? href : undefined}
                  aria-label={label}
                  target={href !== "#" ? "_blank" : undefined}
                  rel={href !== "#" ? "noopener noreferrer" : undefined}
                  className={`flex items-center justify-center w-10 h-10 rounded-xl border border-white/8 bg-white/[0.03] transition-all ${
                    href !== "#"
                      ? "hover:border-[#e8192c]/40 hover:bg-[#e8192c]/10 text-white/40 hover:text-white"
                      : "text-white/20 cursor-default pointer-events-none"
                  }`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="footer-reveal mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-white/30 text-xs text-center sm:text-start order-2 sm:order-1">
            {t("copyright")}
          </p>

          <p className="text-white/25 text-xs italic text-center order-1 sm:order-2 max-w-md">
            {t("education")}
          </p>

          <Link
            href={switchLocalePath(pathname, locale, otherLocale)}
            scroll={false}
            className="text-white/40 hover:text-white text-xs transition-colors px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] order-3"
          >
            {otherLocaleLabel}
          </Link>
        </div>
      </div>

      {/* Watermark */}
      <div
        className="footer-watermark pointer-events-none select-none absolute bottom-0 inset-x-0 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-[clamp(5rem,18vw,14rem)] font-black leading-none tracking-tighter translate-y-[35%]"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 85%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          NIVX
        </span>
      </div>
    </footer>
  );
}
