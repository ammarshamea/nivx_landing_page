"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { X } from "lucide-react";
import type { Project } from "@/lib/projects";

interface Props {
  open: boolean;
  onClose: () => void;
  items: Project[];
  title: string;
}

export default function ViewAllModal({ open, onClose, items, title }: Props) {
  const locale = useLocale();
  const isAr = locale === "ar";

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />
      <div className="relative w-full max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f0f] shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-white/[0.08] bg-[#141414] overflow-hidden flex flex-col hover:border-[#e8192c]/30 transition-colors"
            >
              <div className="relative h-36">
                <Image
                  src={item.image}
                  alt={isAr ? item.titleAr : item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                <h4 className="text-white font-semibold text-sm">
                  {isAr ? item.titleAr : item.title}
                </h4>
                <p className="text-white/45 text-xs leading-relaxed line-clamp-3">
                  {isAr ? item.descriptionAr : item.description}
                </p>
                <div className="flex flex-wrap gap-1 mt-auto pt-2">
                  {item.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-white/40 bg-white/[0.05] rounded px-1.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    onClick={onClose}
                    className="text-[#e8192c] text-xs font-medium mt-1 hover:underline"
                  >
                    {isAr ? "عرض ←" : "View →"}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
