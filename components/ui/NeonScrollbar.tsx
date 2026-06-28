"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

type ThumbState = {
  top: number;
  height: number;
  visible: boolean;
};

export default function NeonScrollbar() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [thumb, setThumb] = useState<ThumbState>({ top: 0, height: 80, visible: false });

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const clientHeight = document.documentElement.clientHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      const maxScroll = scrollHeight - clientHeight;

      if (maxScroll <= 8) {
        setThumb((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      const thumbHeight = Math.max(48, (clientHeight / scrollHeight) * clientHeight);
      const maxTop = clientHeight - thumbHeight;
      const top = (scrollTop / maxScroll) * maxTop;

      setThumb({ top, height: thumbHeight, visible: true });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!thumb.visible) return null;

  return (
    <div
      className={`neon-scrollbar-track fixed top-0 bottom-0 z-[60] pointer-events-none ${
        isRTL ? "left-0" : "right-0"
      }`}
      aria-hidden="true"
    >
      <div
        className="neon-scrollbar-thumb"
        style={{
          transform: `translateY(${thumb.top}px)`,
          height: `${thumb.height}px`,
        }}
      />
    </div>
  );
}
