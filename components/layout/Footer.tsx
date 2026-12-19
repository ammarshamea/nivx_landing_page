"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, siteConfig, type Locale } from "@/lib/site-config";
import { localizedPath, switchLocalePath, type RouteKey } from "@/lib/routes";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const buildLinks: RouteKey[] = ["products", "services", "capabilities", "academy"];
const companyLinks: RouteKey[] = ["about", "process", "contact"];

const socialLabels: Record<keyof typeof siteConfig.social, string> = {
  youtube: "YouTube",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
  telegram: "Telegram",
};

export default function Footer() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const otherLocale = locale === "ar" ? "en" : "ar";

  const socials = (Object.keys(siteConfig.social) as (keyof typeof siteConfig.social)[]).filter(
    (key) => siteConfig.social[key] !== "#"
  );

  const linkClass = "inline-flex min-h-10 items-center text-soft transition-colors duration-200 hover:text-fg";

  return (
    <footer className="on-ink border-t border-rule">
      <div className="wrap pb-10 pt-[clamp(3.5rem,7vw,6rem)]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="h3 max-w-[22ch] text-balance">{t("tagline")}</p>
            <a
              href={getWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line mt-8"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t("whatsappCta")}
            </a>
          </div>

          <nav className="md:col-span-3" aria-label={t("build")}>
            <h2 className="mb-3 text-sm font-bold text-faint">{t("build")}</h2>
            <ul>
              {buildLinks.map((route) => (
                <li key={route}>
                  <Link href={localizedPath(locale, route)} className={linkClass}>
                    {tNav(route)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-3" aria-label={t("company")}>
            <h2 className="mb-3 text-sm font-bold text-faint">{t("company")}</h2>
            <ul>
              {companyLinks.map((route) => (
                <li key={route}>
                  <Link href={localizedPath(locale, route)} className={linkClass}>
                    {tNav(route)}
                  </Link>
                </li>
              ))}
              {socials.map((key) => (
                <li key={key}>
                  <a
                    href={siteConfig.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {socialLabels[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p
          dir="ltr"
          aria-hidden="true"
          className="mt-[clamp(3rem,8vw,6rem)] select-none text-center font-extrabold leading-[0.8] text-fg [font-size:clamp(4.5rem,23vw,21rem)] [font-stretch:125%] [letter-spacing:-0.02em]"
        >
          NIVX
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="num">{t("copyright")}</p>
          <Link
            href={switchLocalePath(pathname, locale, otherLocale)}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="link w-fit text-soft"
          >
            {t("switchLocale")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
