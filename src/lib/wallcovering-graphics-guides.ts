import { wallcoveringPhotos as photo } from "./wallcovering-photos";
import { wallcoveringSources as ref } from "./wallcovering-sources";
import type { WallcoveringGuide } from "./wallcovering-post-types";

export const wallcoveringGraphicsGuides: WallcoveringGuide[] = [
  {
    slug: "site-survey-checklist-for-vinyl-wall-graphics",
    title: "A Site Survey Checklist for Vinyl Wall Graphics",
    excerpt: "Measure, photograph and review interior walls before printing a graphic. Capture substrate, paint, artwork, obstacles and access in one survey.",
    cover: photo.graphics,
    relatedPages: ["vinyl-wall-graphics-installation-nyc", "wall-prep-for-vinyl-wall-graphics-nyc", "printed-wall-mural-installation-nyc"],
    references: [ref.adhesion, ref.film],
    intro: [
      "Survey the wall before the artwork is sent to print. The survey needs to tell the printer how much to produce, the installer what the film will be applied to, and the site contact what needs to be ready on install day.",
      "Make one record per wall. Name it the same way on the photos, drawings and print files so the whole job uses the same reference.",
    ],
    blocks: [
      { h2: "Capture three kinds of measurements", body: ["Record overall wall dimensions, the rectangle the art occupies and the position of obstacles. Measure height and width at enough points to show the shape. Mark outlets, signs, reveal lines and fixed furniture in both photos and drawings." ] },
      { h2: "Record what the wall is made of", body: ["Note whether the base is gypsum board, plaster, masonry or another surface. Include visible repairs and texture and the paint product, sheen and date if available. Send this information with the chosen film to the installer for compatibility review." ] },
      { h2: "Confirm the test, approvals and printer handoff", body: ["Check whether the product calls for adhesion testing on a representative painted surface. Assign responsibility for the proof, placement and actual field dimensions before submitting for print. Include the preferred seams or panel breaks in the markup." ] },
      { h2: "Share the install-day access details", body: ["Document work windows, floor protection, service elevator dimensions, loading, escort requirements and who clears furniture. A survey is complete when the installer can picture how the job gets from the street to the wall." ] },
    ],
    takeaway: "Use one labeled package for measurements, artwork, substrate and access so no team has to guess which wall the information applies to.",
  },
  {
    slug: "commercial-wall-mural-artwork-and-panel-checklist",
    title: "What to Send Your Installer Before Printing a Wall Mural",
    excerpt: "Approve mural dimensions, crop, seam locations and print production responsibilities before the files go to print.",
    cover: photo.mural,
    relatedPages: ["printed-wall-mural-installation-nyc", "vinyl-wall-graphics-installation-nyc", "office-wall-graphics-installation-nyc"],
    references: [ref.productSpec, ref.product, ref.film],
    intro: [
      "Give the printer and installer a field-measured elevation and a marked artwork proof. The finished wall limits, overprint or trim area and seam plan should appear on the same version.",
      "Resolve the relationship between art and the finished space before buying material. A crop that works in a PDF can hide legible text behind a cabinet or break over a door reveal.",
    ],
    blocks: [
      { h2: "Mark the parts of the image that cannot move", body: ["Circle faces, letters, wayfinding and other details that matter. Mark the mounting height or position from fixed features on site. Ask the installer if a proposed seam crosses an element that should stay continuous." ] },
      { h2: "Use the printer’s production requirements", body: ["Confirm the preferred file format, scale, resolution, color and trim instructions with the actual printer. Save an approved preview as well as the production version. A site rendering can guide placement, while the installation elevation controls measurements." ] },
      { h2: "Plan panels and packaging", body: ["Agree how each panel is labeled and whether multiple elevations are shipped separately. Ask the printer to identify the color proof or lot and how replacement panels are handled if damage is found at arrival." ] },
      { h2: "Release only after the wall finish is agreed", body: ["Confirm whether the material is pasted or self-adhesive. Gather the relevant wall preparation instructions and settle who assesses the surface, how it is coated and when it will be ready." ] },
    ],
    takeaway: "Send the approved crop, surveyed elevation, print specification and panel map as one package.",
  },
  {
    slug: "retail-wall-graphics-rollout-checklist",
    title: "How to Schedule a Multi-Store Wall Graphics Rollout",
    excerpt: "Build a store-by-store rollout plan for retail wall graphics. Align field surveys, print versions, overnight work and reopening dates.",
    cover: photo.retail,
    relatedPages: ["retail-wall-graphics-installation-nyc", "vinyl-wall-graphics-installation-nyc", "vinyl-wall-graphics-removal-nyc"],
    references: [ref.adhesion, ref.film],
    intro: [
      "A rollout gets easier when every store has a wall list, a release date and a person who can approve a change overnight. Start with one pilot location where the wall and access are representative.",
      "Use the pilot to check actual print fit, preparation and how long it takes to receive, stage and return the store to service.",
    ],
    blocks: [
      { h2: "Keep a single store register", body: ["Assign a code to each store and wall. Include local contact, loading and access time, area to protect, required finish and current graphics. Record which locations need walls painted or repaired before the installation team arrives." ] },
      { h2: "Set the print release in batches", body: ["Use approved store dimensions for each version. Label boxes with store, wall and panel. Send an installation map with the shipment and keep the approved proof accessible to the person who will inspect the first location." ] },
      { h2: "Plan a fallback for difficult removals", body: ["Test suspect walls early. Put the required cure or extra visit into the schedule instead of discovering it at closing time. Ask how the store can trade if a wall needs another night and which work can go ahead at another location." ] },
      { h2: "Finish with a consistent closeout", body: ["Agree which photos are required and who signs off. A closeout should identify each installed wall, any exception, where spare panels went and what open items could affect the launch." ] },
    ],
    takeaway: "Survey and pilot first, then print and schedule in batches so the rollout can absorb site changes.",
  },
  {
    slug: "architectural-film-vs-paint-for-commercial-millwork",
    title: "Architectural Film or Paint for Commercial Millwork?",
    excerpt: "Compare film and paint for commercial doors, panels and millwork. Check underlying damage, edge design, appearance and schedule on a real sample.",
    cover: photo.film,
    relatedPages: ["architectural-vinyl-wrap-installation-nyc", "kitchen-cabinet-painting-nyc", "vinyl-wall-graphics-installation-nyc"],
    references: [ref.filmFinish, ref.adhesion],
    intro: [
      "Compare architectural film and paint on the actual asset. Both depend on a suitable surface. Film may provide a specific grain or material-like texture, while paint may suit other finish goals or profiles. Request a sample that includes the edges customers will see and touch.",
      "A film quote is easier to compare when it states which faces and edges will be treated. A repaint quote needs the same breakdown and its own preparation and cure plan.",
    ],
    blocks: [
      { h2: "Record the reasons you are changing the finish", body: ["If the issue is appearance on a sound panel, both approaches may be worth a sample. If the issue is peeling veneer, swelling, gouges or loose substrate, review the repair or replacement first. Document how much material remains sound and where edges are worn." ] },
      { h2: "Compare two samples against the same criteria", body: ["Include one face, one edge and a representative hardware junction. Review gloss and grain in normal room light. For repeats, check whether a grain must run in the same direction and whether different door shapes can achieve the same appearance." ] },
      { h2: "Price by surface and responsibility", body: ["Use a schedule with asset ID, dimensions, faces, edge detail and hardware. Include prep, sample, installation or painting, any cure period and the return of hardware. Specify who verifies product compatibility and any restrictions on the existing assembly." ] },
      { h2: "Plan maintenance and repeat work", body: ["Get the care requirements for the selected finish. Keep the product code, color or lot details and a record of how the edges were handled. This helps when a single panel needs repair or another floor is refreshed later." ] },
    ],
    takeaway: "Choose from an applied sample and a comparable scope. Account for condition, geometry, approval and future maintenance.",
  },
];
