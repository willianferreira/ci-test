// Regra de preço compartilhada pelo checkout e pelo orçamento.
// Valores em centavos, para não somar dinheiro com ponto flutuante.
const FREE_SHIPPING_FROM = 20000;
const SHIPPING_FEE = 2000;

export function calculateTotal(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}
