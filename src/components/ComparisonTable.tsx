import { useLang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';

interface Row {
  name: string;
  scores: number[];
  verdict: string;
}

interface ComparisonTableProps {
  axes: string[];
  rows: Row[];
  title?: string;
  rubric?: string;
}

function Dots({ n, ariaLabel }: { n: number; ariaLabel: string }) {
  return (
    <span className="inline-flex gap-[3px]" aria-label={ariaLabel}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${
            i < n ? 'bg-vibe-pink' : 'bg-muste/15'
          }`}
        />
      ))}
    </span>
  );
}

export default function ComparisonTable({ axes, rows, title, rubric }: ComparisonTableProps) {
  const lang = useLang();
  const t = getCopy(lang).comparison;
  return (
    <section className="rounded-2xl overflow-hidden bg-white border border-muste/10 shadow-sm">
      {(title || rubric) && (
        <div className="px-5 sm:px-7 py-5 border-b border-muste/8">
          {title && (
            <h3 className="font-heading text-2xl sm:text-3xl text-muste">{title}</h3>
          )}
          {rubric && (
            <p className="text-sivu text-sm mt-1 leading-relaxed">{rubric}</p>
          )}
        </div>
      )}

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-muste/8">
              <th className="text-left text-[11px] font-semibold text-sivu uppercase tracking-[0.16em] py-4 px-5 sm:px-7">
                {t.property}
              </th>
              {axes.map((axis) => (
                <th
                  key={axis}
                  className="text-left text-[11px] font-semibold text-sivu uppercase tracking-[0.16em] py-4 px-3"
                >
                  {axis}
                </th>
              ))}
              <th className="text-left text-[11px] font-semibold text-sivu uppercase tracking-[0.16em] py-4 px-5 sm:px-7">
                {t.verdict}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.name}
                className={`${i !== rows.length - 1 ? 'border-b border-muste/6' : ''} hover:bg-jaa/60 transition-colors`}
              >
                <td className="py-4 px-5 sm:px-7 font-heading text-lg text-muste whitespace-nowrap">
                  {row.name}
                </td>
                {row.scores.map((s, j) => (
                  <td key={j} className="py-4 px-3">
                    <Dots n={s} ariaLabel={t.nOutOf5(s)} />
                  </td>
                ))}
                <td className="py-4 px-5 sm:px-7 text-muste italic">{row.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden divide-y divide-muste/8">
        {rows.map((row) => (
          <div key={row.name} className="px-5 py-5">
            <p className="font-heading text-xl text-muste">{row.name}</p>
            <p className="text-muste text-sm italic mt-1 mb-3">{row.verdict}</p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
              {axes.map((axis, j) => (
                <div key={axis} className="flex items-center justify-between gap-2">
                  <dt className="text-[11px] font-semibold text-sivu uppercase tracking-[0.1em]">
                    {axis}
                  </dt>
                  <dd>
                    <Dots n={row.scores[j]} ariaLabel={t.nOutOf5(row.scores[j])} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
