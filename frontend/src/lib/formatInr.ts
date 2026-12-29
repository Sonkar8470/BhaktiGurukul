export function formatInr(priceInr: string): string {
  const n = Number(priceInr);
  if (!Number.isFinite(n) || n <= 0) return "Free";
  return `₹${n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}
