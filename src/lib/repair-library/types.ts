export type RepairCluster = {
  wave: number;
  parent: string;
  photo: string;
  ref: "paint" | "plaster" | "assembly" | "hpd" | "moisture";
  projects: {
    slug: string;
    title: string;
    summary: string;
    intake?: "water";
    scope: string[];
    example: string;
    cost: string;
    section: { h2: string; body: string };
    pricing: { item: string; range: string }[];
    q: string;
    a: string;
  }[];
  guides: {
    project: string;
    slug: string;
    title: string;
    answer: string;
    action: string;
    example: string;
    fields: string[];
    sample: string[];
  }[];
};
