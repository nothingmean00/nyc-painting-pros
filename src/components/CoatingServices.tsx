import Link from "next/link";
import { coatingGroups, coatingOffers } from "@/lib/coating-offers";
import { Icon } from "./Icons";

export function CoatingServices() {
  return <section id="coatings" className="container-x section-pad scroll-mt-32" aria-labelledby="coatings-heading">
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div><span className="eyebrow">Beyond the standard repaint</span><h2 id="coatings-heading" className="section-title mt-4">Commercial coatings.<br />Surface-specific work.</h2></div>
      <div className="self-end"><p className="text-lg leading-relaxed text-[var(--color-muted)]">Floors, facilities, metal and exterior surfaces. Explore the work you need, including specification-led specialist finishes.</p><p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">Scope, coating system and the proposed contractor are reviewed before quoting. These are painting and coating inquiries; structural repairs, remediation and general renovation work have separate responsibilities.</p></div>
    </div>
    <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-3">
      {coatingGroups.map(group => <div key={group}><h3 className="border-b border-[var(--color-line)] pb-4 text-sm font-bold uppercase tracking-wider">{group}</h3><div>{coatingOffers.filter(offer => offer.group === group).map(offer => <Link className="group block border-b border-[var(--color-line)] py-6" key={offer.slug} href={`/painting/${offer.projectSlug}`}><div className="flex items-start justify-between gap-4"><h4 className="font-display text-2xl">{offer.name}</h4><Icon.arrow className="mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-1" /></div><p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{offer.summary}</p></Link>)}</div></div>)}
    </div>
  </section>;
}
