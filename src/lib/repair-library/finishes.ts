import type { RepairCluster } from "./types";

export const finishes: RepairCluster = {
  "wave": 6,
  "parent": "skim-coating-nyc",
  "photo": "touch-up-or-repaint-whole-wall",
  "ref": "paint",
  "projects": [
    {
      "slug": "corrective-repainting-for-visible-wall-patches-nyc",
      "title": "Corrective repainting for visible wall patches",
      "summary": "A repair that flashes in daylight can involve texture, absorption, paint sheen or an uneven surface. Request a sample and price the finish to a defined wall break.",
      "scope": [
        "Lighting and viewing position",
        "Existing paint identification",
        "Local test and full-wall alternative"
      ],
      "example": "When a patch looks darker only from the window side, compare surface profile and sheen before ordering a darker color. An approved dry sample provides a reference for the final coat.",
      "cost": "Separating surface correction from repainting makes it possible to compare competing solutions to flashing.",
      "q": "Will another coat cover a ridge?",
      "a": "Another coat changes the finish but leaves the underlying shape. The estimator should identify any leveling needed first.",
      "pricing": [
        {
          "item": "Surface correction",
          "range": "State whether the price covers flattening, spot priming or coating only."
        },
        {
          "item": "Fallback coat",
          "range": "Quote a continuous wall if a dried touch-up remains visible."
        }
      ],
      "section": {
        "h2": "Check the patch after the sample dries",
        "body": "Record the product, tool and time of review. Judge color straight on and sheen from the usual angle. If a shadow follows the edge, review preparation before ordering more of the same paint."
      }
    },
    {
      "slug": "localized-wall-texture-matching-nyc",
      "title": "Localized wall texture matching",
      "summary": "Match a localized patch to a surrounding rolled or patterned wall through a representative sample. The transition between old and new work is part of the finish review.",
      "scope": [
        "Pattern scale and direction",
        "Existing coating sheen",
        "Sample on the repair transition"
      ],
      "example": "A heavy roller pattern beside a smooth patch can remain visible after both receive the same paint. Review the sample across the border, not just in its center.",
      "cost": "Sample iterations and the distance to a practical stopping point determine the extent of work.",
      "q": "Can a photograph establish the final match?",
      "a": "A photograph helps prepare the estimate. Evaluate texture on a dry physical sample under the lighting used in the room.",
      "pricing": [
        {
          "item": "Pattern sample",
          "range": "Identify test area, material and finish before repetition."
        },
        {
          "item": "Blend area",
          "range": "Price the transition at the existing pattern and optional full-wall coat."
        }
      ],
      "section": {
        "h2": "Approve the transition, not just the pattern",
        "body": "Place the sample where it includes original material. Save a photograph under ordinary room lighting and note which person approved it. That record is useful if the project expands to another wall."
      }
    },
    {
      "slug": "wall-resurfacing-after-failed-patchwork-nyc",
      "title": "Wall resurfacing after failed patchwork",
      "summary": "Several overlapping patches may leave ridges and mismatched texture across a single wall. Compare selective corrections with preparing a continuous wall plane.",
      "scope": [
        "Patch map and previous products if known",
        "Adhesion and substrate review",
        "Continuous finish limits at trim and corners"
      ],
      "example": "In a long entry hall, smoothing three adjacent ridges separately can create overlapping blend zones. Price the full elevation as an alternate and compare finish expectations.",
      "cost": "The extent of unsound material and the number of overlapping repairs determine whether local treatment remains economical.",
      "q": "Is this the same as whole-apartment skim coating?",
      "a": "This request targets previously repaired walls with documented defects. Multiple rooms or broader leveling can be priced under the existing skim-coating service.",
      "pricing": [
        {
          "item": "Substrate work",
          "range": "List removal or stabilization of failed patches after assessment."
        },
        {
          "item": "Continuous skim",
          "range": "Compare a full elevation with separate localized corrections."
        }
      ],
      "section": {
        "h2": "Compare options on a single elevation",
        "body": "Give each bidder the same wall sketch. Mark unsound areas, previous repair bands and trim limits, then ask for a separate total for local correction and for smoothing the entire wall."
      }
    }
  ],
  "guides": [
    {
      "project": "corrective-repainting-for-visible-wall-patches-nyc",
      "slug": "why-a-drywall-patch-shows-through-fresh-paint",
      "title": "Why a drywall patch shows through fresh paint",
      "answer": "Look for three different effects: a color change, a sheen change and a shadow from the surface itself. Each can make a patch visible and each suggests a different estimate.",
      "action": "View the dry wall straight on and from the side. Record whether the patch changes appearance as you move and photograph the transition from old paint to new.",
      "example": "A dull oval visible straight on may point the estimator toward absorption or sheen. A narrow shadow along its edge calls for a profile check too.",
      "fields": [
        "Color difference",
        "Sheen difference",
        "Edge shadow"
      ],
      "sample": [
        "Same hue when viewed face-on",
        "Patch duller than adjacent eggshell",
        "Thin shadow visible along upper edge"
      ]
    },
    {
      "project": "corrective-repainting-for-visible-wall-patches-nyc",
      "slug": "how-paint-sheen-changes-the-appearance-of-a-wall-repair",
      "title": "How paint sheen changes the appearance of a wall repair",
      "answer": "Two paints with similar colors can reflect light differently. Record the original product and sheen and evaluate the test where light normally reaches the repair.",
      "action": "Include the application tool in the sample record. Benjamin Moore recommends matching sheen and, where possible, the original application tool for touch-ups.",
      "example": "A brushed patch on a rolled eggshell wall can remain visible beside the window even when the color formula is correct.",
      "fields": [
        "Product and sheen",
        "Application texture",
        "Dry sample result"
      ],
      "sample": [
        "Original eggshell from maintenance log",
        "Existing wall rolled, prior patch brushed",
        "Dry sample visible under picture light"
      ]
    },
    {
      "project": "localized-wall-texture-matching-nyc",
      "slug": "what-a-wall-texture-match-sample-should-include",
      "title": "What a wall texture match sample should include",
      "answer": "A useful sample spans both the repair and the surrounding finish. It should show pattern size, direction and how the final paint changes their appearance.",
      "action": "Mark a sample boundary and let the proposed system dry before approval. Photograph from the normal viewing distance as well as close up.",
      "example": "A sample made only on a loose board can establish pattern, but the repaired wall also needs a transition check at its existing edge.",
      "fields": [
        "Pattern reference",
        "Edge transition",
        "Approval lighting"
      ],
      "sample": [
        "Fine orange-peel reference on opposite side",
        "Test extends onto undamaged wall",
        "Review beside south window at midday"
      ]
    },
    {
      "project": "localized-wall-texture-matching-nyc",
      "slug": "how-side-lighting-affects-wall-finish-acceptance",
      "title": "How side lighting affects wall finish acceptance",
      "answer": "Windows and wall-washing fixtures reveal shallow changes in profile. Agree which installed lighting and everyday viewpoints will be used to assess the finished work.",
      "action": "Sketch light sources on the elevation. If a new fixture is planned, include its position before selecting the surface preparation allowance.",
      "example": "A hallway judged with ceiling downlights may look different after a picture light is installed inches from the wall. Test the intended condition in advance.",
      "fields": [
        "Installed lighting",
        "Future lighting",
        "Viewing distance"
      ],
      "sample": [
        "Wall washers above hall artwork",
        "Picture light planned over repaired area",
        "Approve from regular entry path"
      ]
    },
    {
      "project": "wall-resurfacing-after-failed-patchwork-nyc",
      "slug": "compare-several-patch-repairs-with-a-full-wall-skim-quote",
      "title": "Compare several patch repairs with a full-wall skim quote",
      "answer": "Draw all the damaged areas on one elevation and compare how much of the wall each proposed repair touches. Ask both bidders to price the same final paint boundary.",
      "action": "Separate substrate correction, smoothing and coating. An inexpensive local repair can still require the same full-wall repaint as a broader skim.",
      "example": "Three clusters close to one another may blend into one preparation zone, while three isolated dents across separate rooms rarely do.",
      "fields": [
        "Patch distribution",
        "Overlap of prep areas",
        "Final wall finish"
      ],
      "sample": [
        "Three adjoining patches in a narrow hall",
        "Blend areas overlap near midpoint",
        "Both bidders to include complete hall elevation"
      ]
    },
    {
      "project": "corrective-repainting-for-visible-wall-patches-nyc",
      "slug": "what-to-record-when-your-wall-paint-is-discontinued",
      "title": "What to record when your wall paint is discontinued",
      "answer": "Save the old color code, product line, sheen and batch information from the label. A replacement formula is a starting point for a dry sample against the aged surface.",
      "action": "Ask the supplier what changed and keep the new formula with the estimate. Define a corner-to-corner fallback if the test remains visible.",
      "example": "A replacement paint carrying the same color name may come in a different sheen system. Compare it beside the existing wall in daylight and evening light.",
      "fields": [
        "Original label",
        "Replacement product",
        "Sample decision"
      ],
      "sample": [
        "Original can identifies formula and satin sheen",
        "Supplier proposes current line in satin",
        "Review sample next to unpatched wall"
      ]
    },
    {
      "project": "localized-wall-texture-matching-nyc",
      "slug": "how-to-approve-a-finish-sample-before-repainting",
      "title": "How to approve a finish sample before repainting",
      "answer": "Choose a representative patch, agree what will be judged and record the approved example. A reasonable sample includes the repair edge and surrounding paint.",
      "action": "Give the sample an identifier, record the products and wait for the appropriate drying interval. Name the person authorized to approve changes before repeating the treatment.",
      "example": "In a co-op hallway, management can approve one test elevation before work proceeds floor by floor. Save the photo and the written decision together.",
      "fields": [
        "Sample location",
        "Materials and lighting",
        "Approval and date"
      ],
      "sample": [
        "Hallway elevation beside lift",
        "Sample B with specified roller and finish",
        "Manager signs off after evening-light review"
      ]
    }
  ]
};
