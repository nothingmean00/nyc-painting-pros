import type { Block } from "../blog";

export const openingGuideDetails: Record<string, Block[]> = {
  "which-photos-help-price-a-drywall-repair": [
    { h2: "Three photos that answer different questions", body: [], table: {
      headings: ["Photo", "What to include", "Why it changes the estimate"],
      rows: [
        ["From the doorway", "The damaged wall, furniture and floor beneath it", "Shows access, protection and whether the crew can reach the work."],
        ["Facing the wall", "Both corners, trim and all marks on that elevation", "Defines how much wall may need paint if a touch-up shows."],
        ["Close to the damage", "A ruler beside the damage, with the edges visible", "Gives a size estimate and shows whether the facing or board appears broken."],
      ],
    } },
    { h2: "When one more photo is useful", body: ["If a repair is visible only from the side, take a fourth photo from the spot where you normally see it. Keep the lights as you use them every day. The bright flash in a close-up can wash out a shadow that is obvious from the sofa.", "For a plumber's opening, photograph only what is already exposed. Include the trade's release status in the notes. A photo can show where the opening is, but the responsible trade must confirm whether it can be closed."] },
  ],
  "what-does-one-drywall-hole-cost-to-patch-in-nyc": [
    { h2: "Compare quotes at the same stopping point", body: ["A price for a paint-ready patch and a price for a finished room wall can both be reasonable. Ask each estimator to mark the last stage included, who supplies paint and what happens if the touch-up stays visible."], table: {
      headings: ["Quoted endpoint", "What you still need to establish"],
      rows: [
        ["Board repaired", "Are joints finished, dry and ready for primer?"],
        ["Spot primed", "Who supplies and applies the matching finish paint?"],
        ["Local touch-up complete", "Is a larger repaint priced if the dry test shows?"],
        ["Wall painted corner to corner", "Are adjoining trim, ceiling and furniture protection included?"],
      ],
    } },
    { h2: "When the small-patch allowance stops being useful", body: ["An opening made to reach a pipe can involve a service panel, more board or a release from the plumber. A dent above a stair landing can require special access. Give the estimator those facts before relying on the small-hole allowance.", "A request for a same-day patch and paint should identify the finish system, access window and necessary drying intervals. Ask which steps can actually be completed that day and what a return visit would cost."] },
  ],
  "can-several-drywall-patches-share-one-visit": [
    { h2: "Group repairs by finish and access", body: ["Walk the apartment once with a floor plan or a sheet of paper. First group marks on the same wall. Then mark walls that share both a color and a sheen. Finally mark rooms that can stay protected overnight. These three groups tell the estimator more than a single count."], table: {
      headings: ["Group", "Example", "Question for the quote"],
      rows: [
        ["Same wall", "Four anchor holes behind one bookcase", "Can one paint boundary cover the whole group?"],
        ["Same room, different finishes", "White closet wall and blue accent wall", "Are two finish materials included?"],
        ["Different access windows", "Empty guest room and occupied bedroom", "Which stages require a separate mobilization?"],
      ],
    } },
    { h2: "Agree what a visit covers", body: ["A combined work order can reduce repeated setup without shortening the time a material needs between stages. Confirm the first entry, room handback and return date. If management limits noisy work to a shorter window than painting, put both windows on the request."] },
  ],
};
