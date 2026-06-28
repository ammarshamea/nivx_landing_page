"use client";

import { useLayoutEffect } from "react";

interface Props {
  locale: string;
  dir: "rtl" | "ltr";
}

/** Sets lang + dir on <html> when locale changes (nested layouts can't render <html>). */
export default function LocaleAttributes({ locale, dir }: Props) {
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}
