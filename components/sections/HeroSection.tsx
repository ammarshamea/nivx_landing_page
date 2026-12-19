"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizedPath } from "@/lib/routes";
import Arrow from "@/components/ui/Arrow";
import StoreDemo from "@/components/ui/StoreDemo";

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="on-ink">
      <div className="wrap pb-[clamp(3.5rem,7vw,6rem)] pt-[clamp(2.75rem,7vw,6rem)]">
        <h1 className="display">
          <span className="hero-line">
            <span>{t("line1")}</span>
          </span>
          <span className="hero-line">
            <span className="text-red">{t("line2")}</span>
          </span>
        </h1>

        <div className="hero-after mt-[clamp(2.25rem,5vw,4rem)] grid gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="lead">{t("sub")}</p>

            <div className="mt-9 flex flex-col gap-3">
              <Link
                href={localizedPath(locale, "contact")}
                className="go flex items-center justify-between gap-5 bg-red px-5 py-5 text-white transition-colors duration-300 hover:bg-[#c41224] sm:px-6"
              >
                <span>
                  <span className="h3 block">{t("doors.business.title")}</span>
                  <span className="mt-1 block text-[0.95rem] text-white/90">
                    {t("doors.business.desc")}
                  </span>
                </span>
                <Arrow className="h-7 w-7" />
              </Link>

              <Link
                href={localizedPath(locale, "academy")}
                className="go flex items-center justify-between gap-5 border border-fg px-5 py-5 transition-colors duration-300 hover:bg-fg hover:text-ink sm:px-6"
              >
                <span>
                  <span className="h3 block">{t("doors.learn.title")}</span>
                  <span className="mt-1 block text-[0.95rem] opacity-80">
                    {t("doors.learn.desc")}
                  </span>
                </span>
                <Arrow className="h-7 w-7" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <StoreDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
