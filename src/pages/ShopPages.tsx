import { Link, useSearchParams } from 'react-router-dom';
import { ProductBrowser } from '../components/ProductBrowser';
import { EDITORIAL, Photo } from '../components/ui';
import { inDepartment, newArrivals, products } from '../data/catalog';
import type { Department } from '../data/types';
import { usePageTitle } from '../hooks/usePageTitle';
import { searchProducts } from '../lib/browse';

const departments = {
  women: {
    title: 'Women',
    intro: 'Tailoring with ease, knitwear with presence, and dresses that need nothing else.',
    image: 'linen',
    alt: 'Woman in a felt hat and ivory linen blouse against a dark background',
    position: 'object-[50%_30%]',
  },
  men: {
    title: 'Men',
    intro: 'Considered coats, honest shirts and trousers cut to be worn on repeat.',
    image: 'circle',
    alt: 'Man seated in front of a circular opening in a pale concrete wall',
    position: 'object-[50%_72%]',
  },
  kids: {
    title: 'Kids',
    intro: 'From newborn to age ten. Soft on the skin, strong at the knees and cut with room to grow.',
    image: 'kids',
    alt: 'Striped knits, linen shirts and a teddy jacket in children’s sizes on a wooden rail',
    position: 'object-[50%_60%]',
  },
} as const;

export function DepartmentPage({ department }: { department: Department }) {
  const d = departments[department];
  usePageTitle(d.title);
  return (
    <>
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-end px-5 pt-12 pb-10 sm:px-8 lg:px-12 lg:pb-14">
          <h1 className="text-[clamp(3.5rem,10vw,10rem)] leading-[0.9]">{d.title}</h1>
          <p className="mt-6 max-w-md text-umber lg:text-lg">{d.intro}</p>
        </div>
        <div className="aspect-4/3 overflow-hidden bg-bone sm:aspect-2/1 lg:aspect-auto lg:h-[32rem] 2xl:h-[38rem]">
          <Photo name={d.image} alt={d.alt} widths={EDITORIAL} sizes="(min-width: 1024px) 50vw, 100vw" priority className={d.position} />
        </div>
      </div>
      <ProductBrowser products={inDepartment(department)} />
    </>
  );
}

function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <div className="wrap grid items-end gap-x-12 gap-y-5 pt-12 pb-10 lg:grid-cols-2 lg:pt-20 lg:pb-14">
      <h1 className="text-title break-words">{title}</h1>
      <p className="max-w-md text-umber lg:justify-self-end lg:text-lg">{text}</p>
    </div>
  );
}

export function NewArrivalsPage() {
  usePageTitle('New arrivals');
  return (
    <>
      <PageIntro title="New arrivals" text="The latest from the studio. Small runs, so the sizes tend to go before the season does." />
      <ProductBrowser products={newArrivals} />
    </>
  );
}

/** Everything we make, or the results of a search when there is a ?q= in the URL. */
export function ShopPage() {
  const [params] = useSearchParams();
  const query = params.get('q')?.trim() ?? '';
  const results = query ? searchProducts(products, query) : products;
  usePageTitle(query ? `Search: ${query}` : 'Shop all');

  if (query && !results.length) {
    return (
      <div className="wrap section">
        <h1 className="text-title break-words">Nothing found for “{query}”</h1>
        <p className="mt-5 max-w-md text-umber">Try a colour, a fabric or a type of garment, such as “camel”, “merino” or “trousers”.</p>
        <Link to="/shop" className="btn btn-ink mt-9">
          Browse everything
        </Link>
      </div>
    );
  }
  return (
    <>
      <PageIntro title={query ? `Results for “${query}”` : 'Shop all'} text={query ? 'Narrow things down by category or colour.' : 'The complete wardrobe, for women, men and kids.'} />
      <ProductBrowser products={results} />
    </>
  );
}
