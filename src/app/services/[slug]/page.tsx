import { ProjectFeature } from "@/components/ProjectFeature";
import { moneyPages } from "@/lib/money-pages";
import { conciseDescription, socialMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icons";
import { CTASection } from "@/components/CTASection";
import { Faq } from "@/components/Faq";
import { EstimateForm } from "@/components/EstimateForm";
import { Guarantees } from "@/components/Trust";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, breadcrumbs } from "@/lib/schema";
import { site, services, areas } from "@/lib/site";
import { wallcoveringOffers } from "@/lib/wallcovering-offers";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const title = `${s.name} NYC`;
  const description = conciseDescription(`${s.short} Request a detailed estimate for work anywhere in New York City's five boroughs.`);
  return {
    title,
    description,
    alternates: { canonical: `/services/${s.slug}` },
    ...socialMetadata(`${title} | ${site.name}`, description, `/services/${s.slug}`),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug);
  const projects = moneyPages.filter((page) => page.relatedServices[0] === s.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s),
          faqSchema(s.faqs),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Our services"
        title={s.hero}
        subtitle={s.intro}
        action={s.slug === "drywall-plaster-repair" ? { href: "#estimate", label: "Get a wall repair estimate" } : undefined}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: s.name, path: `/services/${s.slug}` },
        ]}
      />

      {s.slug === "commercial-painting" && (
        <nav aria-label="Commercial wall finishes" className="container-x flex flex-wrap gap-3 pt-6">
          <Link href={`/painting/${wallcoveringOffers.covering.projectSlug}`} className="btn btn-ghost">Commercial wallcovering</Link>
          <Link href={`/painting/${wallcoveringOffers.graphics.projectSlug}`} className="btn btn-ghost">Vinyl wall graphics</Link>
        </nav>
      )}

      <section className="container-x py-16 lg:py-24 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-start">
        <div>
          <h2 className="font-display text-3xl">What&apos;s included</h2>
          <ul className="mt-6 grid sm:grid-cols-2 gap-4">
            {s.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="inline-flex text-[var(--color-ink)]" aria-hidden="true"><Icon.check className="w-4 h-4" /></span>
                <span className="text-[var(--color-ink)]">{b}</span>
              </li>
            ))}
          </ul>

          {s.slug === "drywall-plaster-repair" && (
            <section className="mt-10 border border-[var(--color-line)] bg-white p-6">
              <h3 className="font-display text-2xl">Compare a patch with a full-wall repaint</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-muted)]">
                Picture two openings left by an electrician. A patch-only estimate covers the damaged spots. A patch-and-paint estimate can also include repainting from corner to corner so the finish reads evenly in the room’s light. Send the opening sizes and photos, and tell us whether the electrician has released them for closure.
              </p>
              <Link href="/blog/painting-after-rewiring-wall-repair-handoff" className="mt-4 inline-block font-semibold text-[var(--color-green-600)] underline">
                Read the checklist for wall repairs after electrical work
              </Link>
            </section>
          )}

          <div className="editorial-note mt-12">
            <h3 className="font-display text-2xl">
              How we plan {s.name.toLowerCase()}
            </h3>
            <p className="mt-3 text-[var(--color-muted)] leading-relaxed">
              The written scope identifies surface preparation, materials,
              access, protection, finish expectations, and closeout so the crew
              and client are working from the same plan.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              {["Written scope", "Surface-specific prep", "Clear scheduling", "Final walkthrough"].map(
                (t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 rounded-none border border-[var(--color-line)] px-3 py-1.5">
                    <Icon.check className="w-3.5 h-3.5 text-[var(--color-green-600)]" /> {t}
                  </span>
                )
              )}
            </div>
          </div>

          {s.faqs.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-3xl mb-6">
                {s.name} FAQs
              </h2>
              <Faq items={s.faqs} />
            </div>
          )}
        </div>

        <div id="estimate" className="scroll-mt-28 lg:sticky lg:top-28 space-y-6">
          <EstimateForm key={s.slug} compact defaultService={s.name} />
          <div className="card p-6">
            <h3 className="font-semibold">Available across NYC</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {areas.map((a) => (
                <Link
                  key={a.slug}
                  href={`/areas/${a.slug}`}
                  className="text-sm rounded-none border border-[var(--color-line)] px-3 py-1.5 hover:border-[var(--color-green)] hover:text-[var(--color-green-600)] transition-colors"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {projects.length > 0 && <section className="container-x pb-16">
        <h2 className="font-display text-3xl">Find the right {s.name.toLowerCase()} scope</h2>
        <p className="mt-3 text-[var(--color-muted)]">Compare specific project surfaces, preparation and pricing factors before requesting an estimate.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => <Link key={project.slug} href={"/painting/" + project.slug} className="card p-5 hover:border-[var(--color-green)]">
            <h3 className="font-display text-xl">{project.h1}</h3><p className="mt-3 text-sm text-[var(--color-muted)]">{project.lede}</p>
          </Link>)}
        </div>
      </section>}
      {/* other services */}
      <section className="bg-[var(--color-cream-200)]/50 border-y border-[var(--color-line)]">
        <div className="container-x py-16">
          <h2 className="font-display text-3xl">Explore more services</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => {
              const I = Icon[o.icon];
              return (
                <Link key={o.slug} href={`/services/${o.slug}`} className="card p-6 group transition-all">
                  <span className="inline-flex text-[var(--color-ink)]" aria-hidden="true"><I className="w-5 h-5" /></span>
                  <h3 className="font-display text-lg mt-4">{o.name}</h3>
                  <p className="mt-1.5 text-sm text-[var(--color-muted)]">{o.short}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <h2 className="font-display text-3xl sm:text-4xl">Our promise on every job</h2>
        <div className="mt-10">
          <Guarantees limit={3} />
        </div>
      </section>

      {(["commercial-painting","drywall-plaster-repair","interior-painting"].includes(slug)) && <ProjectFeature repair={slug.includes("drywall") || slug.includes("sconce")} />}
      <CTASection title={`Need ${s.name.toLowerCase()} in NYC?`} href={`/contact?service=${s.slug}`} />
      <div className="h-20" />
    </>
  );
}
