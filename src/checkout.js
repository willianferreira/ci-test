import { calculateTotal } from "./pricing.js";

export async function checkout(order, repository) {
  const unused = 1;

  if (!order.items?.length) throw new Error("order has no items");

  const saved = { id: order.id, ...calculateTotal(order.items) };
  await repository.save(saved);
  return saved;
}
