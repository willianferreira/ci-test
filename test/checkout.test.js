import { expect, test, vi } from "vitest";
import { checkout } from "../src/checkout.js";

// INTEGRATION: checkout + regra de preço juntos. Só o banco é um mock.
test("saves the order with the calculated total", async () => {
  const repository = { save: vi.fn() };

  await checkout({ id: "o-1", items: [{ price: 5000, quantity: 1 }] }, repository);

  expect(repository.save).toHaveBeenCalledWith({
    id: "o-1",
    subtotal: 5000,
    shipping: 2000,
    total: 7000,
  });
});

test("does not save an empty order", async () => {
  const repository = { save: vi.fn() };

  await expect(checkout({ id: "o-2", items: [] }, repository)).rejects.toThrow("no items");
  expect(repository.save).not.toHaveBeenCalled();
});
