import { ArrowRight } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { careLinks, navLinks, site } from '../config/site';
import { isEmail } from '../lib/format';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-ivory">
      <Newsletter />
      <div className="wrap grid gap-x-8 gap-y-12 border-t border-ivory/15 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:pt-20">
        <div>
          <Logo className="text-[1.875rem]" />
          <p className="mt-5 max-w-xs text-ui text-beige">Contemporary clothing for women, men and kids, designed to be worn for years.</p>
        </div>
        <Column title="Shop">
          {navLinks.map((l) => (
            <FooterLink key={l.to} to={l.to}>
              {l.label}
            </FooterLink>
          ))}
        </Column>
        <Column title="Customer care">
          {careLinks.map((l) => (
            <FooterLink key={l.to} to={l.to}>
              {l.label}
            </FooterLink>
          ))}
        </Column>
        <Column title="Contact">
          <li>
            <a href={`mailto:${site.email}`} className="inline-block py-1.5 underline-offset-4 hover:underline">
              {site.email}
            </a>
          </li>
          <li>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="inline-block py-1.5 underline-offset-4 hover:underline">
              {site.phone}
            </a>
          </li>
          <li className="py-1.5 text-beige">{site.hours}</li>
          <li className="flex flex-wrap gap-x-5 pt-3">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-block py-1.5 underline decoration-ivory/40 underline-offset-4 hover:decoration-ivory">
                {s.label}
              </a>
            ))}
          </li>
        </Column>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-ivory/15 py-6 text-sm text-beige">
        <p>© {new Date().getFullYear()} {site.name}. A fictional brand, created as a portfolio demo.</p>
        <p>Website by EB Web Studio</p>
      </div>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[1.375rem] leading-tight">{title}</h2>
      <ul className="mt-3 text-ui">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className="inline-block py-1.5 underline-offset-4 hover:underline">
        {children}
      </Link>
    </li>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Demo only: connect a mailing list service here.
    setState(isEmail(email) ? 'done' : 'error');
  };

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="wrap grid grid-cols-1 items-end gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <h2 id="newsletter-title" className="text-title">
          Letters from the studio
        </h2>
        <p className="mt-5 max-w-md text-beige">New collections, early access and the occasional thought on getting dressed. Once a month, never more.</p>
      </div>
      {state === 'done' ? (
        <p role="status" className="page-in font-serif text-statement">
          Thank you. The next letter is yours.
        </p>
      ) : (
        <form noValidate onSubmit={submit}>
          <label htmlFor="newsletter-email" className="text-ui">
            Email address
          </label>
          <div className="mt-1 flex items-center border-b border-ivory/50 transition-colors focus-within:border-ivory">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setState('idle');
              }}
              aria-invalid={state === 'error'}
              aria-describedby="newsletter-note"
              className="min-w-0 flex-1 bg-transparent py-3 font-serif text-panel placeholder:text-beige/70 focus:outline-none"
            />
            <button type="submit" className="group flex min-h-12 items-center gap-2 pl-4 text-ui font-medium">
              Subscribe
              <ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" className="max-sm:hidden transition-transform duration-500 ease-drape group-hover:translate-x-1" />
            </button>
          </div>
          <p id="newsletter-note" role={state === 'error' ? 'alert' : undefined} className={`mt-3 text-sm ${state === 'error' ? 'text-ivory' : 'text-beige'}`}>
            {state === 'error' ? 'Please enter a full email address, such as you@example.com.' : 'Unsubscribe whenever you like, with one click.'}
          </p>
        </form>
      )}
    </section>
  );
}
