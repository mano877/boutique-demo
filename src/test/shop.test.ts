import { existsSync } from 'node:fs';
import { cartReducer, cartTotals, MAX_QTY, parseStoredCart, withProducts, type CartLine } from '../context/cartReducer';
import { collections, findProduct, inCollection, inDepartment, inEdit, newArrivals, products, relatedTo } from '../data/catalog';
import { categories, kidsEdits, sizeRunOf, sizesOf } from '../data/types';
import { applyFilters, audiencesIn, readFilters, searchProducts } from '../lib/browse';

const shirt = { slug: 'marlo-shirt', colour: 'White', size: 'M' } as const;

describe('catalogue', () => {
  it('has unique slugs and both image sizes for every photo', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    const names = [...products.flatMap((p) => p.photos.map((_, i) => `${p.slug}-${i + 1}`)), ...collections.map((c) => c.image)];
    const missing = names.flatMap((n) => [`${n}.webp`, `${n}-sm.webp`]).filter((f) => !existsSync(`public/images/${f}`));
    expect(missing).toEqual([]);
  });

  it('covers every category, fills every collection and keeps sale prices below the original', () => {
    for (const c of categories) expect(products.some((p) => p.category === c)).toBe(true);
    for (const c of collections) expect(inCollection(c.slug).length).toBeGreaterThanOrEqual(8);
    for (const p of products) if (p.was) expect(p.price).toBeLessThan(p.was);
    for (const d of ['women', 'men', 'kids']) expect(newArrivals.filter((p) => p.department === d).length).toBeGreaterThanOrEqual(4);
  });

  it('relates four pieces from the same department and other categories', () => {
    for (const p of products) {
      const related = relatedTo(p);
      expect(related).toHaveLength(4);
      expect(related.every((r) => r.department === p.department && r.category !== p.category)).toBe(true);
    }
  });
});

describe('cart', () => {
  it('merges identical options, separates different ones and caps quantity', () => {
    let state: CartLine[] = cartReducer([], { type: 'add', ...shirt });
    state = cartReducer(state, { type: 'add', ...shirt, qty: 2 });
    state = cartReducer(state, { type: 'add', ...shirt, size: 'L' });
    expect(state.map((l) => l.qty)).toEqual([3, 1]);
    expect(cartTotals(withProducts(state))).toEqual({ count: 4, subtotal: 500 });
    state = cartReducer(state, { type: 'setQty', key: state[0].key, qty: 99 });
    expect(state[0].qty).toBe(MAX_QTY);
    state = cartReducer(state, { type: 'setQty', key: state[0].key, qty: 0 });
    expect(state).toHaveLength(1);
  });

  it('survives damaged or outdated storage', () => {
    expect(parseStoredCart('{nope')).toEqual([]);
    expect(parseStoredCart('{"a":1}')).toEqual([]);
    expect(parseStoredCart(JSON.stringify([null, { ...shirt, slug: 'gone', qty: 1 }, { ...shirt, size: 'XXL', qty: 1 }, { ...shirt, qty: 2 }]))).toHaveLength(1);
  });
});

describe('browsing', () => {
  it('filters and sorts from the URL and ignores unknown values', () => {
    const cheapFirst = applyFilters(products, readFilters(new URLSearchParams('category=knitwear&colour=Olive&sort=price-asc')));
    expect(cheapFirst.every((p) => p.category === 'Knitwear' && p.colours.includes('Olive'))).toBe(true);
    const prices = applyFilters(products, readFilters(new URLSearchParams('sort=price-desc'))).map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    expect(applyFilters(products, readFilters(new URLSearchParams('sort=newest')))[0]).toBe(newArrivals[0]);
    expect(readFilters(new URLSearchParams('category=hats&colour=toString&sort=x&for=pets'))).toEqual({ audience: null, category: null, colour: null, sort: 'featured' });
  });

  it('searches by word, synonym and unaccented spelling without matching men in women', () => {
    const slugs = (q: string) => searchProducts(products, q).map((p) => p.slug);
    expect(slugs('men').every((s) => findProduct(s)!.department === 'men')).toBe(true);
    expect(slugs('solene')).toEqual(['solene-dress']);
    expect(slugs('coats')).toContain('fenn-parka');
    expect(slugs('dresses').length).toBe(products.filter((p) => p.category === 'Dresses').length);
    expect(slugs('   ')).toEqual([]);
  });
});

describe('kids', () => {
  const kids = inDepartment('kids');

  it('offers twelve pieces, with at least four in every edit', () => {
    expect(kids).toHaveLength(12);
    for (const { value } of kidsEdits) expect(inEdit(value).length).toBeGreaterThanOrEqual(4);
    expect(kids.every((p) => p.edits?.some((e) => ['girls', 'boys', 'baby'].includes(e)))).toBe(true);
    expect(products.filter((p) => p.department !== 'kids').every((p) => !p.edits)).toBe(true);
  });

  it('sizes babies in months, children in years and leaves adults alone', () => {
    expect(sizesOf(findProduct('nino-romper')!)).toEqual(['3M', '6M', '12M', '18M', '24M']);
    expect(sizesOf(findProduct('romy-trench')!)).toEqual(['2Y', '4Y', '6Y', '8Y', '10Y']);
    expect(sizesOf(findProduct('marlo-shirt')!)).toEqual(['XS', 'S', 'M', 'L', 'XL']);
    for (const p of products) for (const s of p.soldOut ?? []) expect(sizesOf(p)).toContain(s);
    // No piece is both baby and child, because it could only use one set of sizes.
    expect(inEdit('baby').some((p) => p.edits!.includes('girls') || p.edits!.includes('boys'))).toBe(false);
    expect(inEdit('baby').every((p) => sizeRunOf(p) === 'baby')).toBe(true);
  });

  it('restores saved Kids lines and drops sizes the piece is not made in', () => {
    const trench = { slug: 'romy-trench', colour: 'Clay', qty: 1 };
    const saved = [{ ...trench, size: '6Y' }, { ...trench, size: 'M' }, { ...trench, size: '6M' }, { ...shirt, size: '6Y', qty: 1 }];
    expect(parseStoredCart(JSON.stringify(saved)).map((l) => l.key)).toEqual(['romy-trench|Clay|6Y']);
  });

  it('offers departments on mixed lists, edits on Kids and nothing on Women or Men', () => {
    const labels = (list: typeof products) => audiencesIn(list).map((a) => a.label);
    expect(labels(products)).toEqual(['Women', 'Men', 'Kids']);
    expect(labels(kids)).toEqual(['Girls', 'Boys', 'Baby and toddler', 'Everyday essentials', 'Occasion wear']);
    expect(labels(inDepartment('women'))).toEqual([]);
    expect(labels(inDepartment('men'))).toEqual([]);
    expect(applyFilters(products, readFilters(new URLSearchParams('for=kids')))).toEqual(kids);
  });

  it('is found by the words parents use', () => {
    const found = (q: string) => searchProducts(products, q);
    for (const q of ['kids', 'children']) expect(found(q)).toEqual(kids);
    expect(found('boys')).toEqual(inEdit('boys'));
    expect(found('toddler')).toEqual(inEdit('baby'));
    expect(found('party dress').map((p) => p.slug)).toEqual(['flora-dress', 'celia-dress']);
    expect(found('remy').map((p) => p.slug)).toEqual(['remy-bomber']);
  });
});
