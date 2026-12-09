import { photos, tribeca, projectPath } from "./projects";
import { site } from "./site";

export const watchPath = projectPath + "/video";
export const mediaRoot = "/projects/tribeca/";
export const crewClips = [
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
export const mainFilm = {
  title: "Tribeca Showroom Wall Repair | Before and After",
  caption:
    "Watch NYC Painting Pros repair drywall and plaster at Frank Darling in Tribeca and restore the red wall in Farrow & Ball Full Gloss.",
  src: tribeca.film,
  poster: tribeca.hero.id,
  seconds: 51,
};
export const crewVideos = crewClips.map((c) => ({
  ...c,
  title: c.title + " | Tribeca showroom wall repair",
  src: mediaRoot + c.file + ".mp4",
  poster: mediaRoot + c.file + ".webp",
}));
type Film = typeof mainFilm;
function short(
  file: string,
  title: string,
  caption: string,
  i: number,
  seconds: number,
): Film {
  return {
    title,
    caption,
    seconds,
    poster: photos[i].id,
    src: mediaRoot + file + ".mp4",
  };
}
export const guideVideos: Record<string, Film> = {
  "sconce-installation-wall-repair": short(
    "Before-and-after",
    "Wall repair after sconce installation in Tribeca",
    "See the cut channels, patched drywall and finished red wall around two showroom sconces.",
    13,
    17.5,
  ),
  "mirror-wall-backing": short(
    "Behind-the-mirror",
    "Behind the mirror: checking wall support",
    "Follow the crew as they inspect the open wall and prepare the mirror area for repair at 50 Hudson Street.",
    9,
    23.75,
  ),
  "full-gloss-wall-preparation": short(
    "Surface-prep",
    "Preparing a patched wall for Full Gloss",
    "See how compound extends beyond the cuts to smooth the transition under the showroom lights.",
    13,
    19.37,
  ),
  "terre-egypte-etruscan-red": short(
    "Final-reveal",
    "Terre d’Egypte No. 247 in Full Gloss",
    "See the completed mirror wall under warm light at the Frank Darling showroom in Manhattan.",
    16,
    12,
  ),
};
export function videoSchema(v: Film) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": site.url + v.src + "#video",
    name: v.title,
    description: v.caption,
    thumbnailUrl: site.url + v.poster,
    contentUrl: site.url + v.src,
    uploadDate: "2026-12-09",
    duration: "PT" + v.seconds + "S",
    publisher: { "@id": site.url + "/#business" },
    ...(v.src === mainFilm.src ? { url: site.url + watchPath } : {}),
  };
}
function xml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
export function videoEntry(v: Film) {
  return {
    title: xml(v.title),
    description: xml(v.caption),
    thumbnail_loc: site.url + v.poster,
    content_loc: site.url + v.src,
    duration: Math.round(v.seconds),
  };
}
