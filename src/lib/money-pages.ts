import { editorialCover } from "@/lib/editorial-cover";
import { tribecaPages } from "./tribeca-content";
import { repairProjects } from "./repair-library/catalog";
import { november30Pages } from "./november30-content";
import { november24Pages } from "./november24-content";
import { detailMoneyPages } from "./detail-content";
import { novemberProjectPages } from "./november-project-content";
import { railingPages } from "./railing-content";
import { smallRoomBudget, smallDrywallPatchBudget } from "./lead-budget-ranges";
import { coatingMoneyPages } from "./coating-money-pages";
import { wallcoveringMoneyPages } from "./wallcovering-money-pages";
import type { BlogPhoto } from "./blog-images";
// ===========================================================================
// "Money pages" — high commercial-intent landing pages built to capture NYC
// painting search. Each entry is intentionally deep (unique intro, scope, two
// content sections, a cost-guidance table, and unique FAQs) so none are thin.
//
// Existing numeric allowances are editorial planning figures, not a market
// survey. New scopes explain pricing factors; projects are quoted individually.
// ===========================================================================

import { officeTurnoverMoneyPages } from "./office-turnover-content";
import type { IconName } from "@/components/Icons";
import { expansionMoneyPages } from "./expansion-money-pages";
import { roomMoneyPages } from "./room-money-pages";
import { woodworkMoneyPages } from "./woodwork-money-pages";
import { decorativeMoneyPages } from "./decorative-money-pages";
import { projectMoneyPages } from "./project-money-pages";
import { repairMoneyPages } from "./repair-money-pages";

export type MoneyPage = {
  intakeService?: string;
  photo?: BlogPhoto;
  updated?: string;
  slug: string;
  keyword: string;
  icon: IconName;
  title: string; // <title>
  description: string; // meta description
  h1: string;
  lede: string; // hero subtitle
  intro: string[]; // 1–2 opening paragraphs (unique)
  scope: { heading: string; items: string[] }; // what's included
  sections: { h2: string; body: string; bullets?: string[] }[];
  cost: {
    intro: string;
    rows: { item: string; range: string }[];
    note: string;
  };
  faqs: { q: string; a: string }[];
  planningLinks?: { label: string; href: string }[];
  references?: { label: string; href: string }[];
  relatedServices: string[]; // service slugs
  relatedAreas: string[]; // area slugs
  relatedPages?: string[]; // money-page slugs
};

export const moneyPages: MoneyPage[] = [
  ...tribecaPages,
  ...repairProjects,
  ...november30Pages,
  ...november24Pages,
  ...novemberProjectPages,
  ...wallcoveringMoneyPages,
  ...coatingMoneyPages,
  ...detailMoneyPages,
  ...railingPages,
  ...officeTurnoverMoneyPages,
  ...expansionMoneyPages,
  ...roomMoneyPages,
  ...woodworkMoneyPages,
  ...decorativeMoneyPages,
  ...projectMoneyPages,
  ...repairMoneyPages,
  // 1 ---------------------------------------------------------------------
  {
    slug: "interior-painting-manhattan",
    keyword: "interior painters Manhattan",
    icon: "roller",
    title: "Interior Painters in Manhattan | Apartments, Co-ops & Condos",
    description:
      "Professional interior painting in Manhattan — pre-war co-ops, condo combinations and high-floor apartments. Dust-controlled prep, premium low-VOC finishes, building paperwork coordination. Free estimate.",
    h1: "Interior painting in Manhattan",
    lede: "Pre-war co-ops, condo combinations, and high-floor apartments — with defined preparation, careful protection, and a coordinated finish handoff.",
    intro: [
      "Manhattan interiors come with their own rulebook: tight freight-elevator windows, strict building hours, mandatory Certificates of Insurance, and plaster walls that have seen a century of repaints. We handle all of it so your only job is choosing the color.",
      "Whether it's a studio refresh on the Upper East Side or a full pre-sale repaint of a Tribeca loft, our crews protect every floor and fixture, prime properly, and lay down even, durable coats that look flawless under Manhattan's unforgiving natural light.",
    ],
    scope: {
      heading: "What a Manhattan interior project includes",
      items: [
        "Full floor, furniture and fixture masking and protection",
        "Patching, sanding and priming of plaster and drywall",
        "Crisp cut-ins at trim, crown molding and ceilings",
        "Two coats of premium low-VOC Benjamin Moore or Sherwin-Williams",
        "Building insurance requirements reviewed; work within approved hours",
        "Daily clean-up and a spotless final walkthrough",
      ],
    },
    sections: [
      {
        h2: "Built for Manhattan buildings and boards",
        body: "Most Manhattan co-ops and condos require a Certificate of Insurance naming the building and managing agent before work begins. Confirm the required limits and wording before scheduling. We coordinate permitted work hours, freight-elevator access, and paperwork with building management; approval timing depends on the building and insurer.",
      },
      {
        h2: "Plaster, prep, and a finish that lasts",
        body: "Pre-war plaster cracks, settles, and telegraphs every shortcut. We don't just paint over it — we stabilize cracks, skim where needed, and prime so the finish coat lands smooth and stays that way.",
        bullets: [
          "Hairline crack assessment and a defined repair approach",
          "Level skim coating on damaged or previously papered walls",
          "Stain-blocking primer for water marks and old repairs",
        ],
      },
    ],
    cost: {
      intro:
        "Manhattan interior pricing depends on square footage, ceiling height, prep level, and finish. Typical ranges to orient you:",
      rows: [
        { item: "Studio / 1-bedroom repaint", range: "$2,500 – $5,500" },
        { item: "2-bedroom apartment", range: "$4,500 – $9,000" },
        { item: "Single room or accent wall", range: "$650 – $1,800" },
        { item: "Walls, ceilings & trim (per sq ft)", range: "$4 – $9 / sq ft" },
      ],
      note: "Every Manhattan project is quoted individually after we review photos or walk the space. Your written estimate is free and itemized — no hidden fees.",
    },
    faqs: [
      {
        q: "Do you provide Certificates of Insurance for Manhattan buildings?",
        a: "Share the required limits and additional-insured wording during the estimate. Confirm the documentation and building acceptance before work begins.",
      },
      {
        q: "Can you work within my co-op's permitted hours?",
        a: "Absolutely. Most Manhattan buildings allow work on weekdays within set hours. We schedule crews to those windows and coordinate freight-elevator reservations with your managing agent.",
      },
      {
        q: "How long does it take to paint a Manhattan apartment?",
        a: "A typical 1–2 bedroom takes 2–4 working days including prep, two finish coats, and cleanup. We confirm an exact timeline in your written estimate.",
      },
      {
        q: "Do I need to leave during the work?",
        a: "No. We seal off active rooms with plastic, contain dust, and use low-VOC paints, so most clients stay in their apartment throughout the project.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair", "wallpaper-removal"],
    relatedAreas: ["manhattan"],
    relatedPages: ["pre-war-apartment-painting-nyc", "co-op-condo-painting-nyc", "apartment-painting-nyc"],
  },

  // 2 ---------------------------------------------------------------------
  {
    slug: "interior-painting-brooklyn",
    keyword: "interior painters Brooklyn",
    icon: "roller",
    title: "Interior Painters in Brooklyn | Brownstones, Lofts & Apartments",
    description:
      "Interior painting in Brooklyn — Park Slope brownstones to Williamsburg lofts. Meticulous prep, premium low-VOC finishes, tidy crews, detailed written scopes. Free estimate.",
    h1: "Interior painting in Brooklyn",
    lede: "From Park Slope brownstones to Williamsburg lofts, our Brooklyn crews handle historic detail and modern open-plan spaces with the same obsessive care.",
    intro: [
      "Brooklyn's housing is wonderfully varied — original parlor-floor moldings in Fort Greene, exposed-brick lofts in Bushwick, garden apartments in Cobble Hill. Each needs a different touch, and we tailor prep and product to the space rather than running one playbook.",
      "We show up on time, protect your floors and furniture, and leave the place cleaner than we found it. No blown timelines, no surprise charges, no mess left behind.",
    ],
    scope: {
      heading: "What a Brooklyn interior project includes",
      items: [
        "Protection of original floors, moldings and built-ins",
        "Patching, sanding and priming for a smooth base",
        "Sharp lines at crown molding, picture rails and trim",
        "Two coats of premium low-VOC paint in your chosen finish",
        "Restoration-grade care on historic detail work",
        "Full daily clean-up and final walkthrough",
      ],
    },
    sections: [
      {
        h2: "Respecting Brooklyn's historic detail",
        body: "Brownstone interiors are full of irreplaceable woodwork — picture rails, ceiling medallions, deep baseboards, original doors. We mask and cut around them with care, and where paint has built up over decades we can strip and re-finish so the detail reads crisp again instead of soft and clogged.",
      },
      {
        h2: "Modern lofts and open-plan spaces",
        body: "Open layouts mean fewer break points and more visible wall, so consistency is everything. We keep a wet edge, match sheen across long runs, and handle tall loft ceilings with the right equipment.",
        bullets: [
          "Even coverage across long, uninterrupted walls",
          "Safe access and clean lines on high loft ceilings",
          "Color and sheen guidance for big light-filled rooms",
        ],
      },
    ],
    cost: {
      intro:
        "Brooklyn interior pricing varies with square footage, ceiling height, and how much prep the space needs. Typical ranges:",
      rows: [
        { item: "Studio / 1-bedroom repaint", range: "$2,300 – $5,000" },
        { item: "2-bedroom apartment", range: "$4,000 – $8,500" },
        { item: "Brownstone parlor floor", range: "$5,500 – $12,000" },
        { item: "Walls, ceilings & trim (per sq ft)", range: "$3.50 – $8 / sq ft" },
      ],
      note: "We quote every Brooklyn project individually. Your written, itemized estimate is always free.",
    },
    faqs: [
      {
        q: "Can you match the original trim color in my brownstone?",
        a: "Yes. We color-match existing trim and woodwork precisely, and can provide drawdown samples so you see the exact match before we commit.",
      },
      {
        q: "Do you paint garden and basement apartments?",
        a: "We do. These spaces often need moisture-aware prep and the right primer; we assess humidity and surface condition before recommending a system.",
      },
      {
        q: "How much notice do you need to start in Brooklyn?",
        a: "For most residential interiors we can start within a week of accepting the estimate, often sooner. We'll give you a firm date in writing.",
      },
      {
        q: "Is the paint safe for kids and pets?",
        a: "Low- and zero-VOC options are available. Reoccupancy depends on the selected products, ventilation, preparation, and household needs; follow product instructions rather than assuming same-day use.",
      },
    ],
    relatedServices: ["interior-painting", "wallpaper-removal", "drywall-plaster-repair"],
    relatedAreas: ["brooklyn"],
    relatedPages: ["brownstone-painting-brooklyn", "apartment-painting-nyc"],
  },

  // 3 ---------------------------------------------------------------------
  {
  "slug": "apartment-painting-nyc",
  "keyword": "apartment painting NYC",
  "icon": "roller",
  "title": "Apartment Painters NYC | Compare Scope, Costs & Timing",
  "description": "Get an itemized NYC apartment painting estimate. Compare walls-only and full-room scopes and send photos, room sizes, and building requirements.",
  "h1": "Apartment painting in NYC",
  "lede": "Get a written estimate for a studio, co-op, condo, or rental repaint. Send the rooms, surfaces, and target dates so we can confirm what to price.",
  "intro": [
    "Choose the rooms and surfaces first, then compare the preparation and access plan. A vacant studio refresh and an occupied one-bedroom with ceilings, doors and damaged plaster need different scopes, even when their floor areas are similar.",
    "Start with the surfaces you want painted, the condition of the walls, and whether the apartment will be occupied. Your estimate should distinguish painting time from drying, ventilation, and the time needed before rooms return to normal use."
  ],
  "scope": {
    "heading": "Agree what your apartment painting includes",
    "items": [
      "Move and protect furniture; mask floors and fixtures",
      "Patch nail holes, cracks and dings; sand and spot-prime",
      "Cut-in and roll walls, ceilings and trim",
      "Two coats of premium low-VOC paint",
      "Closets, doors and radiator covers on request",
      "Same-day clean-up — we haul our own debris"
    ]
  },
  "sections": [
    {
      "h2": "Two ways to scope a one-bedroom repaint",
      "body": "For an example walls-only refresh, list the bedroom and living room walls, small nail-hole repairs, and protection for the floor and furniture. For a full-room repaint, list the ceilings, baseboards, doors, and closets separately, along with larger repairs or a significant color change. Ask for the second group as add-ons if you want to compare both prices on the same estimate."
    },
    {
      "h2": "Painting an occupied apartment, the right way",
      "body": "Room-by-room work can reduce disruption when there is enough space to separate the work area from everyday activities. A studio, a single bathroom, extensive repairs, or limited ventilation can make that impractical. Agree on a room sequence and whether you need alternative arrangements before booking; staying overnight is not a guaranteed part of the service.",
      "bullets": [
        "Identify where furniture and belongings can go without blocking doors or circulation routes",
        "Confirm permitted building work hours, elevator access, and daily cleanup responsibilities",
        "Follow the selected coating labels and ventilation guidance; low-VOC does not establish a same-day return time"
      ]
    },
    {
      "h2": "Worked scope: one occupied bedroom and living room",
      "body": "Illustrative planning example, not a completed customer project or a price quote. The resident wants walls repainted, keeps the existing ceiling color and has a large sofa that cannot leave the apartment. The useful estimate lists each room, wall repairs and furniture handling; it does not silently add ceilings or assume both rooms can close at once.",
      "bullets": [
        "Base scope: the two rooms’ walls, the agreed preparation, protection, coating system and cleanup.",
        "Separate options: ceilings, trim, doors and closets, each with its own preparation and price.",
        "Access decision: agree where the sofa moves, which room remains usable and how the work area is separated.",
        "Handoff: confirm ventilation, handling and cleaning guidance for the selected products before agreeing on move-back dates."
      ]
    },
    {
      "h2": "Choose a whole-apartment repaint or a smaller scope",
      "body": "A whole-apartment scope makes sense when connected rooms need a consistent finish or several surfaces need repair. If only one room needs attention, ask for that room as a separate option. Specify walls, ceilings, trim, doors, and closets individually: a walls-only estimate should not be compared with a complete interior repaint as if they were the same job.",
      "bullets": [
        "Send wide room photos, approximate dimensions, and close-ups of visible damage",
        "List heavy or fixed furniture that limits wall access; confirm handling responsibilities in writing",
        "Record the paint brand, product, color, and sheen for each surface after samples are approved"
      ]
    },
    {
      "h2": "Plan the handoff as well as the final coat",
      "body": "Ask which rooms will be unavailable at each stage and how long ventilation must continue under the product instructions. Dry to the touch does not mean fully cured. Confirm when furniture, wall hangings, and routine cleaning can resume. If the layout cannot provide an appropriate work separation and ventilation plan, change the schedule or arrange to be elsewhere rather than relying on a low-odor label."
    }
  ],
  "cost": {
    "intro": "Use these rough budgeting allowances to start a scope discussion; they are not fixed offers or surveyed market averages. Each row describes a different scope; room size alone does not establish a price.",
    "rows": [
      {
        "item": "Studio (walls only)",
        "range": "$1,400 – $3,200"
      },
      {
        "item": "1-bedroom (walls, ceilings, trim)",
        "range": "$2,800 – $5,500"
      },
      {
        "item": "2-bedroom full repaint",
        "range": "$4,500 – $9,000"
      },
      {
        "item": "Single room",
        "range": "$550 – $1,500"
      }
    ],
    "note": "Ask for a written quote specifying materials, tax treatment, preparation, protection, included surfaces and exclusions. The cost guide uses these same apartment allowances. Repairs, height and access can change the quote."
  },
  "faqs": [
    {
      "q": "How long does it take to paint an NYC apartment?",
      "a": "Timing depends on rooms, repairs, coats, product instructions and permitted building hours. Ask for separate preparation, application and handoff milestones. A completion date does not by itself mean every surface is ready for furniture or cleaning."
    },
    {
      "q": "Do you move furniture?",
      "a": "Yes. We move and cover furniture within the apartment and put everything back. For very large pieces we'll agree on a plan in advance."
    },
    {
      "q": "Can you paint on a weekend?",
      "a": "We offer evening and weekend scheduling where your building allows it, which is ideal for occupied apartments and tight timelines."
    },
    {
      "q": "What if my walls have a lot of damage?",
      "a": "We handle patching, crack repair, and skim coating as part of prep. Heavier plaster or water-damage repair is itemized separately so the quote stays transparent."
    }
  ],
  "references": [
    {
      "label": "EPA: Healthy Indoor Painting Practices",
      "href": "https://www.epa.gov/sites/production/files/2015-09/documents/inpaint5.pdf"
    },
    {
      "label": "NYC DCWP: hiring a home improvement contractor",
      "href": "https://home4.nyc.gov/site/dca/consumers/shopping-services-home-improvement.page"
    },
    {
      "label": "EPA: lead-safe renovation information for consumers",
      "href": "https://www.epa.gov/lead/renovation-repair-and-painting-rrp-program-consumers"
    }
  ],
  "planningLinks": [
    {
      "label": "Apartment painting costs and a same-scope quote comparison",
      "href": "/blog/how-much-does-it-cost-to-paint-an-apartment-nyc"
    },
    {
      "label": "Choose and test colors for a small apartment",
      "href": "/blog/paint-colors-small-nyc-apartment-feel-bigger"
    },
    {
      "label": "Compare a single-room or accent-wall estimate",
      "href": "/painting/single-room-accent-wall-painting-nyc"
    }
  ],
  "relatedServices": [
    "interior-painting",
    "drywall-plaster-repair",
    "property-manager-turnovers"
  ],
  "relatedAreas": [
    "manhattan",
    "brooklyn",
    "queens"
  ],
  "relatedPages": [
    "move-in-apartment-painting-nyc",
    "move-out-apartment-painting-nyc",
    "rental-turnover-painting-nyc"
  ]
},

  // 4 ---------------------------------------------------------------------
  {
    slug: "pre-war-apartment-painting-nyc",
    keyword: "pre-war apartment painting NYC",
    icon: "patch",
    title: "Pre-War Apartment Painting NYC | Plaster Repair & Skim Coating",
    description:
      "Pre-war apartment painting in NYC with expert plaster repair and Level 5 skim coating. Restore cracked, century-old walls to glass-smooth. Detailed scopes and careful preparation.",
    h1: "Pre-war apartment painting & plaster restoration",
    lede: "Century-old plaster, settled cracks, and decades of repaints — restored to a glass-smooth finish that honors the apartment's character.",
    intro: [
      "Pre-war apartments are some of the most beautiful — and most demanding — interiors in New York. The plaster is thick and characterful, but it cracks, bows, and carries the scars of a hundred years of repairs. Painting one well is as much restoration as it is finishing.",
      "We specialize in bringing these walls back. Proper crack repair, skim coating, and priming mean the finish coat lands smooth and stays smooth — not a quick cover-up that telegraphs every flaw a month later.",
    ],
    scope: {
      heading: "What pre-war restoration includes",
      items: [
        "Assessment of plaster condition and movement",
        "Crack stabilization and repair that won't return",
        "Level skim coating for a smooth, flat surface",
        "Lath and plaster patching where needed",
        "Stain-blocking primer over old water marks",
        "Two finish coats in a premium low-VOC paint",
      ],
    },
    sections: [
      {
        h2: "Why pre-war walls crack — and how we fix it for good",
        body: "Most cracks come from seasonal movement and old plaster keys failing against the lath behind them. Painting over them just resets the clock. We address the cause: re-securing or rebuilding the substrate, bridging cracks with the right materials, and feathering repairs so they disappear under the finish.",
      },
      {
        h2: "Level 5 skim coating for flawless walls",
        body: "Where walls are wavy, patched, or stripped of old wallpaper, a skim coat creates a uniform, glass-smooth surface — the same standard used in high-end new construction.",
        bullets: [
          "Removes the rippled, patched look of old plaster",
          "Ideal before deep or high-gloss colors that show every flaw",
          "Primed and sealed, ready for a perfect finish coat",
        ],
      },
    ],
    cost: {
      intro: "Pre-war work is prep-driven, so cost tracks the condition of the plaster:",
      rows: [
        { item: "Crack repair & spot skim (per room)", range: "$400 – $1,200" },
        { item: "Full Level 5 skim coat (per room)", range: "$900 – $2,500" },
        { item: "1-bedroom restore + repaint", range: "$5,000 – $11,000" },
        { item: "Plaster/lath repair (per area)", range: "Quoted on inspection" },
      ],
      note: "Because no two pre-war walls are alike, we always assess in person or from detailed photos before quoting. The estimate is free and fully itemized.",
    },
    faqs: [
      {
        q: "Will the cracks come back after you paint?",
        a: "Not when the substrate is repaired properly. We address why the crack formed — not just the surface — so repairs stay invisible through normal seasonal movement.",
      },
      {
        q: "Can you fix walls after wallpaper removal?",
        a: "Yes. Stripping old wallpaper often leaves adhesive residue and gouged plaster; we clean, skim, and prime to a smooth surface before painting.",
      },
      {
        q: "Do you do plaster repair, or only painting?",
        a: "Both. Plaster and lath restoration is one of our specialties — it's what makes a pre-war repaint actually look right.",
      },
      {
        q: "Is skim coating worth it?",
        a: "If your walls are wavy or patchy, or you're using a deep or glossy color, yes — skim coating is the difference between 'repainted' and 'like new.'",
      },
    ],
    relatedServices: ["drywall-plaster-repair", "wallpaper-removal", "interior-painting"],
    relatedAreas: ["manhattan", "brooklyn"],
    relatedPages: ["interior-painting-manhattan", "co-op-condo-painting-nyc"],
  },

  // 5 ---------------------------------------------------------------------
  {
  "slug": "co-op-condo-painting-nyc",
  "keyword": "co-op and condo painting NYC",
  "icon": "building",
  "title": "Co-op & Condo Painting NYC | COI & Building Coordination",
  "description": "Plan your NYC co-op or condo repaint: written scope, building insurance requirements, elevator access, and permitted work hours. Request an itemized estimate.",
  "h1": "Co-op & condo painting in NYC",
  "lede": "A defined painting scope, building paperwork review, and coordinated access before the start date is confirmed.",
  "intro": [
    "Before choosing a painting date, obtain the current work rules from your managing agent. A building may treat a cosmetic repaint differently from repairs or a larger alteration. Confirm the process for your exact scope instead of assuming every co-op or condo uses the same approval packet.",
    "Send the current building work rules with your estimate request. We can coordinate the proposed scope and access arrangements with management; insurance documentation must match the building requirements, and approval remains with the building."
  ],
  "scope": {
    "heading": "What co-op & condo projects include",
    "items": [
      "Review of building insurance requirements before scheduling",
      "Coordination with your managing agent and super",
      "Work scheduled within board-permitted hours",
      "Hallway, elevator and common-area protection",
      "Quiet, tidy crews respectful of neighbors",
      "Premium low-VOC finishes and a final walkthrough"
    ]
  },
  "sections": [
    {
      "h2": "What to send before we confirm a start date",
      "body": "Keep the estimate and approval packet together so the proposed work matches what management reviews. If the scope changes after approval, ask management whether the paperwork needs updating before adding the work.",
      "bullets": [
        "A room-by-room list of walls, ceilings, doors, trim, and repairs to price.",
        "The current building work rules and the management contact reviewing the project.",
        "Insurance requirements exactly as supplied by management, for review with the insurer.",
        "Allowed work hours, elevator booking procedure, and protection requirements for shared spaces.",
        "Written confirmation that the proposed scope and access dates are accepted before mobilization."
      ]
    },
    {
      "h2": "Insurance and board paperwork, handled",
      "body": "Most buildings require a COI before anyone lifts a brush, often with specific limits and additional-insured language. Provide the building requirements during the estimate so coverage, wording, and approval timing can be confirmed before scheduling. If your building uses an alteration agreement or has a preferred-vendor process, we'll work within it."
    },
    {
      "h2": "Respectful of the whole building, not just your unit",
      "body": "Neighbors notice everything in a co-op. We protect shared hallways and elevators, contain dust, keep noise to permitted hours, and clean common areas daily.",
      "bullets": [
        "Floor and wall protection from the freight elevator to your door",
        "Debris removed daily — never left in the hallway or trash room",
        "Crews briefed on building etiquette and quiet hours"
      ]
    },
    {
      "h2": "A five-part handoff from estimate to approved access",
      "body": "Keep a simple status list with the person responsible for each step. An insurance certificate being issued is a different milestone from management accepting the paperwork or an elevator slot being reserved.",
      "bullets": [
        "Scope: resident and painter agree on rooms, surfaces, repairs and exclusions.",
        "Rules: management identifies the applicable paperwork, hours and shared-space protection.",
        "Insurance: the performing business and insurer review the requested limits and wording.",
        "Acceptance: management confirms the proposed documentation and scope are accepted.",
        "Access: confirm keys, elevator arrangements, permitted dates, cleanup and the final walkthrough."
      ]
    }
  ],
  "cost": {
    "intro": "Co-op/condo interior pricing follows unit size and prep, similar to other apartments:",
    "rows": [
      {
        "item": "1-bedroom unit",
        "range": "$2,800 – $5,800"
      },
      {
        "item": "2-bedroom unit",
        "range": "$4,500 – $9,500"
      },
      {
        "item": "3-bedroom / combination",
        "range": "$8,000 – $18,000"
      },
      {
        "item": "Insurance and building coordination",
        "range": "Confirm the required documents and any separate building charges"
      }
    ],
    "note": "Ask which coordination tasks are included in the painting estimate and which charges, deposits or requirements come from the building. Approval and insurance timing must be confirmed for the actual project."
  },
  "faqs": [
    {
      "q": "How fast can you get a Certificate of Insurance?",
      "a": "Send the building's required limits and additional-insured wording early. Issuance and acceptance depend on the insurer and building requirements; confirm both before scheduling."
    },
    {
      "q": "Do you work with managing agents and supers directly?",
      "a": "Yes. We coordinate elevator reservations, building hours, and access with your managing agent and super so you don't have to play middleman."
    },
    {
      "q": "Can you work around an alteration agreement?",
      "a": "We can. Send us the agreement and any building rules; we'll schedule and document the work to comply."
    },
    {
      "q": "Will the work disturb my neighbors?",
      "a": "We keep noise within permitted hours, contain dust, and protect common areas. Confirm protection, cleanup, and any neighbor-notification requirements before work starts."
    }
  ],
  "planningLinks": [
    {
      "label": "Prepare your co-op painting approval checklist",
      "href": "/blog/get-coop-board-approve-painting-project"
    },
    {
      "label": "Compare painting estimates using the same scope",
      "href": "/blog/compare-nyc-painting-estimates"
    },
    {
      "label": "Apartment costs and surface choices",
      "href": "/blog/how-much-does-it-cost-to-paint-an-apartment-nyc"
    }
  ],
  "references": [
    {
      "label": "NYC DCWP: hiring a home improvement contractor",
      "href": "https://home4.nyc.gov/site/dca/consumers/shopping-services-home-improvement.page"
    },
    {
      "label": "EPA: lead-safe renovation information for consumers",
      "href": "https://www.epa.gov/lead/renovation-repair-and-painting-rrp-program-consumers"
    }
  ],
  "relatedServices": [
    "interior-painting",
    "drywall-plaster-repair",
    "commercial-painting"
  ],
  "relatedAreas": [
    "manhattan",
    "brooklyn",
    "queens"
  ],
  "relatedPages": [
    "interior-painting-manhattan",
    "pre-war-apartment-painting-nyc",
    "apartment-painting-nyc"
  ]
},

  // 6 ---------------------------------------------------------------------
  {
    slug: "brownstone-painting-brooklyn",
    keyword: "brownstone painting Brooklyn",
    icon: "house",
    title: "Brownstone Painting in Brooklyn | Interior, Facade & Trim",
    description:
      "Brownstone painting in Brooklyn — interiors, facades, cornices, doors and ironwork. Landmark-aware color matching and weatherproof systems. Detailed scopes and careful preparation.",
    h1: "Brownstone painting in Brooklyn",
    lede: "Parlor-floor interiors, weatherproofed facades, and front doors that turn heads — done with restoration-grade care.",
    intro: [
      "A Brooklyn brownstone is a landmark you live in. Its interiors carry irreplaceable detail and its facade faces decades of freeze-thaw winters and humid summers. Painting one demands a contractor who understands both restoration and weatherproofing.",
      "We handle the full brownstone: smooth, sharp interior work that respects original moldings, plus exterior systems engineered to protect cornices, lintels, stoops, and ironwork from New York weather.",
    ],
    scope: {
      heading: "What brownstone painting includes",
      items: [
        "Interior prep that protects original woodwork and plaster",
        "Facade scrape, sand, prime and weatherproof topcoat",
        "Cornice, lintel and window-trim restoration",
        "Rust treatment and repaint of iron railings and gates",
        "Front door refinishing for a showpiece entry",
        "Landmark-aware color matching and documentation",
      ],
    },
    sections: [
      {
        h2: "Exteriors built for New York weather",
        body: "Brownstone facades take a beating. We power-wash, scrape, and properly prime before applying 100% acrylic or elastomeric systems rated for freeze-thaw cycling, so the finish resists peeling, blistering, and fading far longer than a quick recoat.",
      },
      {
        h2: "Landmark districts and color approvals",
        body: "Many Brooklyn brownstones sit in landmark or historic districts with color and material guidelines. We provide drawdowns and product specs to support board or Landmarks Preservation Commission approvals.",
        bullets: [
          "Color drawdowns for board and LPC review",
          "Historically appropriate palettes and finishes",
          "Documentation packaged for approval submissions",
        ],
      },
    ],
    cost: {
      intro: "Brownstone work spans interior and exterior; representative ranges:",
      rows: [
        { item: "Parlor floor interior", range: "$5,500 – $12,000" },
        { item: "Facade trim & cornice repaint", range: "$6,000 – $20,000" },
        { item: "Front door refinishing", range: "$650 – $2,000" },
        { item: "Iron railing rust treatment & repaint", range: "$900 – $3,500" },
      ],
      note: "Brownstone projects vary widely by size and condition. We always assess on site and provide a free, itemized estimate.",
    },
    faqs: [
      {
        q: "Can you handle Landmarks Preservation Commission requirements?",
        a: "Yes. We provide color drawdowns, product data, and documentation to support LPC and co-op board approvals for facade work in historic districts.",
      },
      {
        q: "What's the best time of year for brownstone exterior painting?",
        a: "Scheduling depends on the selected coating's temperature, moisture, and weather requirements. Review the forecast and surface conditions before confirming application dates; a calendar month alone does not establish suitability.",
      },
      {
        q: "Do you treat rusted iron railings and gates?",
        a: "We do — wire-brushing or media prep, rust-inhibitive primer, then a durable enamel topcoat so the ironwork is protected, not just painted.",
      },
      {
        q: "Can you match my neighbors' historic trim color?",
        a: "Yes, we color-match precisely and can provide samples so the block stays cohesive and any approvals go smoothly.",
      },
    ],
    relatedServices: ["exterior-painting", "interior-painting", "drywall-plaster-repair"],
    relatedAreas: ["brooklyn"],
    relatedPages: ["interior-painting-brooklyn", "exterior-painting-nyc"],
  },

  // 7 ---------------------------------------------------------------------
  {
  "slug": "kitchen-cabinet-painting-nyc",
  "keyword": "kitchen cabinet painting NYC",
  "icon": "cabinet",
  "title": "Kitchen Cabinet Painting NYC | Scope, Prep & Refinishing",
  "description": "Kitchen cabinet painting and refinishing in NYC. Compare preparation, finish systems, door handling, and care instructions in a detailed estimate.",
  "h1": "Kitchen cabinet painting & refinishing in NYC",
  "lede": "Compare cabinet condition, door and drawer counts, finish options and kitchen downtime before requesting a refinishing estimate.",
  "intro": [
    "Cabinet painting is worth evaluating when the layout works and the boxes and doors are structurally sound. Paint changes the finish; it does not correct swollen panels, loose joints or a layout you want to replace. Flag those issues in the first photos so repairs or alternatives can be discussed.",
    "A useful proposal names the surface material, preparation, primer and cabinet-grade topcoat, plus where doors and boxes will be finished. Confirm the sample finish and application method rather than relying on a promise of a factory result."
  ],
  "scope": {
    "heading": "What cabinet refinishing includes",
    "items": [
      "Count and identify doors, drawer fronts, exposed frames and sides",
      "Assess the existing surface and agree on repairs before coating",
      "Specify cleaning, preparation and a compatible primer/topcoat system",
      "Agree on removal, labeling, finishing location and reinstallation",
      "Define protection and access arrangements for the kitchen",
      "Record hardware work, excluded interiors and aftercare separately"
    ]
  },
  "sections": [
    {
      "h2": "Decide whether painting fits the cabinets you have",
      "body": "Photograph a full cabinet run, an open door showing its edge, existing wear and any damaged area. Identify whether the surface is solid wood, veneer, laminate or an unknown coating. Compatibility and condition need review before a finish system is selected.",
      "bullets": [
        "Sound cabinets and a workable layout: discuss a finish update.",
        "Peeling veneer, swelling or loose components: resolve the repair question before pricing paint.",
        "New pulls or hinges: count them and identify hole changes as a separate task."
      ]
    },
    {
      "h2": "Compare exactly which cabinet surfaces are included",
      "body": "A quote for door faces alone is not the same as doors, drawer fronts, frames and exposed sides. Cabinet interiors, shelf tops, toe kicks, crown molding and both sides of doors should be named as included, excluded or optional.",
      "bullets": [
        "Count doors and drawer fronts separately; do not use kitchen floor area as a substitute.",
        "Identify glass panels, open shelving, islands and different-color sections.",
        "Ask whether hardware removal, replacement, adjustment and reinstallation are included."
      ]
    },
    {
      "h2": "Separate finishing time from kitchen return-to-use",
      "body": "Agree on door removal, preparation, coating, reinstallation and aftercare milestones. Ask which appliances and storage areas remain accessible at each stage. Dry-to-touch, recoat, careful handling and full cure are different milestones; follow the chosen product’s current instructions.",
      "bullets": [
        "Confirm where spraying or other application happens and what protection is needed.",
        "Record when doors may be handled, shelves loaded and surfaces cleaned.",
        "Keep the product name, color, sheen and care instructions with the handoff record."
      ]
    }
  ],
  "cost": {
    "intro": "The planning allowances below are starting points for a scope discussion, not fixed prices. Confirm how the quote counts doors and drawer fronts and whether materials, interiors, repairs and hardware are included.",
    "rows": [
      {
        "item": "Small kitchen (up to 15 doors; confirm drawers)",
        "range": "$3,500 – $5,000"
      },
      {
        "item": "Standard kitchen (16–30 doors; confirm drawers)",
        "range": "$5,000 – $7,500"
      },
      {
        "item": "Large / two-tone kitchen",
        "range": "$7,500 – $12,000"
      },
      {
        "item": "Vanity or bathroom cabinet",
        "range": "$650 – $1,800"
      }
    ],
    "note": "Compare refinishing and replacement using your actual scopes. No universal savings percentage applies: condition, layout changes, new hardware and installation can change the comparison."
  },
  "faqs": [
    {
      "q": "Is painting always cheaper than replacing cabinets?",
      "a": "Painting can avoid new cabinet boxes and installation when the existing units are suitable. Compare actual proposals; damaged cabinets or a layout change may make replacement the more useful option."
    },
    {
      "q": "Can every cabinet finish be painted?",
      "a": "Material, existing coating and condition affect preparation and compatibility. Send photographs of faces, edges and damage. Confirm the selected system and any adhesion assessment before authorizing the full job."
    },
    {
      "q": "Will a painted finish ever chip or peel?",
      "a": "No coating is damage-proof. Preparation, product compatibility, application and care affect performance. Review the agreed scope and exclusions, and follow the product-specific aftercare instructions."
    },
    {
      "q": "How long will my kitchen be unavailable?",
      "a": "Ask for a sequence showing which areas are usable during each stage. Removal, application, reinstallation and cure time vary; a universal one-week return-to-use promise would not cover every product or kitchen."
    }
  ],
  "relatedServices": [
    "cabinet-refinishing",
    "interior-painting"
  ],
  "relatedAreas": [
    "manhattan",
    "brooklyn",
    "queens"
  ],
  "relatedPages": [
    "cabinet-refinishing-cost-nyc",
    "apartment-painting-nyc"
  ],
  "references": [
    {
      "label": "Benjamin Moore: cabinet preparation and finishing",
      "href": "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/interiors/paint-kitchen-cabinets"
    },
    {
      "label": "Benjamin Moore: dry time, cure time and cleaning",
      "href": "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/interiors/how-to-clean-freshly-painted-walls-and-cabinets"
    }
  ],
  "planningLinks": [
    {
      "label": "Compare the complete painting estimate",
      "href": "/blog/compare-nyc-painting-estimates"
    },
    {
      "label": "Understand loading and curing for painted shelving",
      "href": "/blog/painted-bookshelves-when-to-put-books-back"
    }
  ]
},

  // 8 ---------------------------------------------------------------------
  {
    slug: "exterior-painting-nyc",
    keyword: "exterior painters NYC",
    icon: "house",
    title: "Exterior Painting NYC | Facades, Trim & Weatherproof Systems",
    description:
      "Exterior painting in NYC built to beat the weather — facades, trim, doors, fire escapes and ironwork. Power-wash, full prep, weather-rated coatings, lead-safe practices.",
    h1: "Exterior painting in NYC",
    lede: "Facades, cornices, fire escapes, and front doors — prepped and coated with weather-rated systems engineered for New York's freeze-thaw winters and humid summers.",
    intro: [
      "New York is brutal on exterior paint. Freeze-thaw cycling, salt, soot, and humidity attack any finish that wasn't prepped and coated correctly. A cheap recoat looks fine for a season and then peels.",
      "We do exteriors the durable way: power-wash, full scrape and sand, rust treatment on metal, the right primer for each substrate, and weatherproof topcoats that protect the building for years — not months.",
    ],
    scope: {
      heading: "What exterior painting includes",
      items: [
        "Power-washing and full scrape/sand preparation",
        "Rust treatment for iron railings and fire escapes",
        "Substrate-specific priming (masonry, wood, metal)",
        "Elastomeric and 100% acrylic weatherproof systems",
        "EPA lead-safe practices on pre-1978 buildings",
        "Caulking and minor repairs to seal out water",
      ],
    },
    sections: [
      {
        h2: "Prep is what makes exterior paint last",
        body: "On exteriors, prep is the entire game. We remove failing paint, treat rust and rot, prime bare substrate, and re-caulk gaps before a single finish coat goes on. Skipping these steps is exactly why so many NYC exteriors peel within a year.",
      },
      {
        h2: "Lead-safe work on older buildings",
        body: "Older buildings may have lead-based paint. Before disturbing painted surfaces, establish the applicable requirements and verify the performing firm's current certification. The scope should identify containment, cleanup, and any specialist assessment needed.",
        bullets: [
          "Certified lead-safe scraping and containment",
          "Proper debris capture and disposal",
          "Documentation available for your records",
        ],
      },
    ],
    cost: {
      intro: "Exterior pricing depends on height, access, substrate, and prep condition:",
      rows: [
        { item: "Trim, doors & windows only", range: "$3,500 – $9,000" },
        { item: "Townhouse / brownstone facade", range: "$8,000 – $25,000" },
        { item: "Fire escape rust treatment & paint", range: "$1,500 – $6,000" },
        { item: "Front door refinishing", range: "$650 – $2,000" },
      ],
      note: "Access and height drive exterior cost as much as area. We assess on site and provide a free, itemized estimate.",
    },
    faqs: [
      {
        q: "When is the best time for exterior painting in NYC?",
        a: "April through November offers the temperature and humidity needed for proper curing. We watch the forecast and only coat when conditions ensure a lasting finish.",
      },
      {
        q: "Are you lead-safe certified for older buildings?",
        a: "Verify the performing firm's current EPA RRP certification before scheduling covered work. Share the building age and any existing lead reports so the assessment and scope address the actual conditions.",
      },
      {
        q: "How long will an exterior paint job last?",
        a: "With proper prep and quality coatings, a well-executed NYC exterior typically lasts 7–10 years on trim and longer on masonry, depending on exposure.",
      },
      {
        q: "Do you handle co-op board or landmark approvals?",
        a: "Yes. We provide color drawdowns and product specs your board or the Landmarks Preservation Commission needs to approve the work.",
      },
    ],
    relatedServices: ["exterior-painting", "drywall-plaster-repair"],
    relatedAreas: ["brooklyn", "queens", "staten-island", "bronx"],
    relatedPages: ["brownstone-painting-brooklyn"],
  },

  // 9 ---------------------------------------------------------------------
  {
    slug: "commercial-painting-manhattan",
    keyword: "commercial painters Manhattan",
    icon: "building",
    title: "Commercial Painters in Manhattan | Phased & After-Hours Work",
    description:
      "Commercial painting in Manhattan — offices, lobbies, retail and multi-unit buildings. After-hours scheduling, insurance documentation coordination, durable commercial coatings.",
    h1: "Commercial painting in Manhattan",
    lede: "Offices, lobbies, retail, and multi-unit buildings — with work phases and access arranged around your operations.",
    intro: [
      "Downtime is the real cost of commercial painting in Manhattan. A closed storefront or a disrupted office floor costs far more than the paint. Our entire commercial process is built to eliminate that downtime.",
      "We work nights and weekends, phase by floor or zone, coordinate COIs and freight access with building management, and use durable, scrubbable commercial coatings that keep looking sharp under heavy traffic.",
    ],
    scope: {
      heading: "What commercial projects include",
      items: [
        "After-hours, overnight and weekend scheduling",
        "Insurance limits and COI requirements reviewed before scheduling",
        "Phased work to keep the business operating",
        "Durable, scrubbable commercial-grade coatings",
        "Single point of contact and written progress updates",
        "Building management and freight-elevator coordination",
      ],
    },
    sections: [
      {
        h2: "Zero-downtime scheduling",
        body: "We discuss operating hours, work zones, and possible evening or weekend phases during the estimate. Each handoff identifies completed work and any product-specific return-to-use restrictions. The schedule depends on preparation, coating requirements, and access rather than a blanket overnight completion promise.",
      },
      {
        h2: "Built for property managers and facilities teams",
        body: "We make the paperwork and reporting easy: COI coordination, a single contact, and clear progress updates so you can keep stakeholders informed.",
        bullets: [
          "Certificates of Insurance naming building & management",
          "Scope and timeline documented up front",
          "Clean, uniform results across multiple floors or sites",
        ],
      },
    ],
    cost: {
      intro: "Commercial pricing is driven by area, coatings, and access windows:",
      rows: [
        { item: "Office suite repaint", range: "$3 – $7 / sq ft" },
        { item: "Lobby / common area", range: "$4,000 – $15,000" },
        { item: "Retail storefront interior", range: "$3,500 – $12,000" },
        { item: "After-hours premium", range: "Quoted per project" },
      ],
      note: "We provide detailed commercial proposals with scope, schedule, and product specs. Walkthrough estimates are free.",
    },
    faqs: [
      {
        q: "Can you paint our office without disrupting business?",
        a: "Yes — we schedule overnight, weekend, or phased work so your team returns to finished space. No half-done floors during business hours.",
      },
      {
        q: "How fast can you provide a Certificate of Insurance?",
        a: "Timing depends on the insurer and building requirements. Send the requested limits, certificate-holder details, and additional-insured wording early; confirm acceptance before scheduling work.",
      },
      {
        q: "Do you handle multi-floor or multi-site rollouts?",
        a: "We do, with a single point of contact and consistent results across every floor or location so your brand standard stays uniform.",
      },
      {
        q: "What kind of paint do you use commercially?",
        a: "Durable, scrubbable commercial-grade coatings rated for high-traffic environments, so lobbies and corridors stay presentable far longer.",
      },
    ],
    relatedServices: ["commercial-painting", "interior-painting"],
    relatedAreas: ["manhattan"],
    relatedPages: ["office-painting-nyc", "retail-storefront-painting-nyc"],
  },

  // 10 --------------------------------------------------------------------
  {
    slug: "office-painting-nyc",
    keyword: "office painting NYC",
    icon: "building",
    title: "Office Painting NYC | After-Hours Commercial Painters",
    description:
      "Office painting in NYC with after-hours and weekend scheduling, COI coordination, and durable low-odor coatings. Keep your team working while we repaint. Free walkthrough.",
    h1: "Office painting in NYC",
    lede: "Repaint your workspace overnight or over a weekend — low-odor, fully dry, and ready for Monday.",
    intro: [
      "An office repaint shouldn't cost you a single working hour. Whether you're refreshing for a lease renewal, rebranding, or prepping for a move-in, we schedule the work around your team so productivity never takes a hit.",
      "Low-odor, fast-curing coatings mean no lingering smell when employees return, and our crews leave workstations, cabling, and equipment exactly as they found them.",
    ],
    scope: {
      heading: "What office painting includes",
      items: [
        "Overnight and weekend scheduling",
        "Protection of desks, equipment, cabling and floors",
        "Low-odor, low-VOC, fast-drying commercial coatings",
        "Accent walls, conference rooms and reception areas",
        "Same-day Certificate of Insurance for your building",
        "Clean, uniform finish ready for the next business day",
      ],
    },
    sections: [
      {
        h2: "Painted overnight, working by morning",
        body: "We sequence the work so each area is finished and dry before your team needs it. For most offices that means starting after close and wrapping before opening, or completing the whole floor across a weekend.",
      },
      {
        h2: "Brand colors and a polished first impression",
        body: "Reception areas and conference rooms set the tone for clients. We match brand palettes precisely and deliver the crisp accent walls and clean lines that make a space feel intentional.",
        bullets: [
          "Exact brand-color matching",
          "Accent walls and feature finishes",
          "Durable coatings for high-touch corridors and pantries",
        ],
      },
    ],
    cost: {
      intro: "Office painting is typically priced per square foot, plus any after-hours premium:",
      rows: [
        { item: "Open-plan office (per sq ft)", range: "$3 – $6 / sq ft" },
        { item: "Conference room / private office", range: "$700 – $2,500" },
        { item: "Reception + accent wall", range: "$1,200 – $4,000" },
        { item: "Weekend / overnight scheduling", range: "Quoted per project" },
      ],
      note: "We provide a detailed proposal after a quick walkthrough. The estimate is free, with scope and schedule in writing.",
    },
    faqs: [
      {
        q: "Will the office smell like paint when we return?",
        a: "No. We use low-odor, low-VOC, fast-curing coatings and ventilate, so your team comes back to a fresh — not fumey — space.",
      },
      {
        q: "Can you protect our computers and cabling?",
        a: "Yes. We mask and cover equipment, monitors, and cabling, and keep workstations intact so nothing is disrupted.",
      },
      {
        q: "Do you work weekends?",
        a: "Weekends and overnights are our standard for offices — it's the easiest way to repaint with zero impact on your workday.",
      },
      {
        q: "Can you match our brand colors?",
        a: "Precisely. Provide the hex or Pantone values (or a sample) and we'll match them across walls and accent features.",
      },
    ],
    relatedServices: ["commercial-painting", "interior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["office-move-out-painting-nyc", "commercial-painting-manhattan", "retail-storefront-painting-nyc"],
  },

  // 11 --------------------------------------------------------------------
  {
    slug: "retail-storefront-painting-nyc",
    keyword: "storefront painting NYC",
    icon: "building",
    title: "Retail & Storefront Painting NYC | Overnight, On-Brand",
    description:
      "Retail and storefront painting in NYC — interiors, facades and signage prep painted after close so you never lose a sales day. On-brand color matching, durable coatings.",
    h1: "Retail & storefront painting in NYC",
    lede: "Sales floors and storefronts painted after close — on brand, on schedule, and open for business the next morning.",
    intro: [
      "For a retailer, every closed hour is lost revenue. We paint sales floors, fitting rooms, and storefronts after close or overnight so you never dark your doors during business hours.",
      "And because your space is your brand, we match colors exactly and deliver the clean, polished finish that makes customers trust what's on the shelves.",
    ],
    scope: {
      heading: "What retail painting includes",
      items: [
        "After-close and overnight scheduling",
        "Sales floor, fitting room and stockroom painting",
        "Storefront facade and bulkhead prep and paint",
        "Exact brand-color matching",
        "Durable, scrubbable, high-traffic coatings",
        "Merchandise and fixture protection",
      ],
    },
    sections: [
      {
        h2: "No lost sales days",
        body: "We work around your hours and merchandising calendar — overnight, before a grand opening, or between seasonal resets — so the store is camera-ready the moment you unlock the doors.",
      },
      {
        h2: "Finishes that survive retail traffic",
        body: "Sales floors take abuse: carts, hands, restocks, cleaning. We specify scrubbable, durable coatings that keep the space looking new far longer than standard wall paint.",
        bullets: [
          "Scuff- and stain-resistant finishes",
          "Easy-clean surfaces for high-touch areas",
          "Consistent brand color across multiple locations",
        ],
      },
    ],
    cost: {
      intro: "Storefront and retail pricing depends on area, facade work, and scheduling:",
      rows: [
        { item: "Small boutique interior", range: "$2,500 – $7,000" },
        { item: "Mid-size sales floor", range: "$6,000 – $18,000" },
        { item: "Storefront facade & bulkhead", range: "$3,000 – $10,000" },
        { item: "Overnight scheduling", range: "Quoted per project" },
      ],
      note: "We provide a clear proposal with scope and timing after a walkthrough. Estimates are free.",
    },
    faqs: [
      {
        q: "Can you paint without closing my store?",
        a: "Yes. We work after close or overnight so you don't lose a single sales day — the store is ready when you open.",
      },
      {
        q: "Do you paint storefront facades and bulkheads?",
        a: "We do, including prep for signage. Facade work is weather-dependent, so we schedule it for suitable conditions.",
      },
      {
        q: "Can you keep finishes consistent across multiple stores?",
        a: "Yes — we standardize colors and products so every location matches your brand exactly.",
      },
      {
        q: "How durable are the finishes?",
        a: "We use scrubbable, high-traffic commercial coatings designed to resist scuffs and cleaning in busy retail environments.",
      },
    ],
    relatedServices: ["commercial-painting", "exterior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["commercial-painting-manhattan", "office-painting-nyc", "restaurant-painting-nyc"],
  },

  // 12 --------------------------------------------------------------------
  {
    slug: "restaurant-painting-nyc",
    keyword: "restaurant painting NYC",
    icon: "building",
    title: "Restaurant Painting NYC | Overnight, Health-Code Friendly",
    description:
      "Restaurant and bar painting in NYC — dining rooms, kitchens and facades painted overnight between services. Washable, low-odor, durable coatings. Free walkthrough.",
    h1: "Restaurant & bar painting in NYC",
    lede: "Dining rooms, bars, and back-of-house painted overnight between services — washable, low-odor, and ready for the next seating.",
    intro: [
      "Restaurants can't afford to close, and they can't afford a lingering paint smell near food service. We paint between services or overnight, using low-odor, washable coatings that meet the practical demands of a working kitchen and dining room.",
      "From a full dining-room refresh to a facade that pulls people in off the sidewalk, we deliver the atmosphere your concept depends on without interrupting covers.",
    ],
    scope: {
      heading: "What restaurant painting includes",
      items: [
        "Overnight and between-service scheduling",
        "Dining room, bar, restroom and back-of-house",
        "Washable, low-odor, durable coatings",
        "Facade and entrance for curb appeal",
        "Protection of furniture, equipment and surfaces",
        "Fast turnaround so you never miss a seating",
      ],
    },
    sections: [
      {
        h2: "Painted between services, no closures",
        body: "We sequence work to your service schedule — overnight after last call, or during a planned dark day — and use fast-curing, low-odor products so there's no smell when guests return.",
      },
      {
        h2: "Finishes built for food-service reality",
        body: "Dining rooms and back-of-house need surfaces that wipe clean and stand up to grease, steam, and constant cleaning.",
        bullets: [
          "Washable, scrubbable wall finishes",
          "Moisture- and grease-aware products for kitchens",
          "Durable trim and door coatings for heavy use",
        ],
      },
    ],
    cost: {
      intro: "Restaurant pricing depends on area, surfaces, and scheduling:",
      rows: [
        { item: "Dining room refresh", range: "$3,500 – $12,000" },
        { item: "Bar / lounge area", range: "$2,500 – $8,000" },
        { item: "Facade & entrance", range: "$2,500 – $9,000" },
        { item: "Overnight / dark-day scheduling", range: "Quoted per project" },
      ],
      note: "We walk the space, learn your service calendar, and provide a free, itemized proposal with timing.",
    },
    faqs: [
      {
        q: "Can you paint without closing the restaurant?",
        a: "Yes — we work overnight or during a dark day and use fast-curing, low-odor coatings so you're ready for the next service with no smell.",
      },
      {
        q: "Are the finishes washable for a food-service space?",
        a: "We specify washable, scrubbable coatings for dining and back-of-house, and moisture-aware products near kitchens.",
      },
      {
        q: "Do you paint kitchens and prep areas?",
        a: "We do, using products suited to grease and steam, scheduled so they're fully cured before service resumes.",
      },
      {
        q: "Can you also refresh the facade?",
        a: "Yes — a clean, on-brand facade drives walk-ins. We handle entrances and storefronts as part of the project.",
      },
    ],
    relatedServices: ["commercial-painting", "exterior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["retail-storefront-painting-nyc", "commercial-painting-manhattan"],
  },

  // 13 --------------------------------------------------------------------
  {
    slug: "new-construction-painting-nyc",
    keyword: "new construction painting NYC",
    icon: "building",
    title: "New Construction & Renovation Painting NYC | GC-Ready Crews",
    description:
      "New construction and renovation painting in NYC — priming, Level 5 finishes and spray application coordinated with your GC's schedule. Reliable, on-spec, on-time.",
    h1: "New construction & renovation painting in NYC",
    lede: "Priming, Level 5 finishes, and spray application coordinated tightly with your general contractor's schedule.",
    intro: [
      "On a build or gut renovation, the painter can make or break the punch list. Miss the window between trades and the whole schedule slips; cut corners on prime and the finish shows every seam. We work as a dependable partner to GCs, developers, and homeowners managing renovations.",
      "We coordinate sequencing with other trades, prime drywall properly, deliver smooth Level 4/5 finishes, and hit spray-grade results on doors, trim, and cabinetry so the project closes out clean and on time.",
    ],
    scope: {
      heading: "What new construction painting includes",
      items: [
        "Drywall priming and Level 4 / Level 5 finishing",
        "Spray application for trim, doors and built-ins",
        "Tight coordination with the GC's trade schedule",
        "Specification-grade products and color accuracy",
        "Punch-list responsiveness and touch-ups",
        "Final clean hand-off ready for inspection",
      ],
    },
    sections: [
      {
        h2: "A painter your GC can schedule around",
        body: "We understand sequencing — when to prime, when to hold for other trades, and how to protect finished work through the rest of the build. We show up in our window, communicate proactively, and don't become the reason the schedule slips.",
      },
      {
        h2: "Spec-grade finishes and accountability",
        body: "We work to the architect's or designer's spec, document products and colors, and stand behind the result through the punch-list process.",
        bullets: [
          "Level 5 skim for high-end, high-light interiors",
          "Sprayed trim, doors and millwork for a factory look",
          "Documented specs, colors, and care details",
        ],
      },
    ],
    cost: {
      intro: "New-construction painting is typically bid per square foot against the spec:",
      rows: [
        { item: "Standard new-build interior", range: "$3.50 – $7 / sq ft" },
        { item: "Level 5 high-end finish", range: "$6 – $12 / sq ft" },
        { item: "Sprayed trim & doors", range: "Quoted per spec" },
        { item: "Full renovation repaint", range: "Quoted per project" },
      ],
      note: "Send us the plans or spec and we'll provide a detailed, line-item bid. Estimates for GCs and developers are free.",
    },
    faqs: [
      {
        q: "Do you work directly with general contractors?",
        a: "Yes — GCs, developers, and homeowners managing renovations. We coordinate sequencing and keep our window so your schedule holds.",
      },
      {
        q: "Can you deliver a Level 5 finish?",
        a: "We can. Level 5 skim coating is ideal for high-end interiors and rooms with lots of natural light or deep/glossy colors.",
      },
      {
        q: "Do you spray trim, doors, and millwork?",
        a: "Yes — spray application gives a smooth, factory-grade finish on trim, doors, and built-ins that brushwork can't match.",
      },
      {
        q: "Will you handle the punch list?",
        a: "Absolutely. We stay responsive through close-out, handling touch-ups so the project passes inspection clean.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair", "cabinet-refinishing"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["co-op-condo-painting-nyc"],
  },

  // 14 --------------------------------------------------------------------
  {
    slug: "rental-turnover-painting-nyc",
    keyword: "rental turnover painting NYC",
    icon: "roller",
    title: "Rental Turnover Painting NYC | Fast Landlord & PM Repaints",
    description:
      "Rental turnover painting in NYC for landlords and property managers — fast, durable, lease-ready repaints between tenants. Volume pricing, reliable scheduling, COIs.",
    h1: "Rental turnover painting in NYC",
    lede: "Lease-ready repaints between tenants — fast, durable, and scheduled to shrink your vacancy window.",
    intro: [
      "For landlords and property managers, every vacant day is lost rent. Turnover painting has to be fast, consistent, and reliable — a crew you can call repeatedly and trust to deliver a rent-ready unit on a tight timeline.",
      "We specialize in efficient, durable turnover repaints across portfolios: standardized colors, scuff-resistant finishes, and dependable scheduling that gets the unit back on the market quickly.",
    ],
    scope: {
      heading: "What turnover painting includes",
      items: [
        "Fast patch, prime and two-coat repaints",
        "Standardized portfolio colors and finishes",
        "Durable, scuff-resistant wall coatings",
        "Trim, doors and ceilings as needed",
        "Reliable scheduling to cut vacancy time",
        "COIs and volume pricing for managers",
      ],
    },
    sections: [
      {
        h2: "Built to shrink vacancy",
        body: "We turn units quickly without cutting the corners that come back to bite you at the next inspection. Fast patching, efficient crews, and dependable scheduling mean the unit is photo- and lease-ready in days, not weeks.",
      },
      {
        h2: "Made for portfolios, not just one-offs",
        body: "Manage multiple buildings? We standardize your spec so every unit matches, simplify billing, and become the repeatable crew you call for every turnover.",
        bullets: [
          "Standard color/finish spec across your portfolio",
          "Volume pricing for repeat and multi-unit work",
          "Same-day COIs for your buildings",
        ],
      },
    ],
    cost: {
      intro: "Turnover pricing is efficient and volume-friendly:",
      rows: [
        { item: "Studio turnover", range: "$900 – $2,200" },
        { item: "1-bedroom turnover", range: "$1,500 – $3,500" },
        { item: "2-bedroom turnover", range: "$2,500 – $5,500" },
        { item: "Portfolio / volume pricing", range: "Discounted — ask us" },
      ],
      note: "We offer volume pricing for landlords and property managers with repeat work. Estimates are free, and we can hold a standing spec for your portfolio.",
    },
    faqs: [
      {
        q: "How fast can you turn a unit?",
        a: "Most studios and 1-bedrooms can be turned in 1–2 working days. We schedule tightly to minimize your vacancy window.",
      },
      {
        q: "Do you offer pricing for multiple units?",
        a: "Yes — volume pricing for landlords and property managers with repeat or multi-unit work. We can hold a standard spec so every unit matches.",
      },
      {
        q: "Can you provide COIs for our buildings?",
        a: "Timing depends on the insurer and building requirements. Send the requested limits, certificate-holder details, and additional-insured wording early; confirm acceptance before scheduling work.",
      },
      {
        q: "Do you use durable paint for rentals?",
        a: "We use scuff- and scrub-resistant finishes built to survive tenants and make the next turnover easier and cheaper.",
      },
    ],
    relatedServices: ["property-manager-turnovers", "interior-painting", "drywall-plaster-repair"],
    relatedAreas: ["manhattan", "brooklyn", "queens", "bronx"],
    relatedPages: ["move-out-apartment-painting-nyc", "apartment-building-lobby-hallway-painting-nyc", "apartment-painting-nyc"],
  },

  // 15 --------------------------------------------------------------------
  {
    slug: "single-room-accent-wall-painting-nyc",
    keyword: "single room and accent wall painting NYC",
    icon: "roller",
    title: "Single Room & Accent Wall Painting NYC | Quick, Clean, Affordable",
    description:
      "Single room and accent wall painting in NYC — bedrooms, nurseries, home offices and feature walls done in a day. Clean lines, low-VOC paint, tidy crews. Free quote.",
    h1: "Single room & accent wall painting in NYC",
    lede: "One room, one bold wall, one day — a fast, clean, affordable way to transform a space without a full repaint.",
    intro: [
      "Not every project is a whole apartment. Sometimes it's a nursery that needs a calmer color, a home office that needs to feel sharper on video calls, or one wall that deserves to be the room's centerpiece. We make those small jobs easy to book and beautifully executed.",
      "Small scope doesn't mean less care. You still get proper prep, crisp lines, low-VOC paint, and a spotless clean-up — usually finished in a single day.",
    ],
    scope: {
      heading: "What a single-room project includes",
      items: [
        "Furniture moved and protected; floors masked",
        "Patching, sanding and spot-priming",
        "Crisp accent-wall lines and clean edges",
        "Two coats of premium low-VOC paint",
        "Color consultation for the right feature shade",
        "Same-day clean-up — done in a day for most rooms",
      ],
    },
    sections: [
      {
        h2: "Accent walls done right",
        body: "A great accent wall is all about the line where it meets the ceiling, the adjacent walls, and the trim. We cut those transitions razor-sharp — no bleed, no wavy edges — so the wall looks deliberate and high-end, not like a weekend project.",
      },
      {
        h2: "Perfect for quick, high-impact changes",
        body: "Single-room and feature-wall work is the fastest way to refresh a space on a budget or before guests, a sale, or a move.",
        bullets: [
          "Nurseries, bedrooms, home offices and dining nooks",
          "Bold feature walls and two-tone schemes",
          "Color guidance so you love it in your room's light",
        ],
      },
    ],
    cost: {
      intro: "Small-scope work is priced simply and affordably:",
      rows: [
        { item: "Accent wall", range: "$350 – $900" },
        { item: "Single small room", range: smallRoomBudget },
        { item: "Single large room (walls + trim)", range: "$1,000 – $2,500" },
        { item: "Color consultation", range: "Included" },
      ],
      note: "Most single-room jobs are completed in a day. We'll give you a fast, free quote — often from a couple of photos.",
    },
    faqs: [
      {
        q: "Can you really finish a room in one day?",
        a: "Most single rooms and accent walls are completed in a day including prep, two coats, and cleanup. Heavy repairs may add time, which we'll flag up front.",
      },
      {
        q: "Is there a minimum project size?",
        a: "We happily take single-room and accent-wall jobs. Tell us the room and we'll give you a quick, fair quote.",
      },
      {
        q: "Can you help me choose the accent color?",
        a: "Yes — color consultation is included. We'll help you pick a shade that works in your room's specific light and palette.",
      },
      {
        q: "How sharp will the accent-wall edges be?",
        a: "Very. We cut clean, straight transitions at ceilings, corners, and trim so the wall looks intentional and professionally finished.",
      },
    ],
    relatedServices: ["decorative-finishes", "wallpaper-installation", "interior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["two-tone-wall-painting-nyc", "apartment-painting-nyc", "interior-painting-brooklyn"],
  },

  // 16 — TIER 1 -----------------------------------------------------------
  {
    slug: "skim-coating-nyc",
    keyword: "skim coating NYC",
    icon: "wall",
    title: "Skim Coating NYC | Level 5 Glass-Smooth Walls",
    description:
      "Professional skim coating in NYC — Level 5 plaster and drywall finishing that turns wavy, patched or papered walls glass-smooth. Ideal before deep or glossy colors. Free estimate.",
    h1: "Skim coating in NYC",
    lede: "Wavy, patched, or wallpaper-scarred walls made glass-smooth — the Level 5 finish high-end interiors are built on.",
    intro: [
      "Skim coating is the difference between a wall that looks repainted and one that looks brand new. By troweling a thin, uniform layer of compound over the entire surface, we erase ripples, patch marks, old texture, and wallpaper damage — leaving a dead-flat, glass-smooth canvas.",
      "It's the single biggest upgrade most NYC walls can get, and it's essential before deep or high-gloss colors, which reveal every imperfection a standard repaint would hide.",
    ],
    scope: {
      heading: "What skim coating includes",
      items: [
        "Assessment of wall flatness and existing damage",
        "Adhesive and residue removal after wallpaper",
        "Full Level 5 skim coat across the surface",
        "Sanding to a uniform, glass-smooth finish",
        "Crack and gouge repair before skimming",
        "Primer-seal, ready for a flawless finish coat",
      ],
    },
    sections: [
      {
        h2: "When your walls need skim coating",
        body: "Not every wall needs it — but when it does, nothing else will do. The usual triggers are walls left rough after wallpaper removal, old plaster that has gone wavy and patchy over the decades, heavy texture you want gone, or simply a plan to use a deep, saturated, or high-sheen color that would spotlight every flaw.",
        bullets: [
          "After stripping wallpaper that left a rough, uneven surface",
          "Wavy or repeatedly patched pre-war plaster",
          "Before deep, dark, or high-gloss paint colors",
          "To achieve a true high-end, new-construction look",
        ],
      },
      {
        h2: "What 'Level 5' actually means",
        body: "Drywall finishing is rated Level 0 to 5. Most builders stop at Level 4, which looks fine under flat paint and soft light. Level 5 — a skim coat over the entire surface — is the top standard, and it's what prevents flashing, telegraphed seams, and shadowing under bright NYC light or glossy finishes.",
      },
    ],
    cost: {
      intro: "Skim coating is labor-driven, priced by wall condition and area:",
      rows: [
        { item: "Spot skim & smooth (per room)", range: "$400 – $1,000" },
        { item: "Full Level 5 skim coat (per room)", range: "$900 – $2,500" },
        { item: "Skim after wallpaper removal (per room)", range: "$700 – $2,000" },
        { item: "Whole apartment", range: "Quoted on inspection" },
      ],
      note: "Because skim coating is all about wall condition, we assess in person or from detailed photos before quoting. The estimate is free and itemized.",
    },
    faqs: [
      {
        q: "Is skim coating worth the extra cost?",
        a: "If your walls are wavy, patchy, or you're using a deep or glossy color, absolutely — it's the difference between 'repainted' and 'looks brand new.' For already-smooth walls under flat paint, it may not be necessary, and we'll tell you so.",
      },
      {
        q: "How long does skim coating take to dry?",
        a: "Each coat needs to dry before sanding, so a skim-coated room typically adds a day or two to the schedule versus a standard repaint. We build it into your written timeline.",
      },
      {
        q: "Can you skim coat over textured or popcorn walls?",
        a: "Yes. We can skim over most textures to flatten them, or scrape first where needed, then skim to a smooth Level 5 finish.",
      },
      {
        q: "Does skim coating fix cracks too?",
        a: "We repair and stabilize cracks first, then skim over them. On moving pre-war plaster we address the underlying cause so cracks don't telegraph back through.",
      },
    ],
    relatedServices: ["drywall-plaster-repair", "wallpaper-removal", "interior-painting"],
    relatedAreas: ["manhattan", "brooklyn"],
    relatedPages: ["popcorn-ceiling-removal-nyc", "pre-war-apartment-painting-nyc", "drywall-repair-nyc"],
  },

  // 17 — TIER 1 -----------------------------------------------------------
  {
    slug: "drywall-repair-nyc",
    updated: "2026-12-02",
    keyword: "drywall repair NYC",
    icon: "patch",
    title: "Drywall Repair NYC | Hole Patching, Sheetrock & Repainting",
    description: "Compare NYC drywall repair scopes for anchor holes, seam damage and larger Sheetrock openings. See small-patch budgets and send photos for a written estimate.",
    h1: "Drywall & Sheetrock repair in NYC",
    lede: "Get a written estimate for the repair itself and the paint needed to blend it into the room.",
    intro: [
      "Start with a photo of the entire wall and a close-up of the damage with something for scale. Include the room, the number of holes, the wall color if known, and whether another trade still needs access.",
      "The damaged area and the paint area can be very different sizes. A small patch behind a TV may need only a local touch-up. On a long wall in strong window light, ask for a separate price to repaint from corner to corner.",
    ],
    scope: {
      heading: "Which drywall repair do you need?",
      items: [
        "Small anchor holes and fastener marks, counted by room",
        "Impact holes or cutouts needing a board patch",
        "Seams, corner beads and nail pops needing condition review",
        "Surface finishing after a leak has been repaired and materials assessed",
        "Primer, texture and final paint with an agreed stopping point",
      ],
    },
    sections: [
      { h2: "Price one patch or group several repairs", body: "Group holes by wall rather than sending a single apartment-wide count. Four marks on one wall may share setup, primer and a finish coat. Four marks in four rooms can involve different colors, furniture protection and return visits." },
      { h2: "When the opening was made by another trade", body: "Identify who made the opening, whether inspection is complete and which valves, panels or equipment need ongoing access. The closure detail must suit the original assembly. If plaster is visible at the edge, include that information so the estimator can review the right repair." },
    ],
    cost: {
      intro: "These are planning allowances for NYC Painting Pros estimates. The quote depends on the actual surface, access and agreed paint area.",
      rows: [
        { item: "Small hole or a few nail pops", range: smallDrywallPatchBudget },
        { item: "Multiple patches in one room", range: "$350 – $900" },
        { item: "Ceiling or post-leak finish work", range: "$500 – $2,000" },
        { item: "Board section replacement", range: "Quoted after review" },
      ],
      note: "Ask whether the allowance ends at primer, includes a local touch-up or covers the entire wall. Compare estimates using the same finish boundary.",
    },
    faqs: [
      { q: "Will the patch show after painting?", a: "Profile, texture, sheen and the age of the existing paint affect blending. Check a dry test from your usual viewing position and agree on a full-wall alternative if the local finish is visible." },
      { q: "Can you finish a water-damaged wall?", a: "Request the decorative scope after the source has been repaired and the material has been assessed and released for finishing. Include any outstanding board replacement in the request." },
      { q: "What if the wall is plaster?", a: "Send an image of an already exposed edge or the building record. Older apartments can contain both plaster and drywall. A plaster crack or loose area needs its own assessment." },
    ],
    relatedServices: ["drywall-plaster-repair", "interior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens", "bronx"],
    relatedPages: ["skim-coating-nyc", "pre-war-apartment-painting-nyc"],
  },

  // 18 — TIER 1 -----------------------------------------------------------
  {
    slug: "cabinet-refinishing-cost-nyc",
    keyword: "cabinet refinishing cost NYC",
    icon: "cabinet",
    title: "Cabinet Refinishing Cost in NYC | 2026 Price Guide",
    description:
      "What does cabinet refinishing cost in NYC? A clear 2026 breakdown by kitchen size and door count, how it compares to replacement, and what drives the price. Free estimate.",
    h1: "What cabinet refinishing costs in NYC",
    lede: "A straight answer on price — what NYC kitchens actually pay to refinish cabinets, what drives the number, and why it beats replacement.",
    intro: [
      "Refinishing your cabinets instead of replacing them is one of the highest-return upgrades in any NYC kitchen — but only if you understand what you're paying for. Here's the honest breakdown of what it costs in 2026 and what moves the price.",
      "The short version: most NYC kitchens land between $3,500 and $7,500 to refinish, versus $20,000–$40,000+ to replace. You're paying mainly for labor and a durable sprayed finish — not expensive materials.",
    ],
    scope: {
      heading: "What's included in a refinishing quote",
      items: [
        "Labeling, removing and transporting doors and drawers",
        "Degreasing and sanding every surface for adhesion",
        "Bonding primer on all faces",
        "Sprayed, self-leveling catalyzed topcoat",
        "Boxes finished in place with dust containment",
        "Reinstall, hardware adjustment and inspection",
      ],
    },
    sections: [
      {
        h2: "What drives the price",
        body: "Cabinet refinishing is priced mostly by door and drawer count, since each piece is removed, prepped, primed, and sprayed individually. Beyond count, the main factors are color change (white over dark wood needs more coats), two-tone or glazed finishes, current condition, and whether you're refinishing bathroom vanities at the same time.",
        bullets: [
          "Number of doors and drawers (the biggest factor)",
          "Color change and number of coats",
          "Two-tone, glazed, or specialty finishes",
          "Current condition and grease/wear",
        ],
      },
      {
        h2: "Refinishing vs. replacement",
        body: "Refinishing typically runs 30–50% of replacement cost while delivering a comparable factory-smooth look — and without weeks of demolition, dust, and a torn-apart kitchen. If your boxes are solid and your layout works, it's almost always the smarter spend.",
      },
    ],
    cost: {
      intro: "Typical NYC cabinet refinishing prices by kitchen size:",
      rows: [
        { item: "Small kitchen (≤15 doors)", range: "$3,500 – $5,000" },
        { item: "Standard kitchen (15–30 doors)", range: "$5,000 – $7,500" },
        { item: "Large / two-tone kitchen", range: "$7,500 – $12,000" },
        { item: "Bathroom vanity (add-on)", range: "$650 – $1,800" },
      ],
      note: "Replacement for the same kitchens typically runs $20,000–$40,000+. Every kitchen is quoted individually after we count doors and check condition — the estimate is free.",
    },
    faqs: [
      {
        q: "How much does it cost to refinish kitchen cabinets in NYC?",
        a: "Most NYC kitchens run $3,500–$7,500 depending on door count, condition, and color change. Small kitchens start around $3,500; large or two-tone kitchens can reach $12,000.",
      },
      {
        q: "Is refinishing really cheaper than new cabinets?",
        a: "Significantly — typically 30–50% of replacement cost, with a comparable finish and far less disruption. New cabinets for the same kitchen usually start around $20,000.",
      },
      {
        q: "What makes one refinishing quote higher than another?",
        a: "Mostly door count and process. A sprayed, catalyzed finish (what we do) costs more than a quick brush-and-roll — but brushed cabinets chip within months, so the cheaper quote usually costs more in the end.",
      },
      {
        q: "Does the quote include hardware and reinstallation?",
        a: "Yes — removal, refinishing, hardware adjustment, and reinstallation are all included. New hardware (if you want it) is a simple add-on.",
      },
    ],
    relatedServices: ["cabinet-refinishing", "interior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["kitchen-cabinet-painting-nyc"],
  },

  // 19 — TIER 2 -----------------------------------------------------------
  {
    slug: "trim-molding-installation-nyc",
    keyword: "trim & molding installation NYC",
    icon: "wall",
    title: "Trim & Molding Installation NYC | Crown, Baseboard & Wainscoting",
    description:
      "Trim and molding installation in NYC — crown molding, baseboards, wainscoting and casing, installed and painted to a seamless finish. Carpentry + paint from one crew. Free estimate.",
    h1: "Trim & molding carpentry in NYC",
    lede: "Crown molding, baseboards, wainscoting, and custom casing — installed crisp and painted seamless by the same crew.",
    intro: [
      "Nothing adds character to a New York apartment faster than trim. Crown molding lifts a ceiling, wainscoting brings a hallway to life, and substantial baseboards make a room feel finished and intentional — the kind of detail that reads expensive.",
      "Because we handle both the carpentry and the paint, you get one accountable crew, perfectly mitered corners, caulked seams, and a sprayed or hand-finished result with no gap between 'installed' and 'painted.'",
    ],
    scope: {
      heading: "What trim & molding work includes",
      items: [
        "Crown molding, baseboards, casing and chair rail",
        "Wainscoting, picture-frame and box molding",
        "Precise mitered and coped corners",
        "Caulking and filling for seamless joints",
        "Primed and finish-painted (sprayed or brushed)",
        "Matching existing profiles in pre-war apartments",
      ],
    },
    sections: [
      {
        h2: "Carpentry and paint from one crew",
        body: "The usual headache with trim is coordinating a carpenter and a painter — two trades, two schedules, and finger-pointing if the seams aren't clean. We do both, so the molding is installed, caulked, filled, primed, and painted as one continuous job with one point of accountability.",
      },
      {
        h2: "The details that make trim look custom",
        body: "Cheap-looking trim almost always comes down to the joints. We cope inside corners, miter outside corners tightly, and caulk every seam where trim meets wall and ceiling — the steps that separate built-in-looking millwork from an obvious add-on.",
        bullets: [
          "Coped inside corners that stay tight as the building moves",
          "Caulked top and bottom edges for a seamless look",
          "Filled and sanded nail holes — invisible under paint",
          "Profile matching for landmark and pre-war interiors",
        ],
      },
    ],
    cost: {
      intro: "Trim and molding is priced by linear foot and profile complexity:",
      rows: [
        { item: "Baseboard replacement (per room)", range: "$600 – $2,000" },
        { item: "Crown molding (per room)", range: "$900 – $3,500" },
        { item: "Wainscoting / accent wall", range: "$1,500 – $5,000" },
        { item: "Whole-apartment trim package", range: "Quoted on inspection" },
      ],
      note: "Profile, ceiling height, and corner count drive the price. Every job gets a free, itemized estimate — and it's most economical bundled with a repaint.",
    },
    faqs: [
      {
        q: "Do you install the molding and paint it, or just one?",
        a: "Both. We install the carpentry and finish-paint it as a single job, so there's no coordinating two trades and no gap in accountability.",
      },
      {
        q: "Can you match the existing molding in my pre-war apartment?",
        a: "Usually, yes. We match existing profiles where stock allows, and can source or build up custom profiles for landmark and pre-war interiors.",
      },
      {
        q: "Will the seams and nail holes show after painting?",
        a: "No. We caulk every seam and fill and sand all nail holes before priming, so the finished trim looks like seamless built-in millwork.",
      },
      {
        q: "Is crown molding worth it in an apartment?",
        a: "It's one of the highest-impact upgrades for the money — it draws the eye up, makes ceilings feel taller, and reads as a high-end, finished space.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["wood-floor-refinishing-nyc", "interior-painting-manhattan"],
  },

  // 20 — TIER 2 -----------------------------------------------------------
  {
    slug: "wood-floor-refinishing-nyc",
    keyword: "wood floor refinishing NYC",
    icon: "house",
    title: "Wood Floor Refinishing NYC | Sand, Stain & Refinish Hardwood",
    description:
      "Hardwood floor refinishing in NYC — dustless sanding, custom staining, and durable finishes that bring tired floors back to life. Pairs perfectly with a repaint. Free estimate.",
    h1: "Wood floor refinishing in NYC",
    lede: "Tired, scratched hardwood sanded back, re-stained, and sealed to a rich, durable finish — the perfect pairing with a fresh repaint.",
    intro: [
      "Original hardwood is one of the best features of a New York apartment, but decades of foot traffic, sun, and old finishes leave it dull, scratched, and gray. Refinishing brings it back — often to better-than-new — for a fraction of the cost of replacement.",
      "And there's no better time to do it than during a repaint: the room is already empty and protected, so combining the two saves you a second disruption and a second setup.",
    ],
    scope: {
      heading: "What floor refinishing includes",
      items: [
        "Dustless sanding to bare, smooth wood",
        "Gap filling and minor board repair",
        "Custom stain color or natural finish",
        "Durable water- or oil-based polyurethane topcoats",
        "Edge and corner detailing by hand",
        "Coordination with your repaint for one clean project",
      ],
    },
    sections: [
      {
        h2: "Dustless sanding for an occupied building",
        body: "Traditional floor sanding fills an apartment — and your neighbors' hallway — with fine dust. We use dust-containment sanding systems that capture the vast majority of it at the source, keeping the job clean enough to do in an occupied NYC building.",
      },
      {
        h2: "Refinish during your repaint and save",
        body: "Floors and walls are a natural pair. With the room already cleared and masked for painting, adding a floor refinish avoids a second move-out and a second setup — and the sequencing (floors and walls in the right order) is handled by one crew.",
        bullets: [
          "One empty-room setup instead of two",
          "Correct sequencing of sanding, painting, and sealing",
          "Stain and wall-color chosen to work together",
        ],
      },
    ],
    cost: {
      intro: "Floor refinishing is priced per square foot, by condition and finish:",
      rows: [
        { item: "Refinish existing hardwood (per sq ft)", range: "$4 – $8 / sq ft" },
        { item: "Average NYC room", range: "$800 – $2,500" },
        { item: "1-bedroom apartment floors", range: "$2,500 – $5,500" },
        { item: "Custom stain / repairs", range: "Quoted on inspection" },
      ],
      note: "Floor condition, stain choice, and the number of coats drive the price. Bundled with a repaint it's more economical — every job gets a free, itemized estimate.",
    },
    faqs: [
      {
        q: "How much does it cost to refinish floors in NYC?",
        a: "Most refinishing runs $4–$8 per square foot, so an average room is roughly $800–$2,500 and a one-bedroom's floors $2,500–$5,500, depending on condition and finish.",
      },
      {
        q: "Is sanding going to cover my apartment in dust?",
        a: "We use dust-containment (dustless) sanding that captures the vast majority of dust at the source, so it's clean enough for occupied buildings — though a light final wipe-down is always part of the job.",
      },
      {
        q: "Should I refinish floors before or after painting?",
        a: "We sequence it correctly within one project — typically sanding first, then painting, then the final floor coats — so neither finish damages the other. Doing both together saves a second setup.",
      },
      {
        q: "Can you change the stain color of my floors?",
        a: "Yes. After sanding to bare wood we can apply a custom stain — lighter, darker, or a different tone — and seal it with a durable topcoat.",
      },
    ],
    relatedServices: ["interior-painting"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["trim-molding-installation-nyc", "apartment-painting-nyc"],
  },

  // 21 - LONG-TAIL LOCAL ---------------------------------------------------
  {
    slug: "upper-east-side-apartment-painters",
    keyword: "Upper East Side apartment painters",
    icon: "roller",
    title: "Upper East Side Apartment Painters | Co-op & Condo Painting",
    description:
      "Upper East Side apartment painters for co-ops, condos, pre-war homes, and occupied units. COIs handled, low-VOC finishes, clean crews, free itemized estimate.",
    h1: "Upper East Side apartment painters",
    lede: "Co-op paperwork, pre-war plaster, white-glove building rules, and tight elevator windows handled by one clean, insured painting crew.",
    intro: [
      "Upper East Side apartments often combine beautiful detail with strict building logistics. A simple repaint can involve a managing agent, a Certificate of Insurance, freight elevator windows, protected lobby paths, and work-hour rules before a brush ever touches the wall.",
      "We build the schedule around those realities. Our crews protect floors and fixtures, repair plaster properly, use low-VOC premium paint, and keep the job site quiet and organized enough for occupied buildings.",
    ],
    scope: {
      heading: "What Upper East Side apartment painting includes",
      items: [
        "Same-day COIs for co-op and condo managing agents",
        "Furniture, floor, hallway, and elevator protection",
        "Crack repair, patching, sanding, and spot priming",
        "Low-VOC Benjamin Moore or Sherwin-Williams finishes",
        "Clean lines around crown molding, trim, and built-ins",
        "Daily cleanup and a written final walkthrough",
      ],
    },
    sections: [
      {
        h2: "Built for co-op boards and managing agents",
        body: "Upper East Side buildings usually want paperwork before they want paint. We provide insurance certificates, written scope details, and schedule coordination early so approval does not hold up the start date.",
        bullets: [
          "COI naming your building and managing agent",
          "Work scheduled inside building-approved hours",
          "Protection plans for hallways, service elevators, and lobbies",
        ],
      },
      {
        h2: "Pre-war plaster and fine trim need better prep",
        body: "Older Upper East Side apartments show every shortcut. We stabilize hairline cracks, feather repairs, sand old ridges, and prime where needed before finish coats, so the final result looks smooth in morning and evening light.",
      },
    ],
    cost: {
      intro:
        "Upper East Side pricing depends on apartment size, prep level, trim detail, and building logistics. Typical ranges:",
      rows: [
        { item: "Studio or junior one repaint", range: "$2,400 - $5,200" },
        { item: "1-2 bedroom co-op or condo", range: "$4,500 - $9,500" },
        { item: "Pre-war plaster prep add-on", range: "$600 - $2,500" },
        { item: "Single room or nursery", range: "$650 - $1,800" },
      ],
      note: "Every estimate is itemized after photos or a walkthrough, including prep, paint, access logistics, and optional trim or ceiling work.",
    },
    faqs: [
      {
        q: "Do Upper East Side co-ops require a COI for painting?",
        a: "Most do. We issue Certificates of Insurance quickly and can name the building, managing agent, and ownership entity exactly as requested.",
      },
      {
        q: "Can you paint while I live in the apartment?",
        a: "Yes. We work room by room, contain dust, keep walkways open, and use low-VOC paint so most clients stay home during the project.",
      },
      {
        q: "Do you repair old plaster cracks before painting?",
        a: "Yes. We repair cracks and damaged plaster before priming and painting; heavier skim coating is priced separately so the scope stays clear.",
      },
      {
        q: "How fast can you start after board approval?",
        a: "Most approved projects can be scheduled within a week, sometimes sooner. The exact start date depends on scope and building access windows.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair", "wallpaper-removal"],
    relatedAreas: ["manhattan"],
    relatedPages: ["co-op-condo-painting-nyc", "pre-war-apartment-painting-nyc", "interior-painting-manhattan"],
  },

  // 22 - LONG-TAIL LOCAL ---------------------------------------------------
  {
    slug: "tribeca-loft-painting",
    keyword: "Tribeca loft painting",
    icon: "building",
    title: "Tribeca Loft Painting | High Ceilings, Exposed Brick & Condos",
    description:
      "Tribeca loft painting for open-plan condos, high ceilings, exposed brick, and gallery-smooth walls. Clean protection, COIs, premium finishes, free estimate.",
    h1: "Tribeca loft painting",
    lede: "High ceilings, long sightlines, exposed brick, and polished condo logistics painted with the precision loft spaces demand.",
    intro: [
      "Tribeca lofts make paint work visible. Long walls, oversized windows, gallery lighting, and high ceilings leave no place for roller marks, flashing, or uneven cut lines to hide.",
      "We plan loft projects around clean access, dust control, lift-safe work, and finish consistency across wide open surfaces. Whether you are refreshing a white-box condo or adding depth to a live-work loft, the job is staged for a crisp, durable result.",
    ],
    scope: {
      heading: "What Tribeca loft painting includes",
      items: [
        "COIs and building access coordination",
        "Protection for floors, glass, steel, brick, and millwork",
        "Tall-wall setup with safe ladders or lifts as needed",
        "Surface repair, sanding, priming, and finish coats",
        "Sheen and color guidance for strong natural light",
        "Daily cleanup suitable for occupied condo buildings",
      ],
    },
    sections: [
      {
        h2: "Long walls need consistent prep and sheen",
        body: "In a loft, even small patch halos become obvious because the light travels across long uninterrupted surfaces. We feather repairs wider, prime correctly, and keep sheen consistent so walls read clean from every angle.",
      },
      {
        h2: "Exposed brick, beams, and glass get protected first",
        body: "Tribeca interiors often mix painted walls with brick, steel, stone, oversized windows, and custom millwork. We mask those materials before sanding or spraying so the finished space still feels like a loft, not a job site.",
        bullets: [
          "Brick and stone masked before wall prep begins",
          "Window frames and glass protected from overspray and dust",
          "Careful transitions where painted walls meet raw materials",
        ],
      },
    ],
    cost: {
      intro:
        "Tribeca loft costs are driven by ceiling height, wall length, access equipment, and finish level. Typical ranges:",
      rows: [
        { item: "Open living area refresh", range: "$3,500 - $8,500" },
        { item: "Full 1-2 bedroom loft repaint", range: "$6,500 - $16,000" },
        { item: "High ceiling setup", range: "$600 - $2,500" },
        { item: "Gallery-smooth wall prep", range: "Quoted on inspection" },
      ],
      note: "We quote each loft after reviewing ceiling height, access, current wall condition, and whether ceilings, trim, or brick-adjacent detail work are included.",
    },
    faqs: [
      {
        q: "Can you paint lofts with very high ceilings?",
        a: "Yes. We use the right ladder, scaffold, or lift setup for the space and coordinate any building rules before work begins.",
      },
      {
        q: "Do you paint or seal exposed brick?",
        a: "We can, but only after discussing the tradeoffs. Many clients want brick protected, not painted; if sealing or limewashing makes sense, we specify the right product.",
      },
      {
        q: "How do you avoid roller marks on long loft walls?",
        a: "We repair and prime correctly, maintain a wet edge, use the right nap, and choose sheen carefully so broad walls finish evenly.",
      },
      {
        q: "Do Tribeca condo buildings need insurance certificates?",
        a: "Usually, yes. We issue COIs and coordinate access requirements with your managing agent or building staff.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair", "commercial-painting"],
    relatedAreas: ["manhattan"],
    relatedPages: ["interior-painting-manhattan", "co-op-condo-painting-nyc", "skim-coating-nyc"],
  },

  // 23 - LONG-TAIL LOCAL ---------------------------------------------------
  {
    slug: "park-slope-brownstone-painters",
    keyword: "Park Slope brownstone painters",
    icon: "house",
    title: "Park Slope Brownstone Painters | Interior & Exterior Detail Work",
    description:
      "Park Slope brownstone painters for plaster, trim, stair halls, parlor floors, facades, and front doors. Historic detail protected. Free itemized estimate.",
    h1: "Park Slope brownstone painters",
    lede: "Historic plaster, deep trim, stair halls, parlor floors, facades, and front doors finished with restoration-level care.",
    intro: [
      "A Park Slope brownstone is full of details that make painting slower and more valuable: original moldings, tall stair halls, pocket doors, plaster medallions, wood floors, and street-facing entries that define the whole house.",
      "We protect those details first, then repair, prime, and paint with a system matched to the surface. The result is clean enough for daily family life and careful enough for historic interiors.",
    ],
    scope: {
      heading: "What Park Slope brownstone painting includes",
      items: [
        "Protection for wood floors, stairs, railings, and built-ins",
        "Plaster crack repair and skim coating where needed",
        "Crisp trim, casing, baseboard, and crown molding work",
        "Parlor-floor, hallway, stairwell, and bedroom painting",
        "Exterior door, cornice, stoop, and facade coatings",
        "Low-VOC options for families, kids, and pets",
      ],
    },
    sections: [
      {
        h2: "Brownstone interiors are detail work, not just wall work",
        body: "The difference between a rushed repaint and a brownstone-quality finish is in the trim edges, plaster repairs, sanding, and masking. We protect original woodwork and cut clean lines around the details that give the home its character.",
      },
      {
        h2: "Exterior paint has to survive Brooklyn weather",
        body: "Front doors, railings, cornices, and facade trim take sun, freeze-thaw cycles, rain, and street dust. We scrape, sand, prime, and coat with exterior systems selected for the exact surface.",
        bullets: [
          "Rust treatment and metal primer for railings",
          "Weather-rated coatings for doors and trim",
          "Lead-safe practices for older painted surfaces",
        ],
      },
    ],
    cost: {
      intro:
        "Park Slope brownstone costs vary by floor count, trim complexity, plaster condition, and exterior scope. Typical ranges:",
      rows: [
        { item: "Parlor floor repaint", range: "$5,500 - $12,000" },
        { item: "Stair hall and common areas", range: "$3,500 - $9,000" },
        { item: "Full interior phase", range: "$12,000 - $35,000" },
        { item: "Front door, railings, or facade detail", range: "$900 - $6,500" },
      ],
      note: "We itemize rooms, trim, plaster repair, and exterior details separately so you can phase the project if needed.",
    },
    faqs: [
      {
        q: "Do you paint brownstone stair halls?",
        a: "Yes. We protect stairs and railings, use the right access setup, and sequence the work so the stair remains usable when possible.",
      },
      {
        q: "Can you preserve original trim and molding?",
        a: "Yes. We mask, sand, caulk, fill, and paint trim carefully, and can discuss stripping or restoration where old paint buildup is hiding detail.",
      },
      {
        q: "Do you handle exterior brownstone painting?",
        a: "Yes. We paint front doors, railings, cornices, trim, and select facade surfaces using weather-rated prep and coatings.",
      },
      {
        q: "Is your process safe for older painted surfaces?",
        a: "We follow lead-safe practices on older buildings and contain dust before sanding or disturbing suspect coatings.",
      },
    ],
    relatedServices: ["interior-painting", "exterior-painting", "drywall-plaster-repair"],
    relatedAreas: ["brooklyn"],
    relatedPages: ["brownstone-painting-brooklyn", "interior-painting-brooklyn", "trim-molding-installation-nyc"],
  },

  // 24 - LONG-TAIL LOCAL ---------------------------------------------------
  {
    slug: "long-island-city-condo-painting",
    keyword: "Long Island City condo painting",
    icon: "building",
    title: "Long Island City Condo Painting | High-Rise Apartments & Lofts",
    description:
      "Long Island City condo painting for high-rise units, waterfront apartments, lofts, and move-in repaints. COIs, clean protection, free estimate.",
    h1: "Long Island City condo painting",
    lede: "High-rise condos, waterfront apartments, and modern lofts painted cleanly around building rules, elevators, and tight move-in timelines.",
    intro: [
      "Long Island City condos often need a fast, polished repaint before move-in, listing, or furnishing. The challenge is not only the paint; it is timing the work around COIs, loading docks, elevator reservations, and freshly installed floors or millwork.",
      "We handle the building-side details, protect new finishes, and deliver a crisp repaint that matches the clean lines of modern LIC apartments.",
    ],
    scope: {
      heading: "What LIC condo painting includes",
      items: [
        "COIs and elevator scheduling support",
        "Move-in, pre-listing, and occupied-unit painting",
        "Full protection for floors, counters, windows, and fixtures",
        "Drywall patching, nail-hole repair, sanding, and priming",
        "Low-odor, low-VOC paint for quick occupancy",
        "Final walkthrough before furniture or staging arrives",
      ],
    },
    sections: [
      {
        h2: "Fast repainting before furniture arrives",
        body: "The easiest time to paint a condo is before the movers show up. We can quote quickly from photos, schedule around building access, and finish walls, ceilings, and trim before furniture makes the project slower and more expensive.",
      },
      {
        h2: "Modern drywall needs clean, even finishing",
        body: "Newer high-rise walls are not always perfect. Nail pops, settlement cracks, and patched TV mounts can show through a fresh coat unless they are feathered and primed first.",
        bullets: [
          "Patch and blend TV mount and art holes",
          "Repair settlement cracks at seams and corners",
          "Choose durable sheens for bright waterfront light",
        ],
      },
    ],
    cost: {
      intro:
        "Long Island City condo painting is usually priced by room count, ceiling height, and prep. Typical ranges:",
      rows: [
        { item: "Studio or alcove studio", range: "$1,800 - $4,000" },
        { item: "1-bedroom condo", range: "$3,000 - $6,500" },
        { item: "2-bedroom condo", range: "$5,000 - $10,000" },
        { item: "Move-in touchups and patching", range: "$550 - $1,800" },
      ],
      note: "Send photos and approximate square footage for a fast ballpark; we confirm the final number in a written, itemized estimate.",
    },
    faqs: [
      {
        q: "Can you paint before my move-in date?",
        a: "Yes. Move-in repaints are a common LIC project, and we prioritize scheduling before furniture delivery when possible.",
      },
      {
        q: "Do high-rise condo buildings require a COI?",
        a: "Most do. We provide COIs and can coordinate insurance wording with the managing agent.",
      },
      {
        q: "Can you patch TV mount holes and repaint the wall?",
        a: "Yes. We patch, feather, sand, prime, and paint so mount holes and art holes disappear.",
      },
      {
        q: "What paint finish works best in bright waterfront condos?",
        a: "Usually a high-quality matte or low-sheen eggshell. We avoid shiny finishes on imperfect walls because bright light exposes flaws.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair"],
    relatedAreas: ["queens"],
    relatedPages: ["apartment-painting-nyc", "co-op-condo-painting-nyc", "interior-painting-manhattan"],
  },

  // 25 - LONG-TAIL LOCAL ---------------------------------------------------
  {
    slug: "williamsburg-office-painting",
    keyword: "Williamsburg office painting",
    icon: "building",
    title: "Williamsburg Office Painting | Studios, Agencies & Retail Offices",
    description:
      "Williamsburg office painting for studios, agencies, creative offices, and retail workspaces. Nights and weekends available, low-odor paint, free estimate.",
    h1: "Williamsburg office painting",
    lede: "Creative offices, studios, showrooms, and retail workspaces painted after hours so your team can keep working.",
    intro: [
      "Williamsburg workspaces need paint crews that understand both brand presentation and operational downtime. A fresh office should look sharp for clients without closing the studio for a week.",
      "We phase office painting by room, wall, or weekend block, use low-odor commercial coatings, and protect desks, equipment, floors, inventory, and common areas from dust and overspray.",
    ],
    scope: {
      heading: "What Williamsburg office painting includes",
      items: [
        "Evening, weekend, and phased scheduling",
        "COIs for landlords and building managers",
        "Protection for desks, equipment, floors, and inventory",
        "Durable commercial wall coatings and trim paint",
        "Accent walls, brand colors, meeting rooms, and common areas",
        "Daily cleanup before staff or clients return",
      ],
    },
    sections: [
      {
        h2: "Paint without shutting down the office",
        body: "We divide the scope into practical phases, then schedule crews around your workday. Conference rooms, phone booths, showrooms, and common areas can often be completed overnight or across a weekend.",
        bullets: [
          "Night and weekend scheduling available",
          "Low-odor coatings for faster return to work",
          "Clear phase plan before the first drop cloth goes down",
        ],
      },
      {
        h2: "Commercial finishes that hold up",
        body: "Office walls take chair scuffs, fingerprints, rolling carts, and constant touch. We recommend durable, washable finishes in high-traffic zones and reserve specialty accent finishes for the walls that need to carry the brand.",
      },
    ],
    cost: {
      intro:
        "Williamsburg office painting is priced by square footage, schedule, prep, and whether work happens after hours. Typical ranges:",
      rows: [
        { item: "Small studio or office suite", range: "$2,500 - $6,500" },
        { item: "2,000-5,000 sq ft office", range: "$7,500 - $22,000" },
        { item: "Accent wall or branded room", range: "$650 - $2,500" },
        { item: "After-hours scheduling", range: "Quoted by phase" },
      ],
      note: "We walk the space, map phases, and provide a written estimate that separates prep, paint, schedule, and optional brand-color work.",
    },
    faqs: [
      {
        q: "Can you paint our Williamsburg office over a weekend?",
        a: "Often, yes. Smaller offices and phased areas can usually be finished over a weekend, depending on prep and drying time.",
      },
      {
        q: "Do you match brand colors?",
        a: "Yes. We can match brand colors from paint codes, samples, or physical materials and provide drawdowns before painting.",
      },
      {
        q: "Will the office smell like paint on Monday?",
        a: "We use low-odor, low-VOC commercial coatings where possible and ventilate during the work so teams can return quickly.",
      },
      {
        q: "Do you provide COIs for commercial landlords?",
        a: "Yes. We issue COIs and can name the landlord, property manager, or building ownership entity as required.",
      },
    ],
    relatedServices: ["commercial-painting", "interior-painting"],
    relatedAreas: ["brooklyn"],
    relatedPages: ["office-painting-nyc", "commercial-painting-manhattan", "retail-storefront-painting-nyc"],
  },
  {
    slug: "move-in-apartment-painting-nyc",
    keyword: "move-in apartment painting NYC",
    icon: "roller",
    title: "Move-In Apartment Painting NYC | Paint Before the Boxes Arrive",
    description:
      "Move-in apartment painting in NYC for renters, co-op and condo owners. Coordinate access, COIs, colors and a clean handoff before furniture arrives.",
    h1: "Move-in apartment painting in NYC",
    lede:
      "Get a room-by-room painting estimate before the movers arrive. Send your key date, move date, photos, and building work hours so we can check the window.",
    intro: [
      "Painting before move-in is usually the cleanest and most efficient way to reset an NYC apartment. Empty rooms give the crew full access to walls, closets, ceilings, doors, and trim without repeatedly shifting furniture or working around unpacked boxes.",
      "The deadline matters as much as the finish. We work backward from your mover reservation, confirm building hours and Certificate of Insurance requirements, and separate must-finish rooms from optional scope so the apartment is ready when you need the keys.",
    ],
    scope: {
      heading: "What a move-in painting plan can include",
      items: [
        "Photo review or walkthrough before possession when access allows",
        "Building COI and work-hour coordination",
        "Wall patching, sanding, spot priming, and two finish coats",
        "Ceilings, closets, doors, baseboards, and trim as selected",
        "Color and sheen schedule documented room by room",
        "Final cleanup with drying time before movers arrive",
      ],
    },
    sections: [
      {
        h2: "Send the three dates that determine the schedule",
        body: "Tell us when you get the keys, the first day the building permits work, and when furniture arrives. If keys are available Tuesday and movers arrive Friday, for example, include the building’s work hours and the rooms that must be ready. We can price the priority rooms separately and confirm whether prep and drying fit before you book the crew.",
      },
      {
        h2: "Schedule the paint around your NYC move",
        body:
          "The ideal window sits after the prior occupant is out and before movers bring furniture in. We confirm when keys become available, when the building permits work, and when movers need clear access. If the window is tight, the written estimate prioritizes bedrooms and main living areas and identifies work that can wait.",
        bullets: [
          "Access and elevator windows confirmed before scheduling",
          "A room-by-room sequence tied to the move date",
          "Low-odor products selected with realistic cure time",
        ],
      },
      {
        h2: "Make color decisions before the crew starts",
        body:
          "Empty apartments can look different once furniture and evening lighting arrive. We recommend testing finalists on more than one wall and documenting exact brand, color, sheen, and room assignment. That avoids day-of substitutions and creates a useful record for future touch-ups.",
      },
    ],
    cost: {
      intro:
        "Move-in pricing depends on apartment size, wall condition, ceilings and trim, color changes, and the time available before occupancy. Typical planning ranges:",
      rows: [
        { item: "Studio walls", range: "$1,400 - $3,200" },
        { item: "1-bedroom full repaint", range: "$2,800 - $5,500" },
        { item: "2-bedroom full repaint", range: "$4,500 - $9,000" },
        { item: "Closets, doors, or trim", range: "Itemized by scope" },
      ],
      note:
        "These are planning ranges, not a guaranteed quote. Photos of every room and the move timeline help us prepare an itemized estimate quickly.",
    },
    faqs: [
      {
        q: "How far before move-in should the apartment be painted?",
        a: "Whenever possible, leave at least one clear day after the final coat for drying, ventilation, cleanup, and a walkthrough. Repair-heavy work or major color changes may require a longer window.",
      },
      {
        q: "Can you estimate before I get the keys?",
        a: "Often. Listing photos, a floor plan, a video walkthrough, and a description of wall condition can establish a preliminary scope. We confirm assumptions once access is available.",
      },
      {
        q: "Do you coordinate a COI with the building?",
        a: "Yes. Send the building's sample certificate and additional-insured language early so the required insurance documentation can be reviewed before the scheduled start.",
      },
      {
        q: "Should I paint closets before moving in?",
        a: "If the closets are scuffed, stained, or changing color, the empty-apartment window is the easiest time. We list closets separately so you can decide based on condition and budget.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair"],
    relatedAreas: ["manhattan", "brooklyn", "queens"],
    relatedPages: ["apartment-painting-nyc", "co-op-condo-painting-nyc", "move-out-apartment-painting-nyc"],
    planningLinks: [
      { href: "/blog/get-coop-board-approve-painting-project", label: "Get your building’s painting approval checklist" },
      { href: "/blog/how-much-does-it-cost-to-paint-an-apartment-nyc", label: "Compare apartment painting costs by scope" },
    ],
  },
  {
    slug: "move-out-apartment-painting-nyc",
    keyword: "move-out apartment painting NYC",
    icon: "roller",
    title: "Move-Out Apartment Painting NYC | Patches, Touch-Ups & Repaints",
    description:
      "Move-out apartment painting in NYC for renters and owners. Document wall condition, patch damage, match paint where practical, or repaint before handoff.",
    h1: "Move-out apartment painting in NYC",
    lede:
      "A condition-based paint plan for the final handoff: identify what needs patching, what can be touched up, and when a full wall or room repaint is the cleaner answer.",
    intro: [
      "Move-out painting is not automatically a full-apartment repaint. The right scope depends on the lease, the existing finish, wall damage, color changes, and what the owner or managing agent expects at handoff.",
      "We start with photos and a written list of problem areas, then separate patch-and-touch-up work from full wall or room repainting. That gives renters and owners a practical scope without implying that paint alone guarantees a security-deposit outcome.",
    ],
    scope: {
      heading: "What a move-out paint scope can include",
      items: [
        "Photo-based review of scuffs, holes, stains, and color changes",
        "Removal of ordinary anchors with patching and spot priming",
        "Paint matching assessment for existing walls",
        "Corner-to-corner repainting where touch-ups would flash",
        "Doors, trim, closets, and ceilings priced separately",
        "Cleanup and completion photos for your records",
      ],
    },
    sections: [
      {
        h2: "Touch up or repaint? Decide by condition",
        body:
          "Touch-ups work best when the original paint is known, the coating is relatively recent, and the surrounding wall has not faded or accumulated wear. Different sheen, batch, application method, or age can make a small patch more visible than the original mark. In those cases, repainting the wall corner to corner produces a more consistent result.",
        bullets: [
          "Use the original brand, color, and sheen when available",
          "Prime patches so filler does not show through",
          "Repaint full wall planes when a touch-up will flash",
        ],
      },
      {
        h2: "Plan backward from inspection and key handoff",
        body:
          "The useful deadline is not the day the moving truck leaves; it is the inspection or key-return appointment. We confirm access after the furniture is out, building work hours, drying time, and whether the superintendent or owner has provided a written paint standard.",
      },
    ],
    cost: {
      intro:
        "Move-out cost is driven by the number of repairs, whether paint can be matched, and how many complete walls or rooms need repainting. Typical planning ranges:",
      rows: [
        { item: "Patch and touch-up visit", range: "$450 - $1,200" },
        { item: "Single room repaint", range: "$550 - $1,500" },
        { item: "Studio walls", range: "$1,400 - $3,200" },
        { item: "1-bedroom walls", range: "$2,000 - $4,500" },
      ],
      note:
        "Painting does not guarantee return of a security deposit. We quote the visible paint and repair scope and recommend confirming lease requirements with the owner or manager.",
    },
    faqs: [
      {
        q: "Will painting guarantee I get my security deposit back?",
        a: "No. Deposit decisions can involve lease terms, cleaning, damage, rent, and other conditions outside the paint work. We document and complete the agreed painting scope without promising the owner's decision.",
      },
      {
        q: "Can you match the apartment's existing white paint?",
        a: "Sometimes. A label, leftover can, or building paint schedule helps. Even a correct color can look different when the existing wall has aged, so we test the match and recommend a full-wall repaint if needed.",
      },
      {
        q: "When should I send photos for an estimate?",
        a: "Send wide photos and close-ups before the move if possible, then update them after furniture and wall-mounted items are removed. Hidden damage can change the final scope.",
      },
      {
        q: "Can you paint after the movers leave but before key return?",
        a: "Yes, if the building allows access and the window leaves enough time for repairs, coating, drying, cleanup, and inspection. Share both dates when requesting the estimate.",
      },
    ],
    relatedServices: ["interior-painting", "drywall-plaster-repair", "property-manager-turnovers"],
    relatedAreas: ["manhattan", "brooklyn", "queens", "bronx"],
    relatedPages: ["rental-turnover-painting-nyc", "apartment-painting-nyc", "move-in-apartment-painting-nyc"],
  },
  {
    slug: "popcorn-ceiling-removal-nyc",
    keyword: "popcorn ceiling removal NYC",
    icon: "patch",
    title: "Popcorn Ceiling Removal NYC | Testing, Skim Coat & Paint",
    description:
      "Popcorn and acoustic ceiling removal in NYC with containment, condition assessment, smoothing, primer and paint after required asbestos clearance.",
    h1: "Popcorn ceiling removal in NYC",
    lede:
      "A smooth-ceiling project starts with material clearance, not a scraper: assess the texture, protect the room, remove or cover only when appropriate, then skim, prime, and paint.",
    intro: [
      "Popcorn and acoustic textures can hide an uneven substrate, previous repairs, or materials that must not be disturbed without professional testing. The finish underneath is rarely ready for paint immediately after texture comes off.",
      "Our painting scope begins after any required asbestos investigation or abatement is complete. We then build the room protection, removal or approved resurfacing method, skim-coat level, sanding, primer, and ceiling paint into one written finish plan.",
    ],
    scope: {
      heading: "What the finish phase can include",
      items: [
        "Texture and substrate condition review",
        "Coordination around required asbestos documentation or clearance",
        "Full room containment and protection",
        "Texture removal when cleared and technically appropriate",
        "Skim coating, sanding, and repair of the exposed ceiling",
        "Compatible primer and flat ceiling finish coats",
      ],
    },
    sections: [
      {
        h2: "Test suspect material before it is disturbed",
        body:
          "New York City notes that pre-1987 buildings may contain asbestos-containing ceiling materials, and the EPA says laboratory testing by a trained professional is the only way to know whether a suspect material contains asbestos. We do not guess from appearance or scrape a sample. When the project may disturb suspect material, the owner must obtain the appropriate investigation and clearance before our finish work begins.",
        bullets: [
          "Do not sand, scrape, or sample suspect texture yourself",
          "Use a qualified asbestos investigator or inspector",
          "Use licensed abatement providers when regulated removal is required",
        ],
      },
      {
        h2: "Removal is only the first part of a smooth ceiling",
        body:
          "After texture removal, seams, fasteners, old patches, and surface variation often become visible. The estimate identifies whether localized repair is enough or whether a broader skim coat is needed, followed by controlled sanding, primer, and flat ceiling paint.",
      },
    ],
    cost: {
      intro:
        "Pricing depends on square footage, ceiling height, whether the texture has been painted, access, containment, and how much smoothing the exposed surface needs. Typical painting-contractor planning ranges after clearance:",
      rows: [
        { item: "Single small room finish scope", range: "$1,200 - $3,000" },
        { item: "Large living area", range: "$2,500 - $6,000" },
        { item: "Removal and smoothing", range: "$4 - $10 / sq ft" },
        { item: "Testing or regulated abatement", range: "By separate specialist" },
      ],
      note:
        "Testing, asbestos investigation, air monitoring, and regulated abatement are not included in these painting ranges and must be handled by appropriately qualified providers.",
    },
    faqs: [
      {
        q: "Can you tell whether a popcorn ceiling contains asbestos by looking at it?",
        a: "No. Appearance and building age can raise a question but cannot confirm content. A qualified professional and laboratory analysis are needed before suspect material is disturbed.",
      },
      {
        q: "Do you perform asbestos abatement?",
        a: "No. We perform the ceiling preparation and painting scope after required investigation or abatement has been completed and documented by appropriately licensed providers.",
      },
      {
        q: "Can a popcorn ceiling be skim coated instead of removed?",
        a: "Sometimes, depending on material clearance, adhesion, moisture history, stability, and the desired finish. We evaluate the paint-ready approach only after safety and compliance questions are resolved.",
      },
      {
        q: "Will the ceiling be perfectly smooth after removal?",
        a: "The achievable finish depends on the substrate and selected skim-coat level. We document the proposed preparation and sample or inspect the surface under normal room lighting before final paint.",
      },
    ],
    references: [
      {
        label: "NYC Department of Buildings: asbestos project requirements",
        href: "https://www.nyc.gov/site/buildings/dob/project-requirements-asbestos.page",
      },
      {
        label: "NYC Department of Environmental Protection: asbestos abatement",
        href: "https://www.nyc.gov/site/dep/environment/asbestos-abatement.page",
      },
      {
        label: "US EPA: identifying asbestos in home materials",
        href: "https://www.epa.gov/asbestos/how-do-i-know-if-i-have-asbestos-my-home-floor-tile-ceiling-tile-shingles-siding-etc",
      },
    ],
    relatedServices: ["drywall-plaster-repair", "interior-painting", "wallpaper-removal"],
    relatedAreas: ["manhattan", "brooklyn", "queens", "bronx"],
    relatedPages: ["skim-coating-nyc", "pre-war-apartment-painting-nyc", "drywall-repair-nyc"],
  },
  {
    slug: "apartment-building-lobby-hallway-painting-nyc",
    keyword: "apartment building lobby and hallway painting NYC",
    icon: "building",
    title: "NYC Apartment Lobby & Hallway Painting | Common Areas",
    description:
      "Apartment-building lobby, hallway and stairwell painting in NYC. Phased occupied-building work, durable coatings, repair options and written scopes.",
    h1: "Apartment building lobby and hallway painting in NYC",
    lede:
      "Common-area repainting planned for occupied buildings: lobbies, corridors, stairwells, doors, trim, elevator surrounds, and service areas phased around residents.",
    intro: [
      "Apartment common areas take a different kind of wear from private interiors. Cart impacts, luggage, deliveries, hand contact, cleaning equipment, and frequent touch-ups all affect product choice and the amount of wall repair required.",
      "We help owners, boards, and property managers turn a broad request to 'paint the halls' into a measurable scope by floor and surface, with resident access, dry time, color control, protection, and closeout documentation planned before work begins.",
    ],
    scope: {
      heading: "Common-area surfaces we can scope",
      items: [
        "Lobby walls, ceilings, trim, doors, and reception areas",
        "Residential corridors and elevator lobbies",
        "Stairwell walls, landings, stringers, doors, and railings",
        "Elevator frames and other paintable metal after assessment",
        "Crack, impact, and water-stain preparation",
        "Floor-by-floor phasing, protection, signage, and daily cleanup",
      ],
    },
    sections: [
      {
        h2: "Build a scope the board can compare",
        body:
          "Common-area bids are difficult to compare when one includes doors, frames, ceilings, repair allowances, and night work while another lists only wall paint. Our estimate separates surfaces, preparation level, products, colors, optional alternates, schedule, and exclusions so decision-makers can compare the complete project.",
        bullets: [
          "Surface counts and floor-by-floor quantities",
          "Separate base scope and repair allowances",
          "Product and sheen schedule for each substrate",
        ],
      },
      {
        h2: "Keep occupied circulation routes usable",
        body:
          "Residents, staff, deliveries, and emergency routes still need to move through the building. We phase work to keep paths clear, use low-odor coatings where appropriate, protect floors and elevator thresholds, and coordinate notices and restricted areas with building management.",
      },
    ],
    cost: {
      intro:
        "Common-area pricing depends on floor count, wall area, ceiling height, doors and frames, repair level, protection, working hours, and phasing. Typical planning ranges:",
      rows: [
        { item: "Small lobby refresh", range: "$2,500 - $7,500" },
        { item: "Single residential hallway", range: "$2,000 - $6,000" },
        { item: "Stairwell repaint", range: "$3,500 - $10,000" },
        { item: "Multi-floor common areas", range: "Quoted by floor and phase" },
      ],
      note:
        "A walkthrough is usually required. We itemize doors, trim, ceilings, metal, repairs, and scheduling options rather than hiding them in one square-foot rate.",
    },
    faqs: [
      {
        q: "Can you paint hallways while residents remain in the building?",
        a: "Yes. We phase the project, maintain usable paths, coordinate restricted areas with management, and clean active zones daily. The exact plan depends on corridor width, exits, building rules, and coating dry time.",
      },
      {
        q: "What paint is best for apartment hallways?",
        a: "The right system depends on substrate, existing coating, cleaning practices, sheen preference, and impact level. We typically compare durable washable wall coatings and tougher systems for doors, frames, trim, and metal.",
      },
      {
        q: "Can you provide alternates for the board to approve?",
        a: "Yes. The proposal can separate base scope from options such as ceilings, apartment doors, elevator frames, heavier repairs, feature walls, or upgraded coating systems.",
      },
      {
        q: "Do you provide completion photos by floor?",
        a: "We can include floor-by-floor progress and completion photos in the closeout process when requested in the project scope.",
      },
    ],
    relatedServices: ["commercial-painting", "property-manager-turnovers", "drywall-plaster-repair"],
    relatedAreas: ["manhattan", "brooklyn", "queens", "bronx"],
    relatedPages: ["rental-turnover-painting-nyc", "commercial-painting-manhattan", "office-painting-nyc"],
  },
];

for (const page of moneyPages) {
  if (page.photo) page.photo = editorialCover(page.slug, page.photo);
}

// Connect each new scope from its established parent project.
for (const page of november24Pages) {
  const parent = moneyPages.find(p => p.slug === page.relatedPages?.[0]);
  if (parent) parent.relatedPages = [...new Set([...(parent.relatedPages ?? []), page.slug])];
}

export function getMoneyPage(slug: string) {
  return moneyPages.find((p) => p.slug === slug);
}
