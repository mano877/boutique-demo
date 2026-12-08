import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductGrid } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { EDITORIAL, Photo } from '../components/ui';
import { collections, findProduct, inEdit, newArrivals, products } from '../data/catalog';
import { departments, kidsEdits, type Collection, type Department } from '../data/types';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatPrice, plural } from '../lib/format';

export function HomePage() {
  usePageTitle();
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <NewArrivals />
      <KidsFeature />
      <BrandStory />
      <Editorial />
    </>
  );
}

function Hero() {
  return (
    <section className="on-dark relative flex h-[calc(100svh-6.5rem)] max-h-[60rem] min-h-[34rem] items-end overflow-hidden bg-ink text-ivory lg:h-[calc(100svh-7.5rem)] lg:items-center">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/images/hero-sm.webp 1280w, /images/hero.webp 2400w" sizes="100vw" />
        <img
          src="/images/hero-tall.webp"
          srcSet="/images/hero-tall-sm.webp 780w, /images/hero-tall.webp 1400w"
          sizes="100vw"
          alt="Woman in an ivory wool coat and olive roll neck, one ringed hand covering her mouth"
          fetchPriority="high"
          className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_12%] lg:object-[12%_20%]"
        />
      </picture>
      <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/50 via-50% to-transparent to-80% lg:bg-linear-to-l lg:from-ink/60 lg:via-ink/25 lg:via-35% lg:to-55%" />
      <div className="hero-copy wrap relative pb-9 sm:pb-14 lg:pb-0 lg:pl-[57%]">
        <h1 className="max-w-[9em] text-[11.5vw] leading-[0.98] sm:max-w-none sm:text-[8.8vw] lg:text-hero">STYLE THAT SPEAKS WITHOUT WORDS.</h1>
        <p className="mt-5 max-w-sm text-balance [--i:1] lg:mt-7 lg:text-lg">Discover pieces designed to become part of your everyday identity.</p>
        <div className="mt-7 grid max-w-sm grid-cols-2 gap-3 [--i:2] lg:mt-9">
          <Link to="/women" className="btn btn-ivory px-3">
            SHOP WOMEN
          </Link>
          <Link to="/men" className="btn border border-ivory px-3 hover:bg-ivory hover:text-ink">
            SHOP MEN
          </Link>
        </div>
      </div>
    </section>
  );
}

const [everyday, essentials, statement] = collections;

function FeaturedCollections() {
  return (
    <section aria-labelledby="collections-title">
      <div className="wrap section grid gap-x-12 gap-y-16 lg:grid-cols-12 lg:gap-y-0">
        <Reveal className="lg:col-span-7">
          <h2 id="collections-title" className="max-w-[16ch] pb-10 text-title lg:pb-20">
            Three ways to build a wardrobe
          </h2>
          <CollectionCard collection={everyday} ratio="aspect-[4/5] sm:aspect-[6/5]" sizes="(min-width: 1024px) 56vw, 100vw" />
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5 lg:col-start-8 lg:pt-24 xl:pl-10">
          <CollectionCard collection={essentials} ratio="aspect-[4/5] lg:aspect-[3/4]" sizes="(min-width: 1024px) 38vw, 100vw" />
        </Reveal>
      </div>

      <Link to={`/collections/${statement.slug}`} className="on-dark group grid bg-ink text-ivory lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-end px-5 py-14 sm:px-8 lg:order-1 lg:px-12 lg:py-20 xl:pr-24">
          <h3 className="text-[clamp(2.75rem,6.4vw,7rem)] leading-[0.96]">{statement.name}</h3>
          <p className="mt-7 max-w-sm text-beige lg:text-lg">{statement.line} Strong shoulders, oversized collars and satin lapels.</p>
          <p className="mt-8">
            <span className="link group-hover:bg-size-[0_1px]">View the collection</span>
          </p>
        </div>
        <div className="aspect-4/5 max-h-[62rem] w-full overflow-hidden lg:order-2">
          <Photo name={statement.image} alt={statement.alt} widths={EDITORIAL} sizes="(min-width: 1024px) 50vw, 100vw" className="transition-transform duration-[1.6s] ease-drape group-hover:scale-[1.025]" />
        </div>
      </Link>
    </section>
  );
}

function CollectionCard({ collection, ratio, sizes }: { collection: Collection; ratio: string; sizes: string }) {
  return (
    <Link to={`/collections/${collection.slug}`} className="group block">
      <div className={`overflow-hidden bg-bone ${ratio}`}>
        <Photo name={collection.image} alt={collection.alt} widths={EDITORIAL} sizes={sizes} className="transition-transform duration-[1.6s] ease-drape group-hover:scale-[1.025]" />
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h3 className="text-panel">{collection.name}</h3>
        <p className="text-umber">{collection.line}</p>
      </div>
    </Link>
  );
}

const tabs: { label: string; value: Department | null }[] = [{ label: 'All', value: null }, ...departments];

function NewArrivals() {
  const [department, setDepartment] = useState<Department | null>(null);
  const shown = department ? newArrivals.filter((p) => p.department === department) : products;

  return (
    <section aria-labelledby="new-title" className="wrap section">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-14">
        <h2 id="new-title" className="text-title">
          New arrivals
        </h2>
        <div role="group" aria-label="Show new arrivals for" className="-mx-3 flex">
          {tabs.map((t) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={department === t.value}
              onClick={() => setDepartment(t.value)}
              className="min-h-11 px-3 text-umber decoration-1 underline-offset-8 transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:underline"
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div key={department} className="page-in">
        <ProductGrid fourUp products={shown.slice(0, 8)} />
      </div>
      <p className="mt-14 text-center lg:mt-20">
        <Link to={department ? `/${department}` : '/new'} className="btn btn-line">
          {department ? `Shop all ${department}` : 'Shop all new arrivals'}
        </Link>
      </p>
    </section>
  );
}

function KidsFeature() {
  return (
    <section aria-labelledby="kids-title" className="wrap grid items-end gap-x-12 gap-y-10 pb-20 sm:pb-28 lg:grid-cols-12 lg:pb-36">
      <Reveal className="lg:order-2 lg:col-span-5 lg:col-start-8">
        <figure>
          <div className="-mx-5 aspect-4/5 bg-bone sm:mx-0 sm:aspect-5/4 lg:aspect-4/5">
            <Photo name="kids-trench" alt="Girl with beaded braids in a belted clay trench coat, looking straight at the camera" widths={EDITORIAL} sizes="(min-width: 1024px) 40vw, 100vw" className="object-[50%_20%]" />
          </div>
          <ShopCaption slug="romy-trench" />
        </figure>
      </Reveal>
      <Reveal delay={120} className="lg:order-1 lg:col-span-6">
        <h2 id="kids-title" className="max-w-[12ch] text-title">
          Smaller sizes, same standards
        </h2>
        <p className="mt-5 max-w-md text-umber lg:text-lg">A wardrobe for children, from newborn to age ten. The same cloth and the same colours, with more room for puddles.</p>
        <ul className="mt-9 border-t border-ink/20 lg:mt-14">
          {kidsEdits.slice(0, 3).map((e) => (
            <li key={e.value} className="border-b border-ink/20">
              <Link to={`/kids?for=${e.value}`} className="group flex items-baseline justify-between gap-6 py-5">
                <span className="font-serif text-panel decoration-1 underline-offset-8 group-hover:underline">{e.label}</span>
                <span className="text-ui text-umber">{plural(inEdit(e.value).length, 'piece')}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-9">
          <Link to="/kids" className="link">
            Shop all kids
          </Link>
        </p>
      </Reveal>
    </section>
  );
}

const principles = [
  ['Thoughtful design', 'Every piece has to work with at least five others we already make. If it does not, we do not make it.'],
  ['Honest quality', 'Natural and recycled fibres, finished seams and buttons that are sewn to stay on.'],
  ['Timeless style', 'Two collections a year, in colours chosen to sit beside last year’s and next year’s.'],
];

function BrandStory() {
  return (
    <section aria-labelledby="story-title" className="overflow-hidden bg-bone">
      <div className="wrap section">
        <Reveal>
          <h2 id="story-title" className="text-banner max-sm:text-[18.5vw] sm:whitespace-nowrap">
            LESS, BUT BETTER.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-x-12 gap-y-12 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="-mx-5 aspect-4/3 sm:mx-0">
              <Photo name="rack" alt="Undyed knits and coats on a wooden rail beside dried grasses" widths={EDITORIAL} sizes="(min-width: 1024px) 56vw, 100vw" />
            </div>
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-between gap-10 lg:col-span-5 xl:pl-10">
            <div>
              <p className="font-serif text-statement">We started MAISONÉ with a short list: the clothes we actually wear, made as well as we know how. The list is still short.</p>
              <p className="mt-7">
                <Link to="/about" className="link">
                  Read our story
                </Link>
              </p>
            </div>
            <dl className="divide-y divide-ink/20 border-y border-ink/20">
              {principles.map(([title, text]) => (
                <div key={title} className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-medium">{title}</dt>
                  <dd className="text-umber">{text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Editorial() {
  return (
    <section aria-labelledby="editorial-title" className="wrap section">
      <div className="grid gap-x-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6 lg:row-span-2">
          <figure>
            <div className="-mx-5 aspect-2/3 max-h-[70rem] sm:mx-0 sm:w-full">
              <Photo name="city" alt="Woman in an olive knit dress with a camel coat over her shoulders, beside an ivy-covered building" widths={EDITORIAL} sizes="(min-width: 1024px) 48vw, 100vw" />
            </div>
            <ShopCaption slug="odile-dress" />
          </figure>
        </Reveal>

        <Reveal className="mt-14 lg:col-span-6 lg:mt-0">
          <h2 id="editorial-title" className="text-[clamp(2.75rem,6.2vw,7rem)] leading-[0.95]">
            THE ART OF EVERYDAY DRESSING
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-12 lg:col-span-6 lg:mt-16 lg:self-end xl:grid-cols-2 xl:items-end">
          <Reveal className="space-y-5">
            <p className="dropcap">
              Getting dressed is the first decision of the day, and the one most people would happily skip. The trick is not more choice. It is a handful of pieces that agree with each other, so that whatever you pull from the rail at seven in the morning
              looks like you meant it.
            </p>
            <p>Start with one good line: a coat that falls straight, a knit that ends where it should. Keep the colours close. Then roll a sleeve, leave a button, and stop. The last thing you do should be to take something off.</p>
            <p className="pt-2">
              <Link to="/collections/the-everyday-edit" className="link">
                Shop The Everyday Edit
              </Link>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <figure>
              <div className="aspect-5/7">
                <Photo name="stone" alt="Man seated on a wooden stool in a camel coat, white T-shirt and stone trousers" widths={EDITORIAL} sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 46vw, 100vw" />
              </div>
              <ShopCaption slug="theo-coat" />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Names the piece in an editorial photograph and links to it. */
function ShopCaption({ slug }: { slug: string }) {
  const product = findProduct(slug)!;
  return (
    <figcaption className="mt-3 text-ui">
      <Link to={`/product/${slug}`} className="underline-offset-4 hover:underline">
        {product.name}, {formatPrice(product.price)}
      </Link>
    </figcaption>
  );
}
