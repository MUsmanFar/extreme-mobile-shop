import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/editorial";
import { Crumbs, Kicker, Photo } from "@/components/ui";
import { pageMeta, origin, siteUrl, jsonLd } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) return {};
  const m = pageMeta(a.title, "/blog/" + slug, a.excerpt);
  return {
    ...m,
    openGraph: { ...m.openGraph, type: "article", images: origin ? [origin + a.image] : undefined },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  const related = articles.find((b) => b.slug === a.relatedSlug);
  return (
    <article className="article wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.excerpt,
            image: siteUrl(a.image),
            mainEntityOfPage: siteUrl("/blog/" + slug),
            inLanguage: "en-PK",
            publisher: { "@type": "Organization", name: "Extreme Mobiles" },
          }),
        }}
      />
      <Crumbs
        items={[{ name: "Buying guides", href: "/blog" }, { name: a.title }]}
      />
      <Kicker>
        {a.category} · {a.readTime}
      </Kicker>
      <h1>{a.title}</h1>
      <p className="lede">{a.excerpt}</p>
      <div className="article-art">
        <Photo name={a.image} alt={a.imageAlt} priority />
      </div>
      <div className="prose">
        {a.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <h2>Sources</h2>
        <ul>
          {a.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        {related && (
          <aside>
            <Kicker>Read next</Kicker>
            <Link href={"/blog/" + related.slug}>{related.title}</Link>
          </aside>
        )}
      </div>
    </article>
  );
}
