"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  X,
  GitCompareArrows,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { catalogueForMode, type Device } from "@/data/devices";
import { business, presentationMode, whatsappUrl } from "@/data/business";
import { Kicker, Photo } from "./ui";
import { CompareButton, useCompare } from "./shell";
import { track } from "@/lib/tracking";

const stock = catalogueForMode(presentationMode);
const filterKeys = [
  "brand",
  "category",
  "generation",
  "storage",
  "condition",
  "pta",
] as const;
type FilterKey = (typeof filterKeys)[number];
type Filters = Record<FilterKey, string>;
const labels: Record<FilterKey, string> = {
  brand: "Brand",
  category: "Collection",
  generation: "iPhone generation",
  storage: "Storage",
  condition: "Condition",
  pta: "PTA status",
};
const blank: Filters = {
  brand: "",
  category: "",
  generation: "",
  storage: "",
  condition: "",
  pta: "",
};
function options(d: Device, k: FilterKey): string[] {
  if (k === "generation") return d.family ? ["iPhone " + d.family] : [];
  if (k === "condition") return d.conditions;
  if (k === "brand" || k === "category") return [d[k]];
  return d[k];
}
function uniqueOptions(k: FilterKey) {
  return [...new Set(stock.flatMap((d) => options(d, k)))].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );
}
export const priceLabel = (d: Device) =>
  d.pricePKR === null
    ? "Request latest price"
    : "PKR " + d.pricePKR.toLocaleString("en-PK");
export function ProductCard({ d }: { d: Device }) {
  return (
    <article className="product-card">
      <Link href={"/mobiles/" + d.slug} className="product-art">
        <Photo
          name={d.image}
          alt={d.gallery[0].alt}
          sizes="(max-width:650px) 90vw, (max-width:1000px) 46vw, 30vw"
        />
        {d.sample && <span>Sample</span>}
      </Link>
      <div className="product-meta">
        <p className="eyeline">{d.brand}</p>
        <h3>
          <Link href={"/mobiles/" + d.slug}>{d.name}</Link>
        </h3>
        <p>{d.storage.join(" / ")}</p>
        <div className="product-bottom">
          <Link href={"/mobiles/" + d.slug}>{priceLabel(d)}</Link>
          <CompareButton slug={d.slug} />
        </div>
      </div>
    </article>
  );
}
export function Catalogue({
  initial = {},
  home = false,
}: {
  initial?: Record<string, string>;
  home?: boolean;
}) {
  const [q, setQ] = useState(initial.q ?? ""),
    [filters, setFilters] = useState<Filters>(
      () =>
        Object.fromEntries(
          filterKeys.map((k) => [k, initial[k] ?? ""]),
        ) as Filters,
    );
  const [sort, setSort] = useState(initial.sort ?? "featured"),
    [ceiling, setCeiling] = useState(initial.max ?? ""),
    [floor, setFloor] = useState(initial.min ?? "");
  const dialog = useRef<HTMLDialogElement>(null);
  const { items } = useCompare();
  const prices = stock.some((d) => d.pricePKR !== null);
  const results = stock
    .filter(
      (d) =>
        (d.name + " " + d.brand)
          .toLowerCase()
          .includes(q.trim().toLowerCase()) &&
        filterKeys.every(
          (k) =>
            !filters[k] ||
            options(d, k).some(
              (v) => v.toLowerCase() === filters[k].toLowerCase(),
            ),
        ) &&
        (!prices ||
          !floor ||
          (d.pricePKR !== null && d.pricePKR >= Number(floor))) &&
        (!prices ||
          !ceiling ||
          (d.pricePKR !== null && d.pricePKR <= Number(ceiling))),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : sort === "name-desc"
          ? b.name.localeCompare(a.name)
          : sort === "price"
            ? (a.pricePKR ?? Infinity) - (b.pricePKR ?? Infinity)
            : a.rank - b.rank,
    );
  useEffect(() => {
    if (home) return;
    const url = new URL(window.location.href);
    for (const [k, v] of Object.entries({
      ...filters,
      q,
      sort: sort === "featured" ? "" : sort,
      min: floor,
      max: ceiling,
    })) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    window.history.replaceState(null, "", url);
  }, [q, filters, sort, home, ceiling, floor]);
  useEffect(() => {
    if (!q.trim()) return;
    const timer = setTimeout(
      () => track("product_search", { results: results.length }),
      400,
    );
    return () => clearTimeout(timer);
  }, [q, results.length]);
  function change(k: FilterKey, v: string) {
    setFilters((prev) => ({ ...prev, [k]: v }));
    track("filter_usage", { filter: k, value: v });
  }
  function reset() {
    setQ("");
    setFilters(blank);
    setSort("featured");
    setCeiling("");
    setFloor("");
  }
  const controls = (prefix: string) => (
    <>
      {filterKeys.map((k) => (
        <label key={k} htmlFor={prefix + k}>
          {labels[k]}
          <select
            id={prefix + k}
            value={filters[k]}
            onChange={(e) => change(k, e.target.value)}
          >
            <option value="">
              All{" "}
              {k === "pta"
                ? "statuses"
                : k === "category"
                  ? "collections"
                  : k === "generation" ? "generations"
                  : k === "storage"
                    ? "capacities"
                    : k === "condition"
                      ? "conditions"
                      : "brands"}
            </option>
            {uniqueOptions(k).map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </label>
      ))}
      {prices && (
        <label>
          Minimum price in PKR
          <input
            type="number"
            min="0"
            value={floor}
            onChange={(e) => setFloor(e.target.value)}
          />
        </label>
      )}
      {prices && (
        <label>
          Maximum price in PKR
          <input
            type="number"
            min="0"
            value={ceiling}
            onChange={(e) => setCeiling(e.target.value)}
          />
        </label>
      )}
    </>
  );
  if (!stock.length)
    return (
      <section className="wrap section-space">
        <Kicker>Device availability</Kicker>
        <h2 className="display">Ask the showroom.</h2>
        <p>
          Share a model and storage size with the team for current availability.
        </p>
        <Link className="btn dark" href="/contact">
          Enquire about a device
        </Link>
      </section>
    );
  return (
    <section id="finder" className="catalogue section-space">
      <div className="wrap">
        {home && (
          <div className="section-head">
            <div>
              <Kicker>Latest arrivals · Presentation catalogue</Kicker>
              <h2 className="display">Find your perfect phone.</h2>
            </div>
            <Link href="/mobiles" className="text-link">
              Full catalogue
            </Link>
          </div>
        )}
        <div className="catalogue-tools">
          <label className="search-field">
            <Search size={19} />
            <input
              aria-label="Search by model or brand"
              type="search"
              placeholder="Search by model or brand"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <button
            className="mobile-filters btn outline"
            onClick={() => dialog.current?.showModal()}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          <Link className="compare-link" href="/compare">
            <GitCompareArrows size={17} />
            Compare (
            {items.filter((s) => stock.some((d) => d.slug === s)).length}/3)
          </Link>
        </div>
        <div className="filters">{controls(home ? "home-" : "page-")}</div>
        <dialog
          ref={dialog}
          className="filter-dialog"
          aria-label="Device filters"
        >
          <div className="dialog-head">
            <h2>Device filters</h2>
            <button
              className="icon-btn"
              aria-label="Close filters"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="filter-fields">{controls("drawer-")}</div>
          <div className="actions">
            <button
              className="btn dark"
              onClick={() => dialog.current?.close()}
            >
              Show {results.length} devices
            </button>
            <button className="text-link" onClick={reset}>
              Reset filters
            </button>
          </div>
        </dialog>
        <div className="results">
          <p aria-live="polite">
            {results.length} {results.length === 1 ? "device" : "devices"}
            {presentationMode
              ? " · Sample catalogue · Illustrative devices"
              : ""}
          </p>
          <div>
            <button onClick={reset}>Reset filters</button>
            <label>
              Sort{" "}
              <select
                aria-label="Sort devices"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="name">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
                {prices && <option value="price">Price, low to high</option>}
              </select>
            </label>
          </div>
        </div>
        {results.length ? (
          <div className="product-grid">
            {results.map((d) => (
              <ProductCard key={d.slug} d={d} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <Search />
            <h3>No matching devices</h3>
            <p>Try another model name or remove a filter.</p>
            <button onClick={reset} className="btn dark">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
export function ProductDetail({ d }: { d: Device }) {
  const [storage, setStorage] = useState(d.storage[0]),
    [color, setColor] = useState(d.colors[0].name),
    [condition, setCondition] = useState(d.conditions[0]),
    [pta, setPta] = useState(d.pta[0]);
  const [shot, setShot] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const img = d.gallery[shot];
  const msg = [
    "Assalam o Alaikum Extreme Mobiles!",
    "",
    "I am interested in the following device:",
    "Model: " + d.name,
    "Storage: " + storage,
    "Color: " + color,
    "Condition: " + condition,
    "PTA status: " + pta,
    "",
    "Please share the latest price and availability.",
  ].join("\n");
  const wa = whatsappUrl(msg);
  useEffect(() => {
    track("product_view", { slug: d.slug });
  }, [d.slug]);
  return (
    <div className="wrap detail-page">
      <div className="edition-section-title" id="configure"><p className="eyeline">Showroom enquiry</p><h2>Choose your configuration.</h2></div>
      <div className="detail-grid">
        <div>
          <div className="detail-art">
            <Photo
              name={img.src}
              alt={img.alt}
              sizes="(max-width:768px) 100vw, 50vw"
            />
            <button
              className="zoom"
              aria-label="Zoom product image"
              onClick={() => zoom.current?.showModal()}
            >
              <ZoomIn size={19} />
            </button>
          </div>
          <div className="gallery-tabs">
            {d.gallery.map((g, i) => (
              <button
                key={g.src}
                aria-label={"View " + g.alt}
                aria-pressed={shot === i}
                onClick={() => setShot(i)}
              >
                <Photo name={g.src} alt="" sizes="70px" />
              </button>
            ))}
          </div>
          <p className="fine">
            Reference views. Ask the showroom for a photograph of the individual unit.
          </p>
        </div>
        <div>
          <Kicker>
            {d.brand}
            {d.sample ? " · Sample device" : ""}
          </Kicker>
          <h3 className="configure-title">{d.name}</h3>
          <p>{d.availability}</p>
          <div className="option-fields">
            {(
              [
                ["Storage", storage, d.storage, setStorage],
                ["Colour", color, d.colors.map((c) => c.name), setColor],
                ["Condition", condition, d.conditions, setCondition],
                ["PTA status", pta, d.pta, setPta],
              ] as [string, string, string[], (v: string) => void][]
            ).map(([label, value, opts, set]) => (
              <label key={label}>
                {label}
                <select
                  aria-label={label}
                  value={value}
                  onChange={(e) => set(e.target.value)}
                >
                  {opts.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <p className="price-request">{priceLabel(d)}</p>
          <div className="actions">
            {wa ? (
              <a
                className="btn lime"
                href={wa}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("whatsapp_click", { slug: d.slug })}
              >
                <MessageCircle size={17} />
                Enquire on WhatsApp
              </a>
            ) : (
              <Link
                className="btn lime"
                href={"/contact?draft=" + encodeURIComponent(msg)}
              >
                Prepare enquiry
              </Link>
            )}
            {business.phone && (
              <a
                className="btn outline"
                href={"tel:" + business.phone}
                onClick={() => track("call_click")}
              >
                <Phone size={16} />
                Call
              </a>
            )}
          </div>
          <div className="detail-compare">
            <CompareButton slug={d.slug} />
            <Link href="/compare">View comparison</Link>
          </div>
          <details className="accordion">
            <summary>Preview enquiry</summary>
            <pre>{msg}</pre>
          </details>
        </div>
      </div>
      <section className="spec-block" id="specifications">
        <Kicker>Device details</Kicker>
        <h2>Specifications</h2>
        <dl>
          {Object.entries(d.specs).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {d.batteryHealth && (
            <div>
              <dt>Battery health</dt>
              <dd>{d.batteryHealth}</dd>
            </div>
          )}
        </dl>
        <a
          className="text-link"
          href={d.source}
          target="_blank"
          rel="noreferrer"
        >
          Manufacturer specifications
        </a>
      </section>
      <dialog
        className="zoom-dialog"
        aria-label="Enlarged product image"
        ref={zoom}
      >
        <button
          className="zoom-close icon-btn"
          onClick={() => zoom.current?.close()}
          aria-label="Close image"
        >
          <X />
        </button>
        <Photo name={img.src} alt={img.alt} />
        <div className="zoom-nav">
          <button
            className="icon-btn"
            aria-label="Previous image"
            onClick={() =>
              setShot((shot - 1 + d.gallery.length) % d.gallery.length)
            }
          >
            <ChevronLeft />
          </button>
          <span>
            {shot + 1} / {d.gallery.length}
          </span>
          <button
            className="icon-btn"
            aria-label="Next image"
            onClick={() => setShot((shot + 1) % d.gallery.length)}
          >
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </div>
  );
}
export function Compare() {
  const { items, toggle } = useCompare();
  const selected = items
    .map((s) => stock.find((d) => d.slug === s))
    .filter((d): d is Device => !!d);
  const [choice, setChoice] = useState("");
  const rows: [string, (d: Device) => string][] = [
    ["Storage", (d) => d.storage.join(" / ")],
    ["Display", (d) => d.specs.display],
    ["Camera", (d) => d.specs.camera],
    ["Battery", (d) => d.specs.battery],
    ["Chip", (d) => d.specs.chip],
    ["PTA status", (d) => d.pta.join(" / ")],
    ["Condition", (d) => d.conditions.join(" / ")],
    ["Price", priceLabel],
  ];
  return (
    <section className="wrap compare-page">
      <div className="compare-toolbar">
        {stock.length > 0 && (
          <label>
            Add to comparison
            <select
              aria-label="Choose device to compare"
              value={choice}
              disabled={selected.length >= 3}
              onChange={(e) => {
                setChoice("");
                if (e.target.value) toggle(e.target.value);
              }}
            >
              <option value="">
                {selected.length >= 3
                  ? "Three devices selected"
                  : "Select a device"}
              </option>
              {stock
                .filter((d) => !items.includes(d.slug))
                .map((d) => (
                  <option value={d.slug} key={d.slug}>
                    {d.name}
                  </option>
                ))}
            </select>
          </label>
        )}
        <p aria-live="polite">
          {selected.length} of 3 selected
          {presentationMode ? " · Sample configurations" : ""}
        </p>
      </div>
      {selected.length ? (
        <div
          className="table-scroll"
          role="region"
          aria-label="Device comparison"
          tabIndex={0}
        >
          <table>
            <caption className="sr-only">
              Selected devices, specifications and enquiry options
            </caption>
            <thead>
              <tr>
                <th scope="col">Device</th>
                {selected.map((d) => (
                  <th scope="col" key={d.slug}>
                    <div className="compare-image">
                      <Photo name={d.image} alt="" sizes="120px" />
                    </div>
                    <Link href={"/mobiles/" + d.slug}>{d.name}</Link>
                    <button
                      onClick={() => toggle(d.slug)}
                      aria-label={"Remove " + d.name}
                    >
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  {selected.map((d) => (
                    <td key={d.slug}>{v(d)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty">
          <GitCompareArrows />
          <h2>Your comparison starts here.</h2>
          <p>
            {stock.length
              ? "Choose up to three devices to see their details side by side."
              : "Ask the showroom which devices are available to compare."}
          </p>
          <Link
            className="btn dark"
            href={stock.length ? "/mobiles" : "/contact"}
          >
            {stock.length ? "Explore mobiles" : "Contact the showroom"}
          </Link>
        </div>
      )}
    </section>
  );
}
