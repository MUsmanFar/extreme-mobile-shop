"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Plus,
  ScanLine,
  ScanSearch,
  MessageCircle,
} from "lucide-react";
import { Kicker, Photo } from "./ui";
import { track } from "@/lib/tracking";
import { business, whatsappUrl } from "@/data/business";

export function Motion() {
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};
    let serial = 0;
    async function start() {
      const id = ++serial;
      cleanup();
      cleanup = () => {};
      if (mq.matches) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
      if (id !== serial) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = matchMedia("(pointer:fine)").matches
        ? new Lenis({
            duration: 0.8,
            smoothWheel: true,
            prevent: (node) =>
              Boolean(
                node.closest(
                  "dialog,.collection-gallery:not(.is-pinned) .rail",
                ),
              ),
          })
        : null;
      const tick = (t: number) => lenis?.raf(t * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }
      const hero = document.querySelector<HTMLElement>(".arrival");
      hero?.classList.add("motion-active");

      const ctx = gsap.context(() => {
        if (hero) {
          gsap.to(".hero-camera", {
            scale: 1.055,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });
      const refresh = () => ScrollTrigger.refresh();
      void document.fonts.ready.then(() => {
        if (id === serial) refresh();
      });
      cleanup = () => {
        ctx.revert();
        hero?.classList.remove("motion-active");

        gsap.ticker.remove(tick);
        lenis?.destroy();
      };
    }
    // The photographic opening is ready before the first gesture. Load the
    // scroll engine when the visitor begins exploring, including keyboard use.
    const activation = new AbortController();
    const activate = () => {
      activation.abort();
      void start();
    };
    if (location.hash || scrollY > 0) activate();
    else
      for (const event of [
        "wheel",
        "touchstart",
        "pointerdown",
        "keydown",
        "scroll",
      ]) {
        window.addEventListener(event, activate, {
          passive: true,
          signal: activation.signal,
        });
      }
    mq.addEventListener("change", start);
    return () => {
      ++serial;
      activation.abort();
      cleanup();
      mq.removeEventListener("change", start);
    };
  }, []);
  return null;
}
export function Inside() {
  return (
    <section id="showroom" className="wrap inside-editorial section-space">
      <div className="inside-heading" data-reveal>
        <Kicker>The Lahore showroom</Kicker>
        <h2 className="display">
          Across the
          <br />
          <em>counter.</em>
        </h2>
        <p>
          Glass doors, a wall of devices and a conversation across the counter.
          Step onto the floor at Extreme Mobiles.
        </p>
        <a className="text-link" href="#counter">
          <Compass size={17} />
          Explore the counter
        </a>
      </div>
      <figure className="inside-photo">
        <Photo
          name="showroom"
          alt="The showroom floor, glass counters and phone shelves at Extreme Mobiles"
          sizes="(max-width:700px) 100vw, 60vw"
        />
        <figcaption>
          Inside Extreme Mobiles <span>Lahore, PK</span>
        </figcaption>
      </figure>
    </section>
  );
}
const counters = [
  {
    photo: "phones",
    label: "Phone counter",
    points: [
      {
        name: "Box-packed devices",
        x: 42,
        y: 54,
        description:
          "Explore the boxed smartphones on the glass counter and ask about a specific model.",
        href: "/mobiles?condition=Box-packed",
      },
      {
        name: "Smartphones",
        x: 65,
        y: 87,
        description:
          "Look through the device collection before asking the showroom for current stock.",
        href: "/mobiles",
      },
    ],
  },
  {
    photo: "tablets",
    label: "Tablet display",
    points: [
      {
        name: "Tablets",
        x: 52,
        y: 78,
        description:
          "The foreground display features boxed tablets. Ask about storage, colour and connectivity.",
        href: "/mobiles?category=Tablets",
      },
      {
        name: "Wholesale trading",
        x: 61,
        y: 59,
        description:
          "Put together a model list and quantities for the wholesale counter.",
        href: "/wholesale",
      },
    ],
  },
];
export function Counter() {
  const [view, setView] = useState(0),
    [idx, setIdx] = useState(0);
  const [lens, setLens] = useState(false);
  const plane = useRef<HTMLDivElement>(null);
  function inspect(event: React.PointerEvent<HTMLDivElement>) {
    if (!lens || !plane.current) return;
    const bounds = plane.current.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / bounds.width),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - bounds.top) / bounds.height),
    );
    plane.current.style.setProperty("--lens-x", x * 100 + "%");
    plane.current.style.setProperty("--lens-y", y * 100 + "%");
    plane.current.style.setProperty(
      "--zoom-x",
      72 - x * bounds.width * 2 + "px",
    );
    plane.current.style.setProperty(
      "--zoom-y",
      72 - y * bounds.height * 2 + "px",
    );
  }
  const counter = counters[view];
  const point = counter.points[idx];
  return (
    <section id="counter" className="counter section-space">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Kicker>Showroom explorer</Kicker>
            <h2 className="display">At the counter.</h2>
          </div>
          <div className="switches">
            {counters.map((c, i) => (
              <button
                key={c.photo}
                aria-pressed={view === i}
                onClick={() => {
                  setView(i);
                  setIdx(0);
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <div className="counter-grid">
          <div className={"counter-photo " + (lens ? "lens-enabled" : "")}>
            <button
              type="button"
              className="lens-toggle"
              aria-pressed={lens}
              onClick={() => setLens(!lens)}
            >
              <ScanSearch size={16} />
              Inspect display
            </button>
            <div
              className="counter-plane"
              ref={plane}
              onPointerMove={inspect}
              onPointerDown={inspect}
            >
              <Photo
                name={counter.photo}
                alt={
                  view
                    ? "Tablet boxes in front of the illuminated showroom sign"
                    : "Smartphones on the Extreme Mobiles display counter"
                }
                sizes="(max-width:768px) 100vw, 55vw"
              />
              {lens && (
                <span
                  className="inspection-lens"
                  aria-hidden="true"
                  style={{
                    backgroundImage: "url(/images/" + counter.photo + ".webp)",
                  }}
                />
              )}
              {counter.points.map((p, i) => (
                <button
                  style={{ left: p.x + "%", top: p.y + "%" }}
                  key={p.name}
                  onClick={() => setIdx(i)}
                  aria-label={"Explore " + p.name}
                  aria-pressed={idx === i}
                  className="hotspot"
                >
                  <Plus size={19} />
                </button>
              ))}
            </div>
          </div>
          <div className="counter-info" aria-live="polite">
            <ScanLine className="counter-icon" size={30} />
            <p className="eyeline">On display</p>
            <h3>{point.name}</h3>
            <p>{point.description}</p>
            <Link className="btn dark" href={point.href}>
              {point.href === "/wholesale"
                ? "Explore wholesale"
                : "Explore collection"}
            </Link>
            <Link
              className="text-link"
              href={
                whatsappUrl(
                  "Assalam o Alaikum Extreme Mobiles! Please share details about " +
                    point.name +
                    ".",
                ) ?? "/contact"
              }
              onClick={() => {
                if (business.whatsapp)
                  track("whatsapp_click", { area: "counter" });
              }}
            >
              <MessageCircle size={16} />
              {business.whatsapp ? "Ask on WhatsApp" : "Prepare an enquiry"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
