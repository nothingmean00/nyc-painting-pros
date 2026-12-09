import Link from "next/link";
import { mainFilm, watchPath } from "@/lib/project-video";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { ProjectFeature } from "@/components/ProjectFeature";
import { projects } from "@/lib/projects";
const description =
  "Browse completed New York City painting and plaster repairs with original site photography and finish details.";
export const metadata = {
  title: "Completed NYC Painting Projects",
  description,
  alternates: { canonical: "/projects" },
  twitter: {
    card: "summary_large_image",
    title: "Completed NYC painting projects",
    description,
    images: [projects[0].hero.id],
  },
  openGraph: {
    description,
    title: "Completed NYC painting projects",
    url: "/projects",
    images: [projects[0].hero.id],
  },
};
export default function Portfolio() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Completed projects", path: "/projects" },
        ])}
      />
      <div className="container-x pt-16">
        <h1 className="font-display text-5xl">Completed projects</h1>
        <p className="mt-4">
          From the first opening in the wall to the final walkthrough.
        </p>
        <Link
          className="mt-4 inline-block underline underline-offset-4"
          href={watchPath}
        >
          Watch the Tribeca showroom repair in {mainFilm.seconds} seconds →
        </Link>
      </div>
      {projects.map((p) => (
        <ProjectFeature key={p.slug} project={p} />
      ))}
    </>
  );
}
