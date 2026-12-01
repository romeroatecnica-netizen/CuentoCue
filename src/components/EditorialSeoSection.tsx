import { ChevronDown, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { TranslationBundle } from '../i18n/types';

interface EditorialSeoSectionProps {
  t: TranslationBundle;
}

export function EditorialSeoSection({ t }: EditorialSeoSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="no-print space-y-8">
      {/* Useful Editorial Guide (300-600 words visible from initial DOM) */}
      <section
        id="guide"
        aria-labelledby="editorial-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-2 max-w-[75ch]">
          <h2 id="editorial-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
            {t.editorial.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{t.editorial.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-6">
          {t.editorial.sections.map((sec, idx) => (
            <div key={idx} className="space-y-1.5">
              <h3 className="text-base font-semibold text-slate-900">{sec.heading}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        {/* How-To Quick Steps */}
        <div className="border-t border-slate-100 pt-6 space-y-3">
          <h3 className="text-base font-semibold text-slate-900">{t.editorial.howToHeading}</h3>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.editorial.howToSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-700"
              >
                <span className="font-semibold text-[#1E40AF] tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Interactive Collapsible FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
      >
        <h2 id="faq-heading" className="text-xl font-bold text-slate-900">
          {t.editorial.faqHeading}
        </h2>
        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {t.editorial.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="py-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-start py-2 text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pt-1 pb-2 text-sm text-slate-600 leading-relaxed max-w-[75ch]">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contextual Affiliate Block */}
      <section
        aria-labelledby="affiliate-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
      >
        <div className="space-y-1">
          <h2 id="affiliate-heading" className="text-lg font-bold text-slate-900">
            {t.affiliate.heading}
          </h2>
          <p className="text-xs text-slate-500">{t.affiliate.disclosure}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.affiliate.items.map((item, idx) => {
            const href = `https://www.amazon.es/s?k=${encodeURIComponent(item.searchQuery)}&tag=bastelar-21`;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2 text-xs font-semibold text-[#1E40AF] bg-white border border-slate-200 rounded-md hover:bg-indigo-50 transition-colors min-h-[38px]"
                >
                  <span>{item.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
