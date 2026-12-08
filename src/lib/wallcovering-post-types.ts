import type { Post } from "./blog";

export type WallcoveringGuide = Omit<Post, "date" | "category" | "author" | "readMinutes">;
