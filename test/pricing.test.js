import { expect, test } from "vitest";
import { calculateTotal } from "../src/pricing.js";

// UNIT: só a regra, sem nenhuma outra peça.
test("charges shipping below the free shipping limit", () => {
  expect(calculateTotal([{ price: 5000, quantity: 2 }])).toEqual({
    subtotal: 10000,
    shipping: 2000,
    total: 12000,
  });
});

test("gives free shipping at the limit", () => {
  expect(calculateTotal([{ price: 20000, quantity: 1 }]).shipping).toBe(0);
});
