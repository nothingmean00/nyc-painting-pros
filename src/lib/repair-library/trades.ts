import type { RepairCluster } from "./types";

export const trades: RepairCluster = {
  "wave": 5,
  "parent": "wall-repair-after-electrical-work-nyc",
  "photo": "painting-after-rewiring-wall-repair-handoff",
  "ref": "assembly",
  "projects": [
    {
      "slug": "wall-repair-after-plumbing-access-nyc",
      "title": "Wall repair after plumbing access",
      "summary": "Close and finish wall openings left for completed pipe work once the plumber or building releases them. Map valves, cleanouts and access doors before pricing board and paint.",
      "scope": [
        "Trade completion and inspection status",
        "Permanent access points",
        "Surrounding tile, cabinets and painted surfaces"
      ],
      "example": "A valve opening inside a vanity can stay accessible while a separate bedroom-side opening is closed. Label both sides so the scope follows the plumbing handoff.",
      "cost": "Multiple wall materials and working inside cabinets change the closure and finish allowance.",
      "q": "Can the painter decide whether a valve can be covered?",
      "a": "The responsible trade identifies what must stay accessible. Finish work follows the approved access detail.",
      "pricing": [
        {
          "item": "Opening schedule",
          "range": "List released openings and those held for inspection separately."
        },
        {
          "item": "Access detail",
          "range": "Distinguish a fixed board closure from finishing around a service door."
        }
      ],
      "section": {
        "h2": "Mark every opening on the trade release",
        "body": "Use P1, P2 or another shared identifier on both the plumber's handoff and the finish quote. A building release should correspond to the opening being closed, particularly when a valve or inspection point remains nearby."
      }
    },
    {
      "slug": "wall-finishing-after-hvac-installation-nyc",
      "title": "Wall finishing after HVAC installation",
      "summary": "New line sets, controls and equipment can leave visible cuts in previously painted walls. Scope the decorative work after commissioning and service access are confirmed.",
      "scope": [
        "Installer handoff and service clearances",
        "Chase, sleeve and control positions",
        "Finish around visible equipment"
      ],
      "example": "A wall-mounted unit can hide part of a patch while its service cover still needs clearance. Mark that clearance before selecting the finish boundary.",
      "cost": "Access around installed equipment and the number of separate paint planes affect the bid.",
      "q": "Does the finish crew move the equipment?",
      "a": "Any removal or adjustment belongs with the responsible installer. Record what access will be available for finishing.",
      "pricing": [
        {
          "item": "Equipment clearances",
          "range": "Price only work reachable with equipment in its agreed position."
        },
        {
          "item": "Paint planes",
          "range": "Separate an exposed chase face from the surrounding wall elevation."
        }
      ],
      "section": {
        "h2": "Check the finish with service covers in place",
        "body": "Have the installer identify the visible area when covers are closed and the clearance needed when they are open. Use that marked elevation to specify protection, finish limits and final access checks."
      }
    },
    {
      "slug": "wall-repair-after-built-in-removal-nyc",
      "title": "Wall repair after built-in removal",
      "summary": "Removing a bookcase or banquette can expose unfinished wall, mounting damage and missing trim. Define the surfaces the new furniture plan will leave visible.",
      "scope": [
        "Former footprint and fastener locations",
        "Missing base or casing runs",
        "Existing wall finish outside the footprint"
      ],
      "example": "A shorter replacement bookcase exposes the old side edges and a strip at the top. Mark its final dimensions to avoid pricing a finish that ends in view.",
      "cost": "Rebuilding the wall plane and replacing missing trim are distinct allowances to compare.",
      "q": "Can you quote before the unit is removed?",
      "a": "The footprint supports a preliminary scope. Confirm substrate, adhesive and trim conditions after removal before fixing the final scope.",
      "pricing": [
        {
          "item": "Footprint preparation",
          "range": "Record each fixing row, exposed substrate and adhesive zone."
        },
        {
          "item": "Trim and finish",
          "range": "Break out missing baseboard and the final visible wall area."
        }
      ],
      "section": {
        "h2": "Identify the floor and trim gaps",
        "body": "Former built-ins can leave missing baseboard, cut flooring or unpainted returns. List these as separate items so the owner can choose between refinishing the visible wall now and waiting for replacement millwork."
      }
    }
  ],
  "guides": [
    {
      "project": "wall-repair-after-plumbing-access-nyc",
      "slug": "what-to-get-from-the-plumber-before-closing-a-wall",
      "title": "What to get from the plumber before closing a wall",
      "answer": "Ask which opening can close, whether tests or inspections remain and what must stay accessible. Keep a dated copy of the response with the room photo.",
      "action": "Have the plumber label each opening individually. Include the building contact when management controls access or the closure schedule.",
      "example": "A repair can pass its pressure test while a nearby cleanout still needs an access door. One blanket approval for the room misses that detail.",
      "fields": [
        "Opening identifier",
        "Release and date",
        "Permanent access detail"
      ],
      "sample": [
        "Opening P3 behind vanity",
        "Plumber approved test, inspection booked Tuesday",
        "Leave valve behind removable access door"
      ]
    },
    {
      "project": "wall-finishing-after-hvac-installation-nyc",
      "slug": "which-hvac-openings-need-to-remain-accessible",
      "title": "Which HVAC openings need to remain accessible?",
      "answer": "Have the installer mark covers, connections and controls that require future service. Decorative work should end at the clearances supplied for the installed equipment.",
      "action": "Request a marked photograph or equipment drawing and save it with the finish scope. Ask who removes protection and checks service access at handoff.",
      "example": "A painted cover can still be removable, but filling its perimeter with compound may prevent service. Identify the movable part and its fixed surround.",
      "fields": [
        "Service point",
        "Required clearance",
        "Handoff check"
      ],
      "sample": [
        "Indoor unit service cover",
        "Installer drawing marks right-side clearance",
        "Check cover opens after finish work"
      ]
    },
    {
      "project": "wall-repair-after-built-in-removal-nyc",
      "slug": "what-removing-a-built-in-can-reveal-behind-it",
      "title": "What removing a built-in can reveal behind it",
      "answer": "A cabinet can conceal unfinished wall, unpainted stripes, adhesive, missing baseboard or earlier patches. Photograph the empty footprint before a replacement arrives.",
      "action": "List wall surface, floor edge and trim as separate lines. Identify which areas the next installation will conceal permanently.",
      "example": "Removing a wall-to-wall desk may uncover an unfinished strip at baseboard height. A wall-only patch quote will leave that strip unresolved.",
      "fields": [
        "Wall condition",
        "Trim gaps",
        "New furniture outline"
      ],
      "sample": [
        "Patchy joint compound behind desk",
        "Thirty inches of baseboard missing",
        "New desk is narrower than former footprint"
      ]
    },
    {
      "project": "wall-repair-after-plumbing-access-nyc",
      "slug": "how-to-scope-a-repair-where-tile-meets-painted-wall",
      "title": "How to scope a repair where tile meets painted wall",
      "answer": "Define the exact transition between trades. Tile backing, waterproofing and trim details need confirmation before the painter takes responsibility for the exposed wall finish.",
      "action": "Mark the last intact tile and the first painted surface on a photograph. Ask each contractor to name the edge delivered to the next trade.",
      "example": "A plumbing cut beside a backsplash can be closed on the painted side while a tile contractor still needs access on the other side.",
      "fields": [
        "Tile contractor limit",
        "Painted edge",
        "Sequence and release"
      ],
      "sample": [
        "Tile contractor completes backsplash edge",
        "Painter finishes above edge to ceiling",
        "Wait for approved trim detail at return"
      ]
    },
    {
      "project": "wall-finishing-after-hvac-installation-nyc",
      "slug": "who-owns-the-final-repaint-on-a-multi-trade-repair",
      "title": "Who owns the final repaint on a multi-trade repair?",
      "answer": "Put one named party against each finish step, including closure, surface preparation and the last coat. Confirm who handles damage found after installation.",
      "action": "Circulate a short handoff list with the room, ready date and final paint boundary. Ask for an explicit response from the party assigned the last coat.",
      "example": "An installer may promise a paint-ready patch while the tenant expects a wall matching the rest of the room. Write both deliverables into the assignment.",
      "fields": [
        "Trade deliverable",
        "Next responsible party",
        "Final approval contact"
      ],
      "sample": [
        "HVAC installer releases exposed chase",
        "Painter finishes chase and east wall",
        "Facilities manager accepts finish sample"
      ]
    },
    {
      "project": "wall-repair-after-plumbing-access-nyc",
      "slug": "how-to-mark-access-panels-in-a-wall-repair-scope",
      "title": "How to mark access panels in a wall repair scope",
      "answer": "Give each panel a location and a required opening direction. Define the frame finish and the paintable panel face with the building or trade responsible for access.",
      "action": "Record the product or panel type if known and mark any edges that must remain free. Check operation again at handoff.",
      "example": "A closet shelf added after painting may prevent the panel from swinging open. Review the proposed shelf position on the same sketch.",
      "fields": [
        "Panel position",
        "Swing or removal path",
        "Edge finish"
      ],
      "sample": [
        "Hall closet, panel AP2",
        "Door must swing past shelf end",
        "Frame painted, perimeter joint free"
      ]
    },
    {
      "project": "wall-repair-after-built-in-removal-nyc",
      "slug": "what-to-inspect-before-the-finishing-crew-returns",
      "title": "What to inspect before the finishing crew returns",
      "answer": "Walk the released area from the doorway to the repair. Check trade completion, remaining temporary protection, material condition and which edges are now exposed.",
      "action": "Use a dated handoff photo for each surface. Identify anything awaiting inspection and keep that item off the finish schedule until released.",
      "example": "A built-in may be gone and the wall accessible while an electrician still needs an opening behind the old desk. Mark the open item separately.",
      "fields": [
        "Area ready",
        "Area held and reason",
        "Next responsible contact"
      ],
      "sample": [
        "Wall behind old cabinets released",
        "East opening awaiting electrician",
        "Super to confirm inspection on Thursday"
      ]
    }
  ]
};
