// Source-specific context for decisions where a building record, coating choice
// or specialist handoff materially changes the reader's next step.
type FieldNote = { heading: string; body: string; label: string; href: string };

const hours = {
  heading: "Check building access and permitted work times separately",
  body: "An evening key or loading-dock reservation establishes access. Ask the contractor and building representative whether the planned activity also needs an NYC Department of Buildings after-hours variance. DOB publishes the process for construction outside normal hours. Identify who confirms applicability before committing to a shift or reopening date.",
  label: "After Hours Variances · NYC Department of Buildings",
  href: "https://www.nyc.gov/site/buildings/property-or-business-owner/after-hour-variances-info.page",
};
const lead = {
  heading: "Identify the paint disturbance before setting the schedule",
  body: "EPA's Renovation, Repair and Painting program generally covers paid work that disturbs painted surfaces in pre-1978 housing, subject to the applicable conditions and exceptions. NYC HPD also distinguishes ordinary renovation work from work performed to correct a lead violation. Ask management which records apply to the actual room, what qualifications are required and who verifies them.",
  label: "Lead Renovation, Repair and Painting Program · US EPA",
  href: "https://www.epa.gov/lead/lead-renovation-repair-and-painting-program",
};
const release = {
  heading: "Match clearance documents to the rooms in the bid",
  body: "NYC DEP describes project-specific mold assessment and remediation filings, including post-remediation documents where applicable. Ask the responsible professional which records apply and which rooms they cover. EPA also advises against painting moldy surfaces. A decorative quote can identify the next finish stage once the handoff is documented.",
  label: "Mold assessment and abatement documents · NYC DEP",
  href: "https://www.nyc.gov/site/dep/environment/mold-abatement.page",
};
const gypsum = {
  heading: "A rated partition needs its own closure detail",
  body: "The Gypsum Association describes restoration of fire-rated gypsum panel systems as an assembly repair. A matching white paint surface alone cannot establish the original assembly's performance. Ask facilities or the responsible professional for the project-specific requirements before comparing a closure bid with a decorative patch.",
  label: "Repair of fire-rated gypsum panel systems · Gypsum Association",
  href: "https://www.gypsum.org/wp-content/uploads/2011/11/225-08.pdf",
};

export const fieldNotes: Record<string, FieldNote> = {
  "what-affects-after-hours-wall-repair-pricing": hours,
  "how-to-schedule-patching-within-building-work-hours": hours,
  "what-to-ask-about-dust-controls-in-an-older-nyc-apartment": lead,
  "what-might-a-co-op-request-for-a-plaster-repair": lead,
  "what-to-request-before-painting-after-remediation": release,
  "which-records-help-a-painter-quote-work-after-a-leak": release,
  "when-does-a-wall-hole-need-a-drywall-board-patch": gypsum,
  "what-to-record-before-closing-building-riser-openings": gypsum,
};
