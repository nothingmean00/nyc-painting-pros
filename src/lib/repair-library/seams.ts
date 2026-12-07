import type { RepairCluster } from "./types";

export const seams: RepairCluster = {
  "wave": 3,
  "parent": "drywall-repair-nyc",
  "photo": "ceiling-paint-flat-finish-side-light",
  "ref": "paint",
  "projects": [
    {
      "slug": "drywall-seam-and-tape-repair-nyc",
      "title": "Drywall seam and tape repair",
      "summary": "A raised strip along a board joint needs a different estimate from a paint touch-up. Map the joint, the length affected and any previous tape repairs.",
      "scope": [
        "Linear length and position of seam",
        "Loose, cracked or raised finish",
        "Side light and repaint boundaries"
      ],
      "example": "A taped joint running into a window reveal can look acceptable from the door and cast a shadow from the sofa. Mark both viewing positions when agreeing the finish.",
      "cost": "Access along the full seam and the width needed to blend it affect labor more than the width of the visible line.",
      "q": "Will new tape stop a recurring crack?",
      "a": "The underlying condition needs assessment. Record movement or moisture concerns before specifying a new decorative finish.",
      "pricing": [
        {
          "item": "Joint repair",
          "range": "Measure length needing tape or profile correction."
        },
        {
          "item": "Finish check",
          "range": "Price sample review under the room's usual light before repeating the work."
        }
      ],
      "section": {
        "h2": "Use the existing joint as the unit of measure",
        "body": "Give each seam an identifier and approximate length. Note whether damage follows the joint or continues across the board. These observations help an assessor separate a finishing defect from movement needing a different review."
      }
    },
    {
      "slug": "multi-room-drywall-nail-pop-repair-nyc",
      "title": "Multi-room drywall nail pop repair",
      "summary": "Track raised fastener spots by wall and room. A pattern across several boards needs assessment before the defects are treated as isolated dimples.",
      "scope": [
        "Count and distribution of spots",
        "Previous fastening repairs",
        "Rooms sharing a finish color"
      ],
      "example": "Use one plan with dots for affected areas. A row along one board edge and scattered dents behind furniture belong in different estimate notes.",
      "cost": "Repeated setup across occupied rooms and the number of separate repaint surfaces affect the batch price.",
      "q": "Should the bid be per nail pop?",
      "a": "A count is useful for comparison. Also request room setup, investigation of recurring groups and the repaint boundary.",
      "pricing": [
        {
          "item": "Room setup",
          "range": "Group the approved fasteners by wall and accessible work zone."
        },
        {
          "item": "Paint area",
          "range": "Identify which walls share a finish and which need individual matching."
        }
      ],
      "section": {
        "h2": "Identify clusters before assigning a unit price",
        "body": "On each elevation mark isolated spots with dots and repeated lines with brackets. Have the bidder identify what is included if nearby fasteners require assessment. Keep the agreed quantity and room color on the work order."
      }
    },
    {
      "slug": "torn-drywall-paper-repair-nyc",
      "title": "Torn drywall paper repair",
      "summary": "Adhesive hooks, shelves and panels can peel away the face paper and leave fuzzy or brown areas. Map intact board separately from areas with loose facing.",
      "scope": [
        "Torn face dimensions",
        "Adhesive residue and adjacent coatings",
        "Sample finish after surface preparation"
      ],
      "example": "An adhesive strip may lift paper on both sides of a shelf. Mark each footprint and ask how the prepared surface will be checked before the finish coat.",
      "cost": "Facing condition and any repeated adhesive residue change prep time even when the exposed area is small.",
      "q": "Can paint go straight over exposed paper?",
      "a": "Ask the estimator to specify preparation and a compatible sealing system for the actual substrate before repainting.",
      "pricing": [
        {
          "item": "Surface preparation",
          "range": "Identify loose facing and adhesive removal separately."
        },
        {
          "item": "Finish sample",
          "range": "Allow for checking adhesion and appearance at the intact edge."
        }
      ],
      "section": {
        "h2": "Test the transition before the final coat",
        "body": "The edge between exposed facing and sound paint is the useful place for a test. Ask who checks the prepared surface for renewed lifting and what additional preparation requires approval."
      }
    }
  ],
  "guides": [
    {
      "project": "drywall-seam-and-tape-repair-nyc",
      "slug": "why-is-there-a-straight-line-on-my-painted-drywall",
      "title": "Why is there a straight line on my painted drywall?",
      "answer": "A straight mark may follow a board joint or a paint overlap. Look at whether the line casts a shadow, changes with the viewing angle or includes a visible split.",
      "action": "Photograph once facing the wall and again looking along it. Ask the estimator to distinguish surface profile, coating appearance and any underlying movement.",
      "example": "A stripe that changes brightness as you walk can need a different finish trial from a ridge you can see against the baseboard line.",
      "fields": [
        "Line location",
        "Effect of lighting",
        "Prior seam work"
      ],
      "sample": [
        "Bedroom partition, horizontal line",
        "Shadow deepens when viewed from window",
        "Same joint was finished last spring"
      ]
    },
    {
      "project": "drywall-seam-and-tape-repair-nyc",
      "slug": "how-to-record-a-drywall-seam-that-keeps-cracking",
      "title": "How to record a drywall seam that keeps cracking",
      "answer": "Record the length, previous repair date and whether the same portion has opened again. A repeat failure deserves assessment before another layer is added.",
      "action": "Draw the joint on a room sketch and mark its endpoints against fixed features. Keep previous repair descriptions with the sketch.",
      "example": "If only the upper foot reopens after an entire seam was repaired, photographs of both ends help show the difference between recurrence and a new mark.",
      "fields": [
        "Previous repair extent",
        "Current open section",
        "Change over time"
      ],
      "sample": [
        "Upper three feet repaired last year",
        "Top twelve inches reopened near door",
        "Photographed before and after heating season"
      ]
    },
    {
      "project": "multi-room-drywall-nail-pop-repair-nyc",
      "slug": "what-multiple-nail-pops-change-in-a-drywall-quote",
      "title": "What multiple nail pops change in a drywall quote",
      "answer": "The pattern matters alongside the count. Several spots aligned on one sheet call for a different review from isolated fasteners spread across five rooms.",
      "action": "Group spots by wall and photograph each group from the doorway. Ask whether the estimate includes assessment of the cause before patching and painting.",
      "example": "A dozen spots in one empty room may be quicker to access than four in furnished bedrooms with different colors and restricted hours.",
      "fields": [
        "Count per wall",
        "Occupancy and access",
        "Finish per room"
      ],
      "sample": [
        "Five in line on bedroom east wall",
        "Desk can move but bed stays",
        "One white wall and one blue wall affected"
      ]
    },
    {
      "project": "torn-drywall-paper-repair-nyc",
      "slug": "what-to-do-when-adhesive-hooks-tear-drywall-paper",
      "title": "What to do when adhesive hooks tear drywall paper",
      "answer": "Stop removing more material for the photograph. Identify where the paper lifted, where residue remains and whether the damage extends beyond the hook footprint.",
      "action": "Save the adhesive product name if available. Ask for the proposed treatment of exposed facing and a check for lifting before final paint.",
      "example": "A patch of brown facing beside intact glossy paint creates two surfaces with different absorption. A finish sample should include the transition between them.",
      "fields": [
        "Torn area",
        "Remaining adhesive",
        "Sample across edge"
      ],
      "sample": [
        "Two adhesive footprints beside shelf",
        "One still has foam residue",
        "Test across paper and intact eggshell paint"
      ]
    },
    {
      "project": "drywall-seam-and-tape-repair-nyc",
      "slug": "why-daylight-reveals-a-raised-drywall-seam",
      "title": "Why daylight reveals a raised drywall seam",
      "answer": "Light falling along a wall casts shadows from small changes in surface profile. A color match can look right while the seam still reads as a ridge.",
      "action": "Document the time of day and your normal viewing position. Agree on those conditions for checking a sample before authorizing a longer seam repair.",
      "example": "A north-wall seam may stand out only when a west window lights it from the side. An evening photo taken with ceiling lights can miss that condition.",
      "fields": [
        "Window direction",
        "Time observed",
        "Normal viewing position"
      ],
      "sample": [
        "West-facing living-room window",
        "Late afternoon on clear days",
        "Seen from sofa facing hallway"
      ]
    },
    {
      "project": "torn-drywall-paper-repair-nyc",
      "slug": "what-to-ask-when-a-new-drywall-finish-blisters",
      "title": "What to ask when a new drywall finish blisters",
      "answer": "Record which material appears to lift and when the bubbles appeared. Blistering after painting can involve more than the top coat, and the remedy depends on the layer affected.",
      "action": "Retain product labels and the work dates. Have the responsible contractor inspect the area before cleaning, scraping or repainting changes the evidence.",
      "example": "A bubble confined to a former adhesive patch gives a different starting point from bubbles across a newly finished wall. Mark both the patch and the full affected field.",
      "fields": [
        "Products and dates",
        "Location relative to patches",
        "Moisture history"
      ],
      "sample": [
        "Primer identified, topcoat label available",
        "Bubbles confined to former shelf footprint",
        "No known leak; history to be checked"
      ]
    },
    {
      "project": "drywall-seam-and-tape-repair-nyc",
      "slug": "how-to-inspect-a-repaired-drywall-seam-before-sign-off",
      "title": "How to inspect a repaired drywall seam before sign-off",
      "answer": "Check the seam after the finish has dried under the room's usual lighting. Review alignment, texture and paint appearance as separate items.",
      "action": "Stand at the agreed viewing position, record the section that needs attention and identify who will review the correction. Leave unrelated marks off that punch item.",
      "example": "A smooth joint with a glossier band calls for a coating review. A visible shadow at the same spot may call for another look at the surface profile.",
      "fields": [
        "Location and viewing point",
        "Profile or finish issue",
        "Correction and review date"
      ],
      "sample": [
        "Seam beside entry, viewed from doorway",
        "Narrow shadow remains, color matches",
        "Estimator to review profile before final coat"
      ]
    }
  ]
};
