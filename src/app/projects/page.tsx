import { ProjectFeature } from "@/components/ProjectFeature";
import { projects } from "@/lib/projects";
export const metadata = {
  title: "Completed NYC Painting Projects",
  description:
    "Browse completed New York City painting and plaster repairs with original site photography and finish details.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Completed NYC painting projects",
    url: "/projects",
    images: [projects[0].hero.id],
  },
};
export default function Portfolio() {
  return (
    <>
      <div className="container-x pt-16">
        <h1 className="font-display text-5xl">Completed projects</h1>
        <p className="mt-4">
          From the first opening in the wall to the final walkthrough.
        </p>
      </div>
      {projects.map((p) => (
        <ProjectFeature key={p.slug} project={p} />
      ))}
    </>
  );
}
