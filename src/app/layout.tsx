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
import Image from "next/image";
import { origin, indexable, siteDescription } from "@/lib/site";

export const metadata: Metadata = {
  applicationName: "Extreme Mobiles",
  metadataBase: origin ? new URL(origin) : null,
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
    <html lang="en-PK" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const root = document.documentElement;
            if (!location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches
                && !sessionStorage.getItem("extreme:intro")) {
              sessionStorage.setItem("extreme:intro", "1");
              root.classList.add("show-brand-intro");
              const finish = () => {
                root.classList.remove("show-brand-intro");
                document.removeEventListener("animationend", onEnd);
              };
              const onEnd = event => { if (event.animationName === "intro-complete") finish(); };
              document.addEventListener("animationend", onEnd);
              window.addEventListener("load", () => setTimeout(finish, 6000), { once: true });
            }
          } catch {}
        ` }} />
      </head>
      <body>
        <div className="showroom-loader" aria-hidden="true">
          <div className="intro-door intro-left"><i className="intro-phone" /></div>
          <div className="intro-door intro-right"><i className="intro-phone" /></div>
          <div className="intro-badge">
            <Image src="/images/logo-384.webp" alt="" width={384} height={130} unoptimized loading="eager" />
          </div>
        </div>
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
