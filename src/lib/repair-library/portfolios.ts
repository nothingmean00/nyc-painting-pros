import type { RepairCluster } from "./types";

export const portfolios: RepairCluster = {
  "wave": 8,
  "parent": "multi-unit-painting-nyc",
  "photo": "multi-unit-painting-scope-matrix",
  "ref": "hpd",
  "projects": [
    {
      "slug": "multi-unit-drywall-repair-programs-nyc",
      "title": "Multi-unit drywall repair programs",
      "summary": "Give each apartment a unit-specific repair list while pricing shared mobilization across the building. Use one record for access, approval, finish color and handback.",
      "scope": [
        "Unit and wall identifiers",
        "Occupied versus vacant access",
        "Per-unit scope approval and closeout"
      ],
      "example": "Ten identical floor plans can still contain ten different patch conditions. Price a representative unit and record the exceptions before applying an allowance elsewhere.",
      "cost": "Mobilization, unique wall counts and failed access attempts belong on separate bid lines.",
      "q": "Can repairs be approved in batches?",
      "a": "Agree the batch size, spending authority and process for condition changes before releasing the first group.",
      "pricing": [
        {
          "item": "Shared mobilization",
          "range": "Identify units available on the same dates and the common protection scope."
        },
        {
          "item": "Unit exceptions",
          "range": "Record finish changes, missed access and written extra authorizations individually."
        }
      ],
      "section": {
        "h2": "Make a representative unit measurable",
        "body": "Select one unit with ordinary access. Record actual wall counts, paint boundaries and return visits, then list differences in subsequent units. A repeat allowance is useful only when exceptions remain visible."
      }
    },
    {
      "slug": "common-hallway-impact-repair-nyc",
      "title": "Common hallway impact repair",
      "summary": "Repair repeated cart and moving damage along shared circulation routes. Identify the traffic pattern as well as the repair location so management can compare phasing options.",
      "scope": [
        "Corridor elevation and impact height",
        "Resident circulation requirements",
        "Paint breaks at doors and corners"
      ],
      "example": "If delivery carts strike the same outside edge, photograph the full cart route. Management can consider a separate protection detail alongside the decorative repair.",
      "cost": "Keeping entrances usable and repeating protection on successive floors affects labor and access.",
      "q": "Can wall protection be included?",
      "a": "List any guard or rail as a separate proposed item for management review with applicable clearances and installation requirements.",
      "pricing": [
        {
          "item": "Traffic management",
          "range": "Price protection and access arrangements per active corridor segment."
        },
        {
          "item": "Repeat floors",
          "range": "Identify matching colors and profiles before applying a typical-floor allowance."
        }
      ],
      "section": {
        "h2": "Follow the traffic route beyond the impact",
        "body": "Look at doors, elevator approaches and tight turns from the perspective of a cart or move. Identify the surfaces requiring repair today and any separate request to review protection at recurring impact points."
      }
    },
    {
      "slug": "vacant-unit-wall-repair-punch-lists-nyc",
      "title": "Vacant unit wall repair punch lists",
      "summary": "Prepare a room-by-room repair list between possession and the next turnover milestone. Tie each line to a finish expectation and a person who can sign it off.",
      "scope": [
        "Vacancy and key release",
        "Condition-based repairs beyond routine prep",
        "Ready-for-showing or handover deadline"
      ],
      "example": "A bedroom ready for photographs can be marked complete while a kitchen wall remains on hold for a plumber. Track the two conditions separately.",
      "cost": "The number of exceptional repairs and the interval before the next trade can matter more than apartment size.",
      "q": "Is the list a full turnover repaint?",
      "a": "It defines specific repairs and their paint boundaries. Include a whole-unit repaint only when the written scope calls for it.",
      "pricing": [
        {
          "item": "Base list",
          "range": "Price approved defects by room and agreed finish boundary."
        },
        {
          "item": "Unreleased items",
          "range": "Keep trade-dependent work separate from the ready-for-showing milestone."
        }
      ],
      "section": {
        "h2": "Give each room its own handback",
        "body": "Mark whether a room is ready for inspection, waiting for another trade or complete. An apartment-wide status can hide one unresolved patch until the next resident's walkthrough."
      }
    }
  ],
  "guides": [
    {
      "project": "multi-unit-drywall-repair-programs-nyc",
      "slug": "a-unit-by-unit-drywall-damage-schedule-for-supers",
      "title": "A unit-by-unit drywall damage schedule for supers",
      "answer": "Give each defect one identifier that carries from first photograph to closeout. A simple schedule prevents one repair from being counted twice during separate walks.",
      "action": "Use columns for unit, room, wall, defect, access, paint and approval. Keep tenant contact details in the building's private system rather than the circulating bid sheet.",
      "example": "Unit 4B can have one approved bedroom patch and a second opening awaiting plumbing. Give each a separate status and responsible person.",
      "fields": [
        "Unit and defect ID",
        "Access and status",
        "Approval owner"
      ],
      "sample": [
        "4B-BR-E01, bedroom east wall",
        "Three anchors, accessible after key release",
        "Building manager signs wall approval"
      ]
    },
    {
      "project": "vacant-unit-wall-repair-punch-lists-nyc",
      "slug": "what-counts-as-extra-patching-in-a-turnover-bid",
      "title": "What counts as extra patching in a turnover bid?",
      "answer": "Define standard preparation with examples and dimensions agreed by both parties. List conditions requiring a separate quote and who may approve it.",
      "action": "Ask each bidder to mark an example unit against the proposed baseline. Attach the accepted example to future work orders.",
      "example": "A few picture-hook holes may fall within routine prep while a former wall cabinet leaves missing board and trim. Explicit examples reduce disputes at invoicing.",
      "fields": [
        "Included condition",
        "Exception and photo",
        "Approver and price"
      ],
      "sample": [
        "Small hook holes in routine prep allowance",
        "Missing cabinet board photographed in kitchen",
        "Manager requests separate repair price"
      ]
    },
    {
      "project": "multi-unit-drywall-repair-programs-nyc",
      "slug": "how-to-photograph-the-same-defect-across-several-units",
      "title": "How to photograph the same defect across several units",
      "answer": "Use a consistent camera position and identifier while preserving the actual differences. Photograph each affected unit even when the floor plans match.",
      "action": "Take one context shot and one detail for every defect. Avoid including residents, door-name labels or household documents in the shared estimate file.",
      "example": "A repeated crack near the same window can vary in length by floor. A photo reused from another unit hides the difference and can misdirect the crew.",
      "fields": [
        "Unit-specific ID",
        "Consistent viewpoint",
        "Dimension or scale"
      ],
      "sample": [
        "5C-W1 east bedroom return",
        "Doorway shot plus close-up with scale",
        "Different affected length from 4C"
      ]
    },
    {
      "project": "multi-unit-drywall-repair-programs-nyc",
      "slug": "how-to-combine-occupied-and-vacant-units-in-one-repair-bid",
      "title": "How to combine occupied and vacant units in one repair bid",
      "answer": "Separate production assumptions for occupied and vacant apartments. Shared materials may reduce setup while resident coordination changes how many rooms can be worked together.",
      "action": "Request separate unit rates or allowances for each access condition. Record who manages appointments and how a missed entry is handled.",
      "example": "Two empty units can stay protected overnight. An occupied unit may need daily cleanup and a clear kitchen route even for the same patch count.",
      "fields": [
        "Occupancy class",
        "Daily handoff",
        "Missed access provision"
      ],
      "sample": [
        "4A vacant, 4B occupied",
        "4B kitchen handed back nightly",
        "Super confirms resident entry the day before"
      ]
    },
    {
      "project": "common-hallway-impact-repair-nyc",
      "slug": "what-to-include-in-a-common-hallway-repair-notice",
      "title": "What to include in a common hallway repair notice",
      "answer": "Tell residents where work will occur, when the area is affected and who can address access needs. Management should review the route and notice before distribution.",
      "action": "Include a floor-by-floor schedule and instructions for reporting an access issue. Update the notice when the active floor changes.",
      "example": "If elevator access is open but one side corridor is being repaired, a notice naming only the entire floor gives residents little usable direction.",
      "fields": [
        "Affected segment",
        "Dates and clear route",
        "Building contact"
      ],
      "sample": [
        "Third floor between lift and east stair",
        "Tuesday morning; west corridor stays clear",
        "Call managing office for access arrangements"
      ]
    },
    {
      "project": "vacant-unit-wall-repair-punch-lists-nyc",
      "slug": "a-wall-repair-sign-off-sheet-for-property-managers",
      "title": "A wall repair sign-off sheet for property managers",
      "answer": "Close each line only after comparing the finished condition to the approved scope. Record the finish boundary and any item still awaiting another trade.",
      "action": "Use one row for defect ID, completion photo, reviewer, date and open issue. Keep a separate status for work completed but awaiting inspection.",
      "example": "A repaired bedroom wall can be complete while the closet access panel still needs a latch from another contractor. Record two different outcomes.",
      "fields": [
        "Completed work",
        "Open dependency",
        "Reviewer and date"
      ],
      "sample": [
        "7D west bedroom wall accepted",
        "Closet latch open with hardware contractor",
        "Super records photo and inspection date"
      ]
    },
    {
      "project": "common-hallway-impact-repair-nyc",
      "slug": "when-recurring-hallway-damage-calls-for-a-finish-review",
      "title": "When recurring hallway damage calls for a finish review",
      "answer": "Repeated impacts at the same height can point to a circulation problem. Use the repair log to compare repeat locations before approving another identical repaint.",
      "action": "Map the height, direction and likely traffic source. Compare maintenance-friendly finish options and any proposed guards with management before pricing a change.",
      "example": "Cart strikes below a chair rail and hand marks beside an elevator present different maintenance problems. Count them separately when reviewing the finish specification.",
      "fields": [
        "Repeat frequency",
        "Impact or wear pattern",
        "Proposed scope change"
      ],
      "sample": [
        "Three cart strikes at same corner this quarter",
        "Impacts cluster below handrail",
        "Review protection detail before next repaint"
      ]
    }
  ]
};
