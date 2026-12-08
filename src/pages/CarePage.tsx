import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SizeTable } from '../components/SizeGuide';
import { careLinks, site } from '../config/site';
import type { SizeRun } from '../data/types';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatPrice } from '../lib/format';

export function CarePage() {
  usePageTitle('Customer care');
  const [run, setRun] = useState<SizeRun>('women');

  return (
    <div className="wrap pt-12 pb-24 lg:pt-20 lg:pb-36">
      <h1 className="text-title">Customer care</h1>
      <div className="mt-10 grid gap-x-12 gap-y-12 lg:mt-16 lg:grid-cols-12">
        <nav aria-label="On this page" className="lg:col-span-4">
          <ul className="flex flex-wrap gap-x-6 lg:sticky lg:top-28 lg:block">
            {careLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-block py-2 underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-8 xl:col-span-7">
          <Section id="shipping" title="Shipping">
            <dl className="divide-y divide-ink/15 border-y border-ink/15 text-ink">
              <Row term="Standard, 3 to 5 working days">
                {formatPrice(site.shippingFee)}, or complimentary over {formatPrice(site.freeShippingFrom)}
              </Row>
              <Row term="Express, 1 to 2 working days">{formatPrice(24)}</Row>
              <Row term="International, 5 to 10 working days">From {formatPrice(30)}</Row>
            </dl>
            <p>Orders placed before noon on a working day leave the studio the same afternoon. You will receive a tracking link by email as soon as yours does.</p>
          </Section>

          <Section id="returns" title="Returns and exchanges">
            <p>Take {site.returnDays} days to decide. Try things on at home, with your own shoes and your own light. If a piece is not right, send it back unworn with its tags and we will refund it in full. Returns and size exchanges are free.</p>
            <p>Refunds reach your original payment method within five working days of the parcel arriving back with us.</p>
          </Section>

          <Section id="sizing" title="Size guide">
            <div role="group" aria-label="Size guide for" className="grid max-w-md grid-cols-4 text-ink">
              {(['women', 'men', 'kids', 'baby'] as const).map((d) => (
                <button key={d} type="button" aria-pressed={run === d} onClick={() => setRun(d)} className="min-h-12 border border-ink/25 text-ui font-medium capitalize not-first:border-l-0 aria-pressed:bg-ink aria-pressed:text-ivory">
                  {d}
                </button>
              ))}
            </div>
            <div className="text-ink">
              <SizeTable run={run} />
            </div>
          </Section>

          <Section id="garment-care" title="Garment care">
            <p>Most clothes are washed too often and too warm. Air your wool overnight instead of cleaning it. Wash knitwear by hand, dry it flat and fold it. Steam rather than iron whenever you can.</p>
            <p>Every product page lists care instructions for that piece.</p>
          </Section>

          <Section id="contact" title="Contact us">
            <p>Questions about fit, an order or a missing button are all welcome. We answer within one working day.</p>
            <dl className="divide-y divide-ink/15 border-y border-ink/15 text-ink">
              <Row term="Email">
                <a href={`mailto:${site.email}`} className="tap underline underline-offset-4">
                  {site.email}
                </a>
              </Row>
              <Row term="Phone">
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="tap underline underline-offset-4">
                  {site.phone}
                </a>
              </Row>
              <Row term="Hours">{site.hours}</Row>
              <Row term="Studio">{site.address.join(', ')}</Row>
            </dl>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mb-16 last:mb-0 lg:mb-24">
      <h2 id={`${id}-title`} className="text-panel">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-umber">{children}</div>
    </section>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-2">
      <dt className="text-umber">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
