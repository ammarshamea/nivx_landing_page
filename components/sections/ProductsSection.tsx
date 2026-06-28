"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { featuredProduct, allProducts, projects } from "@/lib/projects";
import ViewAllModal from "@/components/ui/ViewAllModal";

export default function ProductsSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("products");
  const locale = useLocale();
  const isAr = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);

  const [productsModalOpen, setProductsModalOpen] = useState(false);
  const [projectsModalOpen, setProjectsModalOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".product-card", {
        opacity: 0,
        y: 36,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const fp = featuredProduct;

  return (
    <>
      <section ref={sectionRef} id="products" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          {/* Header + View all products */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            {!hideHeader ? (
            <div>
              <p className="text-[#e8192c] text-sm font-medium mb-2">{t("eyebrow")}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">{t("title")}</h2>
              <p className="text-white/50 text-sm mt-2 max-w-lg">{t("subtitle")}</p>
            </div>
            ) : <div />}
            <button
              type="button"
              onClick={() => setProductsModalOpen(true)}
              className="text-sm text-white/60 hover:text-white border border-white/10 hover:border-[#e8192c]/40 rounded-lg px-4 py-2 transition-colors w-fit"
            >
              {t("viewAllProducts")}
            </button>
          </div>

          {/* Interactive Showcase — featured product */}
          <div className="product-card glow-card rounded-2xl border border-white/[0.08] bg-[#141414] overflow-hidden mb-6">
            <div className="px-6 pt-5 pb-2 flex items-center justify-between border-b border-white/[0.06]">
              <span className="text-xs font-medium text-[#e8192c] uppercase tracking-wider">
                {t("interactiveShowcase")}
              </span>
              <a
                href="#products"
                className="text-xs text-white/40 hover:text-white flex items-center gap-1 transition-colors"
              >
                {t("viewDemo")}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[300px] group cursor-pointer">
                <a href="#products" className="block absolute inset-0 z-10" aria-label={t("viewDemo")} />
                <Image
                  src={fp.image}
                  alt={isAr ? fp.titleAr : fp.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#141414]/50 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-48 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 text-xs bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5 text-white/80">
                    {t("tapToPreview")}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center gap-4">
                <h3 className="text-2xl font-bold text-white">
                  {isAr ? fp.titleAr : fp.title}
                </h3>
                {fp.url && (
                  <p className="text-white/30 text-xs font-mono truncate">{fp.url}</p>
                )}
                <p className="text-white/55 text-sm leading-relaxed line-clamp-4">
                  {isAr ? fp.descriptionAr : fp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {fp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-white/50 bg-white/[0.06] border border-white/10 rounded-full px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#products"
                  className="inline-flex items-center gap-1.5 text-[#e8192c] text-sm font-medium hover:underline w-fit"
                >
                  {t("viewDemo")}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-center mb-12">
            <button
              type="button"
              onClick={() => setProductsModalOpen(true)}
              className="text-sm text-white/50 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              {t("viewAllProducts")}
            </button>
          </div>

          {/* Projects subsection */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">{t("projectsTitle")}</h3>
              <p className="text-white/45 text-sm mt-1">{t("projectsSubtitle")}</p>
            </div>
            <button
              type="button"
              onClick={() => setProjectsModalOpen(true)}
              className="text-sm text-white/60 hover:text-white border border-white/10 hover:border-[#e8192c]/40 rounded-lg px-4 py-2 transition-colors w-fit"
            >
              {t("viewAllProjects")}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projects.map((p) => (
              <article
                key={p.id}
                className="product-card glow-card rounded-xl border border-white/[0.08] bg-[#141414] overflow-hidden flex flex-col group"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={isAr ? p.titleAr : p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <h4 className="text-white font-semibold group-hover:text-[#e8192c] transition-colors">
                    {isAr ? p.titleAr : p.title}
                  </h4>
                  <p className="text-white/45 text-sm leading-relaxed flex-1 line-clamp-3">
                    {isAr ? p.descriptionAr : p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] text-white/40 bg-white/[0.05] rounded px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ViewAllModal
        open={productsModalOpen}
        onClose={() => setProductsModalOpen(false)}
        items={allProducts}
        title={t("viewAllProducts")}
      />
      <ViewAllModal
        open={projectsModalOpen}
        onClose={() => setProjectsModalOpen(false)}
        items={projects}
        title={t("viewAllProjects")}
      />
    </>
  );
}
