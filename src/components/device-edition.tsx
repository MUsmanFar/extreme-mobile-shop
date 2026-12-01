import Image from "next/image";
import Link from "next/link";
import { catalogueForMode, type Device } from "@/data/devices";
import { Crumbs } from "./ui";
import { ProductDetail } from "./catalogue";

export function DeviceEdition({ device: d }: { device: Device }) {
  const stock = catalogueForMode();
  const related = stock
    .filter((item) => item.slug !== d.slug)
    .sort(
      (a, b) =>
        Number(b.family === d.family && !!d.family) -
          Number(a.family === d.family && !!d.family) ||
        Number(b.category === d.category) - Number(a.category === d.category),
    )
    .slice(0, 3);
  const story =
    d.story ??
    (
      {
        "galaxy-s24":
          "A compact Galaxy with a bright adaptive display and a dedicated 3× telephoto for tighter framing.",
        "pixel-8":
          "Google’s Tensor G3 powers the Pixel 8. Its wide and ultra wide cameras sit together in the distinctive rear camera bar.",
        "ipad-air-11-m2":
          "A landscape camera, an 11-inch Liquid Retina display and the M2 chip make this Air a portable workspace.",
      } as Record<string, string>
    )[d.slug];
  const capacity = d.storage.at(-1);
  const metric = d.specs.battery.match(/Up to (\d+) hours/);
  return (
    <div className="edition" id="overview">
      <div className="wrap">
        <Crumbs
          items={[{ name: "Mobiles", href: "/mobiles" }, { name: d.name }]}
        />
      </div>
      <header className="edition-hero">
        <div className="wrap edition-hero-grid">
          <div>
            <p className="eyeline">
              {d.brand} /{" "}
              {d.category === "iPhone" ? "iPhone collection" : d.category}
            </p>
            <h1>{d.name}</h1>
            <p className="edition-intro">{story}</p>
            <a href="#configure" className="btn dark">
              Choose configuration
            </a>
          </div>
          <figure>
            <Image
              src={d.image}
              unoptimized
              fill
              preload
              sizes="(max-width:700px) 90vw, 54vw"
              alt={d.gallery[0].alt}
            />
          </figure>
        </div>
      </header>
      <nav className="edition-nav" aria-label="Product sections">
        <div className="wrap">
          <strong>{d.name}</strong>
          <a href="#highlights">Highlights</a>
          <a href="#specifications">Tech specs</a>
          <a href="#configure">Enquire</a>
        </div>
      </nav>
      <section id="highlights" className="edition-features wrap">
        <div className="edition-section-title">
          <p className="eyeline">Inside {d.name}</p>
          <h2>The highlights.</h2>
        </div>
        <div className="edition-bento">
          <article className="lens-panel">
            <div>
              <p className="eyeline">Rear camera system</p>
              <h3>{d.specs.camera}</h3>
            </div>
            <figure>
              <Image
                fill
                unoptimized
                src={d.gallery[1].src}
                sizes="(max-width:700px) 90vw, 52vw"
                alt={d.gallery[1].alt}
              />
            </figure>
          </article>
          <article className="glass-panel">
            <div>
              <p className="eyeline">Display</p>
              <h3>{d.specs.display}</h3>
            </div>
            <figure>
              <Image
                fill
                unoptimized
                src={d.gallery[2].src}
                alt={d.gallery[2].alt}
                sizes="(max-width:700px) 65vw, 30vw"
              />
            </figure>
          </article>
          <article className="chip-panel">
            <p className="eyeline">Processor</p>
            <h3>{d.specs.chip}</h3>
          </article>
          <article className="capacity-panel">
            <p className="eyeline">
              {metric ? "Rated video playback" : "Maximum storage"}
            </p>
            <h3>{metric ? metric[1] + " hours" : capacity}</h3>
            <p>{metric ? d.specs.battery : d.storage.join(" / ")}</p>
          </article>
        </div>
      </section>
      <ProductDetail d={d} />
      <section className="edition-faq wrap">
        <div className="edition-section-title">
          <p className="eyeline">Before you visit</p>
          <h2>Buying {d.name}.</h2>
        </div>
        <details>
          <summary>Which capacities and finishes were made?</summary>
          <p>
            {d.name} comes in {d.storage.join(", ")}. The listed finishes are{" "}
            {d.colors.map((c) => c.name).join(", ")}.
          </p>
        </details>
        <details>
          <summary>How do I check today’s price and stock?</summary>
          <p>
            Select the storage, colour and condition above, then send your
            enquiry. The showroom can confirm the individual unit, its condition
            and its current price.
          </p>
        </details>
        <details>
          <summary>
            {d.category === "Tablets"
              ? "Is this a cellular model?"
              : "How do I confirm the PTA status?"}
          </summary>
          <p>
            {d.category === "Tablets"
              ? "The sample configuration on this page is Wi-Fi only. Ask the showroom about the exact version you need."
              : "Ask for the handset’s IMEI and check it through PTA’s verification service before purchasing. Your enquiry includes your preferred PTA status."}
          </p>
        </details>
      </section>
      <section className="edition-related wrap">
        <h2>Also in the showroom catalogue.</h2>
        <div>
          {related.map((item) => (
            <Link key={item.slug} href={"/mobiles/" + item.slug}>
              <figure>
                <Image
                  fill
                  unoptimized
                  sizes="(max-width:700px) 70vw, 25vw"
                  src={item.image}
                  alt=""
                />
              </figure>
              <strong>{item.name}</strong>
              <span>View device</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
