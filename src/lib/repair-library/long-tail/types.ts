export type LongTailBrief = {
  title: string;
  slug: string;
  project: string;
  answer: string;
  heading: string;
  body: string;
  comparison: [string, string][];
  source: "board" | "drying" | "paint" | "rated" | "nps" | "moisture" | "burnish" | "levels" | "management" | "hours" | "sprinkler";
};
