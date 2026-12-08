import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { useCart } from '../context/CartContext';
import type { DetailedCartLine } from '../context/cartReducer';
import { formatPrice } from '../lib/format';
import { Sheet } from './Sheet';
import { Photo, Quantity, SheetHeader } from './ui';

export function CartDrawer() {
  const { lines, count, subtotal, isOpen, close } = useCart();
  const [checkout, setCheckout] = useState(false);
  const remaining = site.freeShippingFrom - subtotal;

  useEffect(() => {
    if (!isOpen || !count) setCheckout(false);
  }, [isOpen, count]);

  return (
    <Sheet open={isOpen} onClose={close} label="Shopping cart">
      <SheetHeader title={count ? `Your cart (${count})` : 'Your cart'} onClose={close} />

      {!count ? (
        <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
          <p className="font-serif text-statement">Nothing here yet. Good wardrobes take their time.</p>
          <Link to="/new" onClick={close} className="btn btn-ink">
            Shop new arrivals
          </Link>
        </div>
      ) : (
        <>
          <div className="border-b border-ink/15 px-6 py-4 text-ui">
            <p>{remaining > 0 ? `You are ${formatPrice(remaining)} away from complimentary shipping.` : 'Your order ships free of charge.'}</p>
            <div className="mt-3 h-0.5 bg-bone">
              <div className="h-full origin-left bg-ink transition-transform duration-700 ease-drape" style={{ transform: `scaleX(${Math.min(1, subtotal / site.freeShippingFrom)})` }} />
            </div>
          </div>

          <ul className="min-h-0 flex-1 divide-y divide-ink/15 overflow-y-auto overscroll-contain px-6">
            {lines.map((line) => (
              <CartItem key={line.key} line={line} />
            ))}
          </ul>

          <div className="border-t border-ink/15 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            {checkout ? (
              <div role="status" className="page-in">
                <h3 className="text-panel">Checkout starts here</h3>
                <p className="mt-2 text-ui text-umber">This is a portfolio demo, so no order is placed and no payment is taken. On a live store, this button opens secure checkout.</p>
                <button type="button" onClick={() => setCheckout(false)} className="btn btn-line mt-5 w-full">
                  Back to cart
                </button>
              </div>
            ) : (
              <>
                <dl className="space-y-1 text-ui">
                  <div className="flex justify-between text-umber">
                    <dt>Shipping</dt>
                    <dd>{remaining > 0 ? formatPrice(site.shippingFee) : 'Complimentary'}</dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt>Total</dt>
                    <dd className="font-serif text-panel tabular-nums">{formatPrice(subtotal + (remaining > 0 ? site.shippingFee : 0))}</dd>
                  </div>
                </dl>
                <button type="button" onClick={() => setCheckout(true)} className="btn btn-ink mt-4 w-full">
                  Checkout
                </button>
              </>
            )}
          </div>
        </>
      )}
    </Sheet>
  );
}

function CartItem({ line }: { line: DetailedCartLine }) {
  const { setQty, remove, close } = useCart();
  const { product, colour, size, qty, key } = line;
  return (
    <li className="flex gap-4 py-5">
      <Link to={`/product/${product.slug}`} onClick={close} tabIndex={-1} aria-hidden="true" className="aspect-4/5 w-24 shrink-0 self-start bg-bone max-[360px]:w-16">
        <Photo name={`${product.slug}-1`} alt="" sizes="96px" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex justify-between gap-3 text-ui">
          <div>
            <h3 className="font-sans font-medium">
              <Link to={`/product/${product.slug}`} onClick={close} className="underline-offset-4 hover:underline">
                {product.name}
              </Link>
            </h3>
            <p className="text-umber">
              {colour}, size {size}
            </p>
          </div>
          <p className="tabular-nums">{formatPrice(product.price * qty)}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Quantity value={qty} min={0} onChange={(n) => setQty(key, n)} label={product.name} />
          <button type="button" onClick={() => remove(key)} aria-label={`Remove ${product.name}`} className="tap text-ui text-umber underline underline-offset-4 hover:text-ink">
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
