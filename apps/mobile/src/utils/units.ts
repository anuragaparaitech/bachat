import { formatINR, formatNumber } from './currency';

export type Unit = 'sq_ft' | 'boxes' | 'meters' | 'pieces' | 'lots';

export const UNITS: Record<Unit, { one: string; many: string }> = {
  sq_ft: { one: 'sq ft', many: 'sq ft' },
  boxes: { one: 'box', many: 'boxes' },
  meters: { one: 'meter', many: 'meters' },
  pieces: { one: 'piece', many: 'pieces' },
  lots: { one: 'lot', many: 'lots' },
};

const ALIASES: Record<string, Unit> = {
  sq_ft: 'sq_ft', sqft: 'sq_ft', 'sq ft': 'sq_ft', 'square feet': 'sq_ft',
  box: 'boxes', boxes: 'boxes',
  meter: 'meters', meters: 'meters', metre: 'meters', metres: 'meters', m: 'meters',
  piece: 'pieces', pieces: 'pieces', pc: 'pieces', pcs: 'pieces',
  lot: 'lots', lots: 'lots',
};

// "Sq Ft", "sqft", "sq_ft" -> 'sq_ft'. Returns null for units we don't know.
export function normalizeUnit(raw: string): Unit | null {
  const key = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  return ALIASES[key] ?? ALIASES[key.replace(/[ .]/g, '')] ?? null;
}

// unitLabel('boxes', 1) -> "box"; unknown units are shown as written
export function unitLabel(raw: string, qty = 2): string {
  const u = normalizeUnit(raw);
  if (!u) return raw;
  return qty === 1 ? UNITS[u].one : UNITS[u].many;
}

// formatQuantity(500, 'sq ft') -> "500 sq ft", formatQuantity(1, 'boxes') -> "1 box"
export const formatQuantity = (qty: number, rawUnit: string) =>
  `${formatNumber(qty)} ${unitLabel(rawUnit, qty)}`;

// formatPricePerUnit(45, 'sq ft') -> "₹45 / sq ft"
export const formatPricePerUnit = (price: number, rawUnit: string) =>
  `${formatINR(price)} / ${unitLabel(rawUnit, 1)}`;

// How a product is packed. Fill only what you know.
export type PackInfo = {
  sqFtPerBox?: number; // tiles: area in one box
  piecesPerBox?: number; // tiles or fittings: items in one box
  metersPerPiece?: number; // pipes or wire: length of one piece
  piecesPerLot?: number; // bulk lots: items in one lot
};

function edges(p: PackInfo): [Unit, Unit, number][] {
  const e: [Unit, Unit, number][] = [];
  const add = (a: Unit, b: Unit, f?: number) => {
    if (f && f > 0) {
      e.push([a, b, f]);
      e.push([b, a, 1 / f]);
    }
  };
  add('boxes', 'sq_ft', p.sqFtPerBox);
  add('boxes', 'pieces', p.piecesPerBox);
  add('pieces', 'meters', p.metersPerPiece);
  add('lots', 'pieces', p.piecesPerLot);
  return e;
}

// convertQuantity(100, 'sq_ft', 'boxes', { sqFtPerBox: 10 }) -> 10
// Returns null if the pack info is not enough to convert.
export function convertQuantity(qty: number, from: Unit, to: Unit, pack: PackInfo = {}): number | null {
  if (from === to) return qty;
  const all = edges(pack);
  const seen = new Set<Unit>([from]);
  const queue: [Unit, number][] = [[from, qty]];
  while (queue.length > 0) {
    const [u, v] = queue.shift() as [Unit, number];
    for (const [a, b, f] of all) {
      if (a === u && !seen.has(b)) {
        if (b === to) return v * f;
        seen.add(b);
        queue.push([b, v * f]);
      }
    }
  }
  return null;
}

// Boxes needed to cover an area, rounded up, with optional wastage (usually 5 to 10 percent)
export const boxesNeeded = (areaSqFt: number, sqFtPerBox: number, wastagePercent = 0) =>
  Math.ceil((areaSqFt * (1 + wastagePercent / 100)) / sqFtPerBox);
