import { useRef, useState } from 'react';
import type { Product } from '../data/types';
import { Photo } from './ui';

/** Swipeable strip with thumbnails on phones and tablets, an editorial mosaic on desktop. */
export function ProductGallery({ product }: { product: Product }) {
  const strip = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  // Three photos: one large above a pair. Four: an even two-by-two.
  const leadSpans = product.photos.length % 2 === 1;

  const goTo = (i: number) => {
    const el = strip.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div>
      <ul
        ref={strip}
        tabIndex={0}
        aria-label={`Photos of ${product.name}`}
        onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible"
      >
        {product.photos.map((alt, i) => (
          <li key={alt} className={`aspect-4/5 w-full shrink-0 snap-center bg-bone ${leadSpans && i === 0 ? 'lg:col-span-2' : ''}`}>
            <Photo name={`${product.slug}-${i + 1}`} alt={alt} priority={i === 0} sizes={leadSpans && i === 0 ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 30vw, 100vw'} />
          </li>
        ))}
      </ul>
      <div role="group" aria-label="Choose a photo" className="mt-2 grid grid-cols-5 gap-2 px-5 sm:px-8 lg:hidden">
        {product.photos.map((alt, i) => (
          <button
            key={alt}
            type="button"
            aria-label={`Photo ${i + 1}: ${alt}`}
            aria-pressed={i === current}
            onClick={() => goTo(i)}
            className="aspect-4/5 border-b-2 border-transparent pb-1 opacity-60 transition-opacity aria-pressed:border-ink aria-pressed:opacity-100"
          >
            <Photo name={`${product.slug}-${i + 1}`} alt="" sizes="20vw" />
          </button>
        ))}
      </div>
    </div>
  );
}
