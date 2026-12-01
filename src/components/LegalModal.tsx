import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { TranslationBundle } from '../i18n/types';
import type { LegalPageId } from '../types/story';

interface LegalModalProps {
  activePage: LegalPageId | null;
  t: TranslationBundle;
  onSelectPage: (page: LegalPageId) => void;
  onClose: () => void;
}

const LEGAL_PAGE_IDS: LegalPageId[] = ['about', 'privacy', 'cookies', 'legal', 'contact'];

export function LegalModal({ activePage, t, onSelectPage, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activePage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePage, onClose]);

  if (!activePage) return null;
  const content = t.legalPages[activePage];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl p-6 space-y-5 max-h-[88vh] overflow-y-auto shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
          <div>
            <h2 id="legal-modal-title" className="text-lg font-bold text-slate-900">
              {content.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{content.updatedLabel}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Page switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
          {LEGAL_PAGE_IDS.map((pid) => {
            const active = pid === activePage;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onSelectPage(pid)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.footer.legalLinks[pid]}
              </button>
            );
          })}
        </div>

        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-indigo-900 rounded-lg transition-colors min-h-[40px] cursor-pointer"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
}
