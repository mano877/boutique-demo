import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return userEvent.setup();
}

const main = () => within(screen.getByRole('main'));

describe('App', () => {
  it('shows every homepage section', () => {
    renderAt('/');
    for (const name of ['STYLE THAT SPEAKS WITHOUT WORDS.', 'The Everyday Edit', 'Modern Essentials', 'The Statement Collection', 'New arrivals', 'Smaller sizes, same standards', 'LESS, BUT BETTER.', 'THE ART OF EVERYDAY DRESSING', 'Letters from the studio']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
    expect(screen.getAllByRole('article')).toHaveLength(8);
  });

  it('asks for a size, then adds, updates and removes a piece', async () => {
    const user = renderAt('/product/lune-trouser');
    const add = main().getByRole('button', { name: 'Add to cart' });
    await user.click(add);
    expect(screen.getByRole('alert')).toHaveTextContent(/choose a size/i);

    await user.click(main().getByRole('button', { name: 'M' }));
    await user.click(within(main().getByRole('group', { name: 'Quantity of Lune Wide-Leg Trouser' })).getByRole('button', { name: /increase/i }));
    await user.click(add);

    const cart = within(screen.getByRole('dialog', { name: 'Shopping cart' }));
    expect(cart.getByRole('heading', { name: 'Your cart (2)' })).toBeInTheDocument();
    expect(cart.getByText('Sand, size M')).toBeInTheDocument();
    expect(cart.getAllByText('$390').length).toBe(2);

    await user.click(cart.getByRole('button', { name: 'Checkout' }));
    expect(cart.getByRole('status')).toHaveTextContent(/no payment is taken/i);
    await user.click(cart.getByRole('button', { name: 'Remove Lune Wide-Leg Trouser' }));
    expect(cart.getByText(/nothing here yet/i)).toBeInTheDocument();
  });

  it('quick adds from a card in the chosen colour and blocks sold-out sizes', async () => {
    const user = renderAt('/women');
    const card = within(screen.getByRole('heading', { name: 'Greta Trench Dress' }).closest('article')!);
    await user.click(card.getByRole('button', { name: 'Black' }));
    await user.click(card.getByRole('button', { name: /quick add/i }));
    expect(card.getByRole('button', { name: 'XS, sold out' })).toBeDisabled();
    await user.click(card.getByRole('button', { name: 'S' }));
    expect(within(screen.getByRole('dialog', { name: 'Shopping cart' })).getByText('Black, size S')).toBeInTheDocument();
  });

  it('filters by category and sorts by price', async () => {
    const user = renderAt('/men');
    await user.click(screen.getByRole('button', { name: 'Outerwear' }));
    await user.selectOptions(screen.getByRole('combobox', { name: /sort/i }), 'price-asc');
    const names = screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent);
    expect(names).toEqual(['Fenn Hooded Parka', 'Theo Single-Breasted Coat', 'Auden Wool Overcoat']);
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getAllByRole('article')).toHaveLength(12);
  });

  it('keeps a wishlist', async () => {
    const user = renderAt('/women');
    await user.click(screen.getByRole('button', { name: 'Save Ines Chunky Knit to wishlist' }));
    await user.click(screen.getByRole('link', { name: 'Wishlist, 1 piece' }));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Save Ines Chunky Knit to wishlist' }));
    expect(screen.getByText(/nothing saved yet/i)).toBeInTheDocument();
  });

  it('searches from the header and opens the full results', async () => {
    const user = renderAt('/');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    const dialog = screen.getByRole('dialog', { name: 'Search' });
    await user.type(within(dialog).getByRole('textbox', { name: 'Search products' }), 'merino{Enter}');
    expect(screen.getByRole('heading', { level: 1, name: 'Results for “merino”' })).toBeInTheDocument();
    expect(screen.getAllByRole('article').length).toBeGreaterThan(2);
  });

  it('checks the newsletter address before thanking anyone', async () => {
    const user = renderAt('/about');
    await user.type(screen.getByLabelText('Email address'), 'nope');
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Email address'), '@example.com');
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(screen.getByText(/the next letter is yours/i)).toBeInTheDocument();
  });

  it.each(['/product/nope', '/collections/nope', '/nope'])('handles the unknown address %s', (path) => {
    renderAt(path);
    expect(screen.getByRole('heading', { name: /out of season/i })).toBeInTheDocument();
  });
});

describe('Kids', () => {
  const cart = () => within(screen.getByRole('dialog', { name: 'Shopping cart' }));
  const names = () => screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent);

  it('opens from the main navigation and narrows by edit, category and price', async () => {
    const user = renderAt('/');
    await user.click(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Kids' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Kids' })).toBeInTheDocument();
    expect(names()).toHaveLength(12);

    const edits = within(screen.getByRole('group', { name: 'Shop for' }));
    await user.click(edits.getByRole('button', { name: 'Occasion wear' }));
    await user.selectOptions(screen.getByRole('combobox', { name: /sort/i }), 'price-asc');
    expect(names()).toEqual(['Basil Tipped Cardigan', 'Otis Herringbone Waistcoat', 'Célia Flutter Dress', 'Flora Tiered Dress']);
    await user.click(screen.getByRole('button', { name: 'Dresses' }));
    expect(names()).toEqual(['Célia Flutter Dress', 'Flora Tiered Dress']);
    // A category the next edit may not have is cleared, so shoppers never land on an empty grid.
    await user.click(edits.getByRole('button', { name: 'Boys' }));
    expect(names()).toHaveLength(4);
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(names()).toHaveLength(12);
  });

  it('links the homepage to each edit and shows Kids new arrivals', async () => {
    const user = renderAt('/');
    await user.click(within(screen.getByRole('group', { name: 'Show new arrivals for' })).getByRole('button', { name: 'Kids' }));
    expect(names()).toHaveLength(8);
    expect(names()).toContain('Romy Mini Trench');
    await user.click(main().getByRole('link', { name: /^Baby and toddler/ }));
    expect(screen.getByRole('button', { name: 'Baby and toddler' })).toHaveAttribute('aria-pressed', 'true');
    expect(names()).toHaveLength(4);
  });

  it('adds a child size from the product page, with a matching size guide', async () => {
    const user = renderAt('/product/romy-trench');
    expect(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link', { name: 'Kids' })).toHaveAttribute('href', '/kids');
    expect(main().getByRole('button', { name: '10Y, sold out' })).toBeDisabled();
    expect(main().queryByRole('button', { name: 'M' })).not.toBeInTheDocument();

    await user.click(main().getByRole('button', { name: 'Size guide' }));
    const guide = within(screen.getByRole('dialog', { name: 'Size guide' }));
    expect(guide.getByRole('table', { name: 'Children’s body measurements in centimetres' })).toBeInTheDocument();
    await user.click(guide.getByRole('button', { name: 'Inches' }));
    expect(guide.getByRole('row', { name: '6Y 6–7 45.5–48 24–25 21.5–22.5' })).toBeInTheDocument();
    await user.click(guide.getByRole('button', { name: 'Close' }));

    await user.click(main().getByRole('button', { name: '6Y' }));
    await user.click(main().getByRole('button', { name: 'Add to cart' }));
    expect(cart().getByText('Clay, size 6Y')).toBeInTheDocument();
  });

  it('quick adds a baby size and saves to the wishlist', async () => {
    const user = renderAt('/kids?for=baby');
    const card = within(screen.getByRole('heading', { name: 'Nino Ribbed Romper' }).closest('article')!);
    await user.click(card.getByRole('button', { name: 'Save Nino Ribbed Romper to wishlist' }));
    await user.click(card.getByRole('button', { name: 'Olive' }));
    await user.click(card.getByRole('button', { name: /quick add/i }));
    await user.click(card.getByRole('button', { name: '12M' }));
    expect(cart().getByText('Olive, size 12M')).toBeInTheDocument();
    await user.click(cart().getByRole('button', { name: 'Close' }));
    await user.click(screen.getByRole('link', { name: 'Wishlist, 1 piece' }));
    expect(names()).toEqual(['Nino Ribbed Romper']);
  });

  it('can be filtered from Shop all, and leaves Women and Men as they were', async () => {
    const user = renderAt('/shop');
    await user.click(within(screen.getByRole('group', { name: 'Shop for' })).getByRole('button', { name: 'Kids' }));
    expect(names()).toHaveLength(12);
    cleanup();
    renderAt('/women?for=kids');
    expect(names()).toHaveLength(15);
    expect(screen.queryByRole('group', { name: 'Shop for' })).not.toBeInTheDocument();
  });
});
