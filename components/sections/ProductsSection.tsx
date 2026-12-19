"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { products } from "@/lib/products";
import { localizedPath } from "@/lib/routes";
import { useDraw } from "@/hooks/useDraw";
import Arrow from "@/components/ui/Arrow";

type Props = {
  /** Inner pages already carry the heading in their banner. */
  hideHeader?: boolean;
  /** The home page links on to the full products page. */
  showViewAll?: boolean;
};

export default function ProductsSection({ hideHeader = false, showViewAll = false }: Props) {
  const t = useTranslations("products");
  const locale = useLocale();
  const ref = useDraw<HTMLDivElement>();

  return (
    <section className={`on-ink ${hideHeader ? "pb-[clamp(4.5rem,10vw,9rem)]" : "section"}`}>
      <div className="wrap">
        {!hideHeader && (
          <div className="mb-[clamp(2.5rem,6vw,4.5rem)] flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="h2 max-w-[18ch]">{t("title")}</h2>
              <p className="lead mt-6">{t("subtitle")}</p>
            </div>
            {showViewAll && (
              <Link href={localizedPath(locale, "products")} className="btn btn-line shrink-0">
                {t("viewAll")}
                <Arrow />
              </Link>
            )}
          </div>
        )}

        <div ref={ref}>
          {products.map((product) => (
            <article key={product.key}>
              <hr className="rule" />
              <div className="grid items-center gap-x-14 gap-y-7 py-9 md:grid-cols-12 md:py-12">
                <div className="md:col-span-5 lg:col-span-4">
                  <Image
                    src={product.image}
                    alt={t(`items.${product.key}.alt`)}
                    width={product.width}
                    height={product.height}
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 40vw, 92vw"
                    className="h-auto w-full"
                  />
                </div>
                <div className="md:col-span-7 lg:col-span-8">
                  <p className="m-0 text-[0.95rem] font-bold text-red">{t(`items.${product.key}.for`)}</p>
                  <h3 className="h2 mt-3 !text-[clamp(1.7rem,3.6vw,2.75rem)]">
                    {t(`items.${product.key}.name`)}
                  </h3>
                  <p className="body mt-4 text-lg">{t(`items.${product.key}.desc`)}</p>
                  <p className="mt-6 text-sm text-faint">
                    {t("builtWith")}{" "}
                    <span dir="ltr" className="text-soft">
                      {product.tags.join(" · ")}
                    </span>
                  </p>
                  <Link href={localizedPath(locale, "contact")} className="link go mt-6 inline-flex items-center gap-2">
                    {t("ask")}
                    <Arrow className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <hr className="rule" />
        </div>
      </div>
    </section>
  );
}
