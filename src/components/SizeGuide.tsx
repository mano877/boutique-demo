import { useState } from 'react';
import { sizeRuns, type SizeRun } from '../data/types';
import { Sheet } from './Sheet';
import { SheetHeader } from './ui';

/** Body measurements in centimetres, in size order. */
const chart: Record<SizeRun, [label: string, values: string[]][]> = {
  women: [
    ['US size', ['0–2', '4–6', '8–10', '12–14', '16']],
    ['Bust', ['80–84', '85–89', '90–95', '96–102', '103–109']],
    ['Waist', ['62–66', '67–71', '72–77', '78–84', '85–91']],
    ['Hips', ['88–92', '93–97', '98–103', '104–110', '111–117']],
  ],
  men: [
    ['US size', ['34', '36', '38–40', '42', '44–46']],
    ['Chest', ['84–88', '89–94', '95–101', '102–108', '109–116']],
    ['Waist', ['70–74', '75–80', '81–87', '88–94', '95–102']],
    ['Hips', ['86–90', '91–95', '96–101', '102–107', '108–114']],
  ],
  kids: [
    ['Age', ['2–3', '4–5', '6–7', '8–9', '10–11']],
    ['Height', ['92–98', '104–110', '116–122', '128–134', '140–146']],
    ['Chest', ['53–55', '57–59', '61–64', '66–69', '72–75']],
    ['Waist', ['51–52', '53–54', '55–57', '58–60', '61–63']],
  ],
  baby: [
    ['Months', ['0–3', '3–6', '6–12', '12–18', '18–24']],
    ['Height', ['56–62', '63–68', '69–76', '77–83', '84–91']],
    ['Chest', ['39–42', '43–45', '46–48', '49–50', '51–52']],
    ['Waist', ['38–41', '42–44', '45–47', '48–49', '50–51']],
  ],
};

const captions: Record<SizeRun, string> = { women: 'Women’s', men: 'Men’s', kids: 'Children’s', baby: 'Baby' };
/** Columns that are not lengths, so they stay the same in inches. */
const unitless = ['US size', 'Age', 'Months'];

const isYoung = (run: SizeRun) => run === 'kids' || run === 'baby';

/** Whole inches for adults. Children's ranges are narrow, so they use half inches. */
const toInches = (range: string, run: SizeRun) => {
  const steps = isYoung(run) ? 2 : 1;
  const values = range.split('–').map((n) => Math.round((Number(n) / 2.54) * steps) / steps);
  return [...new Set(values)].join('–');
};

export function SizeTable({ run }: { run: SizeRun }) {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  return (
    <div>
      <div role="group" aria-label="Units" className="-ml-3 flex">
        {(['cm', 'in'] as const).map((u) => (
          <button
            key={u}
            type="button"
            aria-pressed={unit === u}
            onClick={() => setUnit(u)}
            className="min-h-11 px-3 text-ui text-umber decoration-1 underline-offset-8 hover:text-ink aria-pressed:text-ink aria-pressed:underline"
          >
            {u === 'cm' ? 'Centimetres' : 'Inches'}
          </button>
        ))}
      </div>
      {/* Sizes run down the side so the table fits the narrowest phone without scrolling. */}
      <table className="mt-2 w-full text-left text-sm tabular-nums sm:text-ui">
        <caption className="sr-only">
          {captions[run]} body measurements in {unit === 'cm' ? 'centimetres' : 'inches'}
        </caption>
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className="py-3 pr-2 font-medium">
              Size
            </th>
            {chart[run].map(([label]) => (
              <th key={label} scope="col" className="py-3 pr-2 font-medium last:pr-0">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sizeRuns[run].map((s, i) => (
            <tr key={s} className="border-b border-ink/15">
              <th scope="row" className="py-3 pr-2 font-medium">
                {s}
              </th>
              {chart[run].map(([label, values]) => (
                <td key={label} className="py-3 pr-2 whitespace-nowrap last:pr-0">
                  {unit === 'in' && !unitless.includes(label) ? toInches(values[i], run) : values[i]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SizeGuide({ open, onClose, run }: { open: boolean; onClose: () => void; run: SizeRun }) {
  const young = isYoung(run);
  return (
    <Sheet open={open} onClose={onClose} label="Size guide">
      <SheetHeader title="Size guide" onClose={onClose} />
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <p className="mb-4 text-umber">These are body measurements, not garment measurements. {young ? 'Go by height rather than age. Between two sizes? Take the larger. It will fit sooner than you think.' : 'Between two sizes? Take the smaller for a closer fit and the larger to layer.'}</p>
        <SizeTable run={run} />
        <h3 className="mt-10 text-panel">How to measure</h3>
        <dl className="mt-4 space-y-4 text-ui">
          {howToMeasure(run).map(([term, text]) => (
            <div key={term}>
              <dt className="font-medium">{term}</dt>
              <dd className="text-umber">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Sheet>
  );
}

const howToMeasure = (run: SizeRun) => [
  ...(run === 'kids' ? [['Height', 'Against a wall, without shoes, from the top of the head to the floor.']] : run === 'baby' ? [['Height', 'Lying flat, from the top of the head to the heel.']] : []),
  [run === 'women' ? 'Bust' : 'Chest', 'Around the fullest part, with the tape level across your back.'],
  ['Waist', 'Around the narrowest part, with one finger between the tape and your body.'],
  ...(run === 'women' || run === 'men' ? [['Hips', 'Around the widest point, standing with your feet together.']] : []),
];
