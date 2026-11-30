export const leadSources = {
  google_maps: "Google Maps / Business Profile",
  google_unspecified: "Google · Search or Maps unknown",
  organic_search: "Organic search",
  paid_search: "Paid search",
  referral: "Referral or partner",
  website_referral: "Link from another website",
  repeat: "Repeat customer",
  social: "Social media",
  other: "Other",
} as const;

export type LeadSource = keyof typeof leadSources;
export type FirstVisit = { landingPage: string; source: LeadSource | null };

export const businessProfileWebsite = "https://www.nycpaintingpros.com/?utm_source=google&utm_medium=organic&utm_campaign=business_profile";

export function parseLeadSource(value: unknown): LeadSource | null {
  return typeof value === "string" && Object.hasOwn(leadSources, value) ? value as LeadSource : null;
}

export function publicLandingPath(value: unknown) {
  if (typeof value !== "string" || value.length > 160) return "";
  return /^\/(?:contact|about|guarantee|privacy|(?:areas|services|painting|blog)(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?)?\/?$/.test(value)
    && !value.startsWith("//") ? value.replace(/\/$/, "") || "/" : "";
}

export function parseFirstVisit(value: unknown): FirstVisit | null {
  if (!value || typeof value !== "object" || !("landingPage" in value) || !("source" in value)) return null;
  const landingPage = publicLandingPath(value.landingPage);
  return landingPage ? { landingPage, source: parseLeadSource(value.source) } : null;
}

export function identifyVisit(path: string, search: string, referrer: string): FirstVisit | null {
  const landingPage = publicLandingPath(path);
  if (!landingPage) return null;
  const params = new URLSearchParams(search);
  const source = params.get("utm_source")?.toLowerCase();
  const medium = params.get("utm_medium")?.toLowerCase() ?? "";
  const campaign = params.get("utm_campaign")?.toLowerCase();
  let hostname = "";
  try { hostname = new URL(referrer).hostname.toLowerCase(); } catch {}

  if (params.has("gclid") || params.has("msclkid") || ["cpc", "ppc", "paid_search"].includes(medium)) {
    return { landingPage, source: "paid_search" };
  }
  if (source === "google" && campaign === "business_profile") return { landingPage, source: "google_maps" };
  if (medium === "organic" || /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(hostname)) {
    return { landingPage, source: "organic_search" };
  }
  if (["social", "paid_social"].includes(medium) || /(^|\.)(facebook\.com|instagram\.com|linkedin\.com|nextdoor\.com|reddit\.com|t\.co)$/.test(hostname)) {
    return { landingPage, source: "social" };
  }
  const external = hostname && hostname !== "nycpaintingpros.com" && hostname !== "www.nycpaintingpros.com"
    && hostname !== "localhost" && hostname !== "127.0.0.1";
  return { landingPage, source: medium === "referral" || external ? "website_referral" : null };
}

export function referrerOrigin(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin.slice(0, 160) : "";
  } catch {
    return "";
  }
}
