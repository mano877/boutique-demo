import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { isNew } from '../data/catalog';
import type { Product } from '../data/types';
import { Photo, Price, SizePicker, Swatches } from './ui';
import { WishlistButton } from './WishlistButton';

interface ProductCardProps {
  product: Product;
  /** The image is visible on first paint. */
  priority?: boolean;
}

export function ProductCard({ product, priority }: ProductCardProps) {
  const { add } = useCart();
  const [colour, setColour] = useState(product.colours[0]);
  const [picking, setPicking] = useState(false);
  const label = product.was ? 'Sale' : isNew(product) ? 'New' : null;

  return (
    <article className="group relative">
      <div className="relative aspect-4/5 overflow-hidden bg-bone">
        <Link to={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true" className="block h-full">
          <Photo name={`${product.slug}-1`} alt="" priority={priority} />
          <Photo
            name={`${product.slug}-2`}
            alt=""
            className="absolute inset-0 hidden opacity-0 transition-opacity duration-700 ease-drape group-hover:opacity-100 pointer-fine:block"
          />
        </Link>
        {label && <span className={`absolute top-3 left-3 px-2.5 py-0.5 text-sm ${product.was ? 'bg-clay text-paper' : 'bg-ivory'}`}>{label}</span>}
        <WishlistButton product={product} className="absolute top-1 right-1" />

        {picking ? (
          <div className="page-in absolute inset-x-0 bottom-0 bg-ivory">
            <div className="flex items-center justify-between pl-3">
              <p className="text-sm">
                Size <span className="hidden sm:inline">in {colour}</span>
              </p>
              <button type="button" aria-label="Close sizes" onClick={() => setPicking(false)} className="icon-btn">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <SizePicker
              compact
              product={product}
              onPick={(size) => {
                add(product.slug, { colour, size });
                setPicking(false);
              }}
            />
          </div>
        ) : (
          <button
            type="button"
            aria-label={`Quick add ${product.name}`}
            onClick={() => setPicking(true)}
            className="absolute right-0 bottom-0 flex h-11 min-w-11 items-center justify-center gap-2 bg-ivory px-3 text-sm font-medium transition duration-500 ease-drape hover:bg-ink hover:text-ivory focus-visible:opacity-100 sm:right-3 sm:bottom-3 sm:px-4 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100"
          >
            <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">Quick add</span>
          </button>
        )}
      </div>

      <div className="pt-4">
        <h3 className="font-sans text-ui font-medium">
          <Link to={`/product/${product.slug}`} className="decoration-1 underline-offset-4 hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-ui">
          <Price product={product} />
        </p>
        <div className="mt-1">
          <Swatches colours={product.colours} value={colour} onChange={setColour} productName={product.name} />
        </div>
      </div>
    </article>
  );
}

interface ProductGridProps {
  products: Product[];
  priorityCount?: number;
  /** Four across from tablet up, for short lists in multiples of four. */
  fourUp?: boolean;
}

export function ProductGrid({ products, priorityCount = 0, fourUp }: ProductGridProps) {
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:gap-y-16 ${fourUp ? 'md:grid-cols-4' : 'md:grid-cols-3 xl:grid-cols-4'}`}>
      {products.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
