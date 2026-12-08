import { withRouteSocial } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icons";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { services } from "@/lib/site";
import { CommercialWallcovering } from "@/components/CommercialWallcovering";
import { CoatingServices } from "@/components/CoatingServices";

export const metadata: Metadata = withRouteSocial({
  title: "Painting, Coatings & Wall Finish Services in NYC",
  description:
    "Explore NYC painting, wall finishes, epoxy floors, metal and masonry coatings, ceiling restoration and specialist coating inquiries. Review the scope before quoting.",
  alternates: { canonical: "/services" },
}, "/services");

export default function ServicesIndex() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="Our services"
        title="Painting, coatings and wall finishes for NYC"
        subtitle="Interior and exterior painting, wallpaper, cabinetry, repairs and commercial coating inquiries — planned around the surface, specification and building."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <section className="container-x py-16 lg:py-24">
        <div className="editorial-list">
          {services.map((s) => {
            const I = Icon[s.icon];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group block"
              >
                <div className="grid gap-4 md:grid-cols-[3rem_.9fr_1.1fr] md:gap-6">
                  <span className="inline-flex text-[var(--color-ink)]" aria-hidden="true"><I className="w-7 h-7" /></span>
                  <div className="md:col-span-2 grid gap-4 md:grid-cols-[.85fr_1.15fr]">
                    <h2 className="font-display text-2xl">{s.name}</h2>
                    <div><p className="text-[var(--color-muted)] leading-relaxed">
                      {s.intro}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-[var(--color-green-600)]">
                      Learn more{" "}
                      <Icon.arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span></div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <CommercialWallcovering />
      <CoatingServices />
      <CTASection />
      <div className="h-20" />
    </>
  );
}
