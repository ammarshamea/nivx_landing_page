"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NavigationHandler from "@/components/providers/NavigationHandler";

const Preloader = dynamic(() => import("@/components/ui/Preloader"), { ssr: false });
const WhatsAppFloatingButton = dynamic(
  () => import("@/components/ui/WhatsAppFloatingButton"),
  { ssr: false }
);

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = /^\/(ar|en)\/?$/.test(pathname);
  const [mounted, setMounted] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("nivx-preloader-seen") === "1";
    setPreloaderDone(seen);
    setMounted(true);
  }, []);

  const handlePreloaderComplete = () => {
    sessionStorage.setItem("nivx-preloader-seen", "1");
    setPreloaderDone(true);
  };

  return (
    <>
      <NavigationHandler />
      <div className="noise-overlay" aria-hidden="true" />

      {mounted && isHome && !preloaderDone && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      <Navbar />
      <main className={isHome ? "" : "pt-20 page-enter"}>{children}</main>
      <Footer />
      {mounted && <WhatsAppFloatingButton />}
    </>
  );
}
