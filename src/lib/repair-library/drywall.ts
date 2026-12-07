import type { RepairCluster } from "./types";

export const drywall: RepairCluster = {
  "wave": 1,
  "parent": "drywall-repair-nyc",
  "photo": "painting-after-rewiring-wall-repair-handoff",
  "ref": "paint",
  "projects": [
    {
      "slug": "tv-mount-and-anchor-hole-repair-nyc",
      "title": "TV mount and anchor hole repair",
      "summary": "Removing a bracket often exposes bolt holes, compressed paper and a rectangle of unfaded paint. Send the bracket footprint and a view of the entire wall for a patch-and-repaint estimate.",
      "scope": [
        "Count of fasteners and anchors still in place",
        "Torn facing or indentations behind the bracket",
        "Paint boundary between corners and openings"
      ],
      "example": "Four bolt holes above a console may fit within one repair area. If the television hid a different wall color, price repainting the exposed wall as a separate option before the furniture goes back.",
      "cost": "Hardware removal, damaged facing and the size of the visible wall drive different parts of the price.",
      "q": "Should I take the mount down for the estimate?",
      "a": "A photo of the installed bracket and its dimensions can start the conversation. Identify who will remove the screen, bracket and attached cables before the final scope is agreed.",
      "pricing": [
        {
          "item": "Bracket footprint",
          "range": "Count bolts, compressed spots and torn paper after removal."
        },
        {
          "item": "Exposed paint",
          "range": "Compare a dry touch-up test with a corner-to-corner repaint."
        }
      ],
      "section": {
        "h2": "Decide where the new paint should end",
        "body": "Before a replacement screen goes up, mark its corners with the owner on a copy of the wall photo. Include the visible strip above the console and any cable-cover outline. That becomes the comparison area for the touch-up sample."
      }
    },
    {
      "slug": "large-drywall-opening-repair-nyc",
      "title": "Large drywall opening repair",
      "summary": "A trade cutout needs a closure plan before it needs paint. Show the opening, its position between finished edges and the completed work behind it.",
      "scope": [
        "Opening width and height",
        "Release to close from the responsible trade",
        "Board, finish and access requirements"
      ],
      "example": "A rectangular opening behind a sink may need a permanent access door. Mark that door on the photo so the quote covers finishing to its frame and leaves the valve accessible.",
      "cost": "Board replacement and joint finishing depend on opening geometry. Quote the paint area separately because it may extend to a doorway several feet away.",
      "q": "Can every opening be patched with standard drywall?",
      "a": "The building or responsible professional must identify rated assemblies, access requirements and any required inspections before closure can be specified.",
      "pricing": [
        {
          "item": "Closure",
          "range": "List board replacement, backing and joint finish as one defined assembly."
        },
        {
          "item": "Decoration",
          "range": "Measure the finished elevation beyond the cutout and price the final coat separately."
        }
      ],
      "section": {
        "h2": "Specify the condition at handoff",
        "body": "Ask for a description of the finished face: installed board, finished joints, primed surface or painted elevation. A bid that stops at joint compound leaves work for the next contractor. Required assembly details come from the building or responsible professional."
      }
    },
    {
      "slug": "outside-drywall-corner-repair-nyc",
      "title": "Outside drywall corner repair",
      "summary": "A chipped outside corner can involve paint, joint material or the underlying corner bead. A view along both faces helps distinguish a local chip from a bent edge.",
      "scope": [
        "Height of damaged run",
        "Condition of both wall faces",
        "Adjacent trim and finish colors"
      ],
      "example": "On a hallway corner painted two colors, rebuilding the edge creates two finish boundaries. Mark the outside edge and each stopping point on the estimate photo.",
      "cost": "The length of damaged bead and access to the two adjoining walls matter more than the width of a single chip.",
      "q": "Why quote both sides of the corner?",
      "a": "Restoring a straight profile can disturb both faces. The written proposal should identify which faces get local blending and which get a complete coat.",
      "pricing": [
        {
          "item": "Corner section",
          "range": "Price a localized rebuild or replacement of the affected run."
        },
        {
          "item": "Two adjoining faces",
          "range": "State where the repaint ends on each side, particularly where colors differ."
        }
      ],
      "section": {
        "h2": "Follow the line down to the baseboard",
        "body": "The bottom of a corner may meet a base cap or shoe molding. Note chips in that trim separately. Repairing the drywall edge does not by itself restore a split wood molding or its coating."
      }
    }
  ],
  "guides": [
    {
      "project": "tv-mount-and-anchor-hole-repair-nyc",
      "slug": "which-photos-help-price-a-drywall-repair",
      "title": "Which photos help price a drywall repair?",
      "answer": "Send a room view, a straight-on view of the affected wall and a close-up with scale. The first tells an estimator how to reach the damage; the last distinguishes a small dent from an opening.",
      "action": "Number each defect once and reuse that number on the wide shot. In an occupied apartment, crop out people, mail and personal details before attaching photos.",
      "example": "For three holes behind one TV, send one full-wall view and one close-up showing the group. Three isolated close-ups can make the same job look like three separate walls.",
      "fields": [
        "Room and wall",
        "Number and dimensions",
        "Distance to nearest corner"
      ],
      "sample": [
        "Living room, wall above console",
        "Four holes inside one 24-inch footprint",
        "18 inches from the door casing"
      ]
    },
    {
      "project": "large-drywall-opening-repair-nyc",
      "slug": "what-does-one-drywall-hole-cost-to-patch-in-nyc",
      "title": "What does one drywall hole cost to patch in NYC?",
      "answer": "The site's planning allowance for one small drywall hole or a few nail pops is $150–$400. Section replacement, ceiling work and moisture damage need individual pricing.",
      "action": "Ask for the repair and the repaint as two line items. A quote ending at primer leaves a different result from one covering the wall between two corners.",
      "example": "A doorknob dent beside a closet and a plumber's cutout can have the same paint color. The cutout also needs a closure detail and confirmation that access is no longer needed.",
      "fields": [
        "Hole size and substrate",
        "Setup and return visits",
        "Final paint boundary"
      ],
      "sample": [
        "Approx. 2-inch impact in bedroom drywall",
        "One protected work area, confirm return trip",
        "Price a wall coat as a separate option"
      ]
    },
    {
      "project": "tv-mount-and-anchor-hole-repair-nyc",
      "slug": "can-several-drywall-patches-share-one-visit",
      "title": "Can several drywall patches share one visit?",
      "answer": "Group the work by wall and paint finish before asking for a combined quote. Shared setup may reduce the total, although drying and access can still require a return visit.",
      "action": "Send a room list in walking order. Mark where furniture can stay in place between visits and which rooms have to reopen each night.",
      "example": "Six anchor holes in one bedroom share a paint boundary. Six holes spread across three colors may require separate samples, masking and finish coats.",
      "fields": [
        "Room and color",
        "Holes per wall",
        "Access on return visit"
      ],
      "sample": [
        "Bedroom, pale blue eggshell",
        "Four holes on one wall and two on the opposite wall",
        "Room available Tuesday and Thursday"
      ]
    },
    {
      "project": "tv-mount-and-anchor-hole-repair-nyc",
      "slug": "what-will-the-wall-look-like-after-tv-mount-removal",
      "title": "What will the wall look like after TV mount removal?",
      "answer": "Look beyond the fasteners. Dust outlines, an older color behind the screen and compressed paper can remain visible after the holes are filled.",
      "action": "Before moving the screen to a different wall, photograph the original mounting position and measure the visible rectangle. Ask for a local touch-up price and a full-wall option.",
      "example": "A new smaller screen can expose the outer corners of the old footprint even if it covers all four patches. Judge the finish with the new screen position marked.",
      "fields": [
        "Old footprint",
        "New screen outline",
        "Exposed finish area"
      ],
      "sample": [
        "42-inch-wide rectangle above console",
        "Replacement screen is 30 inches wide",
        "Old finish exposed on both outer strips"
      ]
    },
    {
      "project": "large-drywall-opening-repair-nyc",
      "slug": "when-does-a-wall-hole-need-a-drywall-board-patch",
      "title": "When does a wall hole need a drywall board patch?",
      "answer": "A hole through the face of the board presents a different repair from a shallow dent. The condition of the edges, access behind them and the original wall assembly determine the closure.",
      "action": "Describe what made the hole and whether another trade needs to return. Leave its edges intact for assessment and photograph it from the room side.",
      "example": "A cutout retained by the plumber may help identify thickness, but keeping the piece does not establish that it can be reused in the assembly.",
      "fields": [
        "Cause of opening",
        "Condition around perimeter",
        "Approval to close"
      ],
      "sample": [
        "Plumbing access, bedroom side",
        "Straight cut on three edges, lower edge broken",
        "Plumber returning Friday, closure on hold"
      ]
    },
    {
      "project": "outside-drywall-corner-repair-nyc",
      "slug": "why-does-a-patched-drywall-corner-still-look-crooked",
      "title": "Why does a patched drywall corner still look crooked?",
      "answer": "A smooth patch can follow a bent corner bead. Sight along the corner in ordinary room light and compare the line with the straight section above the damage.",
      "action": "Photograph the profile from both directions and mark the start and end of the bend. Ask whether the proposal rebuilds the edge or only fills chips on the surface.",
      "example": "A suitcase strike near the floor may distort the bead above the visible impact. A close-up of the chipped paint alone understates the length to inspect.",
      "fields": [
        "Impact height",
        "Length out of line",
        "Finish on each face"
      ],
      "sample": [
        "30 inches above hallway floor",
        "Visible bend extends above chipped paint",
        "Entry side gray, living-room side white"
      ]
    },
    {
      "project": "tv-mount-and-anchor-hole-repair-nyc",
      "slug": "how-do-you-match-a-repaired-wall-without-leftover-paint",
      "title": "How do you match a repaired wall without leftover paint?",
      "answer": "Start with a label, invoice or building finish schedule. A color name helps, but product line, sheen, texture and aging all influence the visible match.",
      "action": "Ask for a small test in the planned repair area and review it after drying in the room's usual light. Agree on a fallback price if the wall needs repainting to its corners.",
      "example": "A color match taken from behind a TV may differ from the exposed wall beside the window. Compare the sample to the area that will remain visible.",
      "fields": [
        "Known paint details",
        "Sample location",
        "Approved fallback boundary"
      ],
      "sample": [
        "Color name on old invoice, sheen unknown",
        "Test on the exposed wall beside the former TV",
        "If noticeable after drying, repaint to doorway"
      ]
    }
  ]
};
