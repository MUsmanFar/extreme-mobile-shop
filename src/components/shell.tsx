"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  MapPin,
  MessageCircle,
  Phone,
  GitCompareArrows,
  ChevronUp,
} from "lucide-react";
import { Logo } from "./ui";
import { business, whatsappUrl } from "@/data/business";
import { analyticsEnabled, gaId, gtmId, track } from "@/lib/tracking";
import Script from "next/script";

const nav = [
  ["Showroom", "/#showroom"],
  ["Mobiles", "/mobiles"],
  ["Wholesale", "/wholesale"],
  ["Our story", "/about"],
  ["Contact", "/contact"],
];
export function Shell() {
  const pathname = usePathname();
  return <Header key={pathname} home={pathname === "/"} pathname={pathname} />;
}
function Header({ home, pathname }: { home: boolean; pathname: string }) {
  const [stuck, setStuck] = useState(false),
    [onHero, setOnHero] = useState(true);
  const [footerVisible, setFooterVisible] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null),
    search = useRef<HTMLDialogElement>(null);
  const [intro, setIntro] = useState(false);
  useEffect(() => {
    if (!home || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("extreme:intro")) return;
      sessionStorage.setItem("extreme:intro", "1");
    } catch {
      return;
    }
    const start = requestAnimationFrame(() => setIntro(true));
    const end = setTimeout(() => setIntro(false), 850);
    return () => {
      cancelAnimationFrame(start);
      clearTimeout(end);
    };
  }, [home]);
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setStuck(scrollY > 32);
      setOnHero(
        !!home &&
          (document.getElementById("arrival")?.getBoundingClientRect().bottom ??
            0) > 82,
      );
      if (progress.current) {
        const fraction = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
        progress.current.style.transform = `scaleX(${Math.min(1, Math.max(0, fraction))})`;
      }
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
    };
  }, [home]);
  return (
    <>
      <div
        className="read-progress"
        ref={progress}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
      />
      <header
        className={"mast " + (onHero && home && !stuck ? "on-film" : "solid")}
      >
        <div className="mast-inner">
          <div className={"brand " + (intro ? "brand-intro" : "")}>
            <Link href="/" aria-label="Extreme Mobiles home">
              <Logo />
            </Link>
            {intro && (
              <button
                type="button"
                onClick={() => setIntro(false)}
                className="skip-intro"
              >
                Skip intro
              </button>
            )}
          </div>
          <nav className="wide-nav" aria-label="Main navigation">
            {nav.map(([label, url]) => (
              <Link
                key={url}
                href={url}
                aria-current={pathname === url ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mast-tools">
            <button
              className="icon-btn search-trigger"
              aria-label="Search devices"
              onClick={() => search.current?.showModal()}
            >
              <Search size={19} />
            </button>
            <Link className="visit-btn" href="/locations">
              <MapPin size={16} />
              Visit showroom
            </Link>
            <button
              className="icon-btn menu-trigger"
              aria-label="Open navigation menu"
              onClick={() => menu.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={menu}
        className="menu-dialog"
        aria-label="Main menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) menu.current?.close();
        }}
      >
        <div className="dialog-head">
          <Logo />
          <button
            className="icon-btn"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav>
          {[
            ["Home", "/"],
            ...nav,
            ["Locations", "/locations"],
            ["Compare devices", "/compare"],
            ["Buying guides", "/blog"],
          ].map(([label, url]) => (
            <Link key={label} href={url} onClick={() => menu.current?.close()}>
              {label}
            </Link>
          ))}
        </nav>
      </dialog>
      <dialog
        className="search-dialog"
        ref={search}
        aria-label="Search the device collection"
        onClick={(e) => {
          if (e.target === e.currentTarget) search.current?.close();
        }}
      >
        <div className="dialog-head">
          <h2>Find a device</h2>
          <button
            className="icon-btn"
            aria-label="Close search"
            onClick={() => search.current?.close()}
          >
            <X />
          </button>
        </div>
        <form action="/mobiles" onSubmit={() => search.current?.close()}>
          <label htmlFor="global-search">Model or brand</label>
          <div className="search-bar">
            <Search size={18} />
            <input
              type="search"
              id="global-search"
              name="q"
              placeholder="Search the collection"
              autoComplete="off"
            />
            <button className="btn dark">Search</button>
          </div>
        </form>
      </dialog>
      {stuck && !footerVisible && (
        <aside className="float-actions" aria-label="Quick actions">
          <a href="#top" aria-label="Back to top">
            <ChevronUp size={18} />
          </a>
          {business.phone && (
            <a
              href={"tel:" + business.phone}
              onClick={() => track("call_click")}
              aria-label="Call showroom"
            >
              <Phone size={17} />
            </a>
          )}
          <Link
            href={
              whatsappUrl(
                "Assalam o Alaikum Extreme Mobiles! I have a showroom enquiry.",
              ) ?? "/contact"
            }
            onClick={() => {
              if (business.whatsapp) track("whatsapp_click");
            }}
            aria-label={
              business.whatsapp ? "Chat on WhatsApp" : "Prepare an enquiry"
            }
          >
            <MessageCircle size={18} />
          </Link>
        </aside>
      )}
    </>
  );
}
let selection: string[] = [];
const listeners = new Set<() => void>();
const storageKey = "extreme:compare:v1";
function sync() {
  try {
    const arr: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(arr))
      selection = [
        ...new Set(arr.filter((s): s is string => typeof s === "string")),
      ].slice(0, 3);
  } catch {}
  for (const l of listeners) l();
}
function subscribe(callback: () => void) {
  listeners.add(callback);
  if (listeners.size === 1) {
    sync();
    window.addEventListener("storage", sync);
  }
  return () => {
    listeners.delete(callback);
    if (!listeners.size) window.removeEventListener("storage", sync);
  };
}
const empty: string[] = [];
export function useCompare() {
  const items = useSyncExternalStore(
    subscribe,
    () => selection,
    () => empty,
  );
  function toggle(slug: string) {
    const add = !selection.includes(slug);
    if (add && selection.length >= 3) return;
    selection = add
      ? [...selection, slug]
      : selection.filter((s) => s !== slug);
    try {
      localStorage.setItem(storageKey, JSON.stringify(selection));
    } catch {}
    listeners.forEach((fn) => fn());
    track("product_comparison", { slug, action: add ? "add" : "remove" });
  }
  return { items, toggle };
}
export function CompareButton({ slug }: { slug: string }) {
  const { items, toggle } = useCompare();
  const checked = items.includes(slug);
  const full = items.length >= 3 && !checked;
  return (
    <button
      className="compare-btn"
      aria-pressed={checked}
      disabled={full}
      title={full ? "Remove a device to compare another" : undefined}
      onClick={() => toggle(slug)}
    >
      <GitCompareArrows size={16} />
      {checked ? "Added to compare" : full ? "Comparison full" : "Compare"}
    </button>
  );
}
function readConsent() {
  try {
    return localStorage.getItem("extreme:analytics") || "ask";
  } catch {
    return "deny";
  }
}
function subscribeConsent(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("extreme-consent", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("extreme-consent", update);
  };
}
export function Analytics() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => "pending",
  );
  if (!analyticsEnabled) return null;
  function choose(value: string) {
    try {
      localStorage.setItem("extreme:analytics", value);
    } catch {}
    window.dispatchEvent(new Event("extreme-consent"));
  }
  if (consent === "ask")
    return (
      <aside className="consent" aria-label="Analytics preferences">
        <p>Allow anonymous usage analytics for this showroom?</p>
        <button onClick={() => choose("allow")}>Allow</button>
        <button onClick={() => choose("deny")}>Decline</button>
      </aside>
    );
  if (consent !== "allow") return null;
  if (/^GTM-[A-Z0-9]+$/.test(gtmId))
    return (
      <Script id="showroom-gtm">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';document.head.appendChild(s);`}</Script>
    );
  return (
    <>
      <Script src={"https://www.googletagmanager.com/gtag/js?id=" + gaId} />
      <Script id="showroom-ga">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${gaId}');`}</Script>
    </>
  );
}
