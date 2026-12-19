"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { getWhatsAppUrl, siteConfig, type Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/routes";
import { useDraw } from "@/hooks/useDraw";
import Arrow from "@/components/ui/Arrow";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Track = { name: string; tools: string; desc: string };
type Principle = { title: string; desc: string };

/** `full` is the academy page; the home page shows the shorter version. */
export default function AcademySection({ full = false }: { full?: boolean }) {
  const t = useTranslations("academy");
  const locale = useLocale() as Locale;
  const tracks = t.raw("tracks") as Track[];
  const principles = t.raw("principles") as Principle[];
  const ref = useDraw<HTMLDivElement>();
  const Heading = full ? "h2" : "h3";

  return (
    <section id="academy" className="on-red section">
      <div className="wrap">
        {!full && (
          <>
            <h2 className="display max-w-[14ch]">{t("title")}</h2>
            <p className="lead mt-7 !text-fg">{t("subtitle")}</p>
          </>
        )}
        {full && <p className="h3 max-w-[34ch] text-balance !font-bold">{t("body")}</p>}

        <div ref={ref} className="mt-[clamp(2.5rem,6vw,4.5rem)]">
          <Heading className="mb-4 text-sm font-bold">{t("tracksTitle")}</Heading>
          {tracks.map((track) => (
            <div key={track.name}>
              <hr className="rule" />
              <div className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-12 md:items-baseline md:py-6">
                <p className="h3 m-0 md:col-span-4">{track.name}</p>
                <p dir="ltr" className="m-0 font-bold text-soft md:col-span-3 rtl:text-end">
                  {track.tools}
                </p>
                <p className="m-0 text-soft md:col-span-5">{track.desc}</p>
              </div>
            </div>
          ))}
          <hr className="rule" />
        </div>

        {full && (
          <div className="mt-[clamp(3rem,7vw,5rem)]">
            <h2 className="mb-6 text-sm font-bold">{t("principlesTitle")}</h2>
            <div className="grid gap-x-12 gap-y-8 md:grid-cols-3">
              {principles.map((item) => (
                <div key={item.title}>
                  <h3 className="h3">{item.title}</h3>
                  <p className="mt-2 text-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-[clamp(2.5rem,6vw,4rem)] flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={getWhatsAppUrl(locale, siteConfig.whatsappAcademyMessage[locale])}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t("cta")}
          </a>
          {!full && (
            <Link href={localizedPath(locale, "academy")} className="btn btn-line">
              {t("ctaSecondary")}
              <Arrow />
            </Link>
          )}
        </div>
        <p className="mt-5 max-w-[52ch] text-[0.95rem] text-soft">{t("note")}</p>
      </div>
    </section>
  );
}
