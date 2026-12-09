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
      images: p.photos.map((photo) => site.url + photo.id),
      videos: [
        {
          title: p.title,
          description: p.description.replaceAll("&", "&amp;"),
          thumbnail_loc: site.url + p.hero.id,
          content_loc: site.url + p.film,
          duration: 51,
        },
      ],
    })),
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    // Money pages — highest commercial intent, prioritized for crawl.
    ...moneyPages.map((p) => ({
      url: `${site.url}/painting/${p.slug}`,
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
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
