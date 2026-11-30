import { identifyVisit, parseFirstVisit, type FirstVisit } from "./acquisition";

const key = "nycpp:first-visit:v1";
let firstVisit: FirstVisit | null = null;

export function captureFirstVisit() {
  if (firstVisit) return firstVisit;
  try {
    firstVisit = parseFirstVisit(JSON.parse(window.sessionStorage.getItem(key) ?? "null"));
  } catch {}
  firstVisit ??= identifyVisit(window.location.pathname, window.location.search, document.referrer);
  if (firstVisit) {
    try { window.sessionStorage.setItem(key, JSON.stringify(firstVisit)); } catch {}
  }
  return firstVisit;
}
