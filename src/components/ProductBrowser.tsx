import { useSearchParams } from 'react-router-dom';
import { categories, palette, type ColourName, type Product } from '../data/types';
import { useShowActive } from '../hooks/useShowActive';
import { applyFilters, audiencesIn, readFilters, sortOptions } from '../lib/browse';
import { plural } from '../lib/format';
import { ProductGrid } from './ProductCard';

/** Filterable, sortable grid. Its state lives in the URL, so a view can be shared and Back works. */
export function ProductBrowser({ products }: { products: Product[] }) {
  const [params, setParams] = useSearchParams();
  const requested = readFilters(params);
  const audiences = audiencesIn(products);
  // Ignore a choice this page does not offer, such as ?for=kids on the Women page.
  const filters = { ...requested, audience: audiences.find((a) => a.value === requested.audience)?.value ?? null };
  const shown = applyFilters(products, filters);
  const row = useShowActive<HTMLDivElement>(filters.category);
  const audienceRow = useShowActive<HTMLDivElement>(filters.audience);

  const set = (changes: Record<string, string | null>) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) value ? next.set(key, value) : next.delete(key);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  const forAudience = applyFilters(products, { audience: filters.audience, category: null, colour: null, sort: 'featured' });
  const available = categories.filter((c) => forAudience.some((p) => p.category === c));
  const colours = (Object.keys(palette) as ColourName[]).filter((c) => products.some((p) => p.colours.includes(c)));

  return (
    <div className="wrap pb-24 lg:pb-36">
      {audiences.length > 0 && (
        <div ref={audienceRow} role="group" aria-label="Shop for" className="no-scrollbar -mx-5 flex overflow-x-auto px-2 py-3 sm:-mx-8 sm:px-5 lg:-mx-3 lg:px-0 lg:py-5">
          {[{ value: null, label: 'Everything' }, ...audiences].map((a) => (
            <button
              key={a.label}
              type="button"
              aria-pressed={filters.audience === a.value}
              onClick={() => set({ for: a.value, category: null })}
              className="min-h-12 shrink-0 px-3 font-serif text-[1.375rem] leading-tight text-umber decoration-1 underline-offset-8 transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:underline lg:text-[1.625rem]"
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-x-10 border-y border-ink/15 lg:flex-row lg:items-center lg:justify-between">
        <div ref={row} role="group" aria-label="Category" className="no-scrollbar -mx-5 flex overflow-x-auto px-2 sm:-mx-8 sm:px-5 lg:-mx-3 lg:px-0">
          {[null, ...available].map((c) => (
            <button
              key={c ?? 'all'}
              type="button"
              aria-pressed={filters.category === c}
              onClick={() => set({ category: c?.toLowerCase() ?? null })}
              className="min-h-14 shrink-0 px-3 text-ui text-umber decoration-1 underline-offset-8 transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:underline"
            >
              {c ?? 'View all'}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-x-8 border-t border-ink/15 py-1 lg:border-0">
          <label>
            <span className="sr-only">Colour</span>
            <select className="select" value={filters.colour ?? ''} onChange={(e) => set({ colour: e.target.value || null })}>
              <option value="">All colours</option>
              {colours.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-ui">
            <span className="text-umber max-sm:sr-only">Sort by</span>
            <select className="select" value={filters.sort} onChange={(e) => set({ sort: e.target.value === 'featured' ? null : e.target.value })}>
              {sortOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex min-h-11 items-center justify-between gap-4 py-4 text-ui">
        <p role="status" className="text-umber">
          {plural(shown.length, 'piece')}
        </p>
        {(filters.audience || filters.category || filters.colour) && (
          <button type="button" onClick={() => set({ for: null, category: null, colour: null })} className="tap underline underline-offset-4">
            Clear filters
          </button>
        )}
      </div>

      {shown.length ? (
        <ProductGrid products={shown} priorityCount={4} />
      ) : (
        <div className="py-16">
          <p className="max-w-xl font-serif text-statement">Nothing in that combination, for now. Try another colour or category.</p>
        </div>
      )}
    </div>
  );
}
