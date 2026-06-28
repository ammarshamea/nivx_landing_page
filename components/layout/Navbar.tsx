"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { localizedPath, switchLocalePath, type RouteKey } from "@/lib/routes";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const navItems: RouteKey[] = [
  "home",
  "products",
  "services",
  "capabilities",
  "process",
  "about",
  "contact",
];

const NAV_HEIGHT = 80;

export default function Navbar() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const isRTL = locale === "ar";
  const otherLocale = isRTL ? "en" : "ar";
  const otherLocaleLabel = isRTL ? "EN" : "ع";

  const [menuOpen, setMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef(false);
  const lastScrollRef = useRef(0);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const nav = navRef.current;
    if (!nav) return;

    gsap.killTweensOf(nav);
    gsap.set(nav, { y: 0, opacity: 1, clearProps: "transform" });
    hiddenRef.current = false;

    const ctx = gsap.context(() => {
      if (!hasEnteredRef.current) {
        gsap.from(nav, {
          y: -16,
          opacity: 0,
          duration: 0.35,
          ease: "power2.out",
        });
        hasEnteredRef.current = true;
      }

      ScrollTrigger.getById("nav-progress")?.kill();

      if (progressRef.current) {
        ScrollTrigger.create({
          id: "nav-progress",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.width = `${self.progress * 100}%`;
            }
          },
        });
      }
    });

    const getScrollY = () =>
      window.scrollY || document.documentElement.scrollTop || 0;

    const syncNavbar = () => {
      if (menuOpen) return;

      const currentScrollY = getScrollY();

      if (currentScrollY < 80) {
        if (hiddenRef.current) {
          gsap.to(nav, { y: 0, duration: 0.35, ease: "power2.out" });
          hiddenRef.current = false;
        }
        nav.style.background = "rgba(5,5,5,0.75)";
        lastScrollRef.current = currentScrollY;
        return;
      }

      const scrollingDown = currentScrollY > lastScrollRef.current;
      const pastThreshold = currentScrollY > 100;

      if (scrollingDown && pastThreshold && !hiddenRef.current) {
        gsap.to(nav, { y: -NAV_HEIGHT, duration: 0.4, ease: "power2.inOut" });
        hiddenRef.current = true;
      } else if (!scrollingDown && hiddenRef.current) {
        gsap.to(nav, { y: 0, duration: 0.4, ease: "power2.out" });
        hiddenRef.current = false;
      }

      const opacity = Math.min(0.98, 0.75 + (currentScrollY / 300) * 0.23);
      nav.style.background = `rgba(5,5,5,${opacity})`;

      lastScrollRef.current = currentScrollY;
    };

    syncNavbar();
    window.addEventListener("scroll", syncNavbar, { passive: true });

    return () => {
      window.removeEventListener("scroll", syncNavbar);
      ScrollTrigger.getById("nav-progress")?.kill();
      ctx.revert();
      gsap.killTweensOf(nav);
    };
  }, [locale, menuOpen]);

  const handleLocaleSwitch = () => {
    setMenuOpen(false);
    const nav = navRef.current;
    if (nav) {
      gsap.killTweensOf(nav);
      gsap.set(nav, { y: 0, opacity: 1, clearProps: "transform" });
      hiddenRef.current = false;
    }
  };

  const isActive = (route: RouteKey) => {
    const href = localizedPath(locale, route);
    if (route === "home") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const linkClass = (route: RouteKey, mobile = false) => {
    const base = mobile
      ? "block w-full text-base py-3.5 px-4 rounded-xl transition-colors"
      : "text-sm transition-colors relative group px-1 py-1";
    const active = isActive(route);
    return `${base} ${active ? "text-white" : "text-white/60 hover:text-white"} ${
      mobile ? (active ? "bg-[#e8192c]/15 border border-[#e8192c]/25" : "hover:bg-white/[0.05]") : ""
    }`;
  };

  return (
    <>
      <div ref={progressRef} id="scroll-progress" style={{ width: "0%" }} />

      <nav
        ref={navRef}
        dir={isRTL ? "rtl" : "ltr"}
        className="fixed top-0 left-0 right-0 z-50 w-full flex items-center justify-between px-4 sm:px-6 h-20"
        style={{
          background: "rgba(5,5,5,0.75)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          transform: "translateY(0)",
          opacity: 1,
        }}
      >
        <div className="flex items-center shrink-0">
          <Link href={localizedPath(locale, "home")} aria-label="NIVX Home" onClick={() => setMenuOpen(false)}>
            <Image
              src={siteConfig.images.logo}
              alt="NIVX"
              width={0}
              height={0}
              sizes="140px"
              style={{ width: "auto", height: "44px" }}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        <div className="hidden xl:flex items-center gap-5 absolute left-1/2 -translate-x-1/2">
          {navItems.map((route) => (
            <Link key={route} href={localizedPath(locale, route)} className={linkClass(route)}>
              {t(route)}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-[#e8192c] transition-all duration-300 ${
                  isActive(route) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href={switchLocalePath(pathname, locale, otherLocale)}
            scroll={false}
            onClick={handleLocaleSwitch}
            className="text-xs sm:text-sm text-white/60 hover:text-white transition-colors px-3 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 min-h-[40px] flex items-center"
          >
            {otherLocaleLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="xl:hidden flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-white transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 xl:hidden transition-opacity duration-200 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu overlay"
        />
        <div
          dir={isRTL ? "rtl" : "ltr"}
          className={`absolute top-20 inset-x-0 bottom-0 bg-[#0a0a0a] border-t border-white/[0.08] overflow-y-auto transition-transform duration-250 ease-out ${
            menuOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <div className="px-4 py-5 flex flex-col gap-1.5 max-w-lg mx-auto">
            {navItems.map((route) => (
              <Link
                key={route}
                href={localizedPath(locale, route)}
                className={linkClass(route, true)}
                onClick={() => setMenuOpen(false)}
              >
                {t(route)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
