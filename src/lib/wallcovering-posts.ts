import type { Post } from "./blog";
import { commercialWallcoveringCategory } from "./wallcovering-offers";
import { wallcoveringBidGuides } from "./wallcovering-bid-guides";
import { wallcoveringGraphicsGuides } from "./wallcovering-graphics-guides";
import { wallcoveringPrepGuides } from "./wallcovering-prep-guides";
import { wallcoveringPublished } from "./wallcovering-sources";

export const wallcoveringPosts: Post[] = [...wallcoveringBidGuides, ...wallcoveringGraphicsGuides, ...wallcoveringPrepGuides].map((post) => ({
  ...post,
  date: wallcoveringPublished,
  category: commercialWallcoveringCategory,
  author: "NYC Painting Pros Team",
  readMinutes: Math.ceil(JSON.stringify([post.intro, post.blocks, post.takeaway]).split(/\s+/).length / 180),
}));
