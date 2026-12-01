"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "./photo";

const rooms = [
  {
    title: "iPhone collection",
    tab: "iPhone",
    caption: "Apple smartphones",
    image: "/lineup/iphone-17-pro.webp",
    href: "/mobiles?category=iPhone",
    style: "apple",
  },
  {
    title: "Android collection",
    tab: "Android",
    caption: "Samsung and Google",
    image: "/devices/galaxy-s24-pair.webp",
    href: "/mobiles?category=Android",
    style: "android",
  },
  {
    title: "Tablets",
    tab: "Tablets",
    caption: "Large-screen devices",
    image: "/devices/ipad-air-11-m2-pair.webp",
    href: "/mobiles?category=Tablets",
    style: "tablet",
  },
  {
    title: "Box-packed devices",
    tab: "Box-packed",
    caption: "From the showroom",
    image: "boxed-phones",
    href: "/mobiles?condition=Box-packed",
    style: "retail",
  },
];
export function CollectionGallery() {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const navigate = useRef<(index: number) => void>(() => {});
  useEffect(() => {
    const root = section.current!,
      strip = rail.current!;
    const stage = strip.parentElement!;
    const slides = Array.from(strip.children) as HTMLElement[];
    const media = matchMedia(
      "(min-width: 960px) and (min-height: 620px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let stops: number[] = [],
      distance = 0,
      pinned = false,
      frame = 0;
    function sync() {
      frame = 0;
      if (pinned)
        strip.scrollLeft = Math.max(
          0,
          Math.min(distance, -root.getBoundingClientRect().top),
        );
      const current = strip.scrollLeft;
      const nearest = stops.reduce(
        (best, stop, i) =>
          Math.abs(stop - current) < Math.abs(stops[best] - current) ? i : best,
        0,
      );
      setSelected(nearest);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function measure() {
      distance = Math.max(0, strip.scrollWidth - strip.clientWidth);
      const first = slides[0].offsetLeft;
      stops = slides.map((slide) =>
        Math.min(distance, slide.offsetLeft - first),
      );
      pinned = media.matches && distance > 1;
      root.classList.toggle("is-pinned", pinned);
      root.style.setProperty("--travel", distance + "px");
      schedule();
    }
    function seek(left: number, behavior: ScrollBehavior) {
      const target = Math.max(0, Math.min(left, distance));
      if (pinned)
        window.scrollTo({
          top: scrollY + root.getBoundingClientRect().top + target,
          behavior,
        });
      else strip.scrollTo({ left: target, behavior });
    }
    navigate.current = (i) =>
      seek(
        stops[Math.max(0, Math.min(i, slides.length - 1))],
        matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      );
    let startX = 0,
      startY = 0,
      startLeft = 0,
      dragging = false,
      tracking = false,
      cancelClick = false;
    function down(e: PointerEvent) {
      cancelClick = false;
      if (!pinned || !e.isPrimary || e.button !== 0) return;
      tracking = true;
      dragging = false;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = strip.scrollLeft;
    }
    function move(e: PointerEvent) {
      if (!tracking) return;
      const dx = e.clientX - startX,
        dy = e.clientY - startY;
      if (!dragging && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) {
        tracking = false;
        return;
      }
      if (!dragging && Math.abs(dx) > 7) {
        dragging = true;
        strip.setPointerCapture(e.pointerId);
      }
      if (dragging) seek(startLeft - dx, "instant");
    }
    function up() {
      cancelClick = dragging;
      tracking = false;
      dragging = false;
    }
    function click(e: MouseEvent) {
      if (cancelClick) {
        e.preventDefault();
        cancelClick = false;
      }
    }
    function wheel(e: WheelEvent) {
      if (!pinned || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      seek(strip.scrollLeft + e.deltaX, "instant");
    }
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    resize.observe(strip);
    resize.observe(slides[0]);
    const events = new AbortController();
    const opt = { signal: events.signal };
    window.addEventListener("scroll", schedule, { ...opt, passive: true });
    media.addEventListener("change", measure, opt);
    strip.addEventListener("scroll", schedule, { ...opt, passive: true });
    strip.addEventListener("pointerdown", down, opt);
    strip.addEventListener("pointermove", move, opt);
    window.addEventListener("pointerup", up, opt);
    window.addEventListener("pointercancel", up, opt);
    strip.addEventListener("click", click, { ...opt, capture: true });
    strip.addEventListener("wheel", wheel, { ...opt, passive: false });
    measure();
    return () => {
      events.abort();
      resize.disconnect();
      cancelAnimationFrame(frame);
      root.classList.remove("is-pinned");
    };
  }, []);
  return (
    <section id="collection" className="collection-gallery" ref={section}>
      <div className="collection-sticky">
        <header className="wrap gallery-head">
          <div>
            <p className="eyeline">Shop by collection</p>
            <h2 className="display">Find your next device.</h2>
          </div>
          <div className="rail-buttons">
            <button
              aria-label="Previous collection"
              disabled={selected === 0}
              onClick={() => navigate.current(selected - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              aria-label="Next collection"
              disabled={selected === rooms.length - 1}
              onClick={() => navigate.current(selected + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </header>
        <div className="rail collection-track" ref={rail}>
          {rooms.map((room, i) => (
            <Link
              key={room.tab}
              href={room.href}
              className={"room-card room-" + room.style}
              draggable={false}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible"))
                  navigate.current(i);
              }}
            >
              <div className="room-copy">
                <span>{room.caption}</span>
                <h3>{room.title}</h3>
                <span className="room-link">Explore collection</span>
              </div>
              <div className="room-art">
                <Photo
                  name={room.image}
                  alt=""
                  sizes="(max-width:700px) 85vw, 55vw"
                />
              </div>
            </Link>
          ))}
        </div>
        <nav className="gallery-index" aria-label="Choose a device collection">
          {rooms.map((r, i) => (
            <button
              key={r.tab}
              aria-pressed={selected === i}
              onClick={() => navigate.current(i)}
            >
              {r.tab}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
