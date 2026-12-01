import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  MessageCircle,
  Printer,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRef } from 'react';
import type { ChangeEvent } from 'react';
import type { TranslationBundle } from '../i18n/types';
import type { SavedStoryRecord } from '../types/story';

interface SavedLibraryBarProps {
  t: TranslationBundle;
  favorites: SavedStoryRecord[];
  copiedLink: boolean;
  importNotice: { type: 'success' | 'error'; text: string } | null;
  whatsappUrl: string;
  onSaveFavorite: () => void;
  onPrint: () => void;
  onCopyLink: () => void;
  onExportJson: () => void;
  onImportFile: (file: File) => void;
  onLoadFavorite: (record: SavedStoryRecord) => void;
  onDeleteFavorite: (id: string) => void;
}

export function SavedLibraryBar({
  t,
  favorites,
  copiedLink,
  importNotice,
  whatsappUrl,
  onSaveFavorite,
  onPrint,
  onCopyLink,
  onExportJson,
  onImportFile,
  onLoadFavorite,
  onDeleteFavorite,
}: SavedLibraryBarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportFile(file);
    }
    e.target.value = '';
  };

  return (
    <section
      aria-labelledby="library-heading"
      className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-5"
    >
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSaveFavorite}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-[#059669] hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
            <span>{t.builder.saveFavoriteBtn}</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 text-slate-800 bg-slate-50 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
            <span>{t.builder.printBtn}</span>
          </button>

          <button
            type="button"
            onClick={onCopyLink}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 text-slate-800 bg-slate-50 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            {copiedLink ? (
              <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
            )}
            <span>{copiedLink ? t.builder.copiedLinkBtn : t.builder.copyLinkBtn}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-[#D97706] hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.builder.whatsappBtn}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.builder.exportJsonBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.builder.importJsonBtn}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {importNotice && (
        <p
          role="status"
          className={`text-xs font-medium px-3 py-2 rounded-lg border ${
            importNotice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {importNotice.text}
        </p>
      )}

      {/* Saved Favorites List */}
      <div className="border-t border-slate-100 pt-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="library-heading" className="text-sm font-semibold text-slate-900">
            {t.library.heading}
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {t.builder.savedCountLabel}: {favorites.length}
          </span>
        </div>

        {favorites.length === 0 ? (
          <p className="text-sm text-slate-500">{t.library.emptyState}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {favorites.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{rec.title}</p>
                  <p className="text-xs text-slate-500 truncate tabular-nums">
                    {rec.input.childName} · {t.themes[rec.input.theme].title}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadFavorite(rec)}
                    className="px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] bg-white border border-slate-200 rounded-md hover:bg-indigo-50 transition-colors whitespace-nowrap min-h-[36px] cursor-pointer"
                  >
                    {t.library.loadBtn}
                  </button>
                  <button
                    type="button"
                    aria-label={`${t.library.deleteBtn}: ${rec.title}`}
                    onClick={() => onDeleteFavorite(rec.id)}
                    className="p-2 text-slate-500 hover:text-red-700 rounded-md hover:bg-white transition-colors min-h-[36px] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
