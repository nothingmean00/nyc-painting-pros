import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PhotoCredit } from "@/components/PhotoCredit";
import { unsplash } from "@/lib/blog";
import { wallcoveringOffers } from "@/lib/wallcovering-offers";
import { wallcoveringPhotos } from "@/lib/wallcovering-photos";

export function CommercialWallcovering() {
  const photo = wallcoveringPhotos.covering;
  return (
    <section id="commercial-wallcovering" aria-labelledby="wallcovering-heading" className="scroll-mt-32 border-y border-[var(--color-line)] bg-white">
      <div className="container-x section-pad grid items-start gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
        <div>
          <h2 id="wallcovering-heading" className="section-title">Commercial wallcovering &amp; vinyl graphics</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]">
            Changing wall finishes in an office, shop, hotel or school? We can scope the wall repairs and prep for your installer or review the full job, from removal to installation.
          </p>
          <figure className="mt-7">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image unoptimized src={unsplash(photo.id, 950)} alt={photo.alt} fill sizes="(max-width: 1023px) 95vw, 44vw" className="object-cover" />
            </div>
            <figcaption><PhotoCredit photo={photo} /></figcaption>
          </figure>
        </div>
        <ul className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {Object.values(wallcoveringOffers).map((offer) => (
            <li key={offer.slug}>
              <Link href={`/painting/${offer.projectSlug}`} className="group block py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-green-600)] sm:py-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl group-hover:text-[var(--color-green-600)]">{offer.name}</h3>
                  <Icon.arrow aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-2 leading-relaxed text-[var(--color-muted)]">{offer.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
