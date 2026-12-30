import { ProjectFeature } from "@/components/ProjectFeature";
import { NeighborhoodCoverage } from "@/components/NeighborhoodCoverage";
import { ApartmentScopePlanner } from "@/components/ApartmentScopePlanner";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icons";
import { CTASection } from "@/components/CTASection";
import { Faq } from "@/components/Faq";
import { EstimateForm } from "@/components/EstimateForm";
import { Guarantees } from "@/components/Trust";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, breadcrumbs } from "@/lib/schema";
import { moneyPages, getMoneyPage } from "@/lib/money-pages";
import { site, services, areas } from "@/lib/site";
import { conciseDescription, socialMetadata } from "@/lib/metadata";
import { posts, unsplash } from "@/lib/blog";
import { getWallcoveringOffer } from "@/lib/wallcovering-offers";

export function generateStaticParams() {
  return moneyPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getMoneyPage(slug);
  if (!p) return {};
  const description = conciseDescription(p.description);
  const social = socialMetadata(p.title, description, `/painting/${p.slug}`);
  const photo = p.photo;
  return {
    title: { absolute: p.title },
    description,
    alternates: { canonical: `/painting/${p.slug}` },
    ...social,
    ...(photo && {
      openGraph: { ...social.openGraph, images: [{ url: unsplash(photo.id, 1200), alt: photo.alt }] },
      twitter: { ...social.twitter, images: [unsplash(photo.id, 1200)] },
    }),
  };
}

export default async function MoneyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getMoneyPage(slug);
  if (!p) notFound();

  const trail = [
    { name: "Home", path: "/" },
    { name: "NYC Painting", path: "/painting" },
    { name: p.keyword, path: `/painting/${p.slug}` },
  ];
  const relatedServices = services.filter((s) => p.relatedServices.includes(s.slug));
  const relatedAreas = areas.filter((a) => p.relatedAreas.includes(a.slug));
  const relatedPages = [...new Set([...(p.relatedPages ?? []), ...moneyPages.filter((page) => page.relatedPages?.includes(p.slug)).map((page) => page.slug)])]
    .map((rp) => getMoneyPage(rp))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const planningLinks = [...new Map([
    ...(p.planningLinks ?? []),
    ...posts.filter((post) => post.relatedPages?.includes(p.slug))
      .map((post) => ({ label: post.title, href: `/blog/${post.slug}` })),
  ].map((link) => [link.href, link])).values()];
  const primaryService = services.find((service) => service.slug === p.relatedServices[0]);
  const wallcovering = getWallcoveringOffer(p.intakeService ?? "");
  const hasPriceRanges = p.cost.rows.some((row) => /\$/.test(row.range));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: p.keyword,
            description: p.description,
            serviceType: p.keyword,
            provider: { "@id": `${site.url}/#business` },
            areaServed: { "@type": "City", name: "New York" },
            url: `${site.url}/painting/${p.slug}`,
          },
          faqSchema(p.faqs),
          breadcrumbs(trail),
        ]}
      />
      <PageHero eyebrow={wallcovering ? "Commercial wall finishes" : "NYC painting"} title={p.h1} subtitle={p.lede} crumbs={trail} />

      <nav aria-label="Project sections" className="container-x flex flex-wrap gap-3 pt-6">
        <Link href={"/contact?project=" + p.slug} className="btn btn-primary">Request this project estimate</Link>
        <a href="#project-scope" className="btn btn-ghost">What to include</a>
        <a href="#project-cost" className="btn btn-ghost">Planning costs</a>
      </nav>
      {p.photo && (
        <figure className="container-x mt-10">
          <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[5/2]">
            <Image src={unsplash(p.photo.id, 1400)} alt={p.photo.alt} fill sizes="(max-width: 768px) 100vw, 1280px" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-xs text-[var(--color-muted)]">
            {p.photo.id.startsWith("/projects/") ? "Wall restoration detail from our Tribeca showroom project." : "Illustrative interior or finish."}
          </figcaption>
        </figure>
      )}
      <section className="container-x py-16 lg:py-24 grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16 items-start">
        <article className="min-w-0">
          {/* Intro */}
          <div className="space-y-4 text-lg text-[var(--color-muted)] leading-relaxed">
            {p.intro.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>

          {/* Scope */}
          <div id="project-scope" className="mt-12 scroll-mt-32">
            <h2 className="font-display text-3xl">{p.scope.heading}</h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4">
              {p.scope.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="inline-flex text-[var(--color-ink)]" aria-hidden="true"><Icon.check className="w-4 h-4" /></span>
                  <span className="text-[var(--color-ink)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {p.slug === "apartment-painting-nyc" && <ApartmentScopePlanner />}

          {/* Content sections */}
          {p.sections.map((sec) => (
            <div key={sec.h2} className="mt-12">
              <h2 className="font-display text-3xl">{sec.h2}</h2>
              <p className="mt-4 text-[var(--color-muted)] leading-relaxed text-lg">
                {sec.body}
              </p>
              {sec.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Icon.check className="w-5 h-5 text-[var(--color-green-600)] mt-0.5 shrink-0" />
                      <span className="text-[var(--color-ink)]">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Cost table */}
          <div id="project-cost" className="mt-12 scroll-mt-32">
            <h2 className="font-display text-3xl">
              {wallcovering ? "What affects the estimate" : p.keyword.charAt(0).toUpperCase() + p.keyword.slice(1) + " cost"}
            </h2>
            <p className="mt-4 text-[var(--color-muted)] leading-relaxed text-lg">
              {p.cost.intro}
            </p>
            <div className="mt-6 overflow-hidden rounded-none border border-[var(--color-line)] bg-white">
              <table className="w-full text-left">
                <thead className="bg-[var(--color-cream-200)]/60 text-sm">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Project</th>
                    <th scope="col" className="px-5 py-3 font-semibold">{hasPriceRanges ? "Planning allowance" : "Pricing basis"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-line)]">
                  {p.cost.rows.map((row) => (
                    <tr key={row.item}>
                      <th scope="row" className="px-5 py-3.5 font-medium">{row.item}</th>
                      <td className="px-5 py-3.5 text-[var(--color-ink)] break-words">
                        {row.range}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-[var(--color-muted)]">{p.cost.note}</p>
          </div>

          {/* FAQs */}
          <div className="mt-12">
            <h2 className="font-display text-3xl mb-6">Frequently asked questions</h2>
            <Faq items={p.faqs} />
          </div>

          {planningLinks.length > 0 && (
            <section className="mt-10 rounded-none border border-[var(--color-line)] bg-white p-6">
              <h2 className="font-display text-2xl">Guides for this project</h2>
              <ul className="mt-4 space-y-3">
                {planningLinks.map((link) => (
                  <li key={link.href}><Link href={link.href} className="font-semibold text-[var(--color-green-600)] underline">{link.label}</Link></li>
                ))}
              </ul>
            </section>
          )}

          {p.references && p.references.length > 0 && (
            <div className="mt-10 rounded-none border border-[var(--color-line)] bg-white p-6">
              <h2 className="font-display text-2xl">Project references</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                Review the relevant product and agency guidance when planning your project.
              </p>
              <ul className="mt-4 space-y-2">
                {p.references.map((reference) => (
                  <li key={reference.href}>
                    <a
                      href={reference.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-start gap-2 text-sm font-semibold text-[var(--color-green-600)] hover:underline"
                    >
                      <Icon.arrow className="mt-0.5 h-4 w-4 shrink-0" />
                      {reference.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Internal links */}
          {(relatedServices.length > 0 || relatedAreas.length > 0) && (
            <div className="mt-12 rounded-none bg-[var(--color-cream-200)]/50 border border-[var(--color-line)] p-7">
              <h2 className="font-display text-2xl">Related painting services & areas</h2>
              <div className="mt-5 grid sm:grid-cols-2 gap-6">
                {relatedServices.length > 0 && (
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-[var(--color-muted)] mb-2">
                      Services
                    </h3>
                    <ul className="space-y-1.5">
                      {relatedServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="inline-flex items-center gap-1.5 text-[var(--color-ink)] hover:text-[var(--color-green-600)] font-medium"
                          >
                            <Icon.arrow className="w-4 h-4 text-[var(--color-green-600)]" />
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {relatedAreas.length > 0 && (
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-[var(--color-muted)] mb-2">
                      Areas we serve
                    </h3>
                    <ul className="space-y-1.5">
                      {relatedAreas.map((a) => (
                        <li key={a.slug}>
                          <Link
                            href={`/areas/${a.slug}`}
                            className="inline-flex items-center gap-1.5 text-[var(--color-ink)] hover:text-[var(--color-green-600)] font-medium"
                          >
                            <Icon.pin className="w-4 h-4 text-[var(--color-green-600)]" />
                            Painters in {a.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </article>

        {/* Sticky sidebar */}
        <aside className="lg:sticky lg:top-28 space-y-6">
          <EstimateForm key={p.slug} compact defaultService={p.intakeService ?? primaryService?.name} defaultDetails={`Project: ${p.h1}`} />
          <div className="card p-6">
            <h3 className="font-semibold">Why choose NYC Painting Pros</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                "Project scope agreed in writing",
                "Building requirements reviewed",
                "Final walkthrough and care details",
                "Free, itemized estimates",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon.check className="w-4 h-4 text-[var(--color-green-600)]" />
                  {t}
                </li>
              ))}
            </ul>
            <Link href={`/contact?project=${p.slug}`} className="btn btn-dark w-full mt-5">
              Request this project estimate <Icon.arrow className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </section>

      {/* More popular pages */}
      {relatedPages.length > 0 && (
        <section className="bg-[var(--color-cream-200)]/50 border-y border-[var(--color-line)]">
          <div className="container-x py-16">
            <h2 className="font-display text-3xl">{wallcovering ? "Related wallcovering and graphics projects" : "Popular in NYC"}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPages.map((rp) => {
                const I = Icon[rp.icon];
                return (
                  <Link
                    key={rp.slug}
                    href={`/painting/${rp.slug}`}
                    className="card p-6 group transition-all"
                  >
                    <span className="inline-flex text-[var(--color-ink)]" aria-hidden="true"><I className="w-5 h-5" /></span>
                    <h3 className="font-display text-lg mt-4">{rp.h1}</h3>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-green-600)]">
                      Learn more <Icon.arrow className="w-4 h-4" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-16 lg:py-24">
        <h2 className="font-display text-3xl sm:text-4xl">Our promise on every job</h2>
        <div className="mt-10">
          <Guarantees limit={3} />
        </div>
      </section>

      <NeighborhoodCoverage project={p.slug} />
      {(["tribeca-loft-painting","drywall-repair-nyc","luxury-retail-showroom-painting-nyc","full-gloss-wall-painting-nyc","retail-fitting-room-painting-nyc","skim-coating-nyc","retail-wall-repair-after-fixture-removal-nyc","corrective-repainting-for-visible-wall-patches-nyc"].includes(slug)) && <ProjectFeature showroom={slug === "luxury-retail-showroom-painting-nyc"} repair={/drywall|skim-coating|patches|fixture-removal/.test(slug)} />}
      <CTASection title={wallcovering ? "Get a quote for your project" : `Get a free estimate for ${p.keyword.toLowerCase()}`} href={`/contact?project=${p.slug}`} />
      <div className="h-20" />
    </>
  );
}
