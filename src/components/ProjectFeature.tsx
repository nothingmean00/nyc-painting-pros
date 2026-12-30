import Image from "next/image";
import Link from "next/link";
import { projects, tribeca } from "@/lib/projects";

export function ProjectFeature({
  project = tribeca,
  repair = false,
  showroom = false,
}: {
  project?: (typeof projects)[number];
  repair?: boolean;
  showroom?: boolean;
}) {
  const image = repair ? project.photos[25] : showroom ? project.photos[28] : project.hero;
  return (
    <aside className="container-x my-12">
      <Link
        href={"/projects/" + project.slug}
        className="grid md:grid-cols-2 bg-ink text-cream group"
      >
        <Image
          src={image.id}
          alt={image.alt}
          width={1200}
          height={800}
          sizes="(min-width:768px) 48vw, 100vw"
          className="w-full h-full object-cover aspect-[3/2]"
        />
        <div className="p-7 lg:p-12 self-center">
          <p className="text-xs tracking-[.18em] uppercase">
            Completed work · Manhattan
          </p>
          <h2 className="font-display text-3xl lg:text-4xl my-4">
            {project.name}
          </h2>
          <p className="leading-7">{project.description}</p>
          <span className="inline-block mt-6 underline underline-offset-4 group-hover:text-orange-200">
            See the repair and finished wall →
          </span>
        </div>
      </Link>
    </aside>
  );
}
