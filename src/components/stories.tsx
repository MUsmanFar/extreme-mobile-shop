import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Camera,
  BookOpen,
  MessageCircle,
  ScanLine,
  BatteryMedium,
  ShieldCheck,
  Navigation,
} from "lucide-react";
import {
  business,
  locations,
  presentationMode,
  founder,
  ownerPortrait,
  team,
  milestones,
  customerStories,
  reviews,
  socialPosts,
  googleReviewSummary,
} from "@/data/business";
import { articles, faqs } from "@/data/editorial";
import { Kicker, Photo, Logo } from "./ui";
import { WhatsAppAction, External, Call } from "./enquiries";

export function Trust() {
  return (
    <section className="wrap trust section-space">
      <div>
        <Kicker>Before you choose</Kicker>
        <h2 className="display">
          Know the device
          <br />
          <em>in your hand.</em>
        </h2>
      </div>
      <div className="trust-list">
        {[
          [
            ScanLine,
            "Condition",
            "Inspect the frame, camera glass and display under good light.",
            "inspect-a-preowned-iphone",
          ],
          [
            BatteryMedium,
            "Battery health",
            "Read the battery information on the individual handset.",
            "read-iphone-battery-health",
          ],
          [
            ShieldCheck,
            "PTA status",
            "Check each IMEI before deciding on a device for use in Pakistan.",
            "check-pta-status",
          ],
        ].map(([Icon, title, desc, slug]) => {
          const I = Icon as typeof ScanLine;
          return (
            <Link key={String(slug)} href={"/blog/" + slug}>
              <I />
              <div>
                <h3>{String(title)}</h3>
                <p>{String(desc)}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
export function Story() {
  const approvedMilestones = milestones.filter((m) => m.status === "verified");
  return (
    <section className="story owner-story section-space" id="story">
      <div className="wrap owner-layout">
        <div className="owner-text">
          <Kicker>Our story</Kicker>
          <h2 className="display">
            Behind the
            <br />
            <em>counter.</em>
          </h2>
          <p>
            In Township, Lahore, two conversations share one counter. Someone is
            choosing their next phone. A trader is picking out devices for their
            shop.
          </p>
          <p>
            Extreme Mobiles brings both sides of the mobile trade together at
            its Ideal Center showroom.
          </p>
          {approvedMilestones.map((m) => (
            <details className="accordion" key={m.title}>
              <summary>{m.title}</summary>
              {m.date && <p>{m.date}</p>}
              <p>{m.body}</p>
            </details>
          ))}
          <Link className="text-link" href="/locations">
            Visit the Township showroom
          </Link>
        </div>
        <figure className="owner-plate">
          <div className="owner-mat">
            <Image
              src={ownerPortrait.src}
              unoptimized
              width={278}
              height={557}
              alt={ownerPortrait.alt}
            />
          </div>
          <figcaption>
            <strong>Owner, Extreme Mobiles</strong>
            <span>Township, Lahore</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
export function People() {
  if (!founder && !team.length) return null;
  return (
    <section className="wrap people section-space">
      <div>
        <Kicker>Behind Extreme</Kicker>
        <h2 className="display">
          The people
          <br />
          behind the counter.
        </h2>
      </div>
      <div>
        {founder ? (
          <article>
            <div className="portrait">
              <Photo name={founder.portrait} alt={founder.name} />
            </div>
            <h3>{founder.name}</h3>
            <p>{founder.role}</p>
            {[
              founder.journey,
              founder.philosophy,
              founder.vision,
              founder.message,
              founder.goals,
            ]
              .filter(Boolean)
              .map((p, i) => (
                <p key={i}>{p}</p>
              ))}
          </article>
        ) : (
          presentationMode && (
            <details className="accordion">
              <summary>
                Meet the founder <small>Concept</small>
              </summary>
              <p>
                The founder’s portrait and personal account will appear here
                once the business approves them.
              </p>
            </details>
          )
        )}
        {team.length
          ? team.map((t) => (
              <article key={t.name}>
                <div className="portrait">
                  <Photo name={t.portrait} alt={t.name} />
                </div>
                <h3>{t.name}</h3>
                <p>
                  {t.role} · {t.specializations.join(", ")}
                </p>
                <p>{t.bio}</p>
                {t.experience && <p>{t.experience}</p>}
              </article>
            ))
          : presentationMode && (
              <details className="accordion">
                <summary>
                  The showroom team <small>Concept</small>
                </summary>
                <p>
                  This space is reserved for staff-approved portraits, roles and
                  specializations.
                </p>
              </details>
            )}
      </div>
    </section>
  );
}
export function Community({ preview = true }: { preview?: boolean } = {}) {
  return (
    <section className="community section-space">
      <div className="wrap">
        <Kicker>Life on the showroom floor</Kicker>
        <h2 className="display">More than devices.</h2>
        <p>A community built around technology.</p>
        <div
          className="community-gallery"
          tabIndex={0}
          aria-label="Photographs from the showroom"
        >
          <figure>
            <Photo
              name="customers"
              alt="Visitors gathered at the glass counter"
              sizes="(max-width:700px) 76vw, 35vw"
            />
            <figcaption>At the counter</figcaption>
          </figure>
          <figure>
            <Photo
              name="showroom"
              alt="A wide view of the trading floor"
              sizes="(max-width:700px) 85vw, 65vw"
            />
            <figcaption>On the showroom floor</figcaption>
          </figure>
        </div>
        {customerStories.length > 0
          ? customerStories.map((s) => (
              <details className="accordion" key={s.name}>
                <summary>
                  {s.name} · {s.device}
                </summary>
                {s.image && (
                  <div className="portrait">
                    <Photo name={s.image} alt={s.name} />
                  </div>
                )}
                <p>{s.experience}</p>
                {s.quote && <blockquote>{s.quote}</blockquote>}
                {s.video && <video controls src={s.video} />}
              </details>
            ))
          : preview &&
            presentationMode && (
              <details className="accordion">
                <summary>
                  Customer stories <small>Presentation preview</small>
                </summary>
                <p>
                  Approved customer accounts and device photos can be featured
                  here with the contributor’s permission.
                </p>
              </details>
            )}
      </div>
    </section>
  );
}
export function Locations() {
  return (
    <section className="wrap section-space locations" id="visit">
      <div className="section-head">
        <div>
          <Kicker>Visit in person</Kicker>
          <h2 className="display">Find the showroom.</h2>
        </div>
        <span className="city">
          <MapPin size={16} />
          Lahore, Pakistan
        </span>
      </div>
      {locations.map((l) => (
        <article className="location-grid" key={l.address}>
          <div className="location-picture">
            <Photo
              name={l.image}
              alt={l.alt}
              sizes="(max-width:700px) 100vw, 55vw"
            />
          </div>
          <div className="location-data">
            <Kicker>Extreme Mobiles</Kicker>
            <h3>{l.name}</h3>
            <address>{l.address}</address>
            {l.hours && <p>{l.hours}</p>}
            <Call number={l.phone} />
            <External
              className="btn lime"
              href={l.directionsUrl}
              event="directions_click"
            >
              <Navigation size={17} />
              Get directions
            </External>
            {l.mapEmbed && (
              <iframe title={l.name + " map"} loading="lazy" src={l.mapEmbed} />
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
export function Reviews() {
  return (
    <section className="wrap review-row">
      <div>
        <Kicker>Google Business Profile</Kicker>
        <h2>Read the showroom reviews.</h2>
        {googleReviewSummary && (
          <p>
            {googleReviewSummary.rating} / 5 · {googleReviewSummary.count}{" "}
            reviews
          </p>
        )}
        {reviews.map((r) => (
          <blockquote key={r.sourceUrl}>
            {r.text}
            <cite>{r.author}</cite>
          </blockquote>
        ))}
      </div>
      <a
        className="btn outline"
        href={business.googleProfile}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={17} />
        View on Google
      </a>
    </section>
  );
}
export function Social() {
  return (
    <section className="social section-space">
      <div className="wrap social-grid">
        <div>
          <Kicker>Instagram</Kicker>
          <h2 className="display">
            Follow
            <br />
            <em>Extreme Mobiles.</em>
          </h2>
          <External
            className="text-link"
            href={business.instagram}
            event="instagram_click"
          >
            <Camera size={18} />
            {business.instagramHandle}
          </External>
        </div>
        <div className="social-photo">
          <Photo
            name="tablets"
            alt="Tablet display and illuminated sign in the showroom"
            sizes="(max-width:700px) 100vw, 48vw"
          />
        </div>
      </div>
      {socialPosts.map((post) => (
        <External
          key={post.permalink}
          href={post.permalink}
          event="instagram_click"
        >
          <span className="portrait">
            <Photo name={post.thumbnail} alt={post.alt} />
          </span>
          {post.title}
        </External>
      ))}
    </section>
  );
}
export function Guides({ all = false }: { all?: boolean }) {
  return (
    <section className="guides wrap section-space">
      {!all && (
        <div className="section-head">
          <div>
            <Kicker>Buying guides</Kicker>
            <h2 className="display">Read before you buy.</h2>
          </div>
          <Link href="/blog" className="text-link">
            <BookOpen size={17} />
            All guides
          </Link>
        </div>
      )}
      <div className="guide-grid">
        {articles.slice(0, all ? articles.length : 3).map((a) => (
          <article key={a.slug}>
            <Link href={"/blog/" + a.slug}>
              <div className={"guide-art guide-" + a.slug}>
                <Photo
                  name={a.image}
                  alt={a.imageAlt}
                  sizes="(max-width:650px) 100vw, 33vw"
                />
              </div>
              <p className="eyeline">
                {a.category} <span> / {a.readTime}</span>
              </p>
              <h3>{a.title}</h3>
              {all && <p>{a.excerpt}</p>}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="wrap faq section-space">
      <div>
        <Kicker>FAQs</Kicker>
        <h2 className="display">Good questions.</h2>
      </div>
      <div>
        {faqs.map((f) => (
          <details className="accordion" key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <Photo
        name="storefront"
        alt="Outside the glass doors at Extreme Mobiles"
      />
      <div className="closing-overlay" />
      <div className="wrap">
        <Logo />
        <h2 className="display">
          Ready for your
          <br />
          <em>next upgrade?</em>
        </h2>
        <div className="actions">
          <Link className="btn lime" href="/mobiles">
            Explore available devices
          </Link>
          <WhatsAppAction
            className="btn ghost"
            message="Assalam o Alaikum Extreme Mobiles! I would like to enquire about a device."
          />
        </div>
        <Link className="closing-location" href="/locations">
          <MapPin size={15} />
          Visit our showroom
        </Link>
      </div>
    </section>
  );
}
