import { wallcoveringPhotos as photo } from "./wallcovering-photos";
import { wallcoveringSources as ref } from "./wallcovering-sources";
import type { WallcoveringGuide } from "./wallcovering-post-types";

export const wallcoveringBidGuides: WallcoveringGuide[] = [
  {
    slug: "commercial-wallcovering-installation-cost-nyc",
    title: "What Goes Into a Commercial Wallcovering Bid in NYC?",
    excerpt: "Compare wallcovering proposals by installed area, material yield, wall preparation and access. Use a scope checklist to find what each NYC bid includes.",
    cover: photo.covering,
    relatedPages: ["commercial-wallcovering-installation-nyc", "type-ii-vinyl-wallcovering-installation-nyc", "commercial-wallcovering-removal-nyc"],
    references: [ref.type, ref.product, ref.productSpec],
    intro: [
      "Ask each bidder to price the same walls, product, work hours and handoff. Compare four numbers first: removal, repairs and finish prep, material supply, and installation. A lower total can come from a narrower prep allowance or a schedule built around unrestricted access.",
      "A square-foot installation rate can help compare similar continuous walls. It tells you less when one wall has ten door returns, a printed pattern or a lift requirement.",
    ],
    blocks: [
      { h2: "Get from wall area to material quantity", body: ["Two walls that are 30 feet wide and 10 feet high give you 600 gross square feet. Measure the openings and returns too, then ask the installer to convert the field dimensions into actual material. A fixed roll width, vertical repeat and pattern turns influence how many strips you can cut from each roll.", "Ask whether freight, the allowance for mistakes or damage and any spare stock are included. Save the product number, lot and coordinates for continuous runs." ] },
      { h2: "Make preparation easy to compare", body: ["Give the bidder photos and test-strip results or describe what is still concealed. A patch-and-prime line and a full finish scope will usually end at different surfaces. Ask the proposal to state its repair allowance, primer and finish criterion."], table: { headings: ["Quote line", "What to check"], rows: [
        ["Removal", "Test area, number of layers, protection and disposal"],
        ["Wall preparation", "What gets patched, which walls need a skim and which primer is specified"],
        ["Materials", "Who buys the covering, how purchase quantity is set and who keeps the spares"],
        ["Installation", "Which runs, returns, mockups, shifts and handoff are included"],
      ] } },
      { h2: "Put NYC access constraints in the request", body: ["Freight hours, security escorts and corridor reopening times can add visits. Include the actual height of any tall wall and confirm whether a lift can get through the building. For public work, send the applicable contract pricing and documentation requirements with the invitation." ] },
      { h2: "Ask how a change gets approved", body: ["Set out what happens if stripping reveals more damage, the specified product is back-ordered, or a floor cannot be released on time. Photos, an itemized price and written approval make it easier for both teams to keep the bid and final invoice aligned." ] },
    ],
    takeaway: "Send each bidder the same wall schedule, product and access plan. Ask for the cost of each stage and the basis for anything still conditional.",
  },
  {
    slug: "type-ii-vinyl-wallcovering-spec-guide",
    title: "What Type II Vinyl Means on a Wallcovering Finish Schedule",
    excerpt: "Read a Type II wallcovering spec before you order. Check performance data, finish codes, product dimensions, material lots and submittal responsibilities.",
    cover: photo.texture,
    relatedPages: ["type-ii-vinyl-wallcovering-installation-nyc", "commercial-wallcovering-installation-nyc", "hotel-wallcovering-installation-nyc"],
    references: [ref.type, ref.tests, ref.product],
    intro: [
      "Type II is a commercial performance designation frequently specified for higher-traffic areas. It is one part of the spec. The exact item, backing, fire-test documentation when required and approved installation system still need their own review.",
      "If the drawing says WC-02 Type II, match WC-02 to the current finish schedule and approved submittal before you price or purchase anything.",
    ],
    blocks: [
      { h2: "Read the five fields that affect ordering", body: ["Start with the manufacturer, pattern and color code. Add roll width, repeat, backing and any hanging direction called out by the supplier. Confirm whether the selected material is normally ordered in linear yards or by another unit. Ask the installer to take off actual quantities using the elevations."], bullets: ["Identify the exact match or substitution approval process.", "Ask about availability and consistent lot supply.", "Separate spares from the amount assigned to installation."] },
      { h2: "Check the type and the separately specified tests", body: ["The Wallcoverings Association’s standard identifies commercial types using physical test requirements, and treats fire-test classification separately. A label on a swatch is a starting point. Obtain the specific product data required by the project team for the selected material and application." ] },
      { h2: "Confirm prep, adhesive and mockup", body: ["Read the current instructions for the exact covering. Use the specified primer and adhesive and check the finish requirement against both the product and the lighting in the space. Review a mockup at a real door return or under a representative wall washer when it will affect acceptance." ] },
      { h2: "Close out with a product schedule", body: ["Keep a copy of the approved finish schedule and label the spare rolls with their locations and lot numbers. Include care instructions from the supplier and note any wall run that was installed from a different lot." ] },
    ],
    takeaway: "Bid the named product and its approved wall assembly. Use Type II as one specification field in the package.",
  },
  {
    slug: "school-wallcovering-prevailing-wage-bid-checklist",
    title: "How to Scope an NYC School Wallcovering Bid",
    excerpt: "A checklist for school facility teams and prime contractors. Confirm wall condition, work windows, finish approval and applicable prevailing-wage requirements.",
    cover: photo.institution,
    relatedPages: ["school-wallcovering-installation-nyc", "wall-prep-for-vinyl-wall-graphics-nyc", "type-ii-vinyl-wallcovering-installation-nyc"],
    references: [ref.payroll, ref.wages, ref.finish],
    intro: [
      "Start a school bid with the finish schedule, exact work boundaries and the prime contract’s applicable labor and access requirements. These can matter as much as the wall dimensions.",
      "Make three dates visible from the beginning: when the walls are released, when the sample needs approval and when the space must reopen.",
    ],
    blocks: [
      { h2: "Write down where one trade hands off to the next", body: ["Identify who removes the old finish, repairs the exposed wall, applies the specified primer and installs the new product. Ask who owns the mockup and has authority to approve it. A prep-only bid should name the next installer and their acceptance criteria." ] },
      { h2: "Get the wage and paperwork requirements from the contract", body: ["NYC publishes construction wage schedules by trade for public work. Have the prime provide the schedule and applicable contract terms, and resolve any classification or shift question with the appropriate project authority before bidding. Where electronic certified payroll is required, confirm who is responsible for submission and review." ] },
      { h2: "Match the work to the facility calendar", body: ["Share access rules, holidays, quiet hours and whether the building will be occupied. For a tall corridor wall, confirm equipment dimensions, where it can enter and whether the route stays clear. Ask who will protect, unlock and release each area." ] },
      { h2: "Send a complete package to get comparable quotes", body: ["For each wall, send its name, plan or dimensions, photos and current finish, the material code and the expected handoff. Include any approved test area or mockup instructions, work dates, required forms and time for questions before the bid closes." ] },
    ],
    takeaway: "A complete bid package gives the contractor enough information to price the work, verify crew eligibility and schedule realistic handoffs.",
  },
  {
    slug: "hotel-wallcovering-renovation-phasing-checklist",
    title: "How to Phase a Hotel Wallcovering Renovation",
    excerpt: "Plan a prototype room, release floors in workable batches, and protect installation quality and room inventory during a hotel wallpaper renovation.",
    cover: photo.corridor,
    relatedPages: ["hotel-wallcovering-installation-nyc", "type-ii-vinyl-wallcovering-installation-nyc", "commercial-wallcovering-installation-nyc"],
    references: [ref.type, ref.product],
    intro: [
      "A hotel renovation schedule has two audiences. The installer needs a sequence of rooms and actual work windows. Operations needs to know when rooms can return to inventory and what remains accessible while crews are on site.",
      "Begin with a prototype room and a schedule organized by room type and floor. Carry corridor and lobby work in their own phases.",
    ],
    blocks: [
      { h2: "Approve a prototype before repeating the layout", body: ["Choose a representative room and list any exceptions such as a corner layout, alcove or headboard that stops the wallcovering. Document seam direction, transitions, sample acceptance and how the finished room will be inspected." ] },
      { h2: "Define a room release in writing", body: ["A released room should have keys, agreed furniture placement, materials and clearance for the next trade. Name the person who moves each room from available for work to accepted. Keep a rolling list of rooms still waiting for repair, product or sign-off." ] },
      { h2: "Protect repeat orders and follow-up repairs", body: ["Check lots before placing them in separate work areas. Label material assigned to the prototype, corridor runs and maintenance stock. Ask the supplier how to plan reorders when an additional floor is approved later." ] },
      { h2: "Work the guest and crew routes into the schedule", body: ["Coordinate cart travel, deliveries, door privacy and storage with hotel operations. Agree which corridor segments can be worked in a shift and how they reopen. Treat noisy or dusty prep and the finished hanging work as separate scheduling activities." ] },
    ],
    takeaway: "A prototype and a room-release schedule make it easier to forecast labor, maintain a consistent finish and return rooms to service on time.",
  },
];
