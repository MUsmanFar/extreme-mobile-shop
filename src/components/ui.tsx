import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin, Camera, MessageSquare } from "lucide-react";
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
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <Link href="/" aria-label="Extreme Mobiles home">
            <Logo />
          </Link>
          <p>
            Mobile retail &amp; wholesale trading
            <br />
            Lahore, Pakistan
          </p>
        </div>
        <div>
          <strong>Showroom</strong>
          <Link href="/#showroom">Step inside</Link>
          <Link href="/mobiles">Explore mobiles</Link>
          <Link href="/compare">Compare devices</Link>
          <Link href="/wholesale">Wholesale</Link>
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/about">Our story</Link>
          <Link href="/blog">Buying guides</Link>
          <Link href="/locations">Visit the showroom</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <strong>Find us</strong>
          <a href={business.instagram} target="_blank" rel="noreferrer">
            <Camera size={16} />
            Instagram
          </a>
          <a href={business.facebook} target="_blank" rel="noreferrer">
            <MessageSquare size={16} />
            Facebook
          </a>
          <a href={business.googleProfile} target="_blank" rel="noreferrer">
            <MapPin size={16} />
            Google Business Profile
          </a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>Extreme Mobiles</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
