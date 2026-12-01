import {
  BookOpen,
  Compass,
  Cookie,
  Fish,
  Moon,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
  Sprout,
  Trees,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/types';
import type { PlotVariant, StoryInput, StoryThemeId, StoryToneId } from '../types/story';

interface StoryBuilderFormProps {
  input: StoryInput;
  note: string;
  t: TranslationBundle;
  onChange: (next: StoryInput) => void;
  onNoteChange: (nextNote: string) => void;
  onReset: () => void;
}

const THEME_IDS: StoryThemeId[] = [
  'bedtime',
  'space',
  'forest',
  'detective',
  'kitchen',
  'ocean',
  'toybox',
  'garden',
];

const TONE_IDS: StoryToneId[] = ['bedtime', 'silly', 'brave'];
const VARIANTS: PlotVariant[] = [1, 2, 3];

function ThemeIcon({ id }: { id: StoryThemeId }) {
  switch (id) {
    case 'space':
      return <Rocket className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'forest':
      return <Trees className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'bedtime':
      return <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'detective':
      return <Search className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'kitchen':
      return <Cookie className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'ocean':
      return <Fish className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'toybox':
      return <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'garden':
      return <Sprout className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
}

export function StoryBuilderForm({
  input,
  note,
  t,
  onChange,
  onNoteChange,
  onReset,
}: StoryBuilderFormProps) {
  const updateField = <K extends keyof StoryInput>(key: K, value: StoryInput[K]) => {
    onChange({ ...input, [key]: value });
  };

  const cycleVariant = () => {
    const next: PlotVariant = input.plotVariant === 1 ? 2 : input.plotVariant === 2 ? 3 : 1;
    updateField('plotVariant', next);
  };

  return (
    <section
      id="builder"
      aria-labelledby="builder-heading"
      className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-6"
    >
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <BookOpen className="w-5 h-5 text-[#1E40AF] shrink-0" aria-hidden="true" />
          <h2 id="builder-heading" className="text-lg font-semibold text-slate-900 truncate">
            {t.builder.sectionTitle}
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap shrink-0 min-h-[40px] px-2 cursor-pointer"
        >
          {t.builder.resetBtn}
        </button>
      </div>

      {/* 8 Story Themes */}
      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-2.5">
          {t.builder.themeLabel}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {THEME_IDS.map((themeId) => {
            const active = input.theme === themeId;
            return (
              <button
                key={themeId}
                type="button"
                onClick={() => updateField('theme', themeId)}
                aria-pressed={active}
                className={`text-start px-3 py-2.5 rounded-lg border transition-colors min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-indigo-50 border-[#1E40AF] text-[#1E40AF]'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ThemeIcon id={themeId} />
                  <span className="truncate">{t.themes[themeId].title}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                  {t.themes[themeId].summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Moods / Tones */}
      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-2.5">
          {t.builder.toneLabel}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {TONE_IDS.map((toneId) => {
            const active = input.tone === toneId;
            return (
              <button
                key={toneId}
                type="button"
                onClick={() => updateField('tone', toneId)}
                aria-pressed={active}
                className={`text-start px-3 py-2.5 rounded-lg border transition-colors min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-emerald-50 border-[#059669] text-[#059669]'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="text-sm font-semibold truncate">{t.tones[toneId].title}</div>
                <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                  {t.tones[toneId].summary}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Plot Variant Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-800">{t.builder.variantLabel}:</span>
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-lg">
            {VARIANTS.map((v) => {
              const active = input.plotVariant === v;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => updateField('plotVariant', v)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E40AF] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.builder.variantOption} {v}
                </button>
              );
            })}
          </div>
        </div>
        <button
          type="button"
          onClick={cycleVariant}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1E40AF] bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.builder.regenerateBtn}</span>
        </button>
      </div>

      {/* Custom Cast Form Fields */}
      <div className="border-t border-slate-100 pt-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
            <span>{t.builder.castHeading}</span>
          </h3>
          <span className="text-xs text-slate-500">{t.builder.validationFallbackNote}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Field
            id="cc-child-name"
            label={t.builder.childName}
            value={input.childName}
            onChange={(val) => updateField('childName', val)}
          />
          <Field
            id="cc-friend-name"
            label={t.builder.friendName}
            value={input.friendName}
            onChange={(val) => updateField('friendName', val)}
          />
          <Field
            id="cc-plushie-name"
            label={t.builder.plushieName}
            value={input.plushieName}
            onChange={(val) => updateField('plushieName', val)}
          />
          <Field
            id="cc-plushie-type"
            label={t.builder.plushieType}
            value={input.plushieType}
            onChange={(val) => updateField('plushieType', val)}
          />
          <Field
            id="cc-pet-name"
            label={t.builder.petName}
            value={input.petName}
            onChange={(val) => updateField('petName', val)}
          />
          <Field
            id="cc-pet-type"
            label={t.builder.petType}
            value={input.petType}
            onChange={(val) => updateField('petType', val)}
          />
          <Field
            id="cc-favorite-place"
            label={t.builder.favoritePlace}
            value={input.favoritePlace}
            onChange={(val) => updateField('favoritePlace', val)}
          />
          <Field
            id="cc-magic-object"
            label={t.builder.magicObject}
            value={input.magicObject}
            onChange={(val) => updateField('magicObject', val)}
          />
        </div>

        <Field
          id="cc-silly-phrase"
          label={t.builder.sillyPhrase}
          value={input.sillyPhrase}
          onChange={(val) => updateField('sillyPhrase', val)}
        />

        <div>
          <label htmlFor="cc-family-note" className="block text-xs font-medium text-slate-700 mb-1">
            {t.builder.noteLabel}
          </label>
          <input
            id="cc-family-note"
            type="text"
            maxLength={220}
            value={note}
            placeholder={t.builder.notePlaceholder}
            onChange={(e) => onNoteChange(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] focus:bg-white min-h-[40px]"
          />
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        id={id}
        type="text"
        maxLength={70}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] focus:bg-white min-h-[40px]"
      />
    </div>
  );
}
