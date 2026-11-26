export const CHECKOUT_URL = "https://checkout.escalepay.com/4682439";
export const CTA_REVEAL_SECONDS = 1564;
export const ATTRIBUTION_KEY = "vsl_attribution_v1";
export type Attribution = Record<string, string>;
const extras = new Set(["src", "sck", "xcod", "fbclid", "gclid", "gbraid", "wbraid", "ttclid", "msclkid", "ad_id", "adset_id", "campaign_id", "vtid"]);
export function captureAttribution(search: string): Attribution {
  const result: Attribution = {};
  for (const [key, value] of new URLSearchParams(search)) {
    if ((/^utm_[a-z0-9_]+$/i.test(key) || extras.has(key)) && value) result[key] = value;
  }
  return result;
}
export function mergeAttribution(saved: Attribution, incoming: Attribution): Attribution {
  return { ...saved, ...incoming };
}
export function checkoutWithAttribution(data: Attribution): string {
  const url = new URL(CHECKOUT_URL);
  for (const [key, value] of Object.entries(captureAttribution(new URLSearchParams(data).toString()))) url.searchParams.set(key, value);
  return url.toString();
}
export function revealCheckout(seconds: number, previouslyRevealed = false) {
  return previouslyRevealed || seconds >= CTA_REVEAL_SECONDS;
}