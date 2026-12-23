const trim = (n: number) => String(Math.round(n * 10) / 10); // 4.5, 12

// Indian digit grouping: 1234567 -> 12,34,567
function groupIndian(intStr: string): string {
  if (intStr.length <= 3) return intStr;
  const last3 = intStr.slice(-3);
  const rest = intStr.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}

// formatINR(1234567)               -> ₹12,34,567
// formatINR(45.5)                  -> ₹45.50
// formatINR(450000, {compact:true}) -> ₹4.5 L
export function formatINR(amount: number, opts: { decimals?: number; compact?: boolean } = {}): string {
  if (!Number.isFinite(amount)) return '₹0';
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (opts.compact) {
    if (abs >= 1e7) return `${sign}₹${trim(abs / 1e7)} Cr`;
    if (abs >= 1e5) return `${sign}₹${trim(abs / 1e5)} L`;
  }
  const decimals = opts.decimals ?? (Number.isInteger(abs) ? 0 : 2);
  const [whole, frac] = abs.toFixed(decimals).split('.');
  return `${sign}₹${groupIndian(whole)}${frac ? '.' + frac : ''}`;
}

// Plain number with Indian grouping, up to 2 decimals: 1250.5 -> 1,250.5
export function formatNumber(n: number, maxDecimals = 2): string {
  if (!Number.isFinite(n)) return '0';
  const rounded = Number(n.toFixed(maxDecimals));
  const [whole, frac] = String(Math.abs(rounded)).split('.');
  return `${rounded < 0 ? '-' : ''}${groupIndian(whole)}${frac ? '.' + frac : ''}`;
}

// How much cheaper than the original price, in percent (0 if not cheaper)
export function discountPercent(original: number, selling: number): number {
  if (!(original > 0) || selling >= original) return 0;
  return Math.round((1 - selling / original) * 100);
}
