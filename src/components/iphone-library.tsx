"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { catalogueForMode } from "@/data/devices";

const phones = catalogueForMode().filter((d) => d.family);
const years: Record<number, string> = {
  12: "2020",
  13: "2021–22",
  14: "2022",
  15: "2023",
  16: "2024–25",
  17: "2025–26",
  18: "2026",
};
export function IPhoneLibrary() {
  const [family, setFamily] = useState(18);
  const items = phones.filter((d) => d.family === family);
  if (!items.length) return null;
  const lead =
    items.find((d) => d.slug === "iphone-" + family + "-pro") || items[0];
  return (
    <section className="phone-library" id="iphone-library">
      <div className="wrap">
        <header className="library-head">
          <div>
            <p className="eyeline">The iPhone collection</p>
            <h2 className="display">
              Seven generations
              <br />
              of iPhone.
            </h2>
          </div>
          <Link href="/mobiles?category=iPhone" className="text-link">
            Explore all iPhones
          </Link>
        </header>
        <nav aria-label="iPhone generation" className="family-nav">
          {[18, 17, 16, 15, 14, 13, 12].map((n) => (
            <button
              key={n}
              aria-pressed={n === family}
              onClick={() => setFamily(n)}
            >
              <span>iPhone </span>
              {n}
            </button>
          ))}
        </nav>
        <div className="library-spread" key={family}>
          <div className="library-copy">
            <p className="eyeline">{years[family]} collection</p>
            <h3>iPhone {family}</h3>
            <div className="model-links">
              {items.map((d) => (
                <Link href={"/mobiles/" + d.slug} key={d.slug}>
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            className="library-art"
            href={"/mobiles/" + lead.slug}
            aria-label={"Explore " + lead.name}
          >
            <Image
              fill
              unoptimized
              src={lead.image}
              alt={lead.name + " finishes"}
              sizes="(max-width:700px) 88vw, 48vw"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
