export function formatCurrency(amount: string | number): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(num)) return "۰";
  return new Intl.NumberFormat("fa-IR").format(num) + " تومان";
}
