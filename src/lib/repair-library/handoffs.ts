import type { RepairCluster } from "./types";

export const handoffs: RepairCluster = {
  "wave": 10,
  "parent": "water-stain-repainting-nyc",
  "photo": "water-stain-returns-after-painting",
  "ref": "moisture",
  "projects": [
    {
      "slug": "multi-unit-finish-repair-after-a-resolved-leak-nyc",
      "intake": "water",
      "title": "Multi-unit finish repair after a resolved leak",
      "summary": "Coordinate finish repairs across affected apartments once each area has been assessed and released. Track the source repair separately from the rooms ready for painting.",
      "scope": [
        "Source repair record and affected stack",
        "Unit-specific release and access",
        "Surface replacement and repaint limits"
      ],
      "example": "The upstairs bathroom may be ready while the downstairs ceiling remains under review. Issue separate work releases for each unit so the finish schedule follows the evidence.",
      "cost": "Access across households, varied substrates and separate finish schedules determine the coordinated bid.",
      "q": "Does one dry unit release the whole stack?",
      "a": "Each affected area needs its own condition and handoff record before decorative work proceeds.",
      "pricing": [
        {
          "item": "Unit releases",
          "range": "Price areas with confirmed readiness and list held units separately."
        },
        {
          "item": "Finish schedule",
          "range": "Separate repairs, stain treatment and repaint boundaries per room."
        }
      ],
      "section": {
        "h2": "Follow the release through the stack",
        "body": "Tie the source record to each affected room without assuming identical conditions. List what is ready for decorative finishing and who owns the next action in any held unit."
      }
    },
    {
      "slug": "wall-finishing-after-remediation-clearance-nyc",
      "intake": "water",
      "title": "Wall finishing after remediation clearance",
      "summary": "Request a decorative finish estimate for areas released by the responsible remediation professional. Use their documented boundaries to define board preparation, primer and paint.",
      "scope": [
        "Released area and responsible professional",
        "Remaining substrate or replacement work",
        "Approved access and finish schedule"
      ],
      "example": "A clearance covering one bedroom does not establish readiness of an adjacent closet. Match the room identifiers in the record to those in the proposed finish work.",
      "cost": "Scope depends on what the remediation team actually delivers, including bare framing, installed board or a paint-ready surface.",
      "q": "Does this estimate provide remediation or clearance?",
      "a": "The request is for subsequent surface finishing. The responsible specialists provide any required assessment, remediation and clearance.",
      "pricing": [
        {
          "item": "Incoming surface",
          "range": "Identify framing, bare board or paint-ready finish delivered by the prior team."
        },
        {
          "item": "Remaining decoration",
          "range": "Price approved surface work only within the documented release."
        }
      ],
      "section": {
        "h2": "Read the delivered condition literally",
        "body": "If the handoff names exposed framing, the next scope differs from one delivered with finished joints. Identify assembly restoration and inspections separately from the finish coat. Match each proposed surface to its release."
      }
    },
    {
      "slug": "wall-repair-after-building-riser-work-nyc",
      "title": "Wall repair after building riser work",
      "summary": "Plan wall closure and repainting along a riser project by floor, opening and trade release. Keep required access panels and assembly details attached to each work order.",
      "scope": [
        "Riser stack and opening identifiers",
        "Trade, inspection and assembly releases",
        "Access panel and unit finish requirements"
      ],
      "example": "A riser replacement may cross similar kitchens while some owners have tile and others have painted returns. Note each exception before repeating the allowance.",
      "cost": "Repeated layouts can share setup, but access failures, different finishes and release dates affect each unit.",
      "q": "Can all riser openings be closed together?",
      "a": "Only openings with the required trade and building releases can enter the closure batch. Track the others as pending.",
      "pricing": [
        {
          "item": "Typical opening",
          "range": "Agree assembly, panel and finish for one representative location."
        },
        {
          "item": "Exceptions",
          "range": "Quote different substrates, unavailable units and phased releases separately."
        }
      ],
      "section": {
        "h2": "Build a stack schedule from actual openings",
        "body": "Record the unit, opening number, trade release and required service panel. Verify the typical finish detail in one unit before repeating it in apartments with different tile, trim or wall materials."
      }
    }
  ],
  "guides": [
    {
      "project": "multi-unit-finish-repair-after-a-resolved-leak-nyc",
      "slug": "which-records-help-a-painter-quote-work-after-a-leak",
      "title": "Which records help a painter quote work after a leak?",
      "answer": "Collect the source repair record, affected surfaces and any assessment or release covering the work area. A stain photo helps locate the finish work but cannot establish readiness.",
      "action": "Summarize who addressed the source and who confirmed the area can move to finishing. Redact occupant and insurance details the estimator does not need.",
      "example": "A plumbing invoice naming the upstairs valve may document the cause while a separate record identifies the downstairs ceiling ready for repair.",
      "fields": [
        "Source and repair date",
        "Affected surface",
        "Release contact"
      ],
      "sample": [
        "Upstairs valve repair recorded Monday",
        "Living-room ceiling below marked on sketch",
        "Building contact awaiting material assessment"
      ]
    },
    {
      "project": "multi-unit-finish-repair-after-a-resolved-leak-nyc",
      "slug": "how-to-map-leak-damage-across-apartment-floors",
      "title": "How to map leak damage across apartment floors",
      "answer": "Give each affected room its own record linked to a stack or incident identifier. Record where water was observed and which surfaces have been assessed.",
      "action": "Use a floor-by-floor matrix and mark unknown conditions explicitly. Avoid inferring damage in one apartment solely from staining in another.",
      "example": "A kitchen ceiling below the source and a closet wall beside it may have different substrates and readiness dates. They need separate rows.",
      "fields": [
        "Floor and room",
        "Observed condition",
        "Assessment and status"
      ],
      "sample": [
        "6B kitchen to 5B ceiling",
        "Stain seen in 5B, condition of closet unknown",
        "5B ceiling under assessment, closet uninspected"
      ]
    },
    {
      "project": "wall-finishing-after-remediation-clearance-nyc",
      "slug": "what-to-request-before-painting-after-remediation",
      "title": "What to request before painting after remediation",
      "answer": "Ask the responsible specialist which areas have been released, on what date and with what remaining conditions. Use the terms and boundaries in their handoff.",
      "action": "Compare the release with the proposed finish scope. Refer missing rooms, unresolved moisture and conflicting instructions back to the responsible professional.",
      "example": "A record identifying an east bedroom wall does not automatically include the wall inside a neighboring closet. Seek clarification before including that surface.",
      "fields": [
        "Released location",
        "Conditions or exclusions",
        "Responsible signatory"
      ],
      "sample": [
        "East wall of guest bedroom",
        "Closet excluded from supplied record",
        "Responsible specialist to clarify extent"
      ]
    },
    {
      "project": "wall-finishing-after-remediation-clearance-nyc",
      "slug": "how-to-separate-material-replacement-from-decorative-finishing",
      "title": "How to separate material replacement from decorative finishing",
      "answer": "Identify the physical state delivered at each handoff: exposed framing, installed board, finished joints, primer or completed paint. Each stage has a different responsible party and price.",
      "action": "Have bidders assign every stage once. Specify the assembly separately where rated construction or specialist requirements apply.",
      "example": "One bid may include new board while the painter assumes board is already finished. Align the handoff condition before comparing the two totals.",
      "fields": [
        "Incoming condition",
        "Work included",
        "Outgoing finish"
      ],
      "sample": [
        "Dry installed board supplied by prior trade",
        "Finisher prices joints, primer and wall coat",
        "Final finish to doorway on approved elevation"
      ]
    },
    {
      "project": "wall-repair-after-building-riser-work-nyc",
      "slug": "what-to-record-before-closing-building-riser-openings",
      "title": "What to record before closing building riser openings",
      "answer": "Before closure, identify the opening, work behind it, required approvals and permanent access. The finishing crew needs a release for the specific opening.",
      "action": "Match trade references and inspection status to the unit schedule. Ask the responsible professional to identify any rated assembly requirements before closure.",
      "example": "Two openings on the same floor may serve different systems. A release for the hot-water riser does not authorize closing the other opening.",
      "fields": [
        "Stack and opening ID",
        "Required approvals",
        "Panel and assembly detail"
      ],
      "sample": [
        "Stack C, unit 3A, opening 2",
        "Plumbing release received; building review pending",
        "Removable panel required at valve"
      ]
    },
    {
      "project": "wall-repair-after-building-riser-work-nyc",
      "slug": "how-to-phase-finish-work-as-apartments-become-available",
      "title": "How to phase finish work as apartments become available",
      "answer": "Schedule by readiness as well as geography. A unit enters the finish batch when work behind the wall, required checks and resident access all line up.",
      "action": "Keep a short ready list and a separate hold list with an owner and next action. Reconfirm access before ordering the day's crew sequence.",
      "example": "Units 3A and 5A may be ready on Tuesday while 4A awaits a trade. Group the ready units without losing the held unit's follow-up date.",
      "fields": [
        "Unit ready date",
        "Access confirmation",
        "Hold owner and next action"
      ],
      "sample": [
        "3A and 5A released Tuesday",
        "Both occupants confirmed morning access",
        "4A held for inspection, super follows up"
      ]
    },
    {
      "project": "multi-unit-finish-repair-after-a-resolved-leak-nyc",
      "slug": "a-managers-closeout-checklist-after-a-multi-unit-leak",
      "title": "A manager's closeout checklist after a multi-unit leak",
      "answer": "Close the finishing work unit by unit. Collect approvals, photos, product details and any unresolved conditions that belong to another party.",
      "action": "Keep the incident record and each decorative work order linked. Identify who receives follow-up reports if staining or other conditions change after completion.",
      "example": "A manager can sign off a completed wall repaint while retaining an open maintenance item for a separate fixture. Label each item so the closeout record remains accurate.",
      "fields": [
        "Unit and completed finish",
        "Open issues and owner",
        "Record location and date"
      ],
      "sample": [
        "5B living-room ceiling accepted",
        "Closet fixture remains with maintenance",
        "Product record filed with incident work order"
      ]
    }
  ]
};
