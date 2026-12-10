export type CartLine = { productId: string; qty: number };

export type CartAction =
  | { type: 'add'; productId: string; stock: number }
  | { type: 'setQty'; productId: string; qty: number; stock: number }
  | { type: 'remove'; productId: string }
  | { type: 'replace'; lines: CartLine[] };

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      if (action.stock <= 0) return lines;
      const existing = lines.find((l) => l.productId === action.productId);
      if (!existing) return [...lines, { productId: action.productId, qty: 1 }];
      return lines.map((l) => (l.productId === action.productId ? { ...l, qty: Math.min(l.qty + 1, action.stock) } : l));
    }
    case 'setQty': {
      const qty = Math.min(Math.max(0, Math.floor(action.qty)), action.stock);
      if (qty === 0) return lines.filter((l) => l.productId !== action.productId);
      return lines.map((l) => (l.productId === action.productId ? { ...l, qty } : l));
    }
    case 'remove':
      return lines.filter((l) => l.productId !== action.productId);
    case 'replace':
      return action.lines;
  }
}

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);

/** Reads a stored cart defensively: anything malformed is dropped. */
export function parseStoredCart(raw: string | null): CartLine[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(
      (l): l is CartLine => typeof l?.productId === 'string' && Number.isInteger(l?.qty) && l.qty > 0,
    );
  } catch {
    return [];
  }
}
