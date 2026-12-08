// Temporary sell-out pause: checkout is blocked in the cart drawer until the new print run.
// Lifts itself at midnight Croatian time on 15.12.2026; delete this file and its uses after that.
const SHOP_REOPENS_AT = new Date("2026-12-15T00:00:00+01:00");

export const SHOP_REOPENS_LABEL = "15. prosinca";

export function isShopPaused(now = new Date()): boolean {
  return now < SHOP_REOPENS_AT;
}
