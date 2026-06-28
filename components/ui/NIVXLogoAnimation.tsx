"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  onComplete?: () => void;
  size?: number;
  showFull?: boolean;
}

/**
 * NIVX Logo — Dual-stroke N draw animation
 *
 * The N is one continuous path: TL(10,10) → BL(10,118) → TR(90,10) → BR(90,118)
 *
 * Two strokes travel simultaneously:
 *   • Stroke A (red)   — starts at TOP-LEFT  corner, travels the full path forward
 *   • Stroke B (white) — starts at BOTTOM-RIGHT corner, travels the full path in reverse
 *
 * They meet exactly at the midpoint of the diagonal (≈ 50,64).
 *
 * Phase 1 → both strokes reach the meeting point
 * Phase 2 → red flash / ring burst at the meeting point
 * Phase 3 → both continue and complete the entire N
 * Phase 4 → the drawn strokes fade to a single clean white N outline
 * Phase 5 → IVX letters stagger in from left
 */
export default function NIVXLogoAnimation({
  onComplete,
  size = 320,
  showFull = true,
}: Props) {
  // ── Path A: drawn forward from TL ──────────────────────────────────────────
  const pathARef = useRef<SVGPathElement>(null);
  // ── Path B: drawn forward from BR (reversed path = same shape, opposite direction) ─
  const pathBRef = useRef<SVGPathElement>(null);
  // ── "Ghost" full-N — white, appears last ──────────────────────────────────
  const pathFinalRef = useRef<SVGPathElement>(null);
  // ── Meeting-point flash elements ──────────────────────────────────────────
  const dotRef = useRef<SVGCircleElement>(null);
  const ring1Ref = useRef<SVGCircleElement>(null);
  const ring2Ref = useRef<SVGCircleElement>(null);
  // ── IVX letters ───────────────────────────────────────────────────────────
  const ivxRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const pathA = pathARef.current;
    const pathB = pathBRef.current;
    if (!pathA || !pathB) return;

    const L = pathA.getTotalLength(); // Path A and Path B have identical length (same shape)

    // ── Set initial states ───────────────────────────────────────────────────
    // Path A: starts fully hidden, will reveal from the beginning (TL)
    gsap.set(pathA, { strokeDasharray: L, strokeDashoffset: L });

    // Path B: starts fully hidden, will reveal from its beginning (= BR of N)
    gsap.set(pathB, { strokeDasharray: L, strokeDashoffset: L });

    // Final white N: hidden until strokes complete
    gsap.set(pathFinalRef.current, { opacity: 0 });

    // Meeting-point decorations
    gsap.set([dotRef.current, ring1Ref.current, ring2Ref.current], {
      opacity: 0,
      scale: 0,
      transformOrigin: "50px 64px",
    });

    // IVX letters
    if (ivxRef.current) {
      gsap.set(ivxRef.current.querySelectorAll(".ivx-ch"), {
        opacity: 0,
        x: -16,
      });
    }

    const tl = gsap.timeline({ onComplete: () => onComplete?.() });

    // ── Phase 1: Both strokes draw to the midpoint (L/2) simultaneously ─────
    //    Path A: dashoffset L → L/2   (TL stroke reaches diagonal centre)
    //    Path B: dashoffset L → L/2   (BR stroke reaches diagonal centre)
    tl.to(
      [pathA, pathB],
      {
        strokeDashoffset: L / 2,
        duration: 0.95,
        ease: "power2.inOut",
      }
    );

    // ── Phase 2: Flash at meeting point ──────────────────────────────────────
    tl
      .to(
        dotRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.15,
          ease: "back.out(4)",
          transformOrigin: "50px 64px",
        },
        "meet"
      )
      // Ring 1 — fast small burst
      .to(
        ring1Ref.current,
        {
          opacity: 0.8,
          scale: 1,
          duration: 0.12,
          ease: "power2.out",
          transformOrigin: "50px 64px",
        },
        "meet"
      )
      .to(
        ring1Ref.current,
        {
          opacity: 0,
          scale: 2.8,
          duration: 0.45,
          ease: "power2.out",
          transformOrigin: "50px 64px",
        },
        "meet+=0.12"
      )
      // Ring 2 — slower larger burst
      .to(
        ring2Ref.current,
        {
          opacity: 0.4,
          scale: 1,
          duration: 0.15,
          ease: "power2.out",
          transformOrigin: "50px 64px",
        },
        "meet+=0.05"
      )
      .to(
        ring2Ref.current,
        {
          opacity: 0,
          scale: 4.5,
          duration: 0.6,
          ease: "power2.out",
          transformOrigin: "50px 64px",
        },
        "meet+=0.15"
      )
      .to(
        dotRef.current,
        { opacity: 0, duration: 0.25, ease: "power2.in" },
        "meet+=0.3"
      );

    // ── Phase 3: Both strokes continue and complete the full N ───────────────
    //    Path A: dashoffset L/2 → 0   (TL stroke reaches BR)
    //    Path B: dashoffset L/2 → 0   (BR stroke reaches TL)
    tl.to(
      [pathA, pathB],
      {
        strokeDashoffset: 0,
        duration: 0.75,
        ease: "power2.inOut",
      },
      "meet+=0.1"
    );

    // ── Phase 4: Swap coloured strokes for clean white N ────────────────────
    tl
      .to(
        pathFinalRef.current,
        { opacity: 1, duration: 0.25, ease: "power2.out" },
        "+=0.05"
      )
      .to(
        [pathA, pathB],
        { opacity: 0, duration: 0.2, ease: "power1.in" },
        "<"
      );

    // ── Phase 5: IVX letters stagger in ──────────────────────────────────────
    if (showFull && ivxRef.current) {
      tl.to(
        ivxRef.current.querySelectorAll(".ivx-ch"),
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.07,
          ease: "power3.out",
        },
        "-=0.05"
      );
    }

    return () => { tl.kill(); };
  }, [onComplete, showFull]);

  // ── SVG layout ─────────────────────────────────────────────────────────────
  //
  //  viewBox: "0 0 200 128"
  //
  //  N corners:
  //    TL = (10 , 10 )   ← Stroke A starts here (red)
  //    BL = (10 , 118)
  //    TR = (90 , 10 )
  //    BR = (90 , 118)   ← Stroke B starts here (white, reversed path)
  //
  //  Full N path  (A): M 10,10  L 10,118  L 90,10  L 90,118
  //  Reversed     (B): M 90,118 L 90,10   L 10,118 L 10,10
  //
  //  Meeting point at L/2 ≈ midpoint of the diagonal ≈ (50, 64)
  //
  //  IVX: x starts at 100, spaced to fit the 200-wide canvas

  const N_A = "M 10,10  L 10,118 L 90,10  L 90,118";
  const N_B = "M 90,118 L 90,10  L 10,118 L 10,10";   // reversed ≡ same shape, opposite direction

  return (
    <svg
      viewBox="0 0 200 128"
      width={size}
      height={size * (128 / 200)}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NIVX"
      role="img"
      style={{ overflow: "visible" }}
    >
      {/* ── N — Stroke A: red, from TL ─────────────────────────────────────── */}
      <path
        ref={pathARef}
        d={N_A}
        fill="none"
        stroke="#e8192c"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ── N — Stroke B: white-dim, from BR (reversed) ───────────────────── */}
      <path
        ref={pathBRef}
        d={N_B}
        fill="none"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ── N — final clean white version (appears after both strokes finish) ─ */}
      <path
        ref={pathFinalRef}
        d={N_A}
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0"
      />

      {/* ── Meeting-point decorations ─────────────────────────────────────── */}
      {/* Solid dot */}
      <circle
        ref={dotRef}
        cx="50"
        cy="64"
        r="5"
        fill="#e8192c"
      />
      {/* Ring 1 — small fast burst */}
      <circle
        ref={ring1Ref}
        cx="50"
        cy="64"
        r="8"
        fill="none"
        stroke="#e8192c"
        strokeWidth="2"
      />
      {/* Ring 2 — large slow burst */}
      <circle
        ref={ring2Ref}
        cx="50"
        cy="64"
        r="12"
        fill="none"
        stroke="#e8192c"
        strokeWidth="1"
      />

      {/* ── IVX letters ───────────────────────────────────────────────────── */}
      {showFull && (
        <g ref={ivxRef}>
          {/* I */}
          <line
            className="ivx-ch"
            x1="106" y1="10"
            x2="106" y2="118"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* V */}
          <path
            className="ivx-ch"
            d="M 118,10 L 128,104 L 138,10"
            fill="none"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* X */}
          <g className="ivx-ch">
            <line x1="148" y1="10"  x2="166" y2="118" stroke="white" strokeWidth="8" strokeLinecap="round" />
            <line x1="166" y1="10"  x2="148" y2="118" stroke="white" strokeWidth="8" strokeLinecap="round" />
          </g>
        </g>
      )}
    </svg>
  );
}
