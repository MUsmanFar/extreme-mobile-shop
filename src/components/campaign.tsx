"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { presentationMode } from "@/data/business";
import { track } from "@/lib/tracking";

const frames = [
  {
    key: "optics",
    label: "Optics",
    alt: "Silver and graphite smartphone camera lenses",
  },
  {
    key: "finish",
    label: "Finish",
    alt: "Brushed champagne and graphite metal frames in side profile",
  },
  {
    key: "display",
    label: "Display",
    alt: "Indigo and glacier-blue light across a curved glass screen",
  },
];

export function Arrival() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [warm, setWarm] = useState(false);
  const [ready, setReady] = useState<number[]>([0]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    let band = 0;
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 580px)",
    );
    function update() {
      frame = 0;
      if (!el || media.matches) return;
      const stage = el.firstElementChild as HTMLElement;
      const distance = el.offsetHeight - stage.offsetHeight;
      if (distance <= 0) return;
      const progress = Math.max(
        0,
        Math.min(1, -el.getBoundingClientRect().top / distance),
      );
      const next = Math.min(
        frames.length - 1,
        Math.floor(progress * frames.length),
      );
      if (next !== band) {
        band = next;
        setActive(next);
      }
      el.style.setProperty("--campaign-progress", String(progress));
    }
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const intent = new AbortController();
    const prepare = () => {
      setWarm(true);
      intent.abort();
    };
    for (const e of [
      "pointerdown",
      "touchstart",
      "wheel",
      "scroll",
      "keydown",
    ]) {
      window.addEventListener(e, prepare, {
        passive: true,
        signal: intent.signal,
      });
    }
    if (scrollY || location.hash) prepare();
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    media.addEventListener("change", scroll);
    return () => {
      intent.abort();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      media.removeEventListener("change", scroll);
    };
  }, []);
  const visible = ready.includes(active) ? active : 0;
  return (
    <section
      id="arrival"
      ref={root}
      className="arrival campaign"
      aria-label="Extreme Mobiles product studio"
    >
      <div className="hero-stage">
        <div className="hero-camera">
          {frames.map(
            (f, i) =>
              (i === 0 || warm) && (
                <div
                  className={"hero-image campaign-frame scene-" + i}
                  data-visible={i === visible}
                  key={f.key}
                  aria-hidden={i !== visible}
                >
                  <Image
                    fill
                    preload={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes="100vw"
                    loader={({ width }) =>
                      "/studio/" +
                      f.key +
                      "-" +
                      (width <= 600 ? 600 : width <= 1000 ? 1000 : 1600) +
                      ".webp"
                    }
                    src={"/studio/" + f.key + "-1600.webp"}
                    alt={f.alt}
                    onLoad={() =>
                      setReady((list) =>
                        list.includes(i) ? list : [...list, i],
                      )
                    }
                  />
                </div>
              ),
          )}
        </div>
        <div className="hero-shade" />
        <div className="hero-copy wrap">
          <p className="hero-locale">
            <i />
            Lahore, Pakistan <span>/</span> Digital showroom
          </p>
          <h1>
            <span>Extreme</span>
            <em>
              Mobiles<span className="hero-period">.</span>
            </em>
          </h1>
          <h2>
            {presentationMode
              ? "Explore the iPhone collection, from 12 to 18."
              : "Mobile retail and wholesale in Township, Lahore."}
          </h2>
          <div className="actions">
            <a
              className="btn lime"
              href={presentationMode ? "#finder" : "/mobiles"}
            >
              Find your phone
            </a>
            <a
              href="#showroom"
              className="hero-link"
              onClick={() => track("showroom_entry")}
            >
              Our showroom
            </a>
          </div>
        </div>
        <div className="scene-dock wrap">
          <a
            className="scroll-cue"
            href={presentationMode ? "#iphone-studio" : "#showroom"}
          >
            <span>
              <ChevronDown size={15} />
            </span>
            {presentationMode ? "iPhone Studio" : "Showroom"}
          </a>
          <div className="scene-controls" aria-label="Campaign views">
            {frames.map((f, i) => (
              <button
                type="button"
                key={f.key}
                aria-label={"View " + f.label}
                aria-pressed={active === i}
                onClick={() => {
                  setWarm(true);
                  setActive(i);
                }}
              >
                <i />
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
