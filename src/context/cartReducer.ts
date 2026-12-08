import { findProduct } from '../data/catalog';
import { sizesOf, type ColourName, type Product, type Size } from '../data/types';

export interface CartLine {
  /** Unique per product and options, so one shirt in two sizes is two lines. */
  key: string;
  slug: string;
  colour: ColourName;
  size: Size;
  qty: number;
}

export interface DetailedCartLine extends CartLine {
  product: Product;
}

export type CartAction =
  | { type: 'add'; slug: string; colour: ColourName; size: Size; qty?: number }
  | { type: 'setQty'; key: string; qty: number }
  | { type: 'remove'; key: string };

export const MAX_QTY = 10;
const clampQty = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.floor(n)));

export const lineKey = (slug: string, colour: ColourName, size: Size) => `${slug}|${colour}|${size}`;

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      const { slug, colour, size, qty = 1 } = action;
      const key = lineKey(slug, colour, size);
      if (state.some((l) => l.key === key)) return state.map((l) => (l.key === key ? { ...l, qty: clampQty(l.qty + qty) } : l));
      return [...state, { key, slug, colour, size, qty: clampQty(qty) }];
    }
    case 'setQty':
      if (action.qty < 1) return state.filter((l) => l.key !== action.key);
      return state.map((l) => (l.key === action.key ? { ...l, qty: clampQty(action.qty) } : l));
    case 'remove':
      return state.filter((l) => l.key !== action.key);
  }
}

export const withProducts = (lines: CartLine[]): DetailedCartLine[] => lines.map((l) => ({ ...l, product: findProduct(l.slug)! }));

export const cartTotals = (lines: DetailedCartLine[]) => ({
  count: lines.reduce((n, l) => n + l.qty, 0),
  subtotal: lines.reduce((sum, l) => sum + l.qty * l.product.price, 0),
});

/** Saved carts can outlive the catalogue, so drop anything malformed or no longer sold. */
export function parseStoredCart(raw: string | null): CartLine[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data
      .filter((l): l is CartLine => {
        const product = findProduct(l?.slug);
        return !!product && product.colours.includes(l.colour) && sizesOf(product).includes(l.size) && Number.isFinite(l.qty) && l.qty >= 1;
      })
      .map(({ slug, colour, size, qty }) => ({ key: lineKey(slug, colour, size), slug, colour, size, qty: clampQty(qty) }));
  } catch {
    return [];
  }
}
