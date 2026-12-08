import { Minus, Plus, X } from 'lucide-react';
import type { ImgHTMLAttributes } from 'react';
import { MAX_QTY } from '../context/cartReducer';
import { palette, sizesOf, type ColourName, type Product, type Size } from '../data/types';
import { formatPrice } from '../lib/format';

interface PhotoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  /** File name in public/images without extension. A "-sm" version sits beside each one. */
  name: string;
  alt: string;
  /** Pixel widths of the small and full files. Product shots are the default. */
  widths?: readonly [number, number];
  /** Load eagerly, for images visible on first paint. */
  priority?: boolean;
}

/** Widths used for campaign and editorial images. */
export const EDITORIAL = [760, 1800] as const;

export function Photo({ name, alt, widths = [560, 1280], priority, sizes: sizesAttr = '(min-width: 1024px) 25vw, 50vw', className = '', ...rest }: PhotoProps) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-sm.webp ${widths[0]}w, /images/${name}.webp ${widths[1]}w`}
      sizes={sizesAttr}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
      {...rest}
    />
  );
}

export function Price({ product }: { product: Pick<Product, 'price' | 'was'> }) {
  if (!product.was) return <span className="tabular-nums">{formatPrice(product.price)}</span>;
  return (
    <span className="tabular-nums">
      <span className="sr-only">Sale price </span>
      <span className="text-clay">{formatPrice(product.price)}</span> <span className="sr-only">Original price </span>
      <s className="text-umber">{formatPrice(product.was)}</s>
    </span>
  );
}

interface SwatchesProps {
  colours: ColourName[];
  value: ColourName;
  onChange: (colour: ColourName) => void;
  productName: string;
  large?: boolean;
}

export function Swatches({ colours, value, onChange, productName, large }: SwatchesProps) {
  return (
    <div role="group" aria-label={`Colour of ${productName}`} className={`flex flex-wrap ${large ? '-ml-1.5 gap-1' : '-ml-1.5'}`}>
      {colours.map((c) => (
        <button
          key={c}
          type="button"
          aria-label={c}
          title={c}
          aria-pressed={c === value}
          onClick={() => onChange(c)}
          className={`group/s flex items-center justify-center ${large ? 'size-11' : 'size-7'}`}
        >
          <span
            className={`rounded-full border border-ink/25 ring-offset-ivory transition-shadow duration-300 ${large ? 'size-7 ring-offset-3' : 'size-3.5 ring-offset-2'} group-aria-pressed/s:ring-1 group-aria-pressed/s:ring-ink`}
            style={{ backgroundColor: palette[c] }}
          />
        </button>
      ))}
    </div>
  );
}

interface SizePickerProps {
  product: Product;
  value?: Size | null;
  onPick: (size: Size) => void;
  compact?: boolean;
}

export function SizePicker({ product, value = null, onPick, compact }: SizePickerProps) {
  return (
    <div role="group" aria-label={`Size of ${product.name}`} className={`grid ${compact ? (product.department === 'kids' ? 'grid-cols-3 lg:grid-cols-5' : 'grid-cols-5') : 'grid-cols-5 gap-2'}`}>
      {sizesOf(product).map((s) => {
        const out = product.soldOut?.includes(s);
        return (
          <button
            key={s}
            type="button"
            disabled={out}
            aria-label={out ? `${s}, sold out` : s}
            aria-pressed={compact ? undefined : s === value}
            onClick={() => onPick(s)}
            className={`text-ui font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:text-umber/60 disabled:line-through ${
              compact
                ? 'h-11 enabled:hover:bg-ink enabled:hover:text-ivory'
                : 'h-12 border border-ink/25 enabled:hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory'
            }`}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}

interface QuantityProps {
  value: number;
  onChange: (qty: number) => void;
  label: string;
  /** Lowest value the minus button can reach. Use 0 where that removes the line. */
  min?: number;
  className?: string;
}

export function Quantity({ value, onChange, label, min = 1, className = 'h-11' }: QuantityProps) {
  const button = 'flex h-full w-11 items-center justify-center transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent';
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className={`inline-flex items-center border border-ink/25 ${className}`}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className={button}>
        <Minus size={15} strokeWidth={1.5} />
      </button>
      <span aria-live="polite" className="w-7 text-center text-ui tabular-nums">
        {value}
      </span>
      <button type="button" aria-label="Increase quantity" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} className={button}>
        <Plus size={15} strokeWidth={1.5} />
      </button>
    </div>
  );
}

/** Heading row shared by the drawers. */
export function SheetHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between border-b border-ink/15 py-4 pr-3 pl-6">
      <h2 className="text-panel">{title}</h2>
      <button type="button" aria-label="Close" onClick={onClose} className="icon-btn">
        <X size={22} strokeWidth={1.4} />
      </button>
    </div>
  );
}
