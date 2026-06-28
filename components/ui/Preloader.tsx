"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import NIVXLogoAnimation from "./NIVXLogoAnimation";

interface Props {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  // Logo animation triggers the progress bar + tagline
  const [logoReady, setLogoReady] = useState(false);

  // Phase 1: logo draws (handled by NIVXLogoAnimation)
  // Phase 2: progress bar runs after logo
  // Phase 3: container fades out

  useEffect(() => {
    if (!logoReady) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
            onComplete,
          });
        },
      });

      // Tagline appears
      tl.from(taglineRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: "power3.out",
      });

      // Progress line
      const progress = { val: 0 };
      tl.to(
        progress,
        {
          val: 100,
          duration: 1.2,
          ease: "power1.inOut",
          onUpdate: () => {
            if (lineRef.current) {
              lineRef.current.style.width = progress.val + "%";
            }
            if (percentRef.current) {
              percentRef.current.textContent = Math.round(progress.val) + "%";
            }
          },
        },
        "-=0.1"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [logoReady, onComplete]);

  return (
    <div
      ref={containerRef}
      id="preloader"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-10 bg-[#050505]"
    >
      {/* ── Animated N → NIVX logo ──────────────────────────────────────────── */}
      <NIVXLogoAnimation
        size={260}
        showFull
        onComplete={() => setLogoReady(true)}
      />

      {/* ── Tagline + progress (appear after logo draws) ─────────────────── */}
      <div className="flex flex-col items-center gap-4 w-56">
        <p
          ref={taglineRef}
          className="text-white/30 text-xs tracking-widest uppercase text-center opacity-0"
        >
          نستبدل الفوضى بأنظمة تشغّل عملك
        </p>

        <div className="w-full h-px bg-white/10 relative overflow-hidden rounded-full">
          <div
            ref={lineRef}
            className="absolute top-0 left-0 h-full rounded-full"
            style={{
              width: "0%",
              background: "linear-gradient(90deg, #e8192c, #ff4560)",
            }}
          />
        </div>

        <span ref={percentRef} className="text-white/20 text-xs tabular-nums">
          0%
        </span>
      </div>
    </div>
  );
}
