import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ChevronUp, MapPin } from "lucide-react";
import { business } from "@/data/business";
export { Photo } from "./photo";

export function Logo() {
  return (
    <Image
      className="brand-logo"
      alt="Extreme Mobiles"
      src="/images/logo-384.webp"
      unoptimized
      width={142}
      height={48}
      sizes="142px"
    />
  );
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="kicker">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}
export function Crumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((item) => (
        <span key={item.name}>
          <ChevronRight size={13} />
          {item.href ? (
            <Link href={item.href}>{item.name}</Link>
          ) : (
            <span aria-current="page">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function PageIntro({
  label,
  title,
  description,
  crumb,
}: {
  label: string;
  title: string;
  description?: string;
  crumb?: string;
}) {
  return (
    <header className="page-intro wrap">
      <Crumbs items={[{ name: crumb ?? label }]} />
      <Kicker>{label}</Kicker>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
export function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-horizon">
        <Image src="/images/footer-sunrise.webp" alt="" fill sizes="100vw" />
        <Link className="footer-wordmark" href="/" aria-label="Extreme Mobiles home">
          Extreme Mobiles
        </Link>
      </div>
      <div className="wrap">
        <div className="footer-directory">
          <div className="footer-showroom">
            <p>Township showroom</p>
            <address>{business.address}</address>
            <a className="footer-map" href={business.googleProfile} target="_blank" rel="noreferrer">
              <MapPin size={16} aria-hidden="true" /> View on Google Maps
            </a>
          </div>
          <nav aria-label="Shop and compare">
            <h2>Shop</h2>
            <Link href="/mobiles">Explore mobiles</Link>
            <Link href="/compare">Compare devices</Link>
            <Link href="/wholesale">Wholesale</Link>
            <Link href="/blog">Buying guides</Link>
          </nav>
          <nav aria-label="About the showroom">
            <h2>Showroom</h2>
            <Link href="/#showroom">Inside the store</Link>
            <Link href="/about">Our story</Link>
            <Link href="/locations">Visit us</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div className="footer-colophon">
          <div className="footer-social">
            <a href={business.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={business.facebook} target="_blank" rel="noreferrer">Facebook</a>
          </div>
          <a className="footer-return" href="#top">Back to top <ChevronUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
