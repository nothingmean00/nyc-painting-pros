import type { BlogPhoto } from "./blog-images";
import { photos } from "./projects";

// Keep the API catalog intact for provenance. Use the site's existing non-API
// library and original site photography in credit-free editorial layouts.
const library: [RegExp, string, string][] = [
  [
    /kitchen|cabinet|island/,
    "photo-1556909114-44e3e70034e2",
    "Bright kitchen with finished cabinets",
  ],
  [
    /exterior|facade|masonry|railing|building|board-approval/,
    "photo-1545324418-cc1a3fa10c00",
    "Apartment building exterior",
  ],
  [
    /wallpaper|wallcovering|vinyl|office|commercial|lease|tenant|warehouse|facility/,
    "photo-1497366811353-6870744d04b2",
    "Open office with workstations",
  ],
  [
    /color|paint-sample|primer|sheen|finish/,
    "photo-1589939705384-5185137a7f0f",
    "Paint and decorating supplies",
  ],
  [
    /bedroom|closet|nursery/,
    "photo-1505693416388-ac5ce068fe85",
    "Bedroom with light walls",
  ],
  [
    /loft|ceiling|stair/,
    "photo-1518005020951-eccb494ad742",
    "Interior with high ceilings",
  ],
  [
    /apartment|living-room|condo|move-|residential/,
    "photo-1493809842364-78817add7ffb",
    "Furnished living room",
  ],
  [
    /trim|wood|door|panel|baseboard/,
    "photo-1522708323590-d24dbb6b0267",
    "Interior with wooden flooring",
  ],
  [
    /prep|cost|estimate|schedule|quote|checklist/,
    "photo-1513161455079-7dc1de15ef3e",
    "Decorating materials",
  ],
];
export function editorialCover(slug: string, original: BlogPhoto): BlogPhoto {
  if (!original.photographerUrl && !original.id.includes("ixid="))
    return original;
  if (/sconce|rewiring|electrical-access/.test(slug)) return photos[1];
  if (/mirror|opening|wall-access/.test(slug)) return photos[4];
  if (/patch-shadow|grazing-light/.test(slug)) return photos[12];
  if (/drywall|patch|plaster/.test(slug)) return photos[10];
  if (/showroom|tribeca|retail-fixture/.test(slug)) return photos[7];
  const match = library.find(([rule]) => rule.test(slug));
  return match
    ? { id: match[1], alt: match[2] }
    : {
        id: "photo-1562259949-e8e7689d7828",
        alt: "Interior wall painting in progress",
      };
}
