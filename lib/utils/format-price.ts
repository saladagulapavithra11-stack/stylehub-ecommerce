/**
 * Formats a number as Indian Rupee currency
 * @param amount - The amount to format
 * @returns Formatted price string with ₹ symbol
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Formats a number as Indian Rupee without symbol
 * @param amount - The amount to format
 * @returns Formatted number string without ₹ symbol
 */
export function formatPriceValue(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
