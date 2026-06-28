"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { CheckCircle } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/site-config";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

interface FormState {
  name: string;
  business: string;
  phone: string;
  message: string;
  projectType: string;
}

const inputClass =
  "w-full bg-[#141414] border border-white/10 focus:border-[#e8192c]/50 focus:outline-none text-white placeholder-white/30 rounded-lg px-4 py-3 text-sm transition-colors";

const labelClass = "block text-white/70 text-sm mb-1.5";

export default function StartProjectSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const t = useTranslations("cta");
  const locale = useLocale();
  const isAr = locale === "ar";

  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<FormState>({
    name: "",
    business: "",
    phone: "",
    message: "",
    projectType: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Title clip reveal
      gsap.from(titleRef.current, {
        clipPath: "inset(0 0 100% 0)",
        opacity: 0,
        duration: 0.9,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Description fade up after title
      gsap.from(descRef.current, {
        opacity: 0,
        y: 25,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Form fields stagger up
      if (formRef.current) {
        const fields = formRef.current.querySelectorAll(".form-field");
        gsap.from(fields, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form data:", form);
    setSubmitted(true);
  };

  return (
    <section ref={sectionRef} id="start" className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 overflow-hidden">
      {/* Subtle red radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(232,25,44,0.08) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {!hideHeader && (
        <>
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
          {...(isAr ? { lang: "ar" } : {})}
        >
          {t("title")}
        </h2>

        <p
          ref={descRef}
          className="text-white/60 text-center mb-8"
          {...(isAr ? { lang: "ar" } : {})}
        >
          {t("description")}
        </p>
        </>
        )}
        {hideHeader && <div className="mb-6" aria-hidden="true" />}

        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
            <CheckCircle className="w-12 h-12 text-[#e8192c]" strokeWidth={1.5} />
            <div className="flex flex-col gap-1">
              <p className="text-white text-lg font-semibold" lang="ar">
                شكراً — سنتواصل معك قريباً 🎯
              </p>
              <p className="text-white/50 text-sm">
                Thank you — we&apos;ll be in touch soon.
              </p>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="form-field">
              <label className={labelClass}>{t("form.name")}</label>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder={t("form.name")}
                className={inputClass}
                autoComplete="name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-field">
                <label className={labelClass}>{t("form.business")}</label>
                <input
                  name="business"
                  type="text"
                  value={form.business}
                  onChange={handleChange}
                  placeholder={t("form.business")}
                  className={inputClass}
                  autoComplete="organization"
                />
              </div>
              <div className="form-field">
                <label className={labelClass}>{t("form.phone")}</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t("form.phone")}
                  className={inputClass}
                  autoComplete="tel"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="form-field">
              <label className={labelClass}>{t("form.projectType")}</label>
              <div className="relative">
                <select
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  className={`${inputClass} appearance-none cursor-pointer`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='rgba(255,255,255,0.4)' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: isAr ? "left 16px center" : "right 16px center",
                  }}
                >
                  <option value="" disabled className="bg-[#141414] text-white/30">
                    {t("form.projectType")}
                  </option>
                  <option value="store" className="bg-[#141414] text-white">
                    {t("form.projectTypes.store")}
                  </option>
                  <option value="lounge" className="bg-[#141414] text-white">
                    {t("form.projectTypes.lounge")}
                  </option>
                  <option value="bot" className="bg-[#141414] text-white">
                    {t("form.projectTypes.bot")}
                  </option>
                  <option value="app" className="bg-[#141414] text-white">
                    {t("form.projectTypes.app")}
                  </option>
                  <option value="other" className="bg-[#141414] text-white">
                    {t("form.projectTypes.other")}
                  </option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label className={labelClass}>{t("form.message")}</label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder={t("form.message")}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="form-field">
              <button
                type="submit"
                className="w-full bg-[#e8192c] hover:bg-[#c41525] text-white font-semibold py-3 rounded-lg transition-colors text-base"
              >
                {t("form.submit")}
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-col gap-1.5 mt-5">
          <p className="text-white/40 text-xs text-center">{t("response")}</p>
          <p className="text-white/30 text-xs text-center">{t("fit")}</p>
        </div>

        <div className="flex justify-center mt-6">
          <a
            href={getWhatsAppUrl(locale as "ar" | "en")}
            className="flex items-center gap-2 border border-white/10 hover:border-white/25 text-white/60 hover:text-white px-5 py-2.5 rounded-lg text-sm transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#25D366]" />
            {t("whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
