export type Department = 'women' | 'men' | 'kids';
/** Ways to browse Kids. A piece can belong to several. */
export type KidsEdit = 'girls' | 'boys' | 'baby' | 'everyday' | 'occasion';
export type Category = 'Outerwear' | 'Jackets' | 'Knitwear' | 'Shirts' | 'Trousers' | 'Dresses';
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | '3M' | '6M' | '12M' | '18M' | '24M' | '2Y' | '4Y' | '6Y' | '8Y' | '10Y';
/** Which set of sizes, and which size chart, a piece uses. */
export type SizeRun = Department | 'baby';
export type CollectionSlug = 'the-everyday-edit' | 'modern-essentials' | 'the-statement-collection';
export type ColourName = keyof typeof palette;

const adultSizes: Size[] = ['XS', 'S', 'M', 'L', 'XL'];
export const sizeRuns: Record<SizeRun, Size[]> = {
  women: adultSizes,
  men: adultSizes,
  kids: ['2Y', '4Y', '6Y', '8Y', '10Y'],
  baby: ['3M', '6M', '12M', '18M', '24M'],
};

export const departments: { value: Department; label: string }[] = [
  { value: 'women', label: 'Women' },
  { value: 'men', label: 'Men' },
  { value: 'kids', label: 'Kids' },
];
export const kidsEdits: { value: KidsEdit; label: string }[] = [
  { value: 'girls', label: 'Girls' },
  { value: 'boys', label: 'Boys' },
  { value: 'baby', label: 'Baby and toddler' },
  { value: 'everyday', label: 'Everyday essentials' },
  { value: 'occasion', label: 'Occasion wear' },
];
export const categories: Category[] = ['Outerwear', 'Jackets', 'Knitwear', 'Shirts', 'Trousers', 'Dresses'];

/** Every colour the brand dyes to, used for swatches and the colour filter. */
export const palette = {
  White: '#fbfaf7',
  Ivory: '#ece3d0',
  Sand: '#cfbd9f',
  Camel: '#b5824c',
  Clay: '#a9785f',
  Rust: '#b4603f',
  Olive: '#75683f',
  Forest: '#1e3a30',
  Slate: '#6a6e7c',
  Midnight: '#1f2a3a',
  Charcoal: '#45423e',
  Black: '#171614',
} as const;

export interface Product {
  slug: string;
  name: string;
  department: Department;
  /** Kids only. */
  edits?: KidsEdit[];
  category: Category;
  price: number;
  /** Original price, set only when the piece is reduced. */
  was?: number;
  /** The first colour is the one photographed. */
  colours: ColourName[];
  /** Alt text for each photo: public/images/<slug>-1.webp, -2 and so on. */
  photos: string[];
  collections: CollectionSlug[];
  soldOut?: Size[];
  /** ISO date, used by the "Newest" sort. */
  added: string;
  description: string;
  details: string[];
  care: string[];
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  line: string;
  intro: string;
  image: string;
  alt: string;
}

export const sizeRunOf = (product: Product): SizeRun => (product.edits?.includes('baby') ? 'baby' : product.department);
export const sizesOf = (product: Product): Size[] => sizeRuns[sizeRunOf(product)];
