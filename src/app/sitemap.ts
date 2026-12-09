import {
  crewVideos,
  mainFilm,
  guideVideos,
  videoEntry,
  watchPath,
} from "@/lib/project-video";
import { projects } from "@/lib/projects";
import { neighborhoods } from "@/lib/neighborhoods";
import type { MetadataRoute } from "next";
import { site, services, areas } from "@/lib/site";
import { moneyPages } from "@/lib/money-pages";
import { posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/projects",
    "/showroom-repair-guide",
    "/services",
    "/areas",
    "/painting",
    "/blog",
    "/guarantee",
    "/about",
    "/contact",
    "/privacy",
  ];

  return [
    ...projects.map((p) => ({
      url: site.url + "/projects/" + p.slug,
      images: [
        p.hero,
        ...[1, 4, 13, 16, 18, 7, 3, 9, 10, 12, 19].map((i) => p.photos[i]),
      ].map((photo) => site.url + photo.id),
      videos: crewVideos.map(videoEntry),
      lastModified: new Date("2026-12-09"),
    })),
    {
      url: site.url + watchPath,
      images: [site.url + mainFilm.poster],
      videos: [videoEntry(mainFilm)],
    },
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    // Money pages — highest commercial intent, prioritized for crawl.
    ...moneyPages.map((p) => ({
      url: `${site.url}/painting/${p.slug}`,
      ...(p.photo?.id.startsWith("/projects/")
        ? { images: [site.url + p.photo.id] }
        : {}),
      ...(p.updated ? { lastModified: new Date(p.updated) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...areas.map((a) => ({
      url: `${site.url}/areas/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...neighborhoods.map((n) => ({
      url: `${site.url}/areas/${n.slug}`,
      lastModified: new Date("2026-11-12T12:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      ...(p.cover.id.startsWith("/projects/")
        ? { images: [site.url + p.cover.id] }
        : {}),
      ...(guideVideos[p.slug]
        ? { videos: [videoEntry(guideVideos[p.slug])] }
        : {}),
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
