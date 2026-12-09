import type { Block, Post } from "./blog";
import { photos, projectPath } from "./projects";

function decision(
  h2: string,
  intro: string,
  rows: string[][],
  summary: string,
): Block {
  return {
    h2,
    body: [intro],
    table: { headings: ["What you see", "What to ask for"], rows },
    bullets: [summary],
  };
}
export const fieldNotes: Record<string, Block> = {
  "sconce-installation-wall-repair": decision(
    "Read the cut before requesting a patch",
    "Compare the width of the opening with the area that moves or flakes around it. Ask the painter to mark the proposed repair boundary on a photo. The outline may be much wider than the electrician’s cut.",
    [
      [
        "A clean channel with firm edges",
        "A price for closing the cut, finishing the joints and preparing the surrounding wall.",
      ],
      [
        "A cover that overlaps damaged plaster",
        "A coordinated return visit so the electrician can handle the fitting and the finisher can reach the damaged edge.",
      ],
      [
        "Cracks extending to the mirror",
        "A separate inspection behind the mirror before anyone commits to a small patch.",
      ],
    ],
    "Keep one appointment available for checking the wall with the actual lights on.",
  ),
  "mirror-wall-backing": decision(
    "Decide who needs to see the opening",
    "The mirror can hide a poor repair until the next time it comes down. Have the installer mark the new bracket line on a copy of the wall photograph. Compare that line with the proposed backing before the wall is closed.",
    [
      [
        "A mirror going back in the same spot",
        "Ask the installer whether the existing fixing points are still usable.",
      ],
      [
        "A wider or heavier replacement",
        "Provide the new specifications before the repair team closes the opening.",
      ],
      [
        "Staining or soft material",
        "Pause finishing and have the cause assessed and resolved first.",
      ],
    ],
    "Save the uncovered-wall photo alongside the bracket instructions, with a room name and date.",
  ),
  "full-gloss-wall-preparation": decision(
    "Read a reflection from three positions",
    "Use a fixed landmark such as the mirror frame to describe where a defect appears. Have a second person stand at the same spot. If they can reproduce the effect, the painter has a specific area to inspect.",
    [
      [
        "A thin shadow at the edge of the patch",
        "Check the surface transition before adding another finish coat.",
      ],
      [
        "A dull rectangle without a raised edge",
        "Review how the repaired and original surfaces were sealed and coated.",
      ],
      [
        "A color shift across the entire room",
        "Compare the light sources and a physical sample before changing the paint order.",
      ],
    ],
    "Record the viewing position, time of day and lights in use for the next inspection.",
  ),
  "terre-egypte-etruscan-red": decision(
    "Keep the two reds separate on the order sheet",
    "For this project the two color numbers served different purposes. The photographs show the completed No. 247 wall. There is no side-by-side installation of the two paints here.",
    [
      [
        "Etruscan Red No. 56",
        "Retain as the earlier reference. Mark it superseded for this wall.",
      ],
      [
        "Terre d’Egypte No. 247",
        "Record as the final color for the mirror wall at 50 Hudson Street.",
      ],
      [
        "Full Gloss",
        "Write the sheen on the same line as the color. Confirm the exact product on the order.",
      ],
    ],
    "For your own sample review, cover the labels while comparing the boards. Write down the preferred board before checking the number.",
  ),
  "retail-painting-handover": decision(
    "Set three release points for the room",
    "A store can be ready for the painter before it is ready for customers. Give each handoff a named owner and agree on what that person needs to see.",
    [
      [
        "Before the crew arrives",
        "Store lead confirms valuables are secured, the route is clear and the work area can close.",
      ],
      [
        "Before the mirror goes back",
        "Installer confirms the mounting plan. Painter confirms the wall is ready for handling.",
      ],
      [
        "Before the first appointment",
        "Manager walks the route, checks the finished wall and confirms the room is clear for customer use.",
      ],
    ],
    "Keep any remaining corrections on a dated list with the person responsible for closing each item.",
  ),
  "showroom-wall-repair-estimate": decision(
    "Normalize two proposals before comparing totals",
    "Suppose one quote ends at a paint-ready patch and the other includes a complete wall in a specialty finish. Ask for the missing lines separately. A lower total tells you very little until both proposals reach the same endpoint.",
    [
      [
        "One price includes materials",
        "Confirm the product, sheen, quantity allowance and who retains spare paint.",
      ],
      [
        "A separate trip is possible",
        "Ask what triggers a return fee and whether the finish inspection is included.",
      ],
      [
        "Backing is listed as an allowance",
        "Ask what the allowance covers and how extra work will be documented and approved.",
      ],
    ],
    "Keep concealed work separate from the agreed base scope so a change can be reviewed without reopening the entire quote.",
  ),
};
const more: [string, string, number, string, string, Block[], string][] = [
  [
    "wall-repair-estimate-photos",
    "Which photos should you send for a wall repair estimate?",
    18,
    "Three camera positions help a painter see the size of a cut, the wall boundary and the light hitting the repair.",
    "A tight photo of a hole can hide the most expensive part of a small job. At 50 Hudson Street the openings sat beside a mirror and two lights on a reflective red wall. Use the same three views below to explain your own repair.",
    [
      {
        h2: "Start at the doorway",
        body: [
          "Hold the camera level and include the wall from corner to corner. Show the ceiling line, baseboard and nearby doors. If a counter or display blocks access, keep it in the frame. This view tells the estimator where painting could stop and what needs protection.",
        ],
      },
      {
        h2: "Move close enough to show the edges",
        body: [
          "Include a ruler beside the affected area when it is safe to do so. Keep the damaged edge and a band of sound wall in focus. For multiple openings, number them on a copy of the wide photo and use the same numbers in your close-ups. Leave fixtures and covers in place.",
        ],
      },
      {
        h2: "Turn toward the light",
        body: [
          "Step to one side and take a second view across the wall. With the usual room lights on, check whether a reflection crosses the patch. If it washes out the detail, move a little farther to the side. Keep the original files free of filters.",
        ],
        bullets: [
          "Remove customers, merchandise records, keys and private reflections from the frame.",
          "Add wall dimensions, the neighborhood and available work hours in the message.",
          "Send the paint label separately if you have it. A phone photo alone cannot confirm the color.",
        ],
      },
    ],
    "drywall-repair-nyc",
  ],
  [
    "concealed-wall-damage-change-order",
    "What to document when a wall repair grows behind a mirror",
    9,
    "A practical change-order example for retail managers when hidden plaster damage changes a painting job.",
    "The request at the Frank Darling Tribeca showroom began with two lighting channels. The area behind the mirror changed the scope. When that happens, a useful update gives the person paying for the work enough information to make a decision before the opening disappears.",
    [
      {
        h2: "Keep the original scope visible",
        body: [
          "Put the original task in the first line of the update. For example, “Close two wall channels and repaint the red wall.” Then list the newly exposed conditions separately. This makes it easier to spot preparation work that was already included in the first quote.",
        ],
      },
      {
        h2: "Send a decision the manager can answer",
        body: [
          "A useful sample reads, “The board at the mirror opening is loose beyond both cuts. We propose adding backing and replacing the affected section before finishing. The attached photo marks the extra area. Please review the added price and revised return date before we continue.” This is an example for your project, not correspondence from the showroom.",
        ],
        bullets: [
          "Attach a wide view and one detail of the uncovered condition.",
          "State the added charge, any credit for displaced work and the revised visit count.",
          "Identify any separate installer or electrician needed and who will arrange access.",
        ],
      },
      {
        h2: "Close the loop before the wall closes",
        body: [
          "Keep the written decision, marked photo and revised total together. Ask for a second photograph after the support work and before the finish conceals it. If approval is delayed, confirm who will secure the area and when the room can be accessed again.",
        ],
      },
    ],
    "luxury-retail-showroom-painting-nyc",
  ],
  [
    "showroom-repaint-appointment-schedule",
    "How to schedule showroom wall repairs around client appointments",
    6,
    "Plan a realistic work window for a retail wall with mirrors, display lighting and a specialty finish.",
    "One wall can tie up an entire consultation room. Build the schedule from the first appointment you need to protect, then work backward through the room checks, fixture return and painting. Leave a decision point for conditions that only become visible after removal.",
    [
      {
        h2: "Draw the route a customer takes",
        body: [
          "Mark the front door, waiting area, consultation room and facilities on a simple floor plan. Draw the crew’s route to the wall in a second color. If the paths cross, check whether a different entrance or a closed work window is feasible. A partition alone may leave a shared route.",
        ],
      },
      {
        h2: "Separate access from drying time",
        body: [
          "Confirm when the building allows deliveries and noisy work. Ask the painter when each coat can be applied and when the finish can tolerate the installer’s handling. Those times depend on the selected product and conditions. Ask the installer for a separate return window.",
        ],
        table: {
          headings: ["Checkpoint", "Before releasing the next slot"],
          rows: [
            [
              "Mirror removed",
              "Verify the repair boundary and approve changes.",
            ],
            [
              "Sample reviewed",
              "Confirm the color, sheen and material availability.",
            ],
            [
              "Coating complete",
              "Confirm handling requirements and arrange the fixture return.",
            ],
            [
              "Room handed back",
              "Walk the customer route with the store manager.",
            ],
          ],
        },
      },
      {
        h2: "Protect the appointment that matters most",
        body: [
          "If the next morning is fully booked, reserve a second room or a rescheduling contact before starting. At the Tribeca project the initial one-to-two-visit expectation changed after the wall was exposed. A fallback room gives the manager a choice if an inspection or supply delay moves the finish date.",
        ],
      },
    ],
    "luxury-retail-showroom-painting-nyc",
  ],
];
export const additionalGuides: Post[] = more.map(
  ([slug, title, i, excerpt, opening, blocks, service]) => ({
    slug,
    title,
    cover: photos[i],
    excerpt,
    category: "Showroom repairs",
    author: "NYC Painting Pros",
    date: "2026-12-09",
    readMinutes: 2,
    relatedPages: [service],
    intro: [opening],
    blocks,
    references: [
      { label: "See the four stages at 50 Hudson Street", href: projectPath },
    ],
  }),
);
