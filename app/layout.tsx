import "./globals.css";

// The <html> and <body> tags live in app/[locale]/layout.tsx so each language
// is served with the correct lang and dir attributes.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
