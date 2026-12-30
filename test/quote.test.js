import { expect, test } from "vitest";
import { quote } from "../src/quote.js";

test("quotes the total with shipping and validity", () => {
  expect(quote([{ price: 5000, quantity: 1 }])).toEqual({
    subtotal: 5000,
    shipping: 2000,
    total: 7000,
    validForDays: 7,
  });
});
