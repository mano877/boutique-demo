import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { newArrivals, products } from '../data/catalog';
import { plural } from '../lib/format';
import { searchProducts } from '../lib/browse';
import { Sheet } from './Sheet';
import { Photo, Price } from './ui';

const suggestions = ['Coats', 'Roll neck', 'Black', 'Dresses', 'Linen', 'Kids', 'Sale'];
const SHOWN = 4;

export function SearchPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const term = query.trim();
  const results = searchProducts(products, term);
  const shown = (term ? results : newArrivals).slice(0, SHOWN);

  useEffect(() => {
    if (open) input.current?.focus();
    else setQuery('');
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!term) return;
    onClose();
    navigate(`/shop?q=${encodeURIComponent(term)}`);
  };

  return (
    <Sheet open={open} onClose={onClose} label="Search" side="top">
      <div className="wrap pt-6 pb-10 lg:pt-10 lg:pb-14">
        <form role="search" onSubmit={submit} className="flex items-center gap-3 border-b border-ink pb-2">
          <button type="submit" aria-label="Search" className="icon-btn -ml-3">
            <Search size={22} strokeWidth={1.4} />
          </button>
          <input
            ref={input}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Search products"
            placeholder="What are you looking for?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 bg-transparent py-2 font-serif text-panel placeholder:text-umber focus:outline-none"
          />
          <button type="button" aria-label="Close search" onClick={onClose} className="icon-btn -mr-3">
            <X size={22} strokeWidth={1.4} />
          </button>
        </form>

        <div className="mt-8 grid gap-10 lg:grid-cols-[14rem_1fr]">
          <div>
            <p className="text-ui text-umber">Popular searches</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 lg:block">
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => setQuery(s)} className="min-h-10 underline-offset-4 hover:underline">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-ui">
              <p role="status" className="text-umber">
                {!term ? 'Just arrived' : results.length ? `${plural(results.length, 'piece')} for “${term}”` : `Nothing matches “${term}”. Try a colour, a fabric or a type of garment.`}
              </p>
              {results.length > SHOWN && (
                <Link to={`/shop?q=${encodeURIComponent(term)}`} onClick={onClose} className="link">
                  View all results
                </Link>
              )}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
              {shown.map((p) => (
                <li key={p.slug}>
                  <Link to={`/product/${p.slug}`} onClick={onClose} className="group block text-ui">
                    <div className="aspect-4/5 overflow-hidden bg-bone">
                      <Photo name={`${p.slug}-1`} alt="" sizes="(min-width: 640px) 18vw, 45vw" className="transition-transform duration-1000 ease-drape group-hover:scale-[1.03]" />
                    </div>
                    <p className="mt-3 font-medium">{p.name}</p>
                    <p>
                      <Price product={p} />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
