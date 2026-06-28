"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const STEPS_AR = [
  { n: "١", title: "تواصل معنا", desc: "أخبرنا بمشكلتك أو فكرتك عبر النموذج أو واتساب." },
  { n: "٢", title: "تحليل الاحتياجات", desc: "نجلس معك لفهم عملك وتحديد ما تحتاجه بالضبط." },
  { n: "٣", title: "بناء النظام", desc: "نبني النظام بالكامل — موبايل، بوت، أو أتمتة — مع تحديثات أسبوعية." },
  { n: "٤", title: "التسليم والتدريب", desc: "نسلمك النظام ونشرح كيف تستخدمه بالكامل." },
  { n: "٥", title: "الدعم المستمر", desc: "نبقى معك بعد التسليم لأي تحديث أو دعم تحتاجه." },
];

const STEPS_EN = [
  { n: "1", title: "Get in Touch", desc: "Tell us your problem or idea via the form or WhatsApp." },
  { n: "2", title: "Understand Your Business", desc: "We sit with you to understand exactly what you need." },
  { n: "3", title: "Build the System", desc: "We build everything — mobile app, bot, or automation — with weekly updates." },
  { n: "4", title: "Deliver & Train", desc: "We hand over the system and walk you through it completely." },
  { n: "5", title: "Ongoing Support", desc: "We stay with you after delivery for any updates or support." },
];

export default function ProcessSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const locale = useLocale();
  const isAr = locale === "ar";
  const steps = isAr ? STEPS_AR : STEPS_EN;
  const heading = isAr ? "كيف نعمل" : "How We Work";

  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Title fade up
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Vertical line draws from top to bottom on scrub
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 1,
        },
      });

      // Steps slide in with per-step scroll trigger
      stepsRef.current.forEach((step, i) => {
        if (!step) return;

        gsap.from(step, {
          opacity: 0,
          x: isAr ? 60 : -60,
          duration: 0.7,
          ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: {
            trigger: step,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });

        // Step number bubble scale bounce
        const bubble = step.querySelector(".step-bubble");
        if (bubble) {
          gsap.from(bubble, {
            scale: 0,
            duration: 0.5,
            ease: "back.out(2.5)",
            delay: i * 0.05 + 0.1,
            scrollTrigger: {
              trigger: step,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isAr]);

  return (
    <section
      ref={sectionRef}
      id="process"
      dir={isAr ? "rtl" : "ltr"}
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#050505] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        {!hideHeader && (
        <h2
          ref={titleRef}
          className="text-2xl md:text-3xl font-bold text-white text-center mb-16"
        >
          {heading}
        </h2>
        )}
        {hideHeader && <div className="mb-10" aria-hidden="true" />}

        <div className="relative flex flex-col gap-0">
          {/* Animated vertical line */}
          <div
            ref={lineRef}
            className="absolute top-5 start-[19px] bottom-0 w-px"
            style={{
              background: "linear-gradient(180deg, #e8192c, rgba(232,25,44,0.1))",
            }}
          />

          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => {
                stepsRef.current[i] = el;
              }}
              className="relative flex gap-6 pb-10 last:pb-0"
            >
              {/* Step number bubble */}
              <div className="step-bubble shrink-0 w-10 h-10 rounded-full bg-[#141414] border border-[#e8192c]/30 flex items-center justify-center text-[#e8192c] text-sm font-bold z-10">
                {step.n}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-1 pt-1.5">
                <p className="text-white font-semibold text-base">{step.title}</p>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
