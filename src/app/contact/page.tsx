import { withRouteSocial } from "@/lib/metadata";
import Link from "next/link";
import { getMoneyPage } from "@/lib/money-pages";
import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import { EstimateForm } from "@/components/EstimateForm";
import { CallLink } from "@/components/CallLink";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { site, services } from "@/lib/site";
import { validEstimateService } from "@/lib/estimate-services";
import { coatingOffers } from "@/lib/coating-offers";
import { wallcoveringOffers } from "@/lib/wallcovering-offers";

export const metadata: Metadata = withRouteSocial({
  title: "Contact & Free Estimate",
  description:
    "Request a free, no-obligation estimate for painting, wallpaper, wall finishes, repairs, or property turnovers in New York City.",
  alternates: { canonical: "/contact" },
}, "/contact");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string | string[]; projectBrief?: string | string[]; service?: string | string[] }>;
}) {
  const query = await searchParams;
  const rawBrief = query.projectBrief;
  const project = typeof query.project === "string" ? getMoneyPage(query.project) : undefined;
  const requestedService = typeof query.service === "string" ? query.service : "";
  const selectedService = services.find(service => service.slug === requestedService)?.name
    ?? Object.values(wallcoveringOffers).find((offer) => offer.slug === requestedService)?.name
    ?? coatingOffers.find(offer => offer.slug === requestedService)?.name
    ?? (project?.intakeService && validEstimateService(project.intakeService) ? project.intakeService : services.find(service => service.slug === project?.relatedServices[0])?.name ?? "");
  const projectBrief = (Array.isArray(rawBrief) ? rawBrief[0] : rawBrief)
    ?.replace(/[<>]/g, "")
    .slice(0, 1600) ?? (project ? `Project: ${project.h1}` : "");
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="container-x pb-8 pt-14 lg:pb-10 lg:pt-20">
        <div className="max-w-4xl">
          <span className="eyebrow">Project intake</span>
          {project && <p className="mt-4 text-sm">Your project: <Link href={`/painting/${project.slug}`} className="font-semibold underline">{project.h1}</Link></p>}
          <h1 className="section-title mt-4">Tell us what you&apos;re planning.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Share the space, scope, timing, and any building requirements. We&apos;ll
            review everything and confirm the most useful next step.
          </p>
        </div>
      </section>

      <section className="container-x grid items-start gap-8 pb-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 lg:pb-28">
        <div id="estimate" className="min-w-0">
          <p className="mb-4 text-sm"><Link className="underline" href="/projects/frank-darling-tribeca-showroom-painting">See a completed Tribeca wall repair</Link> before sharing your project photos.</p>
          <EstimateForm key={`${selectedService}:${projectBrief}`} defaultDetails={projectBrief} defaultService={selectedService} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-32">
          <div className="editorial-note">
            <span className="text-xs font-bold uppercase tracking-[.16em] text-[var(--color-green-600)]">
              What happens next
            </span>
            <ol className="mt-5 space-y-5">
              {[
                "We review your project details.",
                "We confirm whether photos or a walkthrough are needed.",
                "You receive a clear written scope and estimate.",
              ].map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  <span className="font-display text-lg text-[var(--color-green-600)]">0{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-2 text-[var(--color-green-600)]">
              <Icon.shield className="h-5 w-5" />
              <span className="font-semibold">Building projects</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Add COI language, access hours, freight-elevator rules, and required
              completion dates to the project description.
            </p>
          </div>

          <div className="px-2 py-3 text-sm text-[var(--color-muted)]">
            <p className="mb-3">
              Prefer a call?{" "}
              <CallLink placement="contact" className="inline-flex min-h-11 items-center font-semibold text-[var(--color-green-600)] hover:underline">
                {site.phone}
              </CallLink>
            </p>
            Prefer email?{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-[var(--color-green-600)] hover:underline">
              {site.email}
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
