export function toINR(usdPrice) {
  const numeric = Number(usdPrice);
  if (!Number.isFinite(numeric)) return 0;
  return Math.round(numeric * 85);
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatPrice(inrAmount) {
  const numeric = Number(inrAmount);
  const safeValue = Number.isFinite(numeric) ? Math.round(numeric) : 0;
  return `₹${inrFormatter.format(safeValue)}`;
}
