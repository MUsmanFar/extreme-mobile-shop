import type { Metadata } from "next";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-700-italic.css";
import "./globals.css";
import "./edition.css";
import "./showroom.css";
import { SectionMotion } from "@/components/section-motion";
import { Shell, Analytics } from "@/components/shell";
import { Footer } from "@/components/ui";
import { origin, indexable, siteDescription } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Extreme Mobiles | Lahore digital showroom",
    template: "%s | Extreme Mobiles",
  },
  description: siteDescription,
  robots: { index: indexable, follow: indexable },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-PK">
      <body>
        <div id="top" />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Shell />
        <main id="main-content">{children}</main>
        <SectionMotion />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
