import type { RepairCluster } from "./types";

export const commercial: RepairCluster = {
  "wave": 9,
  "parent": "office-move-out-painting-nyc",
  "photo": "office-move-out-painting-checklist",
  "ref": "paint",
  "projects": [
    {
      "slug": "office-partition-damage-repair-nyc",
      "title": "Office partition damage repair",
      "summary": "Scope damage by partition type, workstation access and the tenant's finish obligations. Identify any performance-rated assembly before authorizing closure.",
      "scope": [
        "Partition type and drawing reference",
        "Furniture, data and equipment clearance",
        "Landlord finish standard and handback date"
      ],
      "example": "A partition between workstations and a corridor partition can look alike while having different assembly requirements. Ask facilities to identify each on the plan.",
      "cost": "Workstation moves, off-hours setup and repainting continuous elevations affect the price.",
      "q": "Are glazed or demountable partitions included?",
      "a": "Identify proprietary systems for specialist review. The quote should name the painted surfaces and any supplier-controlled work.",
      "pricing": [
        {
          "item": "Facilities access",
          "range": "Separate desk moves, IT releases and protection from board repair."
        },
        {
          "item": "Reinstatement",
          "range": "Confirm assembly and landlord finish requirements for each partition."
        }
      ],
      "section": {
        "h2": "Check who controls the partition",
        "body": "Facilities can identify a demountable system, tenant improvement or landlord-controlled wall. Record the assembly owner and any approved repair detail before estimating work around outlets, glazing or seals."
      }
    },
    {
      "slug": "retail-wall-repair-after-fixture-removal-nyc",
      "title": "Retail wall repair after fixture removal",
      "summary": "Plan the finish left behind by slatwall, shelving or display hardware. Record anchor rows, adhesive coverage and the next merchandising layout.",
      "scope": [
        "Fixture footprint and fixing pattern",
        "Wall exposed by new layout",
        "Store hours and merchandise protection"
      ],
      "example": "A replacement display can conceal the center while leaving an old adhesive stripe above it. Overlay the new display height on the surveyed elevation.",
      "cost": "Dense fixing patterns and restricted access between display installations affect prep and return visits.",
      "q": "Can the estimate be made before de-fixturing?",
      "a": "Use drawings and visible edges for a preliminary allowance. Reconfirm hidden wall conditions once fixtures are removed.",
      "pricing": [
        {
          "item": "De-fixturing",
          "range": "Distinguish visible fixing holes from concealed adhesive or board loss."
        },
        {
          "item": "Reopening",
          "range": "Price available work windows and handoff before merchandising resumes."
        }
      ],
      "section": {
        "h2": "Overlay the next merchandising layout",
        "body": "Trace retained and replacement fixtures onto an elevation photograph. Request a price for the newly exposed surface, then a separate price for the entire display wall if the brand finish needs continuity."
      }
    },
    {
      "slug": "restaurant-dining-room-wall-repair-nyc",
      "title": "Restaurant dining room wall repair",
      "summary": "Divide the dining room into repair zones with clear handback dates and boundaries around seating, service stations and fixed banquettes.",
      "scope": [
        "Service periods and available zones",
        "Protection and separation plan",
        "Wall finish at seating and service points"
      ],
      "example": "One damaged wall behind a fixed banquette can require a different access plan from a chair-height scrape on an open wall. Show both on the seating plan.",
      "cost": "Repeated setup, furniture handling and the time available before reopening drive phasing costs.",
      "q": "When can a dining zone reopen?",
      "a": "The operator and contractor should agree the cleanup, drying, ventilation and access conditions for the selected products before service resumes.",
      "pricing": [
        {
          "item": "Work zone",
          "range": "State seats and service stations affected during each stage."
        },
        {
          "item": "Handback",
          "range": "Include protection removal and product-specific return-to-use coordination."
        }
      ],
      "section": {
        "h2": "Price a zone that can be handed back",
        "body": "Define each zone by a physical break and service route. Record what the operator must remove and how completion is checked before tables, menus and service items return."
      }
    }
  ],
  "guides": [
    {
      "project": "retail-wall-repair-after-fixture-removal-nyc",
      "slug": "what-to-record-before-retail-wall-fixtures-come-down",
      "title": "What to record before retail wall fixtures come down",
      "answer": "Capture the full elevation, fixing layout and new merchandising line. This gives the estimator a starting allowance even when the wall is largely concealed.",
      "action": "Mark which fixtures are retained and who removes lighting, power or data connections. Schedule a second condition check immediately after removal.",
      "example": "A display rail may hide closely spaced anchors across a whole wall. Taking only an image of the end bracket understates the footprint.",
      "fields": [
        "Fixture elevation",
        "Removal responsibility",
        "Post-removal survey"
      ],
      "sample": [
        "North display wall, 14-foot rail",
        "Store fixture team removes power and rail",
        "Survey before new shelving is delivered"
      ]
    },
    {
      "project": "office-partition-damage-repair-nyc",
      "slug": "how-to-scope-wall-repairs-around-office-workstations",
      "title": "How to scope wall repairs around office workstations",
      "answer": "Map each workstation that blocks the repair, the equipment owner and the clearance the crew needs. Identify when desks must return to service.",
      "action": "Separate IT disconnection, furniture movement and finish work on the schedule. Ask facilities to approve the sequence before confirming a night shift.",
      "example": "A desk can move several inches while a fixed cable tray still prevents access to the base of the wall. Mark fixed equipment separately.",
      "fields": [
        "Workstation ID",
        "Equipment owner",
        "Clear access period"
      ],
      "sample": [
        "Desk bank B beside meeting room",
        "IT team isolates monitors Tuesday evening",
        "Facilities provides clear access until morning"
      ]
    },
    {
      "project": "restaurant-dining-room-wall-repair-nyc",
      "slug": "how-to-divide-a-dining-room-into-repair-zones",
      "title": "How to divide a dining room into repair zones",
      "answer": "Start with service flow, guest circulation and cleanup requirements. The smallest paint section may cross the restaurant's busiest route to the kitchen.",
      "action": "Draw zones on the seating plan and mark which service stations remain active. Ask the operator to approve the protection and reopening sequence.",
      "example": "Closing two booths beside an active server station may disrupt more seats than closing a larger section behind a partition.",
      "fields": [
        "Zone and seat count",
        "Service route",
        "Handoff condition"
      ],
      "sample": [
        "Booths 4–6 out of service",
        "Keep server station and exit route available",
        "Manager inspects before seating returns"
      ]
    },
    {
      "project": "office-partition-damage-repair-nyc",
      "slug": "what-affects-after-hours-wall-repair-pricing",
      "title": "What affects after-hours wall repair pricing?",
      "answer": "An evening shift can add repeated protection, restricted deliveries and waiting time between finish stages. Ask for a schedule and a price per work window.",
      "action": "Check building access, alarms, elevator availability and who locks up. Distinguish crew hours on site from hours the room must remain undisturbed.",
      "example": "A two-hour access window on three evenings can cost more than one continuous shift even when the damaged area is identical.",
      "fields": [
        "Shift length",
        "Setup per shift",
        "Return access and lockup"
      ],
      "sample": [
        "Three evenings, short access windows",
        "Floor protection removed after each shift",
        "Security signs crew out at agreed time"
      ]
    },
    {
      "project": "office-partition-damage-repair-nyc",
      "slug": "what-does-a-commercial-landlord-need-at-wall-repair-handback",
      "title": "What does a commercial landlord need at wall repair handback?",
      "answer": "Ask the landlord or representative for the agreed condition, paint schedule and inspection process. Written lease-specific directions give the estimator a usable endpoint.",
      "action": "Attach the approved elevation list and identify who accepts repairs. Treat ambiguous reinstatement obligations as a management question before pricing them.",
      "example": "A landlord may accept a patched tenant wall but require a continuous coat on the corridor elevation. Record each instruction against the correct surface.",
      "fields": [
        "Required handback finish",
        "Inspection contact",
        "Outstanding exceptions"
      ],
      "sample": [
        "Return east partition to scheduled white",
        "Landlord representative to inspect Friday",
        "Glazed screen awaiting separate direction"
      ]
    },
    {
      "project": "retail-wall-repair-after-fixture-removal-nyc",
      "slug": "how-to-document-branded-paint-colors-before-a-repair",
      "title": "How to document branded paint colors before a repair",
      "answer": "Collect the actual paint system used in the store, including supplier, base, sheen and application method. A digital brand color alone does not specify a wall coating.",
      "action": "Ask the brand representative to approve a dry sample beside the retained finish. Record the approved product in the store's maintenance file.",
      "example": "A printed brand swatch and a wall painted under warm retail lighting may appear different even when both follow the same brand palette.",
      "fields": [
        "Brand reference",
        "Installed paint system",
        "Sample approver"
      ],
      "sample": [
        "Brand manual lists swatch number",
        "Store records show satin coating on rolled wall",
        "Regional design lead approves trial"
      ]
    },
    {
      "project": "restaurant-dining-room-wall-repair-nyc",
      "slug": "phased-wall-repairs-or-a-short-commercial-closure",
      "title": "Phased wall repairs or a short commercial closure?",
      "answer": "Compare the total disruption as well as the bid. Phasing protects some trading hours but can repeat setup and extend the number of handoffs.",
      "action": "Request two schedules with affected seats or workstations, protection cycles and reopening conditions. Have the operator apply its own trading assumptions.",
      "example": "A restaurant closed one weekday may fit preparation into that window yet still need drying time before service. Check the actual product and access timing.",
      "fields": [
        "Affected capacity",
        "Setup cycles",
        "Time to approved reopening"
      ],
      "sample": [
        "Phase A removes twelve seats per evening",
        "Three protection cycles versus one closure",
        "Operator validates reopening time with estimator"
      ]
    }
  ]
};
