import type { TranslationBundle } from '../i18n/types';

interface GdprBannerProps {
  visible: boolean;
  t: TranslationBundle['gdpr'];
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenCookies: () => void;
}

export function GdprBanner({
  visible,
  t,
  onAcceptAll,
  onEssentialOnly,
  onOpenCookies,
}: GdprBannerProps) {
  if (!visible) return null;

  return (
    <aside
      aria-label="Consent notice"
      className="no-print fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-4 py-2.5 shadow-sm"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-700 leading-snug max-w-2xl">
          {t.message}{' '}
          <button
            type="button"
            onClick={onOpenCookies}
            className="font-semibold text-[#1E40AF] underline underline-offset-2 hover:text-indigo-900 cursor-pointer"
          >
            {t.learnMore}
          </button>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onEssentialOnly}
            className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
          >
            {t.essentialOnly}
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-indigo-900 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
          >
            {t.acceptAll}
          </button>
        </div>
      </div>
    </aside>
  );
}
