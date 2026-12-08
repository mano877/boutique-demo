import { Link, useParams } from 'react-router-dom';
import { ProductBrowser } from '../components/ProductBrowser';
import { Reveal } from '../components/Reveal';
import { EDITORIAL, Photo } from '../components/ui';
import { collections, findCollection, inCollection } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { plural } from '../lib/format';
import { NotFoundPage } from './NotFoundPage';

export function CollectionsPage() {
  usePageTitle('Collections');
  return (
    <div className="wrap pt-12 pb-24 lg:pt-20 lg:pb-36">
      <h1 className="text-title">Collections</h1>
      <p className="mt-5 max-w-md text-umber lg:text-lg">Three points of view on the same wardrobe. Everything here is designed to be mixed.</p>
      <ul className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
        {collections.map((c, i) => (
          <Reveal as="li" key={c.slug}>
            <Link to={`/collections/${c.slug}`} className="group grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
              <div className={`aspect-5/4 overflow-hidden bg-bone lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                <Photo
                  name={c.image}
                  alt={c.alt}
                  widths={EDITORIAL}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-[50%_14%] transition-transform duration-[1.6s] ease-drape group-hover:scale-[1.025]"
                />
              </div>
              <div className="lg:col-span-5">
                <h2 className="text-title">{c.name}</h2>
                <p className="mt-5 max-w-md text-umber">{c.intro}</p>
                <p className="mt-6">
                  <span className="link group-hover:bg-size-[0_1px]">View {plural(inCollection(c.slug).length, 'piece')}</span>
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function CollectionPage() {
  const { slug } = useParams();
  const collection = findCollection(slug);
  usePageTitle(collection?.name);
  if (!collection) return <NotFoundPage />;

  const others = collections.filter((c) => c !== collection);
  return (
    <>
      <div className="grid bg-bone lg:grid-cols-2">
        <div className="flex flex-col justify-end px-5 pt-14 pb-12 sm:px-8 lg:px-12 lg:pb-16">
          <h1 className="text-[clamp(3rem,7vw,7.5rem)] leading-[0.94]">{collection.name}</h1>
          <p className="mt-6 max-w-md text-umber lg:text-lg">{collection.intro}</p>
        </div>
        <div className="-order-1 aspect-4/5 overflow-hidden sm:aspect-4/3 lg:order-2 lg:aspect-auto lg:h-[44rem]">
          <Photo key={collection.image} name={collection.image} alt={collection.alt} widths={EDITORIAL} sizes="(min-width: 1024px) 50vw, 100vw" priority className="object-[50%_14%]" />
        </div>
      </div>
      <div className="pt-px">
        <ProductBrowser key={collection.slug} products={inCollection(collection.slug)} />
      </div>
      <nav aria-label="Other collections" className="wrap grid gap-x-12 border-t border-ink/15 pb-16 sm:grid-cols-2">
        {others.map((c) => (
          <Link key={c.slug} to={`/collections/${c.slug}`} className="group border-b border-ink/15 py-8">
            <span className="block text-ui text-umber">Continue with</span>
            <span className="mt-1 block font-serif text-panel underline-offset-8 group-hover:underline group-hover:decoration-1">{c.name}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
