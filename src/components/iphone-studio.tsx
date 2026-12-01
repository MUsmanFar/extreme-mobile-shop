"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Aperture, FlipHorizontal2 } from "lucide-react";
import { getDevice } from "@/data/devices";
import { CompareButton } from "./shell";

const editions = [
  { slug: "iphone-18-pro", title: "Pro.", tone: "rose" },
  { slug: "iphone-18-pro-max", title: "Max.", tone: "ice" },
  { slug: "iphone-duo", title: "Duo.", tone: "ink" },
] as const;
type View = "back" | "front" | "camera";

export function IPhoneStudio() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View>("back");
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const [scrollView, setScrollView] = useState<View>("back");
  const currentView = manualIndex === index ? view : scrollView;
  const active = editions[index];
  const device = getDevice(active.slug);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 580px)",
    );
    const warmViews = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      warmViews.disconnect();
      for (const { slug } of editions) {
        for (const side of ["front", "back"]) {
          const image = new window.Image();
          image.src = "/devices/" + slug + "-" + side + ".webp";
          void image.decode().catch(() => {});
        }
      }
    }, { rootMargin: "250px" });
    warmViews.observe(el);
    const update = () => {
      raf = 0;
      if (media.matches) return;
      const bounds = el.getBoundingClientRect();
      const stage = el.firstElementChild as HTMLElement;
      const travel = bounds.height - stage.offsetHeight;
      if (travel <= 0 || bounds.bottom <= 0 || bounds.top >= innerHeight)
        return;
      const progress = Math.max(0, Math.min(1, -bounds.top / travel));
      const position = progress * editions.length;
      const next = Math.min(editions.length - 1, Math.floor(position));
      el.style.setProperty("--turn", String(position - next));
      const within = position - next;
      setScrollView(
        within > 0.72 ? "front" : within > 0.44 ? "camera" : "back",
      );
      setIndex(next);
    };
    const scroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    media.addEventListener("change", scroll);
    return () => {
      warmViews.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      media.removeEventListener("change", scroll);
    };
  }, []);

  function select(next: number) {
    setManualIndex(null);
    const el = root.current;
    if (!el) return;
    if (
      matchMedia("(prefers-reduced-motion: reduce), (max-height: 580px)")
        .matches
    ) {
      setIndex(next);
      return;
    }
    const stage = el.firstElementChild as HTMLElement;
    const travel = el.offsetHeight - stage.offsetHeight;
    const top =
      scrollY +
      el.getBoundingClientRect().top +
      travel * ((next + 0.18) / editions.length);
    window.scrollTo({ top, behavior: "smooth" });
  }
  if (!device) return null;
  const photo =
    "/devices/" +
    active.slug +
    "-" +
    (currentView === "front" ? "front" : "back") +
    ".webp";
  return (
    <section
      id="iphone-studio"
      className={"iphone-studio device-stage tone-" + active.tone}
      ref={root}
      aria-label="Latest iPhone studio"
    >
      <div className="studio-pin">
        <div className="studio-inner">
          <header className="studio-heading">
            <span className="micro">The iPhone studio</span>
            <span className="micro studio-sample">Illustrative collection</span>
          </header>
          <div className="studio-grid">
            <div className="studio-lead">
              <p className="studio-family">Apple iPhone</p>
              <h2 key={active.title}>{active.title}</h2>
              <p className="studio-descriptor">
                {currentView === "camera"
                  ? device.specs.camera
                  : device.specs.display}
              </p>
              <div className="studio-buy">
                <Link
                  className="btn studio-cta"
                  href={"/mobiles/" + device.slug}
                >
                  Explore {device.name}
                </Link>
                <CompareButton slug={device.slug} />
              </div>
            </div>
            <div
              className={
                "studio-object " + (currentView === "camera" ? "magnified" : "")
              }
            >
              <div className="studio-orbit" />
              <div className="studio-hardware" key={photo}>
                <Image
                  fill
                  src={photo}
                  unoptimized
                  loading="eager"
                  alt={device.name + " illustrative " + currentView + " view"}
                  sizes="(max-width:700px) 76vw, 44vw"
                  className="studio-render"
                />
              </div>
            </div>
            <aside className="studio-controls" aria-label="Device views">
              <button
                aria-label="Turn device"
                aria-pressed={currentView === "front"}
                onClick={() => {
                  setManualIndex(index);
                  setView(currentView === "front" ? "back" : "front");
                }}
              >
                <FlipHorizontal2 size={18} />
              </button>
              <button
                aria-label="Camera close-up"
                aria-pressed={currentView === "camera"}
                onClick={() => {
                  setManualIndex(index);
                  setView(currentView === "camera" ? "back" : "camera");
                }}
              >
                <Aperture size={18} />
              </button>
            </aside>
          </div>
          <nav className="studio-models" aria-label="Select iPhone">
            <span className="micro">Select model</span>
            {editions.map((e, i) => (
              <button
                key={e.slug}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                <i />
                {getDevice(e.slug)?.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
