import { calculateTotal } from "./pricing.js";

// Orçamento: mostra o preço, não grava nada.
export function quote(items) {
  return { ...calculateTotal(items), validForDays: 7 };
}
