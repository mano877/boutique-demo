import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import type { ColourName, Size } from '../data/types';
import { readStorage, writeStorage } from '../lib/storage';
import { cartReducer, cartTotals, parseStoredCart, withProducts, type DetailedCartLine } from './cartReducer';

const KEY = 'maisone.cart';

interface CartValue {
  lines: DetailedCartLine[];
  count: number;
  subtotal: number;
  /** Adds a piece and opens the drawer, so the shopper sees it land. */
  add: (slug: string, options: { colour: ColourName; size: Size; qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, () => parseStoredCart(readStorage(KEY)));
  const [isOpen, setOpen] = useState(false);

  useEffect(() => writeStorage(KEY, state), [state]);

  const add = useCallback<CartValue['add']>((slug, options) => {
    dispatch({ type: 'add', slug, ...options });
    setOpen(true);
  }, []);
  const setQty = useCallback((key: string, qty: number) => dispatch({ type: 'setQty', key, qty }), []);
  const remove = useCallback((key: string) => dispatch({ type: 'remove', key }), []);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => {
    const lines = withProducts(state);
    return { lines, ...cartTotals(lines), add, setQty, remove, isOpen, open, close };
  }, [state, isOpen, add, setQty, remove, open, close]);

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
