// Monetary inputs and results are in paise.
export const STANDARD_SHIPPING_FEE = 9900;

export function calculateShippingFee(subtotal: number, freeShippingThreshold: number) {
  return subtotal <= 0 || subtotal >= freeShippingThreshold ? 0 : STANDARD_SHIPPING_FEE;
}
