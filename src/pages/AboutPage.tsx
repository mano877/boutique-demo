import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { EDITORIAL, Photo } from '../components/ui';
import { usePageTitle } from '../hooks/usePageTitle';

const steps = [
  ['Draw', 'Each piece begins as a problem: a coat that pulls at the shoulder, a trouser that only works with heels. We draw until the answer looks obvious.'],
  ['Fit', 'We fit on people of different heights and shapes, then live in the samples for a month. Most designs change. Some never come back.'],
  ['Make', 'We work in small runs with workshops we know by name, in cloth chosen for how it will look after three winters.'],
  ['Keep', 'Care instructions you can actually follow, spare buttons in every pocket, and advice on mending whenever you need it.'],
];

export function AboutPage() {
  usePageTitle('About');
  return (
    <>
      <div className="wrap pt-12 lg:pt-24">
        <h1 className="max-w-[15ch] text-[clamp(2.75rem,7.6vw,8.5rem)] leading-[0.95]">Clothes for the life you already have.</h1>
      </div>

      <div className="wrap mt-12 grid gap-x-12 gap-y-10 lg:mt-20 lg:grid-cols-12">
        <div className="-mx-5 aspect-square sm:mx-0 sm:aspect-5/4 lg:col-span-8">
          <Photo name="boutique" alt="Cream and rust garments on white rails beside a rubber plant" widths={EDITORIAL} priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-bottom" />
        </div>
        <div className="flex flex-col justify-end gap-5 lg:col-span-4">
          <p className="font-serif text-statement">MAISONÉ is a small label with a simple idea. Own fewer things, and like all of them.</p>
          <p className="text-umber">We design for women and men who know roughly who they are and would rather not explain it through a logo, and for children, who have never needed one. The clothes are quiet. The people in them do not have to be.</p>
        </div>
      </div>

      <section aria-labelledby="how-title" className="wrap section">
        <h2 id="how-title" className="text-title">
          How a piece gets made
        </h2>
        <ol className="mt-10 border-t border-ink/20 lg:mt-14">
          {steps.map(([title, text]) => (
            <Reveal as="li" key={title} className="grid gap-x-12 gap-y-2 border-b border-ink/20 py-8 lg:grid-cols-12 lg:py-10">
              <h3 className="text-panel lg:col-span-5">{title}</h3>
              <p className="max-w-xl text-umber lg:col-span-7 lg:text-lg">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="material-title" className="bg-bone">
        <div className="wrap section grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="aspect-4/5">
              <Photo name="light" alt="Woman in a white cotton shirt resting in strong window light" widths={EDITORIAL} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <h2 id="material-title" className="text-title">
              The cloth comes first
            </h2>
            <div className="mt-7 max-w-lg space-y-5 text-umber lg:text-lg">
              <p>Wool that recovers overnight. Linen that softens instead of thinning. Cotton with enough weight to hold a crease. We choose the fabric, then ask what it wants to be.</p>
              <p>Where we use something synthetic, it is recycled, and it is there for a reason: a little stretch at the waist, or a shell that keeps the rain out.</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/women" className="btn btn-ink">
                Shop women
              </Link>
              <Link to="/men" className="btn btn-line">
                Shop men
              </Link>
              <Link to="/kids" className="btn btn-line">
                Shop kids
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
