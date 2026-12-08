import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { findProduct } from '../data/catalog';
import type { Product } from '../data/types';
import { readStorage, writeStorage } from '../lib/storage';

const KEY = 'maisone.wishlist';

function load(): string[] {
  try {
    const data: unknown = JSON.parse(readStorage(KEY) ?? '[]');
    return Array.isArray(data) ? [...new Set(data)].filter((s) => findProduct(s)) : [];
  } catch {
    return [];
  }
}

interface WishlistValue {
  items: Product[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
}

const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>(load);
  useEffect(() => writeStorage(KEY, slugs), [slugs]);

  const toggle = useCallback((slug: string) => setSlugs((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list])), []);
  const value = useMemo(() => ({ items: slugs.map((s) => findProduct(s)!), has: (slug: string) => slugs.includes(slug), toggle }), [slugs, toggle]);

  return <WishlistContext value={value}>{children}</WishlistContext>;
}

export function useWishlist() {
  const value = useContext(WishlistContext);
  if (!value) throw new Error('useWishlist must be used inside WishlistProvider');
  return value;
}
