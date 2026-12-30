import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { getPost } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { Comparison, Film, ProjectGallery, Quote } from "@/components/ProjectMedia";
import {
  crewClips,
  crewVideos,
  mainFilm,
  mediaRoot,
  videoSchema,
  watchPath,
} from "@/lib/project-video";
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
    images = [{ url: p.hero.id, alt: p.hero.alt }];
  return {
    title: {
      absolute: "Tribeca Showroom Wall Repair & Painting | NYC Painting Pros",
    },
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
          image: [
            p.hero,
            ...p.photos.filter((photo) => photo.id !== p.hero.id),
          ].map((a) => ({
            "@type": "ImageObject",
            contentUrl: site.url + a.id,
            caption: a.alt,
          })),
          video: [mainFilm, ...crewVideos].map(videoSchema),
          publisher: { "@id": site.url + "/#business" },
          contentLocation: {
            "@type": "Place",
            name: p.name,
            address: p.location,
          },
          about: p.services.map((slug) => ({
            "@id": site.url + "/services/" + slug + "#service",
          })),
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
            Under two sconces, even a small ridge can cast a shadow. At
            Frank Darling’s Tribeca showroom, we rebuilt the wall behind the
            mirror and matched its deep red Full Gloss finish.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-7 underline underline-offset-4">
            <a href="#film">▶ Watch the 24-second film</a>
            <a href="#stages">See the four stages ↓</a>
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
      <section id="film" aria-labelledby="film-title" className="my-14 scroll-mt-36">
        <div className="flex flex-wrap gap-4 items-end justify-between mb-6">
          <div>
            <p className="text-xs tracking-[.18em] uppercase mb-3">Project film · 00:24 · Silent with captions</p>
            <h2 id="film-title" className="font-display text-4xl sm:text-5xl">What the light reveals</h2>
          </div>
          <Link href={watchPath} className="underline underline-offset-4">Film and scene notes →</Link>
        </div>
        <Film />
      </section>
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
            The brief was to close the channels cut for two hardwired
            sconces and repaint one wall. Behind the mirror, loose drywall
            and damaged plaster extended past the cuts. The edges needed
            support before we could patch them.
          </p>
          <p>
            We added wood studs, repaired the drywall and plaster, then
            spread compound beyond the openings. Compare the cut lines with
            the much wider patches. That extra width gave us room to sand a
            gradual transition into the surrounding wall.
          </p>
          <p>
            Our scope covered the wall and finish. Electrical work is separate.
          </p>
          <Quote repair />
        </div>
      </div>
      <section className="bg-white p-6 md:p-10">
        <h2 className="font-display text-4xl">Two reds, one match</h2>
        <p className="mt-4 max-w-3xl leading-7">
          The first paint order was for Farrow &amp; Ball Etruscan Red No. 56.
          Before painting, the team identified the existing finish as
          Terre d’Egypte No. 247 and sourced it in Full Gloss.
        </p>
        <div className="grid gap-6 md:grid-cols-2 my-7">
          {([ [27, "First reference", "Etruscan Red No. 56"],
              [20, "Final finish", "Terre d’Egypte No. 247"] ] as const).map(([id, label, color]) => (
            <figure key={id}>
              <Image src={p.photos[id].id} alt={p.photos[id].alt}
                width={1800} height={1200} sizes="(min-width:768px) 45vw,100vw"
                className="w-full" />
              <figcaption className="mt-4">
                <span className="block uppercase tracking-widest text-xs text-muted">{label}</span>
                <span className="font-display text-2xl">{color}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link className="underline underline-offset-4" href="/blog/terre-egypte-etruscan-red">
          How to check a paint match →
        </Link>
      </section>
      <section className="mt-16">
        <p className="uppercase text-xs tracking-[.18em] mb-3">Six photographs · Select to enlarge</p>
        <h2 className="font-display text-4xl mb-6">From the job site</h2>
        <ProjectGallery />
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
