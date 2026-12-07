import type { Post } from "../../blog";
import { blogImages } from "../../blog-images";
import { patches } from "./patches";
import { historic } from "./historic";
import { leaks } from "./leaks";
import { surfaces } from "./surfaces";
import { handover } from "./handover";
import type { LongTailBrief } from "./types";

const sources: Record<LongTailBrief["source"], [string, string]> = {
  board: ["CGC Sheetrock installation and finishing guide, p. 23", "https://www.usg.com/content/dam/USG/pdpmovedocuments/cgc-sheetrock-gypsum-panels-installation-guide-en-J371.pdf#page=23"],
  drying: ["USG joint compound drying time chart", "https://www.usg.com/api/download-center/v1/assets/815058d1-60ec-5bf1-afe0-8f583d90bb39?country=us&download=true"],
  rated: ["Gypsum Association: repair of fire-rated panel systems", "https://www.gypsum.org/wp-content/uploads/2011/11/225-08.pdf"],
  paint: ["Benjamin Moore: matching paint and touching up a wall", "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/painting-101/touch-up-paint"],
  nps: ["National Park Service: repairing historic flat plaster", "https://www.nps.gov/orgs/1739/upload/preservation-brief-21-flat-plaster.pdf"],
  moisture: ["US EPA: moisture control and painting prerequisites", "https://www.epa.gov/mold/what-are-basic-mold-cleanup-steps"],
  burnish: ["Benjamin Moore: identifying paint burnishing", "https://www.benjaminmoore.com/en-us/contractors/job-solutions/troubleshooting/paint-burnishing"],
  levels: ["National Gypsum: gypsum board finish levels", "https://www.nationalgypsum.com/ngconnects/blog/building-knowledge/gypsum-board-finish-levels"],
  management: ["NYC HPD: tenants' rights and responsibilities", "https://www.nyc.gov/site/hpd/services-and-information/tenants-rights-and-responsibilities.page"],
  hours: ["NYC Department of Buildings: after-hours variances", "https://www.nyc.gov/site/buildings/property-or-business-owner/after-hour-variances-info.page"],
  sprinkler: ["NYC Department of Buildings: sprinkler head and cover requirements", "https://www.nyc.gov/site/buildings/industry/project-requirements-registrant-sprinkler-n-insp.page"],
};

export const longTailGroups = [
  { wave: 11, cover: "painting-after-rewiring-wall-repair-handoff", guides: patches },
  { wave: 12, cover: "plaster-cracks-before-painting", guides: historic },
  { wave: 13, cover: "water-stain-returns-after-painting", guides: leaks },
  { wave: 14, cover: "touch-up-or-repaint-whole-wall", guides: surfaces },
  { wave: 15, cover: "multi-unit-painting-scope-matrix", guides: handover },
];

export function longTailPosts(releaseDates: Record<number, string>, fullPreview: boolean): Post[] {
  return longTailGroups.flatMap(group => {
    const released = releaseDates[group.wave];
    if (!released && !fullPreview) return [];
    return group.guides.map((guide): Post => {
      const [label, href] = sources[guide.source];
      return {
        slug: guide.slug, title: guide.title, excerpt: guide.answer.split(/(?<=\.) /)[0],
        category: "Prep & Repairs", author: "NYC Painting Pros Team", date: released ?? releaseDates[0],
        readMinutes: 1, cover: blogImages[group.cover], intro: [guide.answer],
        blocks: [
          { h2: guide.heading, body: [guide.body] },
          { h2: "Which scope fits your project?", body: [], table: {
            headings: ["Condition", "What to request"], rows: guide.comparison,
          } },
        ],
        references: [{ label, href }], relatedPages: [guide.project],
      };
    });
  });
}
