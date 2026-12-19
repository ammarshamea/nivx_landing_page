"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { localizedPath, switchLocalePath, type RouteKey } from "@/lib/routes";

const navItems: RouteKey[] = ["products", "services", "academy", "process", "about"];
const menuItems: RouteKey[] = [
  "home",
  "products",
  "services",
  "academy",
  "capabilities",
  "process",
  "about",
  "contact",
];

export default function Navbar() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const otherLocale = locale === "ar" ? "en" : "ar";
  const otherLocaleLabel = locale === "ar" ? "EN" : "عربي";

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (route: RouteKey) => {
    const href = localizedPath(locale, route).replace(/\/$/, "");
    const current = pathname.replace(/\/$/, "");
    return route === "home" ? current === href : current === href || current.startsWith(`${href}/`);
  };

  return (
    <header className="on-ink sticky top-0 z-50 border-b border-rule">
      <nav className="wrap flex h-[4.5rem] items-center justify-between gap-6" aria-label="NIVX">
        <Link
          href={localizedPath(locale, "home")}
          aria-label={t("homeLabel")}
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src={siteConfig.images.mark}
            alt=""
            width={200}
            height={240}
            priority
            className="h-10 w-auto"
          />
          <span dir="ltr" className="wordmark text-lg">
            NIVX
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((route) => (
            <li key={route}>
              <Link
                href={localizedPath(locale, route)}
                aria-current={isActive(route) ? "page" : undefined}
                className={`py-2 text-[0.95rem] transition-colors duration-200 ${
                  isActive(route)
                    ? "text-fg underline decoration-red decoration-2 underline-offset-[0.5em]"
                    : "text-soft hover:text-fg"
                }`}
              >
                {t(route)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href={switchLocalePath(pathname, locale, otherLocale)}
            hrefLang={otherLocale}
            lang={otherLocale}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-11 min-w-11 items-center justify-center px-2 text-sm font-semibold text-soft transition-colors duration-200 hover:text-fg"
          >
            {otherLocaleLabel}
          </Link>
          <Link
            href={localizedPath(locale, "contact")}
            onClick={() => setMenuOpen(false)}
            className="btn btn-solid hidden !min-h-11 !px-5 text-sm md:inline-flex">
            {t("cta")}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center border border-rule text-fg lg:hidden"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="site-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[calc(4.5rem+1px)] overflow-y-auto bg-ground lg:hidden"
      >
        <ul className="wrap flex flex-col py-4">
          {menuItems.map((route) => (
            <li key={route} className="border-b border-rule">
              <Link
                href={localizedPath(locale, route)}
                aria-current={isActive(route) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-14 items-center text-xl font-bold ${
                  isActive(route) ? "text-red" : "text-fg"
                }`}
              >
                {t(route)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
