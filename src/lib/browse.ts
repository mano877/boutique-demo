import { categories, departments, kidsEdits, palette, type Category, type ColourName, type Department, type KidsEdit, type Product } from '../data/types';

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
] as const;
export type Sort = (typeof sortOptions)[number]['value'];

/** Who or what to shop for: a department, or one of the Kids edits. */
export type Audience = Department | KidsEdit;

const suits = (p: Product, audience: Audience) => p.department === audience || !!p.edits?.some((e) => e === audience);

/** Departments for a mixed list, edits for a Kids list, and nothing for Women or Men alone. */
export function audiencesIn(list: Product[]): { value: Audience; label: string }[] {
  const present = departments.filter((d) => list.some((p) => p.department === d.value));
  if (present.length > 1) return present;
  return present[0]?.value === 'kids' ? kidsEdits.filter((e) => list.some((p) => suits(p, e.value))) : [];
}

export interface Filters {
  audience: Audience | null;
  category: Category | null;
  colour: ColourName | null;
  sort: Sort;
}

/** Reads filters from the URL, ignoring anything that isn't a real option. */
export function readFilters(params: URLSearchParams): Filters {
  const colour = params.get('colour');
  return {
    audience: [...departments, ...kidsEdits].find((a) => a.value === params.get('for'))?.value ?? null,
    category: categories.find((c) => c.toLowerCase() === params.get('category')) ?? null,
    colour: colour && Object.hasOwn(palette, colour) ? (colour as ColourName) : null,
    sort: sortOptions.find((s) => s.value === params.get('sort'))?.value ?? 'featured',
  };
}

export function applyFilters(list: Product[], { audience, category, colour, sort }: Filters): Product[] {
  const result = list.filter((p) => (!audience || suits(p, audience)) && (!category || p.category === category) && (!colour || p.colours.includes(colour)));
  if (sort === 'newest') result.sort((a, b) => b.added.localeCompare(a.added));
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  return result;
}

const toWords = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Words shoppers use that our own names and categories do not. */
const synonyms: Record<Category, string> = {
  Outerwear: 'coat overcoat',
  Jackets: 'blazer tailoring',
  Knitwear: 'sweater jumper knit',
  Shirts: 'blouse top',
  Trousers: 'pants',
  Dresses: '',
};
const editWords: Record<KidsEdit, string> = {
  girls: 'girls',
  boys: 'boys',
  baby: 'baby babies toddler infant newborn',
  everyday: 'everyday essentials',
  occasion: 'occasion party wedding',
};
const kidsWords = (p: Product) => (p.department === 'kids' ? ['children child', ...(p.edits ?? []).map((e) => editWords[e])] : []);

/** Each search word must begin a word in the product, so "men" never matches "women". Plurals are forgiven. */
export function searchProducts(list: Product[], query: string): Product[] {
  const terms = toWords(query);
  if (!terms.length) return [];
  return list.filter((p) => {
    const words = toWords([p.name, p.category, synonyms[p.category], p.department, ...kidsWords(p), ...p.colours, p.details[0], p.was ? 'sale' : ''].join(' '));
    return terms.every((term) => {
      const singular = term.length > 3 ? term.replace(/s$/, '') : term;
      return words.some((w) => w.startsWith(singular));
    });
  });
}
