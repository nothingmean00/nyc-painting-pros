import {guideVideos,videoSchema} from "@/lib/project-video";
import { WallBrief } from "@/components/WallBrief";
import { GuideExample } from "@/components/GuideExample";
import { ProjectFeature } from "@/components/ProjectFeature";
import { NeighborhoodCoverage } from "@/components/NeighborhoodCoverage";
import { ApartmentScopePlanner } from "@/components/ApartmentScopePlanner";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icons";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { posts, getPost, sortedPosts, unsplash } from "@/lib/blog";
import { getMoneyPage } from "@/lib/money-pages";
import { site } from "@/lib/site";
import { conciseDescription } from "@/lib/metadata";

const searchTitles: Record<string,string> = {
"insurance-estimate-stain-blocking-ceiling-paint-line-items":"Stain Blocking and Ceiling Painting in an Insurance Estimate",
"level-4-vs-level-5-drywall-finish-painted-wall":"Level 4 vs. Level 5 Drywall Finish Before Painting",
"freight-elevator-reservation-drywall-repair-nyc":"When to Reserve a Freight Elevator for NYC Drywall Repairs",
"missed-access-multi-unit-drywall-repair-pricing":"Pricing Drywall Repairs When a Tenant Denies Access",
"patch-only-vs-paint-ready-turnover-bid":"Patch-Only vs. Paint-Ready Bids for Apartment Turnovers",
"terre-egypte-etruscan-red":"Farrow & Ball Terre d’Egypte vs. Etruscan Red in Tribeca",
"showroom-wall-repair-estimate":"NYC Showroom Wall Repair Costs and Estimate Checklist",
"mirror-wall-backing":"Plaster Repair and Wall Support Behind a Mirror",
"full-gloss-wall-preparation":"How to Prepare Walls for Full Gloss Paint Under Side Lighting",
};
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const title = searchTitles[p.slug] ?? p.title;
  const description = conciseDescription(p.excerpt);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/${p.slug}` },
    twitter: { card: "summary_large_image", title, description, images: [unsplash(p.cover.id, 1200)] },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${site.url}/blog/${p.slug}`,
      images: [{ url: unsplash(p.cover.id, 1200),alt:p.cover.alt }],
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const relevance = (candidate: typeof p) =>
    (candidate.relatedPages ?? []).filter((page) => p.relatedPages?.includes(page)).length * 3 +
    (candidate.category === p.category ? 1 : 0);
  const related = sortedPosts
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 3);
  const relatedPaintingPages = (p.relatedPages ?? [])
    .map((slug) => getMoneyPage(slug))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));
  const isCostGuide = p.slug === "how-much-does-it-cost-to-paint-an-apartment-nyc";
  const estimateHref = relatedPaintingPages[0] ? `/contact?project=${relatedPaintingPages[0].slug}` : "/contact";
  const trail = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: p.title, path: `/blog/${p.slug}` },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    ...(guideVideos[slug] ? {video:videoSchema(guideVideos[slug])} : {}),
    description: p.excerpt,
    image: new URL(unsplash(p.cover.id, 1200), site.url).href,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    author: { "@type": "Organization", name: p.author, url: site.url+"/about" },
    publisher: { "@id": `${site.url}/#business` },
    mainEntityOfPage: `${site.url}/blog/${p.slug}`,
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbs(trail)]} />

      <article>
        {/* Header */}
        <div className="container-x pt-10 lg:pt-14">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--color-muted)]">
            <Link href="/" className="hover:text-[var(--color-green-600)]">Home</Link>
            <span className="opacity-50">/</span>
            <Link href="/blog" className="hover:text-[var(--color-green-600)]">Blog</Link>
            <span className="opacity-50">/</span>
            <span className="text-[var(--color-ink)] truncate max-w-[60vw]">{p.category}</span>
          </nav>

          <div className="max-w-3xl mt-6">
            <div className="flex items-center gap-3 text-sm text-[var(--color-muted)]">
              <span className="inline-flex items-center rounded-none bg-[var(--color-green)]/12 text-[var(--color-green-600)] px-3 py-1 font-semibold text-xs uppercase tracking-wide">
                {p.category}
              </span>
              <span>{p.updated ? `Updated ${formatDate(p.updated)}` : formatDate(p.date)}</span>
              <span>· {p.readMinutes} min read</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl mt-4 leading-[1.08]">
              {p.title}
            </h1>
            <p className="mt-5 text-xl text-[var(--color-muted)] leading-relaxed">
              {p.excerpt}
            </p>
            {isCostGuide && <div className="mt-6 rounded-none border border-[var(--color-line)] bg-white p-5"><h2 className="font-semibold">The short answer</h2><p className="mt-2 leading-relaxed">{p.intro[0]}</p></div>}
            {relatedPaintingPages[0] && <p className="mt-5 text-sm">Planning this project? <Link href={"/painting/" + relatedPaintingPages[0].slug} className="font-semibold underline text-[var(--color-green-600)]">{relatedPaintingPages[0].h1}</Link></p>}
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By {p.author}
            </p>
          </div>
        </div>

        {/* Cover */}
        <div className="container-x mt-8">
          <div className="relative aspect-[16/9] sm:aspect-[2/1] rounded-none overflow-hidden border border-[var(--color-line)]">
            <Image
              src={unsplash(p.cover.id, 1600)}
              alt={p.cover.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Body */}
        <div className="container-x py-12 lg:py-16">
          <div className="max-w-3xl mx-auto">
            {(isCostGuide || p.intro[0] === p.excerpt ? p.intro.slice(1) : p.intro).map((para) => (
              <p
                key={para.slice(0, 24)}
                className="text-lg leading-relaxed text-[var(--color-ink)] [&:not(:first-child)]:mt-5 first:text-xl first:text-[var(--color-ink)]"
              >
                {para}
              </p>
            ))}



            <nav aria-label="Article sections" className="mt-8 rounded-none border border-[var(--color-line)] p-5">
              <p className="font-semibold">In this guide</p>{isCostGuide && <a href="#scope-planner" className="mt-3 inline-block underline text-[var(--color-green-600)]">Build your apartment scope brief</a>}
              <ul className="mt-3 space-y-2">
                {p.blocks.map((block, index) => <li key={block.h2}><a className="underline underline-offset-4 text-[var(--color-green-600)]" href={`#section-${index + 1}`}>{block.h2}</a></li>)}
              </ul>
            </nav>

            {p.blocks.map((block, index) => (
              <section id={`section-${index + 1}`} key={block.h2} className="mt-10 scroll-mt-36">
                <h2 className="font-display text-2xl sm:text-3xl leading-snug">
                  {block.h2}
                </h2>
                {block.body.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="mt-4 text-lg leading-relaxed text-[var(--color-muted)]"
                  >
                    {para}
                  </p>
                ))}
                {index === 0 && <GuideExample slug={slug} />}
                {block.table && (
                  <div className="mt-5 overflow-x-auto rounded-none border border-[var(--color-line)]" role="region" aria-label={block.h2} tabIndex={0}>
                    <table className="w-full text-left text-sm">
                      <caption className="sr-only">{block.h2}</caption>
                      <thead className="bg-[var(--color-cream-200)]"><tr>{block.table.headings.map((heading) => <th key={heading} scope="col" className="p-4">{heading}</th>)}</tr></thead>
                      <tbody>{block.table.rows.map((row) => <tr key={row[0]} className="border-t border-[var(--color-line)]">{row.map((cell, cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row" className="p-4 font-medium">{cell}</th> : <td key={cellIndex} className="p-4">{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {block.bullets && (
                  <ul className="mt-5 space-y-3">
                    {block.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <Icon.check className="w-5 h-5 text-[var(--color-green-600)] mt-0.5 shrink-0" />
                        <span className="text-[var(--color-ink)] leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {isCostGuide && <ApartmentScopePlanner />}
            {p.category === "Showroom repairs" && <WallBrief source={slug} />}

            {p.references && (
              <section className="mt-10">
                <h2 className="font-display text-2xl">Sources and further reading</h2>
                <ul className="mt-4 space-y-3">
                  {p.references.map((reference) => (
                    <li key={reference.href}><a href={reference.href} className="text-[var(--color-green-600)] underline">{reference.label}</a></li>
                  ))}
                </ul>
              </section>
            )}

            {p.takeaway && (
              <div className="mt-10 rounded-none bg-[var(--color-cream-200)]/60 border-l-4 border-[var(--color-green)] p-6">
                <div className="flex items-center gap-2 text-[var(--color-green-600)] font-semibold text-sm uppercase tracking-wide">
                  <Icon.check className="w-4 h-4" /> The takeaway
                </div>
                <p className="mt-2 text-lg text-[var(--color-ink)] leading-relaxed">
                  {p.takeaway}
                </p>
              </div>
            )}

            {relatedPaintingPages.length > 0 && (
              <div className="mt-10 rounded-none border border-[var(--color-line)] bg-white p-6">
                <h2 className="font-display text-2xl">Related NYC painting estimates</h2>
                <div className="mt-5 grid gap-3">
                  {relatedPaintingPages.map((page) => (
                    <Link
                      key={page.slug}
                      href={`/painting/${page.slug}`}
                      className="group flex items-start justify-between gap-4 rounded-none border border-[var(--color-line)] px-4 py-3 transition-colors hover:border-[var(--color-green)]"
                    >
                      <span>
                        <span className="block font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-green-600)]">
                          {page.h1}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-sm text-[var(--color-muted)]">
                          {page.lede}
                        </span>
                      </span>
                      <Icon.arrow className="mt-1 h-4 w-4 shrink-0 text-[var(--color-green-600)]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Author / CTA card */}
            <div className="editorial-note mt-12 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
              <div>
                <h3 className="font-display text-2xl">Got a project in mind?</h3>
                <p className="mt-1 text-[var(--color-muted)]">
                  Free, no-obligation estimates across all five boroughs.
                </p>
              </div>
              <div className="flex gap-3 shrink-0">
                <Link href={estimateHref} className="btn btn-primary">
                  Free estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="bg-[var(--color-cream-200)]/50 border-y border-[var(--color-line)]">
        <div className="container-x py-16">
          <h2 className="font-display text-3xl">Keep reading</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <div key={r.slug} className="flex flex-col">
              <Link
                href={`/blog/${r.slug}`}
                className="group card overflow-hidden flex flex-col transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={unsplash(r.cover.id, 800)}
                    alt={r.cover.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-[var(--color-green-600)] uppercase tracking-wide">
                    {r.category}
                  </span>
                  <h3 className="font-display text-lg mt-2 leading-snug group-hover:text-[var(--color-green-600)] transition-colors">
                    {r.title}
                  </h3>
                </div>
              </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(p.category === "Showroom repairs" || ["tribeca-loft-painting-guide","plaster-repair-after-wall-sconce-removal"].includes(slug)) && <ProjectFeature repair={slug.includes("drywall") || slug.includes("sconce")} />}
      <NeighborhoodCoverage guide={p.slug} />
      <CTASection href={estimateHref} />
      <div className="h-20" />
    </>
  );
}
