import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { careLinks, navLinks, site } from '../config/site';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, plural } from '../lib/format';
import { Logo } from './Logo';
import { SearchPanel } from './SearchPanel';
import { Sheet } from './Sheet';

export function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <>
      <p className="on-dark bg-ink px-4 py-2.5 text-center text-sm text-ivory">
        <Link to="/care#shipping" className="underline-offset-4 hover:underline">
          Complimentary shipping on orders over {formatPrice(site.freeShippingFrom)}
        </Link>
      </p>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory">
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
          <div>
            <button type="button" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)} className="icon-btn -ml-3 lg:hidden">
              <Menu size={22} strokeWidth={1.4} />
            </button>
            <nav aria-label="Main" className="hidden gap-3 lg:flex xl:gap-5 min-[1400px]:gap-8">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="relative py-2 text-sm whitespace-nowrap xl:text-ui after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 after:ease-drape hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link to="/" aria-label={`${site.name}, home`}>
            <Logo className="text-[1.125rem] min-[360px]:text-[1.375rem] sm:text-[1.625rem] lg:text-[1.375rem] xl:text-[1.875rem]" />
          </Link>

          <div className="-mr-3 flex justify-end">
            <button type="button" aria-label="Search" onClick={() => setSearch(true)} className="icon-btn">
              <Search size={21} strokeWidth={1.4} />
            </button>
            <Link to="/wishlist" aria-label={`Wishlist, ${plural(wishlist.items.length, 'piece')}`} className="icon-btn max-sm:hidden">
              <Heart size={21} strokeWidth={1.4} />
              <Count value={wishlist.items.length} />
            </Link>
            <button type="button" aria-label={`Shopping cart, ${plural(cart.count, 'item')}`} onClick={cart.open} className="icon-btn">
              <ShoppingBag size={21} strokeWidth={1.4} />
              <Count value={cart.count} />
            </button>
          </div>
        </div>
      </header>

      <SearchPanel open={search} onClose={() => setSearch(false)} />

      <Sheet open={menu} onClose={() => setMenu(false)} label="Menu" side="left">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink/15 pr-3 pl-6">
          <Logo className="text-[1.375rem]" />
          <button type="button" aria-label="Close menu" onClick={() => setMenu(false)} className="icon-btn">
            <X size={22} strokeWidth={1.4} />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-10 overflow-y-auto px-6 py-6">
          <nav aria-label="Mobile">
            {navLinks.map((l) => (
              <MenuLink key={l.to} to={l.to} onClick={() => setMenu(false)} className="block py-2.5 font-serif text-[2rem] leading-tight">
                {l.label}
              </MenuLink>
            ))}
          </nav>
          <ul className="border-t border-ink/15 pt-4">
            <li>
              <MenuLink to="/wishlist" onClick={() => setMenu(false)}>
                Wishlist{wishlist.items.length > 0 && ` (${wishlist.items.length})`}
              </MenuLink>
            </li>
            {careLinks.map((l) => (
              <li key={l.to}>
                <MenuLink to={l.to} onClick={() => setMenu(false)}>
                  {l.label}
                </MenuLink>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>
    </>
  );
}

function MenuLink({ to, onClick, className = 'block py-2.5 text-ui', children }: { to: string; onClick: () => void; className?: string; children: ReactNode }) {
  return (
    <Link to={to} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

function Count({ value }: { value: number }) {
  if (!value) return null;
  return (
    <span key={value} aria-hidden="true" className="page-in absolute top-1 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-ink px-1 text-[0.6875rem] font-medium text-ivory tabular-nums">
      {value}
    </span>
  );
}
