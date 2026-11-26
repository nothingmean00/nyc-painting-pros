import { services } from "./site";
import { coatingOffers } from "./coating-offers";

export const estimateServices: string[] = [...services.map(service => service.name), ...coatingOffers.map(offer => offer.name)];
export const validEstimateService = (name: string) => estimateServices.includes(name);
