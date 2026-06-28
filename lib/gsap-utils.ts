import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export function registerGSAP() {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
}

// Fade + translate up with stagger
export function animateFadeUp(
  targets: string | Element | Element[] | NodeList,
  options: {
    delay?: number;
    stagger?: number;
    duration?: number;
    y?: number;
    scrollTrigger?: ScrollTrigger.Vars;
  } = {}
) {
  const { delay = 0, stagger = 0.1, duration = 0.8, y = 40, scrollTrigger } = options;
  return gsap.from(targets, {
    opacity: 0,
    y,
    duration,
    delay,
    stagger,
    ease: "power3.out",
    ...(scrollTrigger && { scrollTrigger }),
  });
}

// Clip-path reveal (from bottom)
export function animateClipReveal(
  targets: string | Element | Element[],
  options: { stagger?: number; duration?: number; scrollTrigger?: ScrollTrigger.Vars } = {}
) {
  const { stagger = 0.12, duration = 1, scrollTrigger } = options;
  return gsap.from(targets, {
    clipPath: "inset(0 0 100% 0)",
    duration,
    stagger,
    ease: "power4.inOut",
    ...(scrollTrigger && { scrollTrigger }),
  });
}

// Scale + opacity reveal
export function animateScaleIn(
  targets: string | Element | Element[],
  options: { stagger?: number; scrollTrigger?: ScrollTrigger.Vars } = {}
) {
  const { stagger = 0.08, scrollTrigger } = options;
  return gsap.from(targets, {
    opacity: 0,
    scale: 0.88,
    duration: 0.9,
    stagger,
    ease: "expo.out",
    ...(scrollTrigger && { scrollTrigger }),
  });
}

// Horizontal slide
export function animateSlideIn(
  targets: string | Element | Element[],
  from: "left" | "right" = "left",
  options: { stagger?: number; scrollTrigger?: ScrollTrigger.Vars } = {}
) {
  const x = from === "left" ? -60 : 60;
  const { stagger = 0.08, scrollTrigger } = options;
  return gsap.from(targets, {
    opacity: 0,
    x,
    duration: 0.9,
    stagger,
    ease: "power3.out",
    ...(scrollTrigger && { scrollTrigger }),
  });
}

// Line draw (scaleX from 0 to 1, transform-origin left)
export function animateLineDraw(
  target: string | Element,
  options: { duration?: number; scrollTrigger?: ScrollTrigger.Vars } = {}
) {
  const { duration = 1.2, scrollTrigger } = options;
  return gsap.from(target, {
    scaleX: 0,
    transformOrigin: "left center",
    duration,
    ease: "power2.inOut",
    ...(scrollTrigger && { scrollTrigger }),
  });
}

// Counter number animation
export function animateCounter(
  element: Element,
  end: number,
  options: { duration?: number; suffix?: string } = {}
) {
  const { duration = 2, suffix = "" } = options;
  const obj = { val: 0 };
  return gsap.to(obj, {
    val: end,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      element.textContent = Math.round(obj.val) + suffix;
    },
  });
}
