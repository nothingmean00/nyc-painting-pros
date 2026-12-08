import { longTailPosts } from "./long-tail/index";
import { fieldNotes } from "./field-notes";
import { openingGuideDetails } from "./opening-guides";
import type { Post } from "../blog";
import type { MoneyPage } from "../money-pages";
import { blogImages } from "../blog-images";
import { drywall } from "./drywall";
import { plaster } from "./plaster";
import { seams } from "./seams";
import { ceilings } from "./ceilings";
import { trades } from "./trades";
import { finishes } from "./finishes";
import { occupied } from "./occupied";
import { portfolios } from "./portfolios";
import { commercial } from "./commercial";
import { handoffs } from "./handoffs";

export const repairClusters = [drywall, plaster, seams, ceilings, trades, finishes, occupied, portfolios, commercial, handoffs];
const references = {
  paint: { label: "Matching paint, sheen and application texture · Benjamin Moore", href: "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/painting-101/touch-up-paint" },
  plaster: { label: "Repairing historic flat plaster · National Park Service", href: "https://www.nps.gov/orgs/1739/upload/preservation-brief-21-flat-plaster.pdf" },
  assembly: { label: "Repair of fire-rated gypsum panel systems · Gypsum Association", href: "https://www.gypsum.org/wp-content/uploads/2011/11/225-08.pdf" },
  hpd: { label: "Safe work practices in NYC housing · NYC HPD", href: "https://www.nyc.gov/site/hpd/services-and-information/safe-work-practices.page" },
  moisture: { label: "Moisture and painting prerequisites · US EPA", href: "https://www.epa.gov/mold/what-are-basic-mold-cleanup-steps" },
};

// Add the actual publication date here as each wave passes editorial review.
// Wave zero releases only the three opening guides on the existing drywall hub.
const releaseDates: Record<number, string> = Object.fromEntries(
  Array.from({ length: 16 }, (_, wave) => [wave, wave === 0 ? "2026-12-02" : "2026-12-07"]),
);
const relatedExisting: Record<string, string[]> = {
  "torn-drywall-paper-repair-nyc": ["wall-repair-after-wallpaper-removal-nyc"],
  "plaster-window-return-repair-nyc": ["pre-war-apartment-painting-nyc"],
  "residential-ceiling-cutout-repair-nyc": ["commercial-ceiling-restoration-nyc"],
  "wall-repair-after-plumbing-access-nyc": ["large-drywall-opening-repair-nyc"],
  "restaurant-dining-room-wall-repair-nyc": ["restaurant-painting-nyc"],
  "wall-finishing-after-remediation-clearance-nyc": ["drywall-repair-nyc"],
};
const fullPreview = process.env.REPAIR_LIBRARY_PREVIEW === "1";
export const repairProjects: MoneyPage[] = [];
export const repairGuides: Post[] = [];

for (const cluster of repairClusters) {
  const release = releaseDates[cluster.wave];
  const projectsVisible = Boolean(release) || fullPreview;
  const cover = blogImages[cluster.photo];
  const sources = [references[cluster.ref]];
  if (cluster === drywall || cluster === seams || cluster === ceilings) {
    sources.push({ label: "Repairing damaged gypsum panels · CGC Sheetrock guide, p. 23",
      href: "https://www.usg.com/content/dam/USG/pdpmovedocuments/cgc-sheetrock-gypsum-panels-installation-guide-en-J371.pdf#page=23" });
  }
  if (cluster === handoffs) {
    sources.push({ label: "Mold assessment and remediation records · NYC DEP",
      href: "https://www.nyc.gov/site/dep/environment/mold-abatement.page" });
  }
  for (const project of projectsVisible ? cluster.projects : []) {
    const intakeService = project.intake === "water"
      ? "Water-damage surface restoration" : "Drywall & Plaster Repair";
    repairProjects.push({
      slug: project.slug, keyword: project.title.toLowerCase() + " NYC", icon: "patch",
      title: project.title + " in NYC | NYC Painting Pros", h1: project.title + " in NYC",
      description: project.summary, lede: project.summary, intro: [project.example],
      scope: { heading: "What to include in your estimate request", items: project.scope },
      sections: [project.section],
      cost: { intro: project.cost, rows: project.pricing,
        note: "Your written estimate will identify the included repair, paint boundary and items awaiting assessment." },
      faqs: [{ q: project.q, a: project.a }], intakeService, photo: cover,
      relatedServices: ["drywall-plaster-repair", "interior-painting"], relatedAreas: [],
      relatedPages: [cluster.parent, ...(relatedExisting[project.slug] ?? [])], references: sources, updated: release ?? releaseDates[0],
    });
  }
  for (const guide of cluster.guides) {
    const opening = Object.hasOwn(openingGuideDetails, guide.slug);
    const note = fieldNotes[guide.slug];
    if (!opening && !projectsVisible) continue;
    repairGuides.push({
      slug: guide.slug, title: guide.title, excerpt: guide.answer, intro: [guide.answer],
      category: "Prep & Repairs", cover, author: "NYC Painting Pros Team", readMinutes: opening ? 2 : 1,
      date: opening ? releaseDates[0] : release ?? releaseDates[0],
      blocks: [
        { h2: "What to check first", body: [guide.action] },
        ...(openingGuideDetails[guide.slug] ?? []),
        ...(note ? [{ h2: note.heading, body: [note.body] }] : []),
        { h2: "Example", body: [guide.example] },
        { h2: "Example project worksheet", body: [], table: { headings: ["Field", "Example entry"], rows: guide.fields.map((field, i) => [field, guide.sample[i]]) } },
      ],
      relatedPages: opening ? [cluster.parent, ...(projectsVisible ? [guide.project] : [])] : [guide.project],
      references: note && !sources.some(source => source.href === note.href) ? [...sources, { label: note.label, href: note.href }] : sources,
    });
  }
}

repairGuides.push(...longTailPosts(releaseDates, fullPreview));
