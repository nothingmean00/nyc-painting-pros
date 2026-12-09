import type { Metadata } from "next";
import { site } from "./site";

export function withRouteSocial(metadata: Metadata, path: string): Metadata {
  const rawTitle =
    typeof metadata.title === "string"
      ? metadata.title
      : metadata.title && "absolute" in metadata.title
        ? metadata.title.absolute
        : site.name;
  const title = rawTitle.includes(site.name)
    ? rawTitle
    : `${rawTitle} | ${site.name}`;
  const description = conciseDescription(
    metadata.description ?? site.description,
  );
  return {
    ...metadata,
    title: { absolute: title },
    description,
    ...socialMetadata(title, description, path),
  };
}

export function socialMetadata(
  title: string,
  description: string,
  path: string,
) {
  return {
    openGraph: {
      type: "website" as const,
      title,
      description,
      url: `${site.url}${path}`,
      siteName: site.name,
      images: [
        {
          url: `${site.url}/og-positioning.png`,
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [`${site.url}/og-positioning.png`],
    },
  };
}

export function conciseDescription(text: string, maxLength = 160) {
  if (text.length <= maxLength) return text;

  // Prefer a complete thought, preserving a longer sentence when necessary.
  const sentences = Array.from(
    new Intl.Segmenter("en", { granularity: "sentence" }).segment(text),
    (part) => part.segment.trim(),
  );
  let summary = sentences[0] ?? text;
  for (const sentence of sentences.slice(1)) {
    if (
      summary.length + sentence.length + 1 > maxLength &&
      summary.length >= 75
    )
      break;
    summary += " " + sentence;
  }
  return summary;
}
