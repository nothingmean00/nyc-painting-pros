import { services } from "./site";
import { coatingOffers } from "./coating-offers";
import { wallcoveringOffers } from "./wallcovering-offers";

export const estimateServices: string[] = [
  ...services.map((service) => service.name),
  ...Object.values(wallcoveringOffers).map((offer) => offer.name),
  ...coatingOffers.map((offer) => offer.name),
];
export const validEstimateService = (name: string) => estimateServices.includes(name);
