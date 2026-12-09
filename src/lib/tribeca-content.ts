import { fieldNotes, additionalGuides } from "./showroom-guides";
import type { Post } from "./blog";
import type { MoneyPage } from "./money-pages";
import { tribeca, photos, projectPath } from "./projects";
const retail = "luxury-retail-showroom-painting-nyc",
  gloss = "full-gloss-wall-painting-nyc";
const project = {
  label: "Frank Darling showroom restoration in Tribeca",
  href: projectPath,
};
const guides: [
  string,
  number,
  string,
  string,
  string,
  string,
  string,
  string,
][] = [
  [
    "How to repair a wall after sconce installation",
    2,
    "Plan the handoff from electrical work to drywall repair before closing the channels.",
    "Photograph the whole wall and each opening with the fixture positions visible. Ask the electrician which areas must stay accessible and who will remove and refit the covers. Keep the work open until the responsible trade clears it for closing.",
    "Trace the full repair",
    "A narrow cut can leave a wide section of loose board. At 50 Hudson Street the visible channels were only part of the job. Have the repair crew check the margins and support behind the opening, then price any extra backing before patching.",
    "Inspect in operating light",
    "Once the fixtures are cleared for use, view the repaired plane from the entrance and from beside the mirror. Mark any ridge that throws a shadow. Agree on a wall boundary for repainting before ordering the topcoat.",
  ],
  [
    "Repairing plaster behind a mirror and checking wall support",
    4,
    "Separate the cosmetic repair from the question of what will carry the mirror.",
    "Ask the installer for the mirror weight, bracket dimensions and mounting instructions. Have the mirror taken down safely and stored away from the work. Photograph the uncovered wall with a scale before deciding how much plaster to replace.",
    "Check what moves",
    "Loose plaster, a moving board edge and a missing mounting point call for different work. At the Tribeca showroom additional studs were installed in the affected area. A skim coat alone would have left the underlying problem in place.",
    "Keep a record before closing",
    "Ask for a photograph showing the backing and measurements from a fixed corner. Give that record to the mirror installer, who should confirm the fixing method and load capacity. Schedule reinstallation around the coating’s handling requirements.",
  ],
  [
    "Preparing a Full Gloss wall under side lighting",
    12,
    "Use the actual lighting to find uneven patch edges before the final coat.",
    "Stand where a customer will stand. A sconce grazes the wall from the side, so a narrow ridge can leave a long shadow. Check the surface in daylight and under the fixtures, with the mirror position marked.",
    "Work beyond the cut",
    "The white patches in our showroom photographs extend past the rectangular cuts. The aim is a gradual transition into the existing plane. Have the crew check for loose material, smooth the repair and remove dust before evaluating a compatible primer system.",
    "Approve a representative sample",
    "Include both old coating and repaired material in the sample. Check for a dull halo as well as a raised edge. A change in reflection can persist even when the color looks correct. Follow the exact product data sheet for preparation, drying and recoating.",
  ],
  [
    "Terre d’Egypte No. 247 or Etruscan Red No. 56?",
    17,
    "A Tribeca showroom repair shows why a paint name and a photograph can point to different reds.",
    "The first reference for the mirror wall was Etruscan Red No. 56. The final specification was Farrow & Ball Terre d’Egypte No. 247 in Full Gloss. A can from the same property can belong to another room or an earlier finish.",
    "Build a room-specific record",
    "Photograph the color label, finish name and room together. Check purchase records against a protected area of the existing wall. If two candidates remain, ask for separately labeled samples in the intended sheen. A screen image cannot settle the match.",
    "Compare at the mirror",
    "Move each sample from the center to the edge near the light. Look straight on and then from the side. Record the approved sample, wall limits and finish in writing before ordering the full quantity. Save that record for future touch-ups.",
  ],
  [
    "A retail repaint handover checklist for showroom managers",
    7,
    "Coordinate stock, fixtures, appointments and the final walkthrough around a customer-facing wall.",
    "Walk the route from loading entrance to work area with the building manager. Record elevator hours, paperwork deadlines, where materials can wait and who will unlock the space. Ask the store team to secure inventory before the crew arrives.",
    "Separate the trades",
    "Assign one person each for electrical clearance, mirror handling, wall repairs and final sign-off. Leave a decision window after removal. At the Hudson Street showroom the concealed plaster needed more work than the initial request described.",
    "Walk the customer route",
    "Check the entrance view, close-up reflections and floor protection before accepting the work. Confirm when fixtures can return and when the wall can be cleaned. Keep the paint label and final photographs with the maintenance record.",
  ],
  [
    "What changes the cost of a showroom wall repair in NYC?",
    10,
    "Compare estimates by separating access, concealed repairs and the repaint boundary.",
    "Two walls of equal size can require different visits. A repair behind a mirror may involve protected storage, a second trade and a return trip after the surface is ready. Ask each bidder to use the same access window and describe who moves the fixtures.",
    "Get two finish options",
    "Request a price for the patch and localized blend, then a separate amount for painting to the next corner. Ask whether the quote includes specialty paint sourcing, sample approval, surface preparation and protection of adjacent finishes.",
    "Agree on a change procedure",
    "Ask for photos and an itemized adjustment if loose board or missing support appears. Name the person who can approve it and set a response time. The original one-to-two-visit expectation in Tribeca changed after the mirror area was opened.",
  ],
];
export const tribecaPosts: Post[] = guides.map(
  ([title, i, excerpt, opening, h1, a, h2, b], index) => ({
    slug: tribeca.guides[index],
    title,
    excerpt,
    category: "Showroom repairs",
    date: "2026-12-09",
    author: "NYC Painting Pros",
    readMinutes: 2,
    cover: photos[i],
    relatedPages: [
      index === 2 || index === 3
        ? gloss
        : index < 2
          ? "drywall-repair-nyc"
          : retail,
    ],
    intro: [opening],
    blocks: [
      { h2: h1, body: [a] },
      { h2, body: [b] },
      fieldNotes[tribeca.guides[index]],
    ],
    references: [
      project,
      {
        label: guides[(index + 1) % guides.length][0],
        href: "/blog/" + tribeca.guides[(index + 1) % guides.length],
      },
    ],
  }),
);
tribecaPosts.push(...additionalGuides);
export const tribecaPages: MoneyPage[] = [
  {
    slug: retail,
    keyword: "retail showroom painting NYC",
    icon: "building",
    title: "Luxury Retail & Showroom Painting in NYC",
    h1: "NYC retail and jewelry showroom painting",
    description:
      "Plan a retail repaint around appointments, merchandise, display fixtures and building access. See a completed Tribeca jewelry showroom repair.",
    lede: "Protect the displays, plan the trade handoffs and inspect the finish from the customer’s side of the room.",
    intro: [
      "Send a floor plan or a short series of photos from the entry through the sales floor. We’ll identify the wall boundaries, access route and surfaces that need protection. For jewelry spaces, the store team should secure merchandise before work begins.",
    ],
    scope: {
      heading: "Build a store-specific scope",
      items: [
        "Map display walls, consultation rooms and fitting areas",
        "Agree on inventory clearance and dust protection",
        "Inspect behind mirrors after removal",
        "Plan touch-ups or full-wall repainting under display lights",
      ],
    },
    sections: [
      {
        h2: "Keep the appointment calendar in view",
        body: "For an occupied store, mark which rooms can close independently and whether customers would cross the work route. Compare phased visits with a single closure. Allow time for drying and fixture reinstallation before confirming reopening.",
      },
      {
        h2: "A jewelry showroom on Hudson Street",
        body: "At Frank Darling in Tribeca the initial request centered on two wall sconces. Once the mirror area was exposed, the team added backing and repaired plaster before restoring the red wall in Full Gloss.",
      },
    ],
    cost: {
      intro: "Compare the same access and finish assumptions.",
      rows: [
        {
          item: "Fixtures",
          range: "Removal, storage and reinstallation responsibilities",
        },
        {
          item: "Work windows",
          range: "Contiguous access or separate evening visits",
        },
        {
          item: "Repairs",
          range: "Visible cuts plus separately approved hidden conditions",
        },
      ],
      note: "Send appointment hours and building rules for a written scope.",
    },
    faqs: [
      {
        q: "Can the store stay open?",
        a: "Only if work areas, dust and access routes can be separated safely. Review the proposed zones with the building and store teams.",
      },
      {
        q: "Who handles the merchandise?",
        a: "Arrange for authorized store staff to secure inventory before the work area is released.",
      },
    ],
    relatedServices: ["commercial-painting", "drywall-plaster-repair"],
    relatedAreas: ["manhattan"],
    relatedPages: [gloss, "tribeca-loft-painting"],
    planningLinks: [
      project,
      { label: guides[4][0], href: "/blog/" + tribeca.guides[4] },
    ],
    updated: "2026-12-09",
  },
  {
    slug: gloss,
    keyword: "full gloss wall painting NYC",
    icon: "roller",
    title: "Full Gloss Wall Painting & Farrow & Ball Matching NYC",
    h1: "Full Gloss wall painting in New York City",
    description:
      "Plan a high-gloss feature wall or repair with surface checks, Farrow & Ball color verification and sample approval in your actual lighting.",
    lede: "The light beside a mirror can reveal more than the view straight ahead. Plan the surface and the color together.",
    intro: [
      "For an existing high-gloss wall, send a straight-on photo, a side view and a picture of the paint label. Include the trim, corners and light sources so we can identify a natural repaint boundary.",
    ],
    scope: {
      heading: "Before the finish coat",
      items: [
        "Check the old finish and repair edges",
        "Identify loose plaster or unsupported board",
        "Confirm the coating system and sample location",
        "Agree on sheen and color under operating lights",
      ],
    },
    sections: [
      {
        h2: "Check the reflection across the repair",
        body: "Look at the reflected light as you move past the sample. A broken reflection may reveal a ridge, while a dull patch may point to an absorption difference. Resolve the cause before extending the finish.",
      },
      {
        h2: "Verify the Farrow & Ball reference",
        body: "At 50 Hudson Street the first reference was Etruscan Red No. 56. The completed wall used Terre d’Egypte No. 247 in Full Gloss. Confirm both the color number and finish for the exact wall being repaired.",
      },
    ],
    cost: {
      intro: "A quote depends on the surface as well as its size.",
      rows: [
        {
          item: "Existing wall",
          range: "Localized blending or broader leveling",
        },
        {
          item: "Finish sample",
          range: "Number of colors and lighting reviews",
        },
        { item: "Coverage", range: "Patch area or complete wall to a corner" },
      ],
      note: "Final preparation and recoat timing depend on the selected product and site conditions.",
    },
    faqs: [
      {
        q: "Can you match from a phone photo?",
        a: "A photo helps scope the job. An on-site comparison is needed for color and sheen approval.",
      },
      {
        q: "Will a touch-up disappear?",
        a: "A small repair may remain visible under side lighting. Compare a test patch with a full-wall option.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair"],
    relatedAreas: ["manhattan"],
    relatedPages: [retail, "drywall-repair-nyc"],
    planningLinks: [
      project,
      { label: guides[2][0], href: "/blog/" + tribeca.guides[2] },
    ],
    updated: "2026-12-09",
  },
];
