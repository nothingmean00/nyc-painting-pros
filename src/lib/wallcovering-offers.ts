type WallcoveringOffer = {
  slug: string;
  name: string;
  projectSlug: string;
  summary: string;
  questions: string[];
  review: string;
};

export const wallcoveringOffers = {
  covering: {
    slug: "commercial-wallcovering",
    name: "Commercial Wallcovering",
    projectSlug: "commercial-wallcovering-installation-nyc",
    summary: "Commercial wallpaper and Type II vinyl for corridors, lobbies, hospitality spaces and other interiors.",
    questions: [
      "Which walls are in scope? Include approximate width, height and current finish.",
      "Do you have a wallcovering specification or finish schedule? Who is supplying the material?",
      "What are the access hours, target date and building or bid requirements?",
    ],
    review: "We review the product, site and installation requirements before pricing.",
  },
  graphics: {
    slug: "vinyl-wall-graphics",
    name: "Vinyl Wall Graphics",
    projectSlug: "vinyl-wall-graphics-installation-nyc",
    summary: "Adhesive wall graphics and printed murals for office, school and retail interiors.",
    questions: [
      "Is this a full-wall graphic, mural, lettering or a set of decals? Include approximate dimensions.",
      "Are the artwork and prints ready, or do you need print coordination included?",
      "What is on the walls now? Include paint or repaint dates, access and the installation deadline if known.",
    ],
    review: "We confirm the film, surface, print responsibilities and installer before pricing.",
  },
  removal: {
    slug: "commercial-wallcovering-removal",
    name: "Commercial Wallcovering Removal",
    projectSlug: "commercial-wallcovering-removal-nyc",
    summary: "Remove existing coverings and scope the repair or finish that follows.",
    questions: [
      "What needs to come off? Send photos, wall dimensions and any information about the old covering.",
      "What goes back on the walls, and who is handling the next finish?",
      "Can the site be walked or a test area reviewed before pricing?",
    ],
    review: "We establish how concealed adhesive or wall damage will be handled before fixing the removal scope.",
  },
  prep: {
    slug: "wall-prep-for-graphics",
    name: "Wall Prep for Wallcovering & Graphics",
    projectSlug: "wall-prep-for-vinyl-wall-graphics-nyc",
    summary: "Wall repairs, skim coating, primer and handoff for your installer.",
    questions: [
      "Who is removing the old finish and who is installing the new material?",
      "Send dimensions and photos of any exposed damage, plus the exact film or covering if available.",
      "Does the installer require a particular primer, finish level or approved sample?",
    ],
    review: "We agree on the surface standard and who signs off before the graphics crew mobilizes.",
  },
} satisfies Record<string, WallcoveringOffer>;

export const commercialWallcoveringCategory = "Commercial wallcovering & graphics";

export function getWallcoveringOffer(name: string) {
  return Object.values(wallcoveringOffers).find((offer) => offer.name === name);
}
