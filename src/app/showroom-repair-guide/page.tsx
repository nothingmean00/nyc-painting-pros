import { breadcrumbs } from "@/lib/schema";
import Link from "next/link";
import Image from "next/image";
import { tribecaPosts } from "@/lib/tribeca-content";
import { projectPath, photos } from "@/lib/projects";
import { WallBrief } from "@/components/WallBrief";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
const title = "Showroom Wall Repair Guide & Estimate Planner";
const description =
  "Plan a retail repaint with original Tribeca job photos, nine guides, a printable project sheet and an interactive wall repair brief.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/showroom-repair-guide" },
  openGraph: {
    title,
    description,
    url: "/showroom-repair-guide",
    images: [photos[18].id],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [photos[18].id],
  },
};
const groups: [string, number[]][] = [
  ["Before asking for a price", [6, 5, 8]],
  ["While the wall is open", [0, 1, 7]],
  ["Before the room reopens", [2, 3, 4]],
];
export default function Guide() {
  return (
    <div className="container-x py-12">
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Painting guides", path: "/blog" },
          { name: "Showroom wall repair", path: "/showroom-repair-guide" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          itemListElement: groups
            .flatMap((g) => g[1])
            .map((i, j) => ({
              "@type": "ListItem",
              position: j + 1,
              name: tribecaPosts[i].title,
              url: site.url + "/blog/" + tribecaPosts[i].slug,
            })),
        }}
      />
      <Link href="/blog" className="underline">
        All painting guides
      </Link>
      <header className="grid lg:grid-cols-2 my-7 bg-ink text-cream">
        <div className="p-7 lg:p-12 self-center">
          <p className="uppercase text-xs tracking-widest">
            Field guide / Tribeca, Manhattan
          </p>
          <h1 className="font-display text-4xl lg:text-5xl my-5">
            Planning a showroom wall repair
          </h1>
          <p className="leading-7">
            A mirror, two sconces and a red wall at Frank Darling’s Tribeca
            showroom taught us how quickly a small patch can become a larger
            job. Start with the decision in front of you.
          </p>
          <a
            href="#wall-brief"
            className="mt-6 inline-block underline underline-offset-4"
          >
            Build your estimate brief ↓
          </a>
        </div>
        <Image
          src={photos[18].id}
          alt={photos[18].alt}
          width={1200}
          height={800}
          preload
          className="h-full object-cover w-full"
        />
      </header>
      <div className="flex flex-wrap gap-5 underline underline-offset-4">
        <Link href={projectPath}>See the complete repair</Link>
        <a href="/projects/tribeca/Tribeca-portfolio.pdf" download>
          Download the one-page case study (PDF)
        </a>
      </div>
      {groups.map(([label, ids], n) => (
        <section key={label} className="mt-12 border-t pt-7">
          <h2 className="font-display text-3xl mb-6">
            <span className="text-muted">0{n + 1} / </span>
            {label}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {ids.map((i) => {
              const p = tribecaPosts[i];
              return (
                <Link
                  key={p.slug}
                  href={"/blog/" + p.slug}
                  className="bg-white group"
                >
                  <Image
                    src={p.cover.id}
                    alt={p.cover.alt}
                    width={800}
                    height={533}
                    sizes="(min-width:768px) 32vw, 100vw"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-display text-2xl group-hover:underline">
                      {p.title} →
                    </h3>
                    <p className="mt-3 leading-6 text-muted">{p.excerpt}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      <div className="max-w-3xl mx-auto">
        <WallBrief source="showroom-repair-guide" />
      </div>
    </div>
  );
}
