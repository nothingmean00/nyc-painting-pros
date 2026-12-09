import Image from "next/image";
import Link from "next/link";
import { photos, projectPath } from "@/lib/projects";
const examples: Record<string, [number, string, string?]> = {
  "sconce-installation-wall-repair": [
    13,
    "The white repair area extends past the original cuts. Look at the edge nearest the mirror.",
    "Before-and-after",
  ],
  "mirror-wall-backing": [
    9,
    "The open edge shows why the crew needed to inspect the cavity before closing this wall.",
    "Behind-the-mirror",
  ],
  "full-gloss-wall-preparation": [
    13,
    "Follow the patch toward the light. This is where the transition into the old finish matters.",
    "Surface-prep",
  ],
  "terre-egypte-etruscan-red": [
    16,
    "The finished No. 247 wall under both lights. Compare the center with the area just below either sconce.",
    "Final-reveal",
  ],
  "retail-painting-handover": [
    18,
    "From the doorway, check the wall, mirror alignment and the return of items on the counter.",
  ],
  "showroom-wall-repair-estimate": [
    4,
    "This opening exposed work beyond the visible cuts. Ask bidders to separate concealed repairs from the finish price.",
  ],
  "wall-repair-estimate-photos": [
    1,
    "Pair a detail like this with a wider photo so the estimator can locate the cuts.",
  ],
  "concealed-wall-damage-change-order": [
    4,
    "Use a photo of the open wall to record the condition before additional work starts.",
  ],
  "showroom-repaint-appointment-schedule": [
    7,
    "Include seating and customer circulation space in the access plan.",
  ],
  "painting-after-rewiring-wall-repair-handoff": [
    2,
    "The channel crossed the mirror position. Record the cuts before the repair trade takes over.",
  ],
  "drywall-patch-shadows-led-strip-grazing-light": [
    16,
    "The two sconces here cast light across a gloss surface. Check the wall under its own lighting.",
  ],
  "touch-up-or-repaint-whole-wall": [
    13,
    "Consider the distance between the patches and the next corner before specifying a touch-up.",
  ],
  "paint-color-samples-changing-light": [
    18,
    "At 50 Hudson Street the same red reads differently near the lamps and at the corner.",
  ],
  "paint-maintenance-record-template": [
    17,
    "Record the room, wall, finish and color together. Here the mirror wall was finished in Terre d’Egypte No. 247, Full Gloss.",
  ],
  "what-to-record-before-retail-wall-fixtures-come-down": [
    1,
    "A straight-on view keeps the location of the mirror and cuts clear for the next trade.",
  ],
  "drywall-repair-after-glued-mirror-removal": [
    4,
    "A separate Tribeca mirror repair exposed missing support. Confirm the wall condition before planning the finish.",
  ],
  "plaster-repair-after-wall-sconce-removal": [
    12,
    "Side light from a sconce shows the full width of the repair.",
  ],
};
export function GuideExample({ slug }: { slug: string }) {
  const item = examples[slug];
  if (!item) return null;
  const [i, caption, film] = item,
    photo = photos[i];
  return (
    <aside className="mt-8 border-y py-6">
      <div
        className={
          film ? "grid sm:grid-cols-[.8fr_1fr] gap-5 items-center" : ""
        }
      >
        {film ? (
          <video
            aria-label={caption}
            className="w-full max-w-[280px] mx-auto aspect-[9/16] bg-ink object-contain"
            preload="none"
            muted
            playsInline
            controls
            poster={photo.id}
            src={"/projects/tribeca/" + film + ".mp4"}
          />
        ) : (
          <Image
            src={photo.id}
            alt={photo.alt}
            width={900}
            height={600}
            sizes="(max-width: 768px) 100vw,768px"
            className="w-full"
          />
        )}
        <div className="mt-4 space-y-3">
          <p className="text-xs font-semibold tracking-widest uppercase">
            50 Hudson Street · Tribeca
          </p>
          <p className="leading-7">{caption}</p>
          <Link
            className="block underline underline-offset-4"
            href={projectPath + "#stages"}
          >
            Compare all four stages →
          </Link>
          <Link
            className="block underline underline-offset-4"
            href="/showroom-repair-guide"
          >
            Explore the showroom field guide →
          </Link>
        </div>
      </div>
    </aside>
  );
}
