import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COMPARISON_ROWS, STUDIO_FAQS } from '../data/studioData';

export function ComparisonAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="guide"
      aria-labelledby="guide-heading"
      className="bg-[#f2f3f0] text-[#111317] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: Plain-English PPF vs. Ceramic vs. Correction Table */}
        <div className="max-w-2xl">
          <h2 id="guide-heading" className="type-heading text-[#111317]">
            PPF, ceramic coating, or paint correction.
          </h2>
          <p className="mt-4 max-w-[58ch] type-body text-[#4e5461]">
            Each discipline solves a different problem. Most clients combine paint protection film
            where gravel strikes with ceramic coating across the entire vehicle for easy washing.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto border-y border-[#111317]/15">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#111317]/15 type-sm font-semibold text-[#4e5461]">
                <th className="py-4 pr-6">Service</th>
                <th className="py-4 px-4">What it does</th>
                <th className="py-4 px-4">Stops rock chips</th>
                <th className="py-4 px-4">Removes swirls</th>
                <th className="py-4 pl-4">Typical longevity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111317]/12 type-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.option}>
                  <td className="py-5 pr-6 font-semibold text-[#111317]">{row.option}</td>
                  <td className="py-5 px-4 text-[#2d313a]">{row.primaryRole}</td>
                  <td
                    className={`py-5 px-4 font-semibold ${
                      row.stopsRockChips === 'Yes' ? 'text-[#c81e2b]' : 'text-[#4e5461]'
                    }`}
                  >
                    {row.stopsRockChips}
                  </td>
                  <td className="py-5 px-4 text-[#2d313a]">{row.removesSwirls}</td>
                  <td className="py-5 pl-4 tabular text-[#111317]">{row.durability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Part 2: Practical Buyer FAQs */}
        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-heading text-[#111317]">Common questions before booking.</h2>
            <p className="mt-4 type-body text-[#4e5461]">
              Straight answers on film warranties, new-car prep, turnaround time, and safe washing
              after pickup.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#111317]/15 divide-y divide-[#111317]/12">
            {STUDIO_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
                  >
                    <span className="type-subhead text-[#111317]">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4e5461] t-transform ${
                        isOpen ? 'rotate-180 text-[#c81e2b]' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 max-w-[64ch] type-body text-[#4e5461]">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
