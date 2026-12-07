import type { RepairCluster } from "./types";

export const ceilings: RepairCluster = {
  "wave": 4,
  "parent": "ceiling-painting-nyc",
  "photo": "high-ceiling-painting-estimate-measurements",
  "ref": "paint",
  "projects": [
    {
      "slug": "residential-ceiling-cutout-repair-nyc",
      "title": "Residential ceiling cutout repair",
      "summary": "Request repair and repainting of an overhead opening after the responsible trade releases it for closure. Include room height and the clear floor area below.",
      "scope": [
        "Opening location and approximate dimensions",
        "Trade release and assembly requirements",
        "Floor access and ceiling repaint limits"
      ],
      "example": "A plumber may leave a bathroom ceiling open for a return inspection. Price access protection now and record the closure date separately so the crew arrives when the opening is ready.",
      "cost": "Height, protection over fixtures and the extent of the continuous ceiling determine the quote alongside board replacement.",
      "q": "Can you work over an installed bathtub?",
      "a": "Send a room photo and fixture layout. Access equipment and protection must be selected for the actual space before booking.",
      "pricing": [
        {
          "item": "Overhead setup",
          "range": "Indicate whether the floor below is clear, furnished or occupied by a fixture."
        },
        {
          "item": "Closure and paint",
          "range": "Separate restoring the opening from coating the continuous ceiling."
        }
      ],
      "section": {
        "h2": "Plan the floor area beneath the opening",
        "body": "Include ceiling height and a view showing the route from the door. For work over a tub or fixed island, the proposal should identify access protection and the person responsible for clearing the room."
      }
    },
    {
      "slug": "wall-to-ceiling-joint-repair-nyc",
      "title": "Wall to ceiling joint repair",
      "summary": "A split at the inside angle can extend across two finishes. Define the length of the joint and whether the ceiling, wall or both surfaces need repainting.",
      "scope": [
        "Affected length and adjoining rooms",
        "Prior movement or moisture assessment",
        "Ceiling and wall colors at the joint"
      ],
      "example": "A white ceiling meeting a dark wall needs a crisp new paint line after a joint repair. Include both finishes in the sample and quote.",
      "cost": "Long continuous joints, crown molding and contrasting finishes affect access and cut-in time.",
      "q": "Can a changing gap be filled during a repaint?",
      "a": "Report movement first. An appropriate assessment determines whether the junction is ready for decorative finishing.",
      "pricing": [
        {
          "item": "Junction length",
          "range": "Mark the affected run and any intersecting trim."
        },
        {
          "item": "Color breaks",
          "range": "Price the ceiling side and wall side with their own stopping points."
        }
      ],
      "section": {
        "h2": "Mark changes of plane on the elevation",
        "body": "Identify the inside corner, length of split and any trim crossing it. Label which side belongs to a different room or color scheme. This prevents a ceiling-only allowance from becoming an unexpected wall repaint."
      }
    },
    {
      "slug": "textured-ceiling-patch-matching-nyc",
      "title": "Textured ceiling patch matching",
      "summary": "Arrange a texture sample before pricing the blend across a repaired ceiling. Existing texture, age and light direction influence how visible a local patch will be.",
      "scope": [
        "Original texture and coating history",
        "Material assessment before disturbance",
        "Sample area and approval conditions"
      ],
      "example": "Where an old patch sits near a pendant, switch the normal light on for the sample review. A texture that looks close in daylight can cast a different shadow at night.",
      "cost": "Sample preparation, overhead access and the boundary of the final coat are separate pricing decisions.",
      "q": "Should I scrape off a piece for a sample?",
      "a": "Leave existing material undisturbed. Supply photos and any building records so the contractor can identify the assessment required first.",
      "pricing": [
        {
          "item": "Trial area",
          "range": "Price a sample including the transition to the retained finish."
        },
        {
          "item": "Final coating",
          "range": "Compare coating the local blend with repainting to a beam or room break."
        }
      ],
      "section": {
        "h2": "Review texture at two distances",
        "body": "At arm's length, compare pattern size and spacing. From the normal seating area, look for a visible boundary around the patch. Record both judgments before extending the coating across the ceiling."
      }
    }
  ],
  "guides": [
    {
      "project": "residential-ceiling-cutout-repair-nyc",
      "slug": "how-to-estimate-ceiling-opening-dimensions-from-floor-level",
      "title": "How to estimate ceiling opening dimensions from floor level",
      "answer": "Give approximate dimensions only when you can do so from a safe position. A room sketch with known floor measurements can locate the opening without reaching overhead.",
      "action": "Include ceiling height from building drawings if available. Mark uncertain dimensions as estimates for the contractor to verify on site.",
      "example": "In a narrow bathroom, the position over a tub may affect access more than an extra inch of opening width. Show the tub outline on the sketch.",
      "fields": [
        "Room footprint",
        "Opening position",
        "Floor obstacles"
      ],
      "sample": [
        "Bathroom roughly 5 by 8 feet",
        "Opening near shower end, dimensions approximate",
        "Tub and vanity below; no clear landing area"
      ]
    },
    {
      "project": "residential-ceiling-cutout-repair-nyc",
      "slug": "who-closes-the-ceiling-after-upstairs-plumbing-work",
      "title": "Who closes the ceiling after upstairs plumbing work?",
      "answer": "Identify who approves closure, who restores the assembly and who paints the ceiling. These roles can belong to different people on an apartment repair.",
      "action": "Request a written handoff identifying any inspection or access still pending. Ask management who can release the downstairs room for work.",
      "example": "The leak may be fixed upstairs while the downstairs ceiling is still wet or awaiting inspection. Record both conditions before setting a finish date.",
      "fields": [
        "Source repair contact",
        "Closure approval",
        "Downstairs access window"
      ],
      "sample": [
        "Building plumber, repair record attached",
        "Inspection pending for opening above tub",
        "Resident can provide access Wednesday morning"
      ]
    },
    {
      "project": "residential-ceiling-cutout-repair-nyc",
      "slug": "where-should-an-open-plan-ceiling-repaint-stop",
      "title": "Where should an open-plan ceiling repaint stop?",
      "answer": "Trace the continuous ceiling from the repair to a physical break such as a beam, soffit or doorway. An open kitchen and living room may share one uninterrupted plane.",
      "action": "Mark a proposed stopping line on a wide photograph and get a separate price for extending past it. Compare both options under the room's usual light.",
      "example": "A kitchen ceiling patch can be only a few feet wide while the next practical paint break is at the far end of the living room.",
      "fields": [
        "Repair footprint",
        "First physical break",
        "Alternate full-plane price"
      ],
      "sample": [
        "Opening above kitchen island",
        "Living-room beam is nearest physical break",
        "Request alternate price through dining alcove"
      ]
    },
    {
      "project": "textured-ceiling-patch-matching-nyc",
      "slug": "what-a-ceiling-texture-sample-can-show-you",
      "title": "What a ceiling texture sample can show you",
      "answer": "A sample tests the size, spacing and relief of the texture as well as its paint finish. Review a dry sample beside the existing surface before agreeing to scale up.",
      "action": "Name the viewing position, daylight conditions and evening fixture used for approval. Record which sample was accepted and who accepted it.",
      "example": "Two samples with the same white paint can read differently under a pendant because their peaks cast different shadows.",
      "fields": [
        "Pattern and relief",
        "Light and viewing angle",
        "Approved sample identifier"
      ],
      "sample": [
        "Low stipple, slightly uneven peaks",
        "Compare beside pendant in daylight and evening",
        "Sample C approved after drying"
      ]
    },
    {
      "project": "wall-to-ceiling-joint-repair-nyc",
      "slug": "how-to-scope-damage-across-a-wall-and-ceiling",
      "title": "How to scope damage across a wall and ceiling",
      "answer": "Treat each surface as a separate finish and the joining angle as a third item. Record whether the damage crosses trim, crown or a change of color.",
      "action": "Sketch the two planes like an unfolded box. Draw the repair in one color and the proposed paint boundary in another.",
      "example": "A stain may cover a ceiling corner and extend halfway down one wall. The two surfaces can need different preparation and different final coat extents.",
      "fields": [
        "Ceiling area",
        "Wall area",
        "Inside angle detail"
      ],
      "sample": [
        "Ceiling corner from door to first beam",
        "Painted wall below, one affected elevation",
        "Dark accent meets white ceiling at inside angle"
      ]
    },
    {
      "project": "residential-ceiling-cutout-repair-nyc",
      "slug": "what-furniture-needs-moving-for-a-ceiling-patch",
      "title": "What furniture needs moving for a ceiling patch?",
      "answer": "The crew needs clear space for access equipment, protection and travel to the opening. A clear spot directly below the damage may be too small for the planned setup.",
      "action": "Send a room photo showing the doorway and large furniture. Agree who moves each item and where it can stay during return visits.",
      "example": "A bed can slide away from a patch yet still block the route from the door. Mark the equipment route and the temporary storage location.",
      "fields": [
        "Access footprint",
        "Furniture owner",
        "Return-visit setup"
      ],
      "sample": [
        "Bed moved by resident before entry",
        "Dresser remains against opposite wall",
        "Crew needs agreed floor route again Friday"
      ]
    },
    {
      "project": "textured-ceiling-patch-matching-nyc",
      "slug": "how-to-compare-ceiling-repair-estimates-line-by-line",
      "title": "How to compare ceiling repair estimates line by line",
      "answer": "Compare what each bidder assumes about access, substrate closure, texture, primer and the final ceiling area. Differences in the last item alone can explain a large price gap.",
      "action": "Rewrite both bids into the same rows. Mark missing items as unanswered and request a written inclusion or exclusion before choosing.",
      "example": "One bid ends with a smooth primed patch. Another includes texture sampling and repainting the entire living-room ceiling. Their totals buy different finished conditions.",
      "fields": [
        "Closure and access",
        "Texture and primer",
        "Final square footage"
      ],
      "sample": [
        "Bid A stops at primed board",
        "Bid B includes sample and texture blend",
        "Ask both for full ceiling to first beam"
      ]
    }
  ]
};
