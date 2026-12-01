import Link from "next/link";
import { Kicker } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="wrap missing">
      <Kicker>404 · Page unavailable</Kicker>
      <h1>Back to the showroom.</h1>
      <p>This page may have moved, or the device is no longer listed.</p>
      <div className="actions">
        <Link href="/" className="btn dark">
          Visit the homepage
        </Link>
        <Link href="/mobiles" className="btn outline">
          Explore mobiles
        </Link>
      </div>
    </section>
  );
}
