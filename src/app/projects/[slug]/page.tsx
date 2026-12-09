import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { getPost } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { Comparison, Film, Quote } from "@/components/ProjectMedia";
const crewClips = [
  {
    file: "sconce-opening",
    title: "Beside the sconce",
    seconds: 5.5,
    caption:
      "A crew member works along the opening beside the right-hand light.",
  },
  {
    file: "inside-wall",
    title: "Inside the wall",
    seconds: 8.05,
    caption:
      "Two crew members work together at the exposed section behind the mirror.",
  },
  {
    file: "skim-passes",
    title: "Smoothing the patch",
    seconds: 4.43,
    caption:
      "Watch the broad blade spread compound over the cut edges and smooth the transition into the wall.",
  },
];
const mediaRoot = "/projects/tribeca/";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await findProject(props),
    url = "/projects/" + p.slug,
    images = [p.hero.id];
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images,
    },
  };
}
export default async function Project(props: Props) {
  const p = await findProject(props),
    path = "/projects/" + p.slug;
  const video = {
    "@type": "VideoObject",
    name: p.title,
    description: p.description,
    thumbnailUrl: site.url + p.hero.id,
    contentUrl: site.url + p.film,
    uploadDate: "2026-12-09",
    duration: "PT51S",
  };
  return (
    <article className="container-x pb-20">
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: p.name, path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          mainEntityOfPage: site.url + path,
          author: { "@type": "Organization", name: site.name, url: site.url },
          datePublished: "2026-12-09",
          image: p.photos.map((a) => ({
            "@type": "ImageObject",
            contentUrl: site.url + a.id,
            caption: a.alt,
          })),
          video: [
            video,
            ...crewClips.map((clip) => ({
              ...video,
              name: clip.title + " | Frank Darling Tribeca",
              description: clip.caption,
              thumbnailUrl: site.url + mediaRoot + clip.file + ".webp",
              contentUrl: site.url + mediaRoot + clip.file + ".mp4",
              duration: "PT" + clip.seconds + "S",
            })),
          ],
        }}
      />
      <nav className="py-6 text-sm">
        <Link className="underline" href="/projects">
          Completed projects
        </Link>{" "}
        / Tribeca
      </nav>
      <div className="grid lg:grid-cols-[.9fr_1.1fr] bg-ink text-cream">
        <div className="p-7 lg:p-12 self-center">
          <p className="uppercase tracking-[.18em] text-xs">
            Commercial interiors · Manhattan
          </p>
          <h1 className="font-display text-4xl lg:text-6xl mt-5 mb-6">
            {p.name}
          </h1>
          <p className="text-lg leading-8">
            Two sconces cast light across a deep red wall. Restoring the finish
            meant opening the wall behind the mirror, repairing the plaster and
            finding the right red.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-7 underline underline-offset-4">
            <a href="#crew">Watch the crew at work ↓</a>
            <a href="#stages">Compare the four stages ↓</a>
          </div>
        </div>
        <Image
          src={p.hero.id}
          alt={p.hero.alt}
          width={1600}
          height={1067}
          preload
          sizes="(min-width:1024px) 55vw,100vw"
          className="w-full h-full object-cover"
        />
      </div>
      <dl className="grid sm:grid-cols-3 gap-6 py-8 border-b">
        {[
          ["Project location", p.location],
          ["Completed", "December 8, 2026"],
          ["Wall finish", p.finish],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs uppercase tracking-widest mb-2">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <section
        id="crew"
        aria-labelledby="crew-heading"
        className="scroll-mt-36 my-12"
      >
        <p className="uppercase tracking-[.18em] text-xs mb-3">
          On site · 50 Hudson Street
        </p>
        <h2 id="crew-heading" className="font-display text-4xl mb-6">
          The crew at work
        </h2>
        <div className="grid md:grid-cols-3 gap-7">
          {crewClips.map((clip, i) => (
            <figure key={clip.file}>
              <video
                className="w-full aspect-video bg-ink"
                controls
                playsInline
                muted
                preload="none"
                aria-label={clip.title}
                aria-describedby={"clip-" + i}
                src={mediaRoot + clip.file + ".mp4"}
                poster={mediaRoot + clip.file + ".webp"}
              />
              <figcaption className="pt-4">
                <h3 className="font-display text-2xl">{clip.title}</h3>
                <p className="mt-2 leading-6 text-muted" id={"clip-" + i}>
                  {clip.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div
        className="grid lg:grid-cols-[1.25fr_1fr] gap-9 my-16 scroll-mt-32"
        id="stages"
      >
        <Comparison />
        <div className="space-y-5 leading-7">
          <h2 className="font-display text-4xl">Behind the mirror</h2>
          <p>
            The November 17 inquiry described channels cut for two hardwired
            sconces and a single wall to repaint. After estimating and
            coordination on November 26–30, work began on December 1. On site,
            the crew found loose drywall and damaged plaster extending behind
            the mirror. The opening needed additional support before the surface
            could be finished.
          </p>
          <p>
            Over the following week we added wood studs behind the affected
            sections, repaired the drywall and plaster, then filled, smoothed
            and sanded the transitions. The sconces made even small changes in
            the surface easy to see.
          </p>
          <p>
            Our scope covered the wall and finish. Electrical work is separate.
          </p>
          <Quote repair />
        </div>
      </div>
      <div className="bg-white grid md:grid-cols-2">
        <Image
          src={p.photos[18].id}
          alt={p.photos[18].alt}
          width={1080}
          height={720}
          className="w-full h-full object-cover"
        />
        <div className="p-7 lg:p-12 space-y-5 leading-7">
          <h2 className="font-display text-4xl">Two reds, one match</h2>
          <p>
            The first paint reference was Farrow &amp; Ball Etruscan Red No. 56.
            After the initial purchase, the team identified the existing color
            as Terre d’Egypte No. 247 and sourced it in Full Gloss.
          </p>
          <p>
            On December 8 we finished painting and photographed the repaired
            wall. Look at the reflection beside the mirror, where the light
            travels across the former cut lines.
          </p>
          <Link className="underline" href="/blog/terre-egypte-etruscan-red">
            How to check a paint match →
          </Link>
        </div>
      </div>
      <section className="my-16">
        <h2 className="font-display text-4xl mb-6">
          51 seconds on Hudson Street
        </h2>
        <Film />
        <p className="mt-3 text-sm">
          Silent film with captions. The crew opens the damaged section, fills
          the cut edges and smooths the patches. The final view shows the mirror
          flanked by two lit sconces.
        </p>
      </section>
      <section>
        <h2 className="font-display text-4xl mb-6">From the job site</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[7, 3, 9, 10, 12, 19].map((i) => (
            <figure key={i}>
              <a href={p.photos[i].id}>
                <Image
                  src={p.photos[i].id}
                  alt={p.photos[i].alt}
                  width={800}
                  height={533}
                  sizes="(min-width:1024px) 33vw,100vw"
                />
              </a>
              <figcaption className="mt-2 text-sm">
                {p.photos[i].alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="grid md:grid-cols-2 gap-10 my-16 leading-7">
        <section className="space-y-4">
          <h2 className="font-display text-3xl">Planning a similar repair?</h2>
          <h3 className="font-bold">Will a small patch be enough?</h3>
          <p>
            That depends on the support behind the cut and the sheen around it.
            Price the localized repair and a full wall repaint separately so you
            can compare the finish boundaries.
          </p>
          <h3 className="font-bold">How many visits should I allow?</h3>
          <p>
            We originally anticipated one or two visits. Here, concealed damage
            and sourcing the correct paint extended the schedule. Arrange a
            checkpoint after the wall is exposed.
          </p>
          <p>
            The{" "}
            <a
              className="underline"
              href="https://frankdarling.com/our-showrooms/nyc_tribeca/"
            >
              Frank Darling showroom
            </a>{" "}
            is on the second floor at{" "}
            <a
              className="underline"
              href="https://www.google.com/maps/search/?api=1&query=50+Hudson+Street+New+York+NY+10013"
            >
              50 Hudson Street in Tribeca ↗
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl mb-5">Field guides</h2>
          <Link
            href="/showroom-repair-guide#wall-brief"
            className="btn-primary mb-5"
          >
            Build a wall repair brief →
          </Link>
          {p.guides.map((s) => (
            <Link
              key={s}
              className="block border-t py-3 underline"
              href={"/blog/" + s}
            >
              {getPost(s)?.title} →
            </Link>
          ))}
        </section>
      </div>
      <section className="p-8 bg-cream-200 space-y-5">
        <h2 className="font-display text-4xl">Planning a showroom repaint?</h2>
        <p>
          Send a full wall photo, a close-up of the damage and your available
          work hours.
        </p>
        <Quote />
        <div className="flex gap-5 flex-wrap underline">
          <Link href="/painting/luxury-retail-showroom-painting-nyc">
            Retail painting
          </Link>
          <Link href="/services/drywall-plaster-repair">
            Drywall and plaster
          </Link>
          <Link href="/painting/tribeca-loft-painting">Tribeca painting</Link>
          <Link href="/painting/full-gloss-wall-painting-nyc">
            Full Gloss walls
          </Link>
        </div>
      </section>
    </article>
  );
}
