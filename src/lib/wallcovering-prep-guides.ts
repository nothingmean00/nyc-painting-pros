import { wallcoveringPhotos as photo } from "./wallcovering-photos";
import { wallcoveringSources as ref } from "./wallcovering-sources";
import type { WallcoveringGuide } from "./wallcovering-post-types";

export const wallcoveringPrepGuides: WallcoveringGuide[] = [
  {
    slug: "level-5-skim-coat-before-glossy-vinyl",
    title: "Do Walls Need a Level 5 Finish Before Glossy Vinyl?",
    excerpt: "Decide whether smooth or glossy vinyl calls for Level 5, a full skim or localized repair. Agree on the sample, lighting and finish handoff before quoting.",
    cover: photo.texture,
    relatedPages: ["wall-prep-for-vinyl-wall-graphics-nyc", "type-ii-vinyl-wallcovering-installation-nyc", "skim-coating-nyc"],
    references: [ref.finish, ref.glossy],
    intro: [
      "It depends on the material, lighting and substrate. Glossy or very smooth finishes can show joints, ridges and depressions. Some manufacturers call for a Level 5 gypsum finish for their glossy products. Check the specific data and the project finish schedule first.",
      "On an existing wall, ‘skim coat’ and ‘Level 5’ describe different aspects of the work. One names an operation. The other names a gypsum finish standard. Specify the repair needed and how the wall will be reviewed.",
    ],
    blocks: [
      { h2: "Look at where the light comes from", body: ["A wall beside glazing or a long, low-angle wall washer gets harder to judge from a close-up photo alone. Walk the space with the intended light on. Identify spots with previous repairs, high gloss and seams crossing strong light." ] },
      { h2: "Review the actual substrate after stripping", body: ["Do you have sound gypsum board, old plaster, adhesive residue or loose patches? Separate work to stabilize and repair the substrate from cosmetic smoothing. Agree what happens if the wall turns out to need replacement rather than a surface finish." ] },
      { h2: "Use a representative sample", body: ["Choose a sample with a representative seam or patch and typical lighting. Agree who approves the finish and ask whether the sample needs to include the actual wallcovering. Record the observed finish, specified coating and approval before moving across the rest of the walls." ] },
      { h2: "Write the acceptance condition into the estimate", body: ["Name the area, finish standard if applicable, primer or paint and inspection conditions. Include access at the top of tall walls and the time needed between coats and the installer’s handoff. Keep the bid language measurable instead of promising a vague ‘glass’ appearance." ] },
    ],
    takeaway: "Decide with the actual product and a representative sample. Use the sample to align the prep team, installer and design team.",
  },
  {
    slug: "wallcovering-primer-vs-paint-for-vinyl-graphics",
    title: "Wallcovering Primer or Paint Before Vinyl Graphics?",
    excerpt: "Choose the wall coating by the exact finish system. Compare pasted commercial wallcovering and adhesive film, with cure and compatibility checks.",
    cover: photo.prep,
    relatedPages: ["wall-prep-for-vinyl-wall-graphics-nyc", "vinyl-wall-graphics-installation-nyc", "commercial-wallcovering-installation-nyc"],
    references: [ref.product, ref.adhesion, ref.film],
    intro: [
      "Start with the covering and its adhesive. A pasted commercial wallcovering may call for a dedicated wallcovering primer. A self-adhesive film may call for a specific compatible and fully cured paint or prep coating. The two surfaces are specified differently.",
      "Before painting, get the installation bulletin for the exact product and ask the installer to confirm the wall treatment in writing.",
    ],
    blocks: [
      { h2: "Put the same product names on both work orders", body: ["Give the painting crew and installer the film or covering code, the designated adhesive if separate, the wall substrate and the coating name. If the paint changes, pass the revised product information to the installer before release." ] },
      { h2: "Treat dry and cured as different checkpoints", body: ["Dry-to-touch paint can still need time before application. Check the coating manufacturer’s cure instructions and the film manufacturer’s requirements for the intended surface. Do not plan the install solely around the day the painter leaves." ] },
      { h2: "Check the combination at the actual wall", body: ["The manufacturer may require a test with the selected film and substrate. Discuss where to test, how long to wait and who documents the result. For repeated rooms, verify whether the rooms have different paint histories before treating them as the same surface." ] },
      { h2: "Save a handoff record", body: ["Record wall ID, preparation, coating name, date, any testing and who accepted it. This gives the installer and facilities contact the same start conditions. Leave an alternate wall or shift in the plan if a sample needs more time." ] },
    ],
    takeaway: "Specify the wall coating after the wallcovering or film is selected. Build cure time and any required test into the calendar.",
  },
  {
    slug: "what-a-wallcovering-test-strip-tells-you",
    title: "What a Test Strip Reveals Before Commercial Wallpaper Removal",
    excerpt: "Use test stripping to check adhesive, torn facing and hidden repair risk before quoting a full commercial wallcovering removal.",
    cover: photo.stripping,
    relatedPages: ["commercial-wallcovering-removal-nyc", "wall-prep-for-vinyl-wall-graphics-nyc", "wall-repair-after-wallpaper-removal-nyc"],
    references: [ref.product, ref.moisture],
    intro: [
      "A test strip helps estimate what stripping takes and what work the exposed wall will need next. Get approval for a representative area and agree how it will be made presentable or protected afterward.",
      "Use the test to separate the stripping effort from the repair and paint or wallcovering system that follows.",
    ],
    blocks: [
      { h2: "Pick a spot that represents the wall", body: ["A loose seam by a doorway may understate the bond elsewhere. Choose a typical section and add another sample where the backing, age or wall construction changes. Review whether the site has any materials or conditions that require specialist assessment before disturbing the finish." ] },
      { h2: "Record what comes away with the covering", body: ["Look for backing left behind, adhesive, torn facing, exposed patches or coating that lifts. Take a room view and a close-up with a scale reference. Note which layers came away and where the wall may need to dry, be repaired or be assessed for moisture." ] },
      { h2: "Use the sample to define a repair allowance", body: ["The bid can price stripping and cleanup against the revealed conditions, then carry a specified amount of patching or skim coating. Include a change process with photos and dimensions if another section exposes conditions outside that allowance." ] },
      { h2: "Send the results to the installer receiving the wall", body: ["A prep scope needs the next product and finish requirement. Send the results and product code together. Confirm coating choice, mockup and sign-off before handing over walls covered in a different primer than the installer expects." ] },
    ],
    takeaway: "Test enough of the wall to price the likely repair, and document what still depends on full removal.",
  },
  {
    slug: "vinyl-wall-graphics-removal-office-handoff-checklist",
    title: "Removing Vinyl Wall Graphics Before an Office Handback",
    excerpt: "Plan an office graphics removal with a test area, adhesive review, repaint boundaries and a practical lease handback checklist.",
    cover: photo.stripping,
    relatedPages: ["vinyl-wall-graphics-removal-nyc", "office-wall-graphics-installation-nyc", "office-move-out-painting-nyc"],
    references: [ref.adhesion, ref.film],
    intro: [
      "Before the final walkthrough, find out which graphics need to go and what the landlord expects the walls to look like afterward. The film coming off is only one step. Adhesive residue, pulled paint or an outline around the old logo can alter the finish scope.",
      "A removal and a repaint can require separate visits. Schedule the test early enough to handle that possibility.",
    ],
    blocks: [
      { h2: "Build a room-by-room removal list", body: ["Record logos, lettering, wall murals and retained signs on one marked plan. Photograph each wall, identify the substrate if known and measure height and width. Mark which rooms still contain staff or furniture and who clears each wall." ] },
      { h2: "Use a trial to decide how much paint is needed", body: ["In an approved test area, document the condition of the wall after film and adhesive removal. A close match may allow local work. Persistent outlines or a sheen change can make it more practical to repaint an entire wall to an agreed break." ] },
      { h2: "Match the finish to the lease requirement", body: ["Ask for the required paint color and sheen and the expected scope for each wall. If another tenant will install graphics, give their installer the wall finish and date. If the space only needs a standard painted turnover, include the paint and repair boundaries in the walkthrough checklist." ] },
      { h2: "Work backward from the keys handover", body: ["List removal, restoration, any paint visits and the final review in order. Confirm freight access and working hours. Preserve photos of accepted walls to resolve questions before keys change hands." ] },
    ],
    takeaway: "Use test removal to price the work and a wall-by-wall handback list to finish it.",
  },
];
