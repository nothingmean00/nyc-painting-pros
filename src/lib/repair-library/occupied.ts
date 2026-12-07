import type { RepairCluster } from "./types";

export const occupied: RepairCluster = {
  "wave": 7,
  "parent": "occupied-apartment-painting-nyc",
  "photo": "living-at-home-during-apartment-painting",
  "ref": "hpd",
  "projects": [
    {
      "slug": "occupied-multi-room-wall-repair-nyc",
      "title": "Occupied multi-room wall repair",
      "summary": "Plan wall repairs around the rooms residents need each day. A written sequence assigns access, protection, drying intervals and the point at which each room can be handed back.",
      "scope": [
        "Room availability by day",
        "Furniture protection and household access",
        "Return visits and handoff conditions"
      ],
      "example": "If one bedroom must remain available overnight, keep its access route outside the active work zone. Agree the handoff with the resident before opening a second room.",
      "cost": "Repeated setup and restricted building hours can change the quote even when the damaged area stays the same.",
      "q": "Can we stay in the apartment throughout?",
      "a": "Describe household needs and building conditions. Suitability depends on the proposed work, protections and applicable requirements reviewed for the actual apartment.",
      "pricing": [
        {
          "item": "Daily setup",
          "range": "Identify rooms that must be cleared and returned to use each day."
        },
        {
          "item": "Sequence",
          "range": "Compare a continuous work area with repeated short visits."
        }
      ],
      "section": {
        "h2": "Work backwards from the first room needed",
        "body": "Name the room that must return to use first and the person who accepts it. Mark where protected furniture will stand during the next stage. Recheck the route to the kitchen and bathroom after each move."
      }
    },
    {
      "slug": "stairwell-wall-damage-repair-nyc",
      "title": "Stairwell wall damage repair",
      "summary": "Document chips and impacts by flight, landing and elevation so a stairwell repair estimate addresses access and the paint line between levels.",
      "scope": [
        "Flight and landing identifiers",
        "Required circulation and protection",
        "Surface damage and paint breaks"
      ],
      "example": "A gouge above a half landing can be unreachable from the floor below. A side photograph showing both steps and the defect helps plan access.",
      "cost": "Safe equipment positioning and keeping required circulation available influence both labor and phasing.",
      "q": "Can the stairs stay in use?",
      "a": "Management and the contractor need to agree a safe access plan. Identify required routes before scheduling a work period.",
      "pricing": [
        {
          "item": "Access equipment",
          "range": "Map the flight, landing width and working height."
        },
        {
          "item": "Phasing",
          "range": "Quote required clean routes and repaint stops by landing."
        }
      ],
      "section": {
        "h2": "Keep flights identifiable during repairs",
        "body": "Assign one label to each flight and landing. Agree where a change of paint color occurs and how circulation is managed while equipment is in place. The building contact should approve the route before work begins."
      }
    },
    {
      "slug": "moving-damage-wall-repair-nyc",
      "title": "Moving damage wall repair",
      "summary": "Map move-related scrapes, dents and broken outside corners before furniture conceals them. Separate fresh damage from marks recorded at move-in.",
      "scope": [
        "Dated damage photos",
        "Room and common-area responsibility",
        "Furniture delivery deadline and repaint limits"
      ],
      "example": "A sofa may scrape the apartment entry and the common corridor in one move. The two walls can have different owners, colors and approval contacts.",
      "cost": "Separate approvals and return access can affect the price more than the number of scuffs.",
      "q": "Can you determine who caused the damage?",
      "a": "The quote identifies visible work. Responsibility or reimbursement is for the parties handling the move and building records.",
      "pricing": [
        {
          "item": "Private apartment",
          "range": "List areas approved by the resident or unit owner."
        },
        {
          "item": "Common circulation",
          "range": "Separate management-controlled walls and building finish standards."
        }
      ],
      "section": {
        "h2": "Separate the two sides of the apartment door",
        "body": "Ask which surfaces are maintained by the building. A common corridor and an apartment interior can require different authorizations even if both were damaged during the same move."
      }
    }
  ],
  "guides": [
    {
      "project": "occupied-multi-room-wall-repair-nyc",
      "slug": "how-to-stage-wall-repairs-when-one-bedroom-must-stay-usable",
      "title": "How to stage wall repairs when one bedroom must stay usable",
      "answer": "Build the schedule around the sleeping room, bathroom route and working hours. A room is usable only when the agreed protection, cleanup and access conditions are met.",
      "action": "Mark one room available for storage and one that must be returned first. Ask which stages need a return visit and who confirms a room can be occupied again.",
      "example": "In a two-bedroom apartment, storing every wrapped item in the second bedroom can prevent the first room from being handed back overnight.",
      "fields": [
        "Room needed overnight",
        "Clear access route",
        "Handoff contact"
      ],
      "sample": [
        "Primary bedroom needed every night",
        "Hallway to bathroom remains accessible",
        "Resident and lead confirm handback"
      ]
    },
    {
      "project": "occupied-multi-room-wall-repair-nyc",
      "slug": "which-belongings-should-move-before-wall-patching-begins",
      "title": "Which belongings should move before wall patching begins?",
      "answer": "Start with the work wall, the route into the room and nearby surfaces that catch dust. Agree who handles fragile items, electronics and fixed furnishings.",
      "action": "Make two lists: items the occupant will remove and items the crew has agreed to protect. Photograph the cleared area before work begins.",
      "example": "Moving a bookshelf away from the wall helps access but leaves loose books in the protection area. Box the contents or agree where they will be covered.",
      "fields": [
        "Item and owner",
        "Temporary location",
        "Protection responsibility"
      ],
      "sample": [
        "Resident boxes books and removes artwork",
        "Books stored in dining alcove",
        "Crew protects fixed shelving in place"
      ]
    },
    {
      "project": "occupied-multi-room-wall-repair-nyc",
      "slug": "what-walk-up-access-changes-in-a-wall-repair-estimate",
      "title": "What walk-up access changes in a wall repair estimate",
      "answer": "Tell the estimator the floor, stair configuration and where materials can be staged. Carrying boards and protection through tight turns changes setup even on a small repair.",
      "action": "Send photographs of narrow turns without capturing neighbors. Ask the building where materials may be placed during approved hours.",
      "example": "A board section may fit the apartment doorway yet fail to clear the stair landing. Dimensions at the tightest turn are useful before the crew arrives.",
      "fields": [
        "Floor and flights",
        "Tightest turn",
        "Approved staging location"
      ],
      "sample": [
        "Fourth-floor walk-up",
        "Tight turn between second and third floors",
        "Building permits staging inside unit only"
      ]
    },
    {
      "project": "moving-damage-wall-repair-nyc",
      "slug": "how-to-document-moving-damage-before-furniture-arrives",
      "title": "How to document moving damage before furniture arrives",
      "answer": "Take a wide photo and a labeled close-up before unpacking covers the mark. Keep apartment damage and common-area damage in separate records.",
      "action": "Use the move-in checklist or earlier photographs for context. Give the estimator the repair location and deadline without including private claim documents or personal details.",
      "example": "A scrape behind the future sofa position may be easy to repair before delivery but require furniture handling afterward. Record both access windows.",
      "fields": [
        "Time and location",
        "Earlier condition record",
        "Furniture arrival"
      ],
      "sample": [
        "Entry gouge photographed before sofa arrival",
        "Earlier checklist shows entry clear",
        "Delivery reserved for Friday morning"
      ]
    },
    {
      "project": "occupied-multi-room-wall-repair-nyc",
      "slug": "how-to-schedule-patching-within-building-work-hours",
      "title": "How to schedule patching within building work hours",
      "answer": "Ask management for the hours covering setup, noisy preparation, material deliveries and cleanup. Then fit the repair sequence and return visits within those windows.",
      "action": "Record elevator reservations and who can admit the crew on each day. Avoid assuming every permitted hour is available for actual finishing.",
      "example": "A four-hour elevator reservation ending at noon can leave less production time once protection is installed and removed.",
      "fields": [
        "Building hours",
        "Elevator and keys",
        "Return visit date"
      ],
      "sample": [
        "Management allows prep from 10 to 4",
        "Freight elevator reserved 10 to noon",
        "Super admits crew on second visit"
      ]
    },
    {
      "project": "stairwell-wall-damage-repair-nyc",
      "slug": "how-to-map-stairwell-damage-by-landing",
      "title": "How to map stairwell damage by landing",
      "answer": "Use one consistent numbering system based on the direction of travel. Name the flight, the landing above it and the wall on the left or right when ascending.",
      "action": "Take a wide shot from a safe landing and mark each defect with a number on a copy. Keep circulation requirements in the same record.",
      "example": "“Second floor left” may mean two different walls depending on where someone stands. “Flight 1–2, left ascending, upper third” identifies the location.",
      "fields": [
        "Flight and direction",
        "Wall and height",
        "Access restriction"
      ],
      "sample": [
        "Flight 2–3, right while ascending",
        "Gouge at handrail height above half landing",
        "No equipment storage in exit route"
      ]
    },
    {
      "project": "occupied-multi-room-wall-repair-nyc",
      "slug": "what-to-ask-about-dust-controls-in-an-older-nyc-apartment",
      "title": "What to ask about dust controls in an older NYC apartment",
      "answer": "Ask management and the contractor how building age, existing paint records and the planned disturbance affect required protections. Share occupant access needs before scheduling.",
      "action": "Request the work-area plan, who verifies applicable qualifications and how the area is returned to use. NYC HPD publishes safe-work guidance for owners and contractors.",
      "example": "A proposal limited to repainting can change when loose paint or damaged plaster is discovered. Ask who reassesses the scope before preparation expands.",
      "fields": [
        "Building records",
        "Proposed disturbance",
        "Responsible review and clearance"
      ],
      "sample": [
        "Building paint records requested",
        "Planned work involves flaking paint near window",
        "Manager to verify scope and applicable qualified firm"
      ]
    }
  ]
};
