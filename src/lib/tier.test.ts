import test from "node:test";
import assert from "node:assert/strict";

import { CHECKOUT_TIERS, isCheckoutTier } from "./tier.ts";

test("accepts only declared paid tiers", () => {
  assert.deepEqual(CHECKOUT_TIERS, ["pro", "founder"]);
  assert.equal(isCheckoutTier("pro"), true);
  assert.equal(isCheckoutTier("founder"), true);
});

test("rejects inherited keys, free tier, and non-strings", () => {
  for (const value of [
    "__proto__",
    "constructor",
    "toString",
    "free",
    "PRO",
    "",
    null,
    undefined,
    1,
    { tier: "pro" },
  ]) {
    assert.equal(isCheckoutTier(value), false, `expected rejection for ${String(value)}`);
  }
});
