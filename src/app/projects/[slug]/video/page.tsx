import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Film, Quote } from "@/components/ProjectMedia";
import { site } from "@/lib/site";
import { tribeca, projectPath } from "@/lib/projects";
import { mainFilm, videoSchema, watchPath } from "@/lib/project-video";
import { breadcrumbs } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: tribeca.slug }];
}
const title = mainFilm.title,
  description = mainFilm.caption,
  images = [{ url: mainFilm.poster, alt: tribeca.hero.alt }];
export const metadata = {
  title,
  description,
  alternates: { canonical: watchPath },
  openGraph: {
    type: "video.other",
    title,
    description,
    images,
    url: watchPath,
    videos: [
      {
        url: site.url + mainFilm.src,
        type: "video/mp4",
        width: 1920,
        height: 1080,
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images },
};
export default async function Watch({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if ((await params).slug !== tribeca.slug) notFound();
  return (
    <article className="container-x max-w-5xl py-8 lg:py-12">
      <JsonLd data={videoSchema(mainFilm)} />
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: tribeca.name, path: projectPath },
          { name: "Restoration video", path: watchPath },
        ])}
      />
      <Link href={projectPath} className="underline">
        Frank Darling · 50 Hudson Street, Tribeca
      </Link>
      <h1 className="font-display text-3xl sm:text-5xl my-5">
        Showroom wall repair in {mainFilm.seconds} seconds
      </h1>
      <Film />
      <p className="mt-3 text-sm">
        Silent video with on-screen captions · Manhattan, December 2026
      </p>
      <div className="mt-9 max-w-3xl space-y-5 leading-7">
        <h2 className="font-display text-3xl">What to look for</h2>
        <p>
          Start with the red wall between the two sconces. When the mirror comes
          down, the rectangular cuts reveal loose drywall and a section that
          needs more support. The crew adds wood studs and repairs the plaster.
        </p>
        <p>
          Look at the width of the white patches. The compound extends past the
          cut edges to ease the transition into the surrounding wall. In the
          last frames, follow the reflection from each light across the finished
          Terre d’Egypte No. 247 in Full Gloss.
        </p>
        <div className="flex flex-wrap gap-5 underline underline-offset-4">
          <Link href={projectPath + "#crew"}>Watch the crew close up</Link>
          <Link href="/blog/full-gloss-wall-preparation">
            Preparing a wall for gloss
          </Link>
          <Link href="/painting/skim-coating-nyc">NYC skim coating</Link>
        </div>
        <Quote repair />
      </div>
    </article>
  );
}
