import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIVX — نستبدل الفوضى بأنظمة تشغّل عملك",
  description:
    "NIVX builds mobile apps, store systems, Telegram bots, and automation for real businesses in Syria and the Arab market.",
  metadataBase: new URL("https://nivx.org"),
  openGraph: {
    title: "NIVX — We replace chaos with systems that run your business.",
    description:
      "Mobile apps, store systems, Telegram bots, and automation for stores, lounges, and local businesses.",
    images: ["/images/mobile-app-ui.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning className={geist.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#050505] text-white antialiased"
      >
        {children}
      </body>
    </html>
  );
}
