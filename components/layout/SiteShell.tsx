"use client";

import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NavigationHandler from "@/components/providers/NavigationHandler";
import WhatsAppFloatingButton from "@/components/ui/WhatsAppFloatingButton";

const Preloader = dynamic(() => import("@/components/ui/Preloader"), { ssr: false });

const noopSubscribe = () => () => {};

function readIntroSeen(): boolean {
  try {
    return sessionStorage.getItem("nivx-preloader-seen") === "1";
  } catch {
    // Storage can be unavailable (private mode); skip the intro rather than replay it.
    return true;
  }
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = /^\/(ar|en)\/?$/.test(pathname);
  // null on the server and during hydration, then the real value in the browser.
  const seen = useSyncExternalStore<boolean | null>(noopSubscribe, readIntroSeen, () => null);
  const [finished, setFinished] = useState(false);

  const handlePreloaderComplete = () => {
    try {
      sessionStorage.setItem("nivx-preloader-seen", "1");
    } catch {
      // Nothing to remember; the intro just plays again next visit.
    }
    setFinished(true);
  };

  const showPreloader = isHome && seen === false && !finished;
  const introClass = !isHome || seen === null ? "" : showPreloader ? "intro-wait" : "intro-play";

  return (
    <>
      <NavigationHandler />
      {isHome && showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      <Navbar />
      <main className={isHome ? introClass : "page-enter"}>{children}</main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
