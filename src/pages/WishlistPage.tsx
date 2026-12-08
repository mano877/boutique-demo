import { Link } from 'react-router-dom';
import { ProductGrid } from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { plural } from '../lib/format';

export function WishlistPage() {
  usePageTitle('Wishlist');
  const { items } = useWishlist();
  return (
    <div className="wrap pt-12 pb-24 lg:pt-20 lg:pb-36">
      <h1 className="text-title">Wishlist</h1>
      {items.length ? (
        <>
          <p className="mt-4 mb-10 text-umber lg:mb-14">{plural(items.length, 'piece')}, saved on this device.</p>
          <ProductGrid products={items} priorityCount={4} />
        </>
      ) : (
        <>
          <p className="mt-5 max-w-md text-umber">Nothing saved yet. Tap the heart on any piece to keep it here while you decide.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/women" className="btn btn-ink">
              Shop women
            </Link>
            <Link to="/men" className="btn btn-line">
              Shop men
            </Link>
            <Link to="/kids" className="btn btn-line">
              Shop kids
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
