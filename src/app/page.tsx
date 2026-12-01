import "./flagship.css";
import "./collections.css";
import { Arrival } from "@/components/campaign";
import { CollectionGallery } from "@/components/collection-gallery";
import { IPhoneLibrary } from "@/components/iphone-library";
import { IPhoneStudio } from "@/components/iphone-studio";
import { ScrollChapter } from "@/components/scroll-chapter";
import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import { Inside, Counter, Motion } from "@/components/journey";
import { Catalogue } from "@/components/catalogue";
import { Exchange, WholesaleBlock } from "@/components/enquiries";
import {
  Trust,
  Story,
  People,
  Community,
  Reviews,
  Locations,
  Social,
  Guides,
  FAQ,
  Closing,
} from "@/components/stories";
import { business, founder, team } from "@/data/business";
import { pageMeta, jsonLd, origin, siteUrl } from "@/lib/site";
export const metadata = pageMeta("Extreme Mobiles — The Lahore showroom", "/");
export default function Home() {
  return (
    <>
      {origin && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": siteUrl("/#website"),
            name: business.name,
            url: siteUrl("/"),
            publisher: { "@id": siteUrl("/#showroom-business") },
          }) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "MobilePhoneStore",
            name: business.name,
            url: origin,
            "@id": siteUrl("/#showroom-business"),
            image: siteUrl("/images/storefront.webp"),
            telephone: business.phone ?? undefined,
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Shop LGF-52, Ideal Center, Mochipura Stop, Township",
              addressLocality: business.city,
              addressRegion: business.region,
              addressCountry: business.countryCode,
            },
            sameAs: [
              business.instagram,
              business.facebook,
              business.googleProfile,
            ],
          }),
        }}
      />
      <div className="flagship">
        <Arrival />
        <IPhoneStudio />
        <IPhoneLibrary />
        <ScrollChapter>
          <Inside />
        </ScrollChapter>
        <ScrollChapter tone="mist">
          <Counter />
        </ScrollChapter>

        <CollectionGallery />
        <Catalogue home />
        <ScrollChapter>
          <section className="compare-band">
            <div className="wrap">
              <div>
                <GitCompareArrows size={28} />
                <h2>See them side by side.</h2>
              </div>
              <Link className="btn outline" href="/compare">
                Compare devices
              </Link>
            </div>
          </section>
        </ScrollChapter>
        <ScrollChapter>
          <WholesaleBlock />
          <Exchange />
        </ScrollChapter>

        <ScrollChapter>
          <Trust />
        </ScrollChapter>
        <Story />
        {(founder || team.length > 0) && (
          <ScrollChapter>
            <People />
          </ScrollChapter>
        )}
        <ScrollChapter tone="ink">
          <Community preview={false} />
        </ScrollChapter>

        <ScrollChapter>
          <Locations />
          <Reviews />
        </ScrollChapter>
        <ScrollChapter tone="mist">
          <Social />
        </ScrollChapter>
        <ScrollChapter>
          <Guides />
        </ScrollChapter>
        <ScrollChapter>
          <FAQ />
        </ScrollChapter>
        <Closing />
        <Motion />
      </div>
    </>
  );
}
