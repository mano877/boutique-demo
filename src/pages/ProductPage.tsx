import { Heart, Plus } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductGrid } from '../components/ProductCard';
import { ProductGallery } from '../components/ProductGallery';
import { SizeGuide } from '../components/SizeGuide';
import { Price, Quantity, SizePicker, Swatches } from '../components/ui';
import { site } from '../config/site';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { findProduct, relatedTo } from '../data/catalog';
import { departments, sizeRunOf, type Product, type Size } from '../data/types';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatPrice } from '../lib/format';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const { slug } = useParams();
  const product = findProduct(slug);
  // Keyed, so choices reset when moving from one product to another.
  return product ? <ProductDetail key={product.slug} product={product} /> : <NotFoundPage />;
}

function ProductDetail({ product }: { product: Product }) {
  usePageTitle(product.name);
  const department = departments.find((d) => d.value === product.department)!.label;

  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap py-3 text-sm text-umber lg:py-5">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link to={`/${product.department}`} className="tap underline-offset-4 hover:text-ink hover:underline">
              {department}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={`/${product.department}?category=${product.category.toLowerCase()}`} className="tap underline-offset-4 hover:text-ink hover:underline">
              {product.category}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="mx-auto grid max-w-[1760px] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,30rem)] lg:gap-x-12 lg:px-12 xl:gap-x-20">
        <div className="min-w-0">
          <ProductGallery product={product} />
        </div>
        <div className="px-5 sm:px-8 lg:px-0">
          <PurchasePanel product={product} />
        </div>
      </div>

      <section aria-labelledby="related-title" className="wrap section">
        <h2 id="related-title" className="mb-10 text-title lg:mb-14">
          Wear it with
        </h2>
        <ProductGrid fourUp products={relatedTo(product)} />
      </section>
    </>
  );
}

function PurchasePanel({ product }: { product: Product }) {
  const { add } = useCart();
  const wishlist = useWishlist();
  const [colour, setColour] = useState(product.colours[0]);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [needsSize, setNeedsSize] = useState(false);
  const [guide, setGuide] = useState(false);
  const saved = wishlist.has(product.slug);

  const submit = () => {
    if (!size) return setNeedsSize(true);
    add(product.slug, { colour, size, qty });
  };

  return (
    <div className="lg:sticky lg:top-28">
      <h1 className="text-[clamp(2.25rem,3.4vw,3.25rem)] leading-[1.04]">{product.name}</h1>
      <p className="mt-3 text-lg">
        <Price product={product} />
      </p>
      <p className="mt-5 text-umber">{product.description}</p>

      <div className="mt-7">
        <p className="text-ui">
          Colour: <span className="font-medium">{colour}</span>
          {colour !== product.colours[0] && <span className="text-umber"> (photographed in {product.colours[0]})</span>}
        </p>
        <div className="mt-1">
          <Swatches large colours={product.colours} value={colour} onChange={setColour} productName={product.name} />
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2.5 flex items-baseline justify-between text-ui">
          <p>
            Size{size && ': '}
            <span className="font-medium">{size}</span>
          </p>
          <button type="button" onClick={() => setGuide(true)} className="tap underline underline-offset-4">
            Size guide
          </button>
        </div>
        <SizePicker
          product={product}
          value={size}
          onPick={(s) => {
            setSize(s);
            setNeedsSize(false);
          }}
        />
        {needsSize && (
          <p role="alert" className="mt-2.5 text-ui text-clay">
            Please choose a size first.
          </p>
        )}
      </div>

      <div className="mt-6 flex gap-2">
        <Quantity value={qty} onChange={setQty} label={product.name} className="h-13 shrink-0" />
        <button type="button" onClick={submit} className="btn btn-ink flex-1 px-3">
          Add to cart
        </button>
      </div>
      <button type="button" aria-pressed={saved} onClick={() => wishlist.toggle(product.slug)} className="btn btn-line mt-2 w-full border-ink/25">
        <Heart size={17} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        {saved ? 'Saved to wishlist' : 'Save to wishlist'}
      </button>

      <div className="mt-8 border-t border-ink/15">
        <Disclosure title="Details and fit" open>
          <List items={product.details} />
        </Disclosure>
        <Disclosure title="Care instructions">
          <List items={product.care} />
        </Disclosure>
        <Disclosure title="Shipping and returns">
          <p>
            Complimentary shipping on orders over {formatPrice(site.freeShippingFrom)}, otherwise {formatPrice(site.shippingFee)}. Returns are free within {site.returnDays} days.{' '}
            <Link to="/care#shipping" className="text-ink underline underline-offset-4">
              Read more
            </Link>
          </p>
        </Disclosure>
      </div>

      <SizeGuide open={guide} onClose={() => setGuide(false)} run={sizeRunOf(product)} />
    </div>
  );
}

function Disclosure({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group/d border-b border-ink/15">
      <summary className="flex min-h-14 items-center justify-between font-medium">
        {title}
        <Plus size={18} strokeWidth={1.4} aria-hidden="true" className="transition-transform duration-300 group-open/d:rotate-45" />
      </summary>
      <div className="pb-5 text-ui text-umber">{children}</div>
    </details>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
