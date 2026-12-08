import { Heart } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import type { Product } from '../data/types';

export function WishlistButton({ product, className = '' }: { product: Product; className?: string }) {
  const { has, toggle } = useWishlist();
  const toast = useToast();
  const saved = has(product.slug);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={() => {
        toggle(product.slug);
        toast(saved ? 'Removed from your wishlist' : 'Saved to your wishlist');
      }}
      className={`flex size-11 items-center justify-center text-ink ${className}`}
    >
      {/* The pale disc keeps the heart legible over any photograph. */}
      <span className="flex size-8 items-center justify-center rounded-full bg-ivory/90 transition-transform duration-300 hover:scale-110 active:scale-95">
        <Heart size={16} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      </span>
    </button>
  );
}
