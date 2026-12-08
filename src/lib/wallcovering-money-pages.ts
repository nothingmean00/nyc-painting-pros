import type { MoneyPage } from "./money-pages";
import { wallcoveringOffers as offers } from "./wallcovering-offers";
import { wallcoveringPhotos as photos } from "./wallcovering-photos";
import { wallcoveringPublished as updated, wallcoveringSources as sources } from "./wallcovering-sources";

type CommercialPage = Omit<MoneyPage, "updated" | "icon" | "relatedAreas" | "intakeService"> & {
  offer: keyof typeof offers;
};

const covering = offers.covering.projectSlug;
const graphics = offers.graphics.projectSlug;
const removal = offers.removal.projectSlug;
const prep = offers.prep.projectSlug;
const typeTwo = "type-ii-vinyl-wallcovering-installation-nyc";
const murals = "printed-wall-mural-installation-nyc";
const retail = "retail-wall-graphics-installation-nyc";
const office = "office-wall-graphics-installation-nyc";
const hotels = "hotel-wallcovering-installation-nyc";
const schools = "school-wallcovering-installation-nyc";
const film = "architectural-vinyl-wrap-installation-nyc";
const graphicsRemoval = "vinyl-wall-graphics-removal-nyc";

const pages: CommercialPage[] = [
  {
    slug: covering, offer: "covering", keyword: "Commercial wallcovering installation NYC",
    title: "Commercial Wallcovering Installation NYC | Vinyl & Wallpaper",
    description: "Plan commercial wallpaper and wallcovering installation in NYC. Get an itemized estimate for removal, wall prep and hanging in occupied or vacant spaces.",
    h1: "Commercial wallcovering installation in NYC",
    lede: "Wallpaper and commercial vinyl for lobbies, corridors, hotels, retail and offices. Get removal, wall preparation and hanging priced together or as separate scopes.",
    photo: photos.covering,
    intro: [
      "A lobby feature wall, a repeated hotel corridor pattern and a school specification are three different bids. Start with the wall schedule and the actual material. We can review the job for prep only, installation on walls accepted by the installer, or a coordinated scope from removal to hanging.",
      "Share finish codes, rolls or product links, elevations and site photos. If the covering is still on the wall, a small trial strip can give us a better basis for pricing what lies underneath. We confirm availability, installation requirements and building paperwork before quoting.",
    ],
    scope: { heading: "What the proposal can cover", items: [
      "Field measurements by wall, with corners, returns and openings marked",
      "Removal and assessment of adhesive, torn facing or old patch edges",
      "Drywall or plaster repairs, skim coating and specified wallcovering primer",
      "Layout, sequence and an agreed sample for visible seams or difficult lighting",
      "Hanging by a qualified installer matched to the material and job",
      "Room or floor phasing, cleanup and handoff of labeled spare material",
    ] },
    sections: [
      { h2: "Start with the finish schedule", body: "List every material by room or elevation. A textured contract vinyl, a delicate textile and a numbered printed mural have different layout and hanging requirements. Send the manufacturer’s instructions and note any documentation the property manager or design team wants before work starts." },
      { h2: "Give wall prep its own line item", body: "Smooth new gypsum board and a wall that has just been stripped rarely need the same preparation. Identify any known moisture issues before closing up the wall. For repair work, price the visible condition and agree how newly exposed damage will be documented and approved." },
      { h2: "Assign material and access before booking", body: "Say who supplies the covering, primer, adhesive and lift. In an occupied building, record freight-elevator windows, where rolls can be staged and which corridors need to reopen each day. That makes offers comparable even when the headline square footage is the same." },
    ],
    cost: { intro: "Compare commercial bids by wall condition, product, material supply and access. The install price depends on the confirmed scope.", rows: [
      { item: "Existing finish removal", range: "Measured area, layers, disposal and test-strip findings" },
      { item: "Wall preparation", range: "Localized repairs or full-wall finish, based on exposed condition" },
      { item: "Installation", range: "Wall runs, roll width, repeat, cuts, access and shifts" },
      { item: "Materials and coordination", range: "Supply responsibility, delivery, lift and building requirements" },
    ], note: "Request separate amounts for removal, prep, materials and hanging so changes can be reviewed against the original bid." },
    faqs: [
      { q: "Can we supply our own wallcovering?", a: "Yes. Share the product code, quantity, lot information if available and delivery date. The installer reviews roll widths, repeat, overage and instructions before scheduling." },
      { q: "Can you quote preparation without hanging the new wallcovering?", a: "Yes. Share your installer’s surface and primer requirements so the preparation scope ends at a clear handoff." },
      { q: "Can you bid from elevations?", a: "Drawings are useful for budgeting. Site conditions, measurements, work windows and the proposed installer need review before a fixed quote." },
      { q: "Do you take work across all five boroughs?", a: "We review projects across Manhattan, Brooklyn, Queens, the Bronx and Staten Island. Scheduling depends on scope and building access." },
    ],
    references: [sources.type, sources.product, sources.moisture],
    relatedServices: ["commercial-painting", "wallpaper-installation", "wallpaper-removal"],
    relatedPages: [typeTwo, graphics, removal, prep, hotels, schools, "wallpaper-installation-nyc"],
  },
  {
    slug: graphics, offer: "graphics", keyword: "Vinyl wall graphics installation NYC",
    title: "Vinyl Wall Graphics Installation NYC | Murals, Decals & Logos",
    description: "Request a NYC estimate for interior vinyl wall graphics, branded feature walls and adhesive murals. Scope the walls, print handoff, film and installation.",
    h1: "Vinyl wall graphics installation in NYC",
    lede: "Adhesive graphics for office walls, retail displays, school interiors and other commercial spaces. Send us your wall dimensions, photos and artwork status.",
    photo: photos.graphics,
    intro: [
      "An install-only quote works when the artwork is approved, the panels are supplied and the wall has been accepted for the specified film. If you are starting with a blank wall or a rough concept, ask for a site survey and identify who will do prepress, proofing and printing.",
      "Smooth surfaces are easier to inspect, but the paint, cure time and selected adhesive still matter. We review the actual wall and film and coordinate sample adhesion testing where the film instructions call for it.",
    ],
    scope: { heading: "Choose the installation scope", items: [
      "Interior logos, lettering, decals and full-wall adhesive graphics",
      "Wall dimensions, substrate, paint condition and access survey",
      "Repair and approved finish for walls that need preparation first",
      "Install-only with supplied graphics or printing coordinated by agreement",
      "Panel sequence, registration marks and alignment to fixtures or millwork",
      "Phased installation and review of seams, edges and panel placement",
    ] },
    sections: [
      { h2: "Confirm where the graphics stop", body: "Mark switches, signage, door frames, baseboards and corners. A tight logo alignment to a reception desk needs a different layout than graphics that wrap an inside corner. Provide a straight-on photo and an elevation showing key distances." },
      { h2: "Tie artwork approval to the field measurements", body: "Agree on the crop, seam positions and reading height before print. If another vendor prints, confirm what file they need, who approves the proof and what happens if panels arrive undersized or damaged. Artwork supplied with a screenshot still needs production review." },
      { h2: "Check the paint and film together", body: "Fresh paint can feel dry before it is ready for film. Tell us the paint product, sheen and date if you know them. The selected film’s guidance and a representative test help decide whether the existing finish works or whether preparation is needed." },
    ],
    cost: { intro: "Separate printing and materials from installation, prep and access. A single large wall and twenty individually placed decals are different scopes.", rows: [
      { item: "Survey and proof coordination", range: "Number of surfaces, field measurements and artwork responsibility" },
      { item: "Wall prep", range: "Paint condition, required repair, cure time and sample testing" },
      { item: "Graphics and installation", range: "Area, film, finish, panel count, layout and height" },
    ], note: "Printing is included only when listed. Each proposal identifies who approves the proof and releases the artwork." },
    faqs: [
      { q: "Can you hang graphics printed by our vendor?", a: "We review the film, print dimensions, panel map and wall condition before confirming an install-only scope." },
      { q: "Can decals go over newly painted drywall?", a: "It depends on the paint, film and manufacturer’s cure and adhesion instructions. Send both product names and the paint date before setting the install date." },
      { q: "Does removable vinyl leave the wall undamaged?", a: "Removal depends on the film, age, paint and bond to the wall. Plan a test before the rollout when restoring the painted finish matters." },
      { q: "Do you handle glass storefront graphics or exterior signs here?", a: "This scope is for interior walls. Send glass, exterior or electrical sign requirements separately so the appropriate installer and approvals can be reviewed." },
    ],
    references: [sources.adhesion, sources.film],
    relatedServices: ["commercial-painting", "wallpaper-installation"],
    relatedPages: [murals, retail, office, prep, graphicsRemoval, covering],
  },
  {
    slug: typeTwo, offer: "covering", keyword: "Type II vinyl wallcovering installation NYC",
    title: "Type II Vinyl Wallcovering Installation NYC | Contract Vinyl",
    description: "Bid Type II commercial vinyl wallcovering in NYC. Review finish schedules, approved materials, wall preparation, seam layouts and installation phasing.",
    h1: "Type II vinyl wallcovering installation in NYC",
    lede: "Specification-led installation inquiries for corridors, lobbies and other high-traffic interiors.",
    photo: photos.texture,
    intro: [
      "Type II is a commercial wallcovering category used on many higher-traffic projects. For a bid, give us the specified product and backing, the wallcovering codes and the elevations. Two products in the same category can still have different widths, patterns, installation instructions and appearance requirements.",
      "The written scope should connect what the specifier selected with what the installer receives. If your team is buying the covering, confirm lot numbers and reserve material before the first floor goes in.",
    ],
    scope: { heading: "What to send with your bid request", items: [
      "Finish schedule, product code, manufacturer and backing",
      "Wall elevations, corner and door-return details",
      "Product data and submittals required by the design team",
      "Existing substrate condition and sample-area requirements",
      "Roll widths, lots, pattern repeat and material responsibility",
      "Work windows, site contact and freight or lift access",
    ] },
    sections: [
      { h2: "Read the full finish specification", body: "Review physical-performance requirements and any separately specified fire-test documentation for the exact product. Collect the current data sheet from the vendor. Substitution, assembly and compliance decisions belong with the team responsible for approving the specification." },
      { h2: "Plan where changes between rolls land", body: "Order continuous visible runs from a consistent lot where the specification calls for it. Before cutting, review orientation, sequence and corner placement. A run of similar hotel doors may look repetitive on paper but create significant cuts, returns and waste." },
      { h2: "Match substrate prep to the actual finish", body: "A smooth reflective vinyl can make patched areas visible under sidelighting. Agree on finish standard and sample location before production. Follow the specified primer and adhesive and investigate known moisture before installing an impermeable finish." },
    ],
    cost: { intro: "Type II is the product category. The bid should explain what is included for the installed wall assembly.", rows: [
      { item: "Material and reserve stock", range: "Specified product, linear yards, repeats, overage and dye lots" },
      { item: "Preparation and mockup", range: "Current substrate, primer, adhesives and sample requirements" },
      { item: "Hanging and phasing", range: "Seams, returns, height, work windows and approvals" },
    ], note: "List approvals, disposal and separately priced repairs in the bid comparison." },
    faqs: [
      { q: "Is Type II the same as peel-and-stick graphic film?", a: "No. A Type II contract wallcovering is specified as a product category with performance requirements. Self-adhesive graphic film is a separate application with its own surface and adhesion criteria." },
      { q: "Can you work from a finish schedule and PDF elevations?", a: "Yes for review and budgeting. A fixed quote depends on confirmed conditions, quantities and the product and contractor review." },
      { q: "Who supplies primer and adhesive?", a: "The estimate identifies responsibility and reviews the specified products with the installation team." },
    ],
    references: [sources.type, sources.tests, sources.product, sources.glossy],
    relatedServices: ["commercial-painting", "wallpaper-installation"],
    relatedPages: [covering, hotels, schools, prep, "apartment-building-lobby-hallway-painting-nyc"],
  },
  {
    slug: murals, offer: "graphics", keyword: "Printed wall mural installation NYC",
    title: "Printed Wall Mural Installation NYC | Commercial Feature Walls",
    description: "Plan installation of a printed wall mural in NYC. Confirm material, wall measurements, panel layout and artwork proofing before your commercial mural is printed.",
    h1: "Printed wall mural installation in NYC",
    lede: "Panelized printed murals for reception walls, dining rooms, showrooms and other commercial interiors.",
    photo: photos.mural,
    intro: [
      "The artwork may span an entire wall, but the installer receives individual panels. Before print, confirm actual wall dimensions, trim allowances and which part of the artwork must land in a specific position.",
      "Send the mural proof and product instructions with photos. We review installation on customer-supplied prints and can discuss coordination with your printer. A printed pasted wallcovering and a pressure-sensitive wall film have different preparation and application requirements.",
    ],
    scope: { heading: "What we check before printing or hanging", items: [
      "Finished wall dimensions at more than one point",
      "Artwork crop, focal point and any important typography",
      "Panel numbering, overlap, trim and seam positions",
      "Obstacles such as switches, outlets, reveals and adjacent walls",
      "Installation method and product-specific surface requirements",
      "Access for unpacking and hanging full-height panels",
    ] },
    sections: [
      { h2: "Freeze the crop against the room", body: "A centered composition in a proof can end up behind a banquette or interrupted by a bulkhead. Ask who signs off on the view from the doorway, the artwork crop and the relationship to fixtures. Confirm any wall changes before releasing the file." },
      { h2: "Review visible seams at the intended lighting", body: "Set expectations for where seams cross lettering, faces or bold shapes. Coordinate the intended seam method with the product. Make room for a representative proof or sample when there is high contrast, deep color or a hard wash of light." },
      { h2: "Inspect supplied prints on arrival", body: "Have the print vendor label wall and panel sequence. Check that the full set arrived and compare the approved proof with the supplied panels before installation. Document any color, damage or size issue while it can still be corrected." },
    ],
    cost: { intro: "Treat print production and on-site installation as separate quote lines unless you have asked for both.", rows: [
      { item: "Field survey and layout", range: "Wall geometry, artwork positioning and panel plan" },
      { item: "Surface prep and access", range: "Finish condition, product compatibility and height" },
      { item: "Print and installation", range: "Specified material, supplied or coordinated print, panel count and complexity" },
    ], note: "Planning covers printed graphics. Hand-painted artwork or creative design can be scoped separately." },
    faqs: [
      { q: "Should I print my mural before measuring the wall?", a: "Field-measure and approve the crop first. Confirm trim allowances and panel sequence with the print vendor and installer." },
      { q: "What if a mural arrives as a single roll?", a: "Send its dimensions and instructions. Delivery and site handling depend on the material, the wall and the install method." },
      { q: "Can you work around fixtures and corners?", a: "We can review cuts and returns from the elevation and site photos. Coordinate fixtures that must move with the responsible trade." },
    ],
    references: [sources.productSpec, sources.product, sources.film],
    relatedServices: ["wallpaper-installation", "commercial-painting"],
    relatedPages: [graphics, office, retail, prep, covering],
  },
  {
    slug: removal, offer: "removal", keyword: "Commercial wallcovering removal NYC",
    title: "Commercial Wallcovering Removal NYC | Strip, Repair & Prep",
    description: "Request commercial vinyl wallpaper removal in NYC. Plan test stripping, adhesive cleanup, concealed damage and the wall finish or paint that follows.",
    h1: "Commercial wallcovering removal in NYC",
    lede: "Old commercial vinyl and wallpaper removal, with the repair and next finish priced as their own scopes.",
    photo: photos.stripping,
    intro: [
      "A wallcovering can come away in clean sheets or leave glued backing and damaged facing. Photos of the intact wall help with dimensions and access. A representative test strip tells the estimator much more about labor and how much repair to carry.",
      "Decide where the job ends. We can review stripping and cleanup, preparation for another installer, or a change to paint. The proposal should name the condition in which the walls will be handed over.",
    ],
    scope: { heading: "What to include in a removal estimate", items: [
      "Approximate wall area, height, number of rooms and existing layers",
      "Test area with building approval where needed",
      "Protection for floors, equipment and adjacent occupied areas",
      "Removal, adhesive assessment and agreed disposal responsibility",
      "Separate allowance for repair based on exposed conditions",
      "Handoff condition for the new covering, film or paint",
    ] },
    sections: [
      { h2: "Test a wall that represents the job", body: "A loose edge near a door can release more easily than the middle of a solid wall. Ask whether the sample can include typical seams, a repaired area or another substrate. Document what remains after removal and which surfaces need a second sample." },
      { h2: "Set a method for hidden conditions", body: "Patches and weak layers can stay concealed until the covering comes off. A bid can define its repair allowance, show how extra repairs will be measured and identify who must authorize them before the schedule changes." },
      { h2: "Hand off walls in the finish the next trade needs", body: "If the next covering is already selected, ask the installer for the substrate and primer requirements. If the room will be painted, agree on which full walls repaint and where the work stops at a corner or return." },
    ],
    cost: { intro: "Removal cost is driven by release behavior, access and the cleanup or repair required after stripping.", rows: [
      { item: "Test and protection", range: "Representative areas, floor protection and occupant separation" },
      { item: "Removal and cleanup", range: "Area, layers, adhesive, work windows and disposal" },
      { item: "Repairs and finish", range: "Exposed condition, finish requirement and authorized changes" },
    ], note: "Report known moisture or hazardous-material concerns before disturbing the walls. Any required specialist assessment is handled separately." },
    faqs: [
      { q: "Can I get a price before the walls are stripped?", a: "We can review a budget or a defined stripping scope with assumptions. A test strip helps establish the preparation allowance." },
      { q: "Can we hire you after our crew strips the walls?", a: "Yes. Send photos of the exposed areas and the next finish. That request goes to wall prep for wallcovering and graphics." },
      { q: "Is adhesive cleanup included?", a: "The proposal specifies what is included after stripping and how unexpected adhesive or layers will be addressed." },
    ],
    references: [sources.product, sources.moisture],
    relatedServices: ["wallpaper-removal", "drywall-plaster-repair", "commercial-painting"],
    relatedPages: [covering, prep, graphicsRemoval, "wall-repair-after-wallpaper-removal-nyc"],
  },
  {
    slug: prep, offer: "prep", keyword: "Wall prep for vinyl graphics NYC",
    title: "Wall Prep for Vinyl Graphics NYC | Skim Coating & Primer",
    description: "Get NYC walls ready for vinyl graphics or commercial wallcovering. Scope drywall repair, skim coating, primer, a test area and installer sign-off.",
    h1: "Wall prep for vinyl graphics and wallcovering in NYC",
    lede: "A prep-only scope for print shops, installers, general contractors and property teams that already have an installation crew.",
    photo: photos.prep,
    intro: [
      "Bring us the wall condition and the product that goes on next. Sometimes the job is repair and spot finishing. A smooth glossy vinyl under raking light can call for broader leveling, a full skim or a specified gypsum finish.",
      "“Glass smooth” needs an agreed sample and inspection conditions. We review the required surface with the next installer before pricing, including who confirms readiness after the repairs and primer have cured.",
    ],
    scope: { heading: "What belongs in a prep-only scope", items: [
      "Existing surface and exposed damage review after stripping",
      "Repair limits for torn facing, wall dents, cracked joints and prior patches",
      "Localized repairs or full-surface skim coating as specified",
      "Approved surface finish, primer or paint system for the material",
      "Mockup and review under representative lighting",
      "Documented handoff to the installer before graphics arrive",
    ] },
    sections: [
      { h2: "Get a finish standard in writing", body: "On gypsum board, Level 5 is a defined finish and may be specified when critical lighting or glossy finishes make joints more visible. On older plaster or stripped drywall, the estimate should describe the actual repair and leveling required. Review a sample under the intended light before repeating it across the site." },
      { h2: "Confirm the primer with both trades", body: "A commercial pasted product may need a designated wallcovering primer. A self-adhesive film may require a compatible fully cured paint or preparation coating. Request the exact material and manufacturer instructions before ordering paint or setting the installation date." },
      { h2: "Keep the prep and install handoff visible", body: "Agree which areas were repaired, what coating went on, when it was applied and who will inspect or test it. A written handoff lets the print or wallcovering crew plan its start around the actual wall." },
    ],
    cost: { intro: "Price preparation by repair extent, access, finish standard and required visits. Include the approved sample in the scope.", rows: [
      { item: "Local repairs", range: "Number, size and material of defects after exposure" },
      { item: "Full-wall finish", range: "Area, height, light, required finish and condition" },
      { item: "Primer, scheduling and handoff", range: "Compatible product, cure window and approval sequence" },
    ], note: "An unresolved leak, loose substrate or concealed failure needs to be addressed before the final surface is accepted." },
    faqs: [
      { q: "Will every wall need a full skim coat?", a: "No. Prep depends on the substrate and selected finish. A sample helps determine whether localized repairs will show." },
      { q: "Who signs off before graphics installation?", a: "Identify the installer or specifier in the work scope. Confirm acceptance of the sample and any required adhesion checks." },
      { q: "Can you prep high walls or work around an occupied space?", a: "Send the heights, location and available work windows. Access, containment, crew and equipment are reviewed before quoting." },
    ],
    references: [sources.finish, sources.glossy, sources.product, sources.adhesion],
    relatedServices: ["drywall-plaster-repair", "wallpaper-removal", "commercial-painting"],
    relatedPages: [graphics, covering, removal, "skim-coating-nyc", "wall-repair-after-wallpaper-removal-nyc"],
  },
  {
    slug: retail, offer: "graphics", keyword: "Retail wall graphics installation NYC",
    title: "Retail Wall Graphics Installation NYC | Store Refreshes & Rollouts",
    description: "Get an installation estimate for indoor retail vinyl graphics in NYC. Plan brand changeovers, campaign murals, multi-store rollouts and opening-day handoff.",
    h1: "Retail wall graphics installation in NYC",
    lede: "Indoor campaign graphics, branded wall wraps and store refreshes scheduled around openings and trading hours.",
    photo: photos.retail,
    intro: [
      "Retail jobs run on an opening date, a campaign launch or a narrow overnight window. Send the store list and what changes at each location. A survey can catch walls that differ from brand drawings before printing a set of graphics for every store.",
      "We review existing graphics removal, surface prep and new installation together when the store needs a full changeover. Build cue points around when merchandise moves, when walls can start curing and when the shop can reopen.",
    ],
    scope: { heading: "For campaign changes and store openings", items: [
      "Interior wall graphics, display backdrops and promotional murals",
      "Existing graphic removal and restoration of designated walls",
      "Survey by location and wall ID, with exclusions marked",
      "Approved panel proofs and print handoff",
      "Delivery, store contact and after-hours access coordination",
      "Opening-day photo and punch-list requirements agreed in advance",
    ] },
    sections: [
      { h2: "Take one survey per store", body: "Old trims, changing fixture positions and landlord-built walls can differ across locations. Give each wall a location ID, height, width, paint type if known and a photo taken from the shop floor. Log the person who can approve changes at each store." },
      { h2: "Plan the overnight handoff around wall condition", body: "A store may only release walls after closing. If the old film pulls off paint, a new graphic may have to wait for repair and curing. Decide whether to separate removal and install into two visits or reserve a contingency window." },
      { h2: "Scope interior walls and storefront glass separately", body: "This service covers graphics inside the store on wall substrates. Identify glazing, exterior signs, electrical work and landlord approvals separately. Confirm with the printer and installer exactly which materials are in the interior wall package." },
    ],
    cost: { intro: "Use a wall-by-wall bid with a mobilization line for each store. A small after-hours job can carry much of the same access cost as a larger wall.", rows: [
      { item: "One-store campaign swap", range: "Existing film, surface restoration, print readiness and shift" },
      { item: "Multi-site rollout", range: "Number of visits, versions, location surveys and sequencing" },
      { item: "Access and opening buffer", range: "Delivery windows, escort requirements and lift needs" },
    ], note: "Share the opening date and the earliest moment walls will actually be available." },
    faqs: [
      { q: "Can you work after closing?", a: "Send the store work windows, escort rules and opening deadline. We review access and crew availability before confirming a shift." },
      { q: "Should our printer ship all the graphics to one address?", a: "Agree on staging with the installer. Label every box by store, wall and panel so locations receive the correct version." },
      { q: "Can temporary graphics sit over last season’s graphics?", a: "Ask the installer to review the existing film and the selected system. The quote can include a test area and separate removal where needed." },
    ],
    references: [sources.adhesion, sources.film],
    relatedServices: ["commercial-painting"],
    relatedPages: [graphics, graphicsRemoval, murals, "retail-storefront-painting-nyc"],
  },
  {
    slug: office, offer: "graphics", keyword: "Office wall graphics installation NYC",
    title: "Office Wall Graphics Installation NYC | Logos & Branded Walls",
    description: "Plan branded office walls, lobby murals and vinyl lettering in NYC. Coordinate office painting, graphics installation, approvals and occupied work.",
    h1: "Office wall graphics installation in NYC",
    lede: "Reception logos, conference room murals, corridor lettering and other interior graphics for occupied offices and tenant refreshes.",
    photo: photos.graphics,
    intro: [
      "Office graphics often need sign-off from facilities, a design team and the people using the space. Send one wall schedule showing exactly where a logo, mural or set of graphics belongs. Identify any wall that still needs repairs or repainting.",
      "When painting and graphics are part of the same refresh, agree on the paint or primer with the installer before coating the walls. Sequence the work so a launch, move-in or staff return date leaves time for preparation, cure and installation.",
    ],
    scope: { heading: "Scope an office graphics project", items: [
      "Lobby and reception logos or full-wall graphics",
      "Conference, collaboration and corridor walls",
      "Furniture and hardware clearances and viewing positions",
      "Existing lettering removal, wall repairs or repainting as listed",
      "Approved artwork, wall IDs and project milestones",
      "Occupied-office access and room-by-room handoff",
    ] },
    sections: [
      { h2: "Agree on the location from the main sightline", body: "Mark the logo height, distance from the desk or door jamb and how it looks from the main entrance. Photograph how ceilings, lighting, displays and furniture align with the approved art before printing." },
      { h2: "Give facilities a workable phasing plan", body: "List the rooms that can be released together and the staff areas that need to stay open. Coordinate floor protection, furniture clearance, security escorts and cleanup with the office contact. Communicate any cure period before the room schedule goes out." },
      { h2: "Document the repaint and removal plan", body: "For a lease turnover or rebrand, identify which painted walls need to be restored later. A removal sample can be more useful than a general promise about removable film, particularly where the landlord will review the handback." },
    ],
    cost: { intro: "Compare the cost of a single branded wall with a phased graphics program across the office.", rows: [
      { item: "Reception logo or feature wall", range: "Artwork release, layout, film and one wall’s access" },
      { item: "Multiple room graphics", range: "Room count, versions, sequencing and paint or prep" },
      { item: "Occupied office work", range: "Protection, off-hours access and repeat mobilizations" },
    ], note: "Specify whether you are supplying printed graphics or need print coordination." },
    faqs: [
      { q: "Can you paint the office and add graphics in one proposal?", a: "Yes. The bid can separate painting, cure and graphics. We confirm coating compatibility and the proposed installer before quoting." },
      { q: "Can you work while employees are on-site?", a: "Tell us which rooms can be cleared, how the building handles access and when noisy preparation should happen." },
      { q: "Can we use a logo exported from a slide deck?", a: "Share what you have and confirm with the printer whether it is suitable for the target size. A production-ready file may be required." },
    ],
    references: [sources.adhesion, sources.film],
    relatedServices: ["commercial-painting"],
    relatedPages: [graphics, murals, prep, "office-painting-nyc", "office-move-out-painting-nyc"],
  },
  {
    slug: hotels, offer: "covering", keyword: "Hotel wallcovering installation NYC",
    title: "Hotel Wallcovering Installation NYC | Corridors, Rooms & Lobbies",
    description: "Request a NYC hotel and hospitality wallcovering estimate. Plan room floors, corridor vinyl, finish schedule, mockup, downtime and spare material.",
    h1: "Hotel and hospitality wallcovering in NYC",
    lede: "Wallcovering for guest rooms, corridors and public spaces, with work packaged around room release and the property’s operating schedule.",
    photo: photos.corridor,
    intro: [
      "Hotel projects are easier to compare when every bidder has the same room schedule, material codes and access windows. A prototype room or corridor bay lets the property approve layout and surface appearance before rolling the job through several floors.",
      "Send the room count, typical and atypical plans, finish schedule and target release dates. Add whether the property stays open and how crews receive keys, stage rolls and move equipment.",
    ],
    scope: { heading: "Plan by room type, floor and release date", items: [
      "Guest-room accent or full-wall scopes, including typical and corner rooms",
      "Contract vinyl for corridors and shared areas when specified",
      "Lobby or restaurant feature walls and pattern review",
      "Mockup room or bay before repeated installation",
      "Quiet hours, cart access and clear circulation coordination",
      "Spare rolls labeled by location, product and lot",
    ] },
    sections: [
      { h2: "Price repeat rooms after the first one is agreed", body: "Set one typical room, photograph the accepted layout and identify differences around headboards, niches and doors. List the rooms that require extra prep or different layouts separately so the average room rate reflects the actual scope." },
      { h2: "Schedule around room release and guest traffic", body: "Ask operations for the number of rooms available at a time and when each can be returned to inventory. Corridor protection and staging must be coordinated with building operations, especially where guests are still circulating." },
      { h2: "Track lots and protect the closeout stock", body: "Allocate consistent lots across continuous runs as the product requires. Check how later repairs will be handled and who stores spare stock. Reserve material in the bid rather than treating whatever is left over as the maintenance supply." },
    ],
    cost: { intro: "A hotel quote should show repeat areas and exceptions as separate lines.", rows: [
      { item: "Prototype room or bay", range: "Materials, prep, layout review and acceptance" },
      { item: "Typical and atypical guest rooms", range: "Room type, release schedule and wall condition" },
      { item: "Corridors and public spaces", range: "Footage, pattern, returns, height and operating restrictions" },
    ], note: "Confirm who supplies material and which room-release dates are firm before comparing quotes." },
    faqs: [
      { q: "Can we bid floor by floor?", a: "Yes. Send the expected release sequence, number of rooms per batch, and how long work areas can remain available." },
      { q: "Can the installer match existing discontinued material?", a: "Send the code, lot and available spare stock. Color and pattern matching needs review before committing to a localized replacement." },
      { q: "Do you take restaurant and lobby work?", a: "Yes, for project review. Identify hours, loading access and any special finishes or requirements in the inquiry." },
    ],
    references: [sources.type, sources.tests, sources.product],
    relatedServices: ["commercial-painting", "wallpaper-installation"],
    relatedPages: [covering, typeTwo, removal, prep, "restaurant-painting-nyc"],
  },
  {
    slug: schools, offer: "covering", keyword: "School wallcovering installation NYC",
    title: "School Wallcovering & Vinyl Graphics NYC | Facility Project Quotes",
    description: "Scope NYC school wallcovering, vinyl graphics and wall prep. Share specifications, facility access, work windows and contract requirements for review.",
    h1: "School wallcovering and vinyl graphics in NYC",
    lede: "Facility inquiries for corridor wallcovering, printed graphics and installer-ready wall prep in schools and institutional buildings.",
    photo: photos.institution,
    intro: [
      "A school wall project may involve a corridor with heavy traffic, a branded entry or several walls released over a holiday or summer break. Give us the schedule and scope documents at the start, including who supplies the vinyl and who installs it.",
      "For public bids, send the prime contract’s wage, paperwork, access and labor requirements to review before we propose pricing or a crew. We can review prep-only work where a graphics company has the installation package.",
    ],
    scope: { heading: "What the estimating team needs", items: [
      "Wall locations, measured heights and substrate photographs",
      "Finish schedule or exact product, graphics and sample criteria",
      "Old covering removal and new installation responsibilities",
      "Work windows, school access, protection and equipment constraints",
      "Contract wage and certified payroll requirements where applicable",
      "Expected approval, handoff and reopening dates",
    ] },
    sections: [
      { h2: "Start with the prime’s written bid documents", body: "Send the portion of the bid that governs our work, including site restrictions and whether public works rules or a project labor agreement apply. Confirm the proposed crew can meet the applicable project requirements. This review is part of pricing school work." },
      { h2: "Agree on the finish before committing the whole wall", body: "Glossy vinyl in a long, brightly lit corridor can reveal surface defects. A representative sample makes the expected finish and inspection conditions concrete. Include site photographs and specify where the installer will check the handoff." },
      { h2: "Allow for the work behind the calendar dates", body: "Break the release schedule into access, removal, prep, cure and install. Identify who holds the keys, which routes must stay clear and whether a lift can get to the room during the proposed work window." },
    ],
    cost: { intro: "Compare school bids using the same working hours, spec and access plan. Review applicable wage and documentation requirements before committing to a price.", rows: [
      { item: "Surface work and mockup", range: "Wall area, height, conditions after removal and approved finish" },
      { item: "Labor and documentation", range: "Contract classifications, shifts and project paperwork" },
      { item: "Installation and access", range: "Material, scope boundaries, lifts and release windows" },
    ], note: "Send requirements with the bid invitation so contractor eligibility and scope can be reviewed together." },
    faqs: [
      { q: "Can I send a prevailing-wage bid for review?", a: "Yes. Include the contract’s wage schedule, site rules, deadline and work package. Crew eligibility and bid requirements are checked before quoting." },
      { q: "Can you prepare walls for graphics supplied and installed by another company?", a: "Yes. Send the installer’s surface and coating criteria and identify who accepts the sample and final prep." },
      { q: "Can you install during a school break?", a: "Share the dates, access windows, loading rules and work constraints. We review time for prep, cure and handoff before confirming a schedule." },
    ],
    references: [sources.payroll, sources.wages, sources.finish, sources.type],
    relatedServices: ["commercial-painting", "drywall-plaster-repair"],
    relatedPages: [covering, typeTwo, prep, graphics],
  },
  {
    slug: film, offer: "graphics", keyword: "Architectural vinyl wrap installation NYC",
    title: "Architectural Vinyl Wrap Installation NYC | Doors, Panels & Millwork",
    description: "Scope architectural film for suitable doors, panels and millwork in NYC. Review the substrate, edges, film sample and installer before quoting.",
    h1: "Architectural vinyl wrap installation in NYC",
    lede: "Specialist film inquiries for suitable doors, millwork, reception panels and other interior surfaces.",
    photo: photos.film,
    intro: [
      "Architectural film can update the appearance of suitable existing surfaces. Start with the asset, what it is made of and how it is used. A door with damaged edges and a sound flat panel have different preparation and wrap requirements.",
      "We review the desired finish and coordinate the proposed installer before quoting. Include any specified product, material code, finish sample and building requirements. An approved sample helps the team agree on grain direction and exposed edges.",
    ],
    scope: { heading: "Which surfaces can be reviewed", items: [
      "Sound interior panels, door faces or selected millwork",
      "Face and edge measurements, corners and exposed returns",
      "Existing finish, wear, delamination and substrate condition",
      "Selected film and finish sample with grain direction",
      "Hardware, label and access constraints identified in advance",
      "Installer review before confirming an installation method",
    ] },
    sections: [
      { h2: "Compare film with the repair the surface actually needs", body: "A wrap changes the exposed finish. Damage, loose veneer or a failing substrate needs a separate decision first. Identify where a film would terminate and whether the edges can be prepared and finished as specified." },
      { h2: "Approve the sample on a real surface", body: "A swatch shows color and texture. An applied sample adds information about seams, light, grain and edge visibility. Document the accepted direction across cabinets or panels so the effect carries consistently between assets." },
      { h2: "Give regulated assemblies their own review", body: "Send any restrictions on door assemblies, hardware, operational clearances and labels. The property or design team should review suitability for the specific asset before any changes to it are proposed." },
    ],
    cost: { intro: "Compare prices asset by asset and specify which sides and edges are in scope.", rows: [
      { item: "Panel and door faces", range: "Dimensions, faces, edge detail and film selection" },
      { item: "Preparation and mockup", range: "Current coating, repairs and product-compatible sample" },
      { item: "Access and coordination", range: "Hardware scope, installation windows and product availability" },
    ], note: "A quote follows product and installer review. Service scope may vary by surface and current condition." },
    faqs: [
      { q: "Do you review 3M DI-NOC film inquiries?", a: "Yes. Send the product code and substrate details. Installer eligibility and product requirements are reviewed before pricing." },
      { q: "Can a wrap repair peeling veneer or water damage?", a: "The underlying issue needs to be resolved first. A separate repair or replacement may be required before film is suitable." },
      { q: "Is this the same as a printed wall graphic?", a: "Architectural films generally change the finish of a surface or asset, while printed wall graphics apply artwork to a planned area. Each has its own product requirements." },
    ],
    references: [sources.filmFinish, sources.adhesion],
    relatedServices: ["commercial-painting", "cabinet-refinishing"],
    relatedPages: [graphics, prep, "kitchen-cabinet-painting-nyc"],
  },
  {
    slug: graphicsRemoval, offer: "removal", keyword: "Vinyl wall graphics removal NYC",
    title: "Vinyl Wall Graphics Removal NYC | Decals, Logos & Wall Repair",
    description: "Remove indoor vinyl wall graphics in NYC during a rebrand or office turnover. Check test removal, adhesive cleanup, drywall repair and repainting.",
    h1: "Vinyl wall graphics removal in NYC",
    lede: "Indoor decal, lettering and mural removal, with repair and repaint options for rebrands and lease handbacks.",
    photo: photos.stripping,
    intro: [
      "Old graphics can release differently even on adjacent walls. Film age, adhesive, paint and prior repairs all affect what remains when the graphics come off.",
      "Tell us what the project needs afterward. A logo swap, a new wall wrap and a painted landlord handback set different expectations for adhesive cleanup, patching, color matching and when the room can go back into use.",
    ],
    scope: { heading: "Build a removal and restoration scope", items: [
      "Wall IDs, artwork sizes and type of existing film if known",
      "A representative removal test when access allows",
      "Protection, removal and review of adhesive residue",
      "Separate repair and repaint limits if paint or facing lifts",
      "Prep for replacement graphics if applicable",
      "Agreed review for a lease return or new install",
    ] },
    sections: [
      { h2: "Confirm the condition the customer needs at the end", body: "On an office handback, the lease or walkthrough may specify which walls need repainting. When a new graphic goes in, ask the installer how the old adhesive and paint must be addressed for the selected film." },
      { h2: "Inspect the wall after a small removal trial", body: "Photograph the underlying paint, any residue and the edge where the graphic stops. If a clean removal leaves a visible outline, decide whether a touch-up is acceptable or the full wall needs a repaint allowance." },
      { h2: "Separate rebranding from restoration", body: "If a date is fixed, plan removal and any wall cure ahead of delivery of new prints. During a retail changeover, establish a fallback if damage revealed overnight requires an extra visit." },
    ],
    cost: { intro: "A small logo removal on sound paint is a different bid from stripping aged film across several occupied floors.", rows: [
      { item: "Graphics removal", range: "Film condition, size, number of locations and access" },
      { item: "Adhesive and wall repair", range: "Test results, defect extent and target finish" },
      { item: "Repaint or next install prep", range: "Color and coating needs, area and cure window" },
    ], note: "Agree on the repair allowance after the trial where possible." },
    faqs: [
      { q: "Will removing decals pull off the paint?", a: "It can. The product’s claimed removability is only part of the picture. Condition of the existing paint and a representative test help assess the risk." },
      { q: "Can you remove only lettering and keep the surrounding mural?", a: "Send a photo showing which layers stay. The proposal will describe what can be attempted and how the retained finish will be protected." },
      { q: "Can this be part of an office move-out?", a: "Yes. Include the handback standard, paint requirements, walkthrough date and any walls excluded from restoration." },
    ],
    references: [sources.adhesion, sources.film],
    relatedServices: ["commercial-painting", "drywall-plaster-repair"],
    relatedPages: [graphics, removal, office, retail, "office-move-out-painting-nyc"],
  },
];

export const wallcoveringMoneyPages: MoneyPage[] = pages.map(({ offer, ...page }) => ({
  ...page,
  updated,
  icon: "roller",
  relatedAreas: [],
  intakeService: offers[offer].name,
}));
