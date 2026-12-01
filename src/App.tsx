import { Globe, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { CuentoCueSvg } from './components/CuentoCueSvg';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { GdprBanner } from './components/GdprBanner';
import { LegalModal } from './components/LegalModal';
import { SavedLibraryBar } from './components/SavedLibraryBar';
import { StoryBuilderForm } from './components/StoryBuilderForm';
import { StoryReaderStage } from './components/StoryReaderStage';
import {
  CANONICAL_ORIGIN,
  getCanonicalUrl,
  getLanguageMeta,
  SUPPORTED_LANGUAGES,
} from './constants/seo';
import { detectInitialLanguage, LANG_STORAGE_KEY, TRANSLATIONS } from './i18n';
import type {
  LanguageCode,
  LegalPageId,
  SavedStoryRecord,
  StoryInput,
  TwistChoice,
  VoiceSettings,
} from './types/story';
import {
  buildExportJson,
  decodeStoryHash,
  encodeStoryHash,
  generateStory,
  getDefaultStoryInput,
  getPresetStoryInput,
  normalizeStoryInput,
  parseImportedJson,
} from './utils/storyEngine';

const FAVORITES_KEY = 'cuentocue_favorites_v1';
const ACTIVE_INPUT_KEY = 'cuentocue_active_input_v1';
const NOTE_KEY = 'cuentocue_family_note_v1';
const VOICE_KEY = 'cuentocue_voice_settings_v1';
const GDPR_KEY = 'cuentocue_gdpr_consent_v1';

const DEFAULT_VOICE_SETTINGS: VoiceSettings = {
  voiceURI: '',
  rate: 0.9,
  pitch: 1.05,
  ambientEnabled: false,
  ambientVolume: 0.25,
  expressiveMode: true,
  storyChimes: true,
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function App() {
  const initialHashPayload = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return decodeStoryHash(window.location.hash);
  }, []);

  const [lang, setLang] = useState<LanguageCode>(() =>
    detectInitialLanguage(initialHashPayload?.lang ?? null),
  );

  const [input, setInput] = useState<StoryInput>(() => {
    if (initialHashPayload) {
      return initialHashPayload.input;
    }
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(ACTIVE_INPUT_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<StoryInput>;
          return normalizeStoryInput(parsed, detectInitialLanguage(null));
        }
      } catch {
        // Ignore corrupt local storage
      }
    }
    return getDefaultStoryInput(detectInitialLanguage(null));
  });

  const [note, setNote] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    try {
      return window.localStorage.getItem(NOTE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  const [favorites, setFavorites] = useState<SavedStoryRecord[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as SavedStoryRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>(() => {
    if (typeof window === 'undefined') return DEFAULT_VOICE_SETTINGS;
    try {
      const raw = window.localStorage.getItem(VOICE_KEY);
      if (!raw) return DEFAULT_VOICE_SETTINGS;
      return { ...DEFAULT_VOICE_SETTINGS, ...(JSON.parse(raw) as Partial<VoiceSettings>) };
    } catch {
      return DEFAULT_VOICE_SETTINGS;
    }
  });

  const [gdprVisible, setGdprVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.localStorage.getItem(GDPR_KEY);
    } catch {
      return true;
    }
  });

  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageId | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [importNotice, setImportNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const t = TRANSLATIONS[lang];

  const story = useMemo(
    () => generateStory(input, lang, t.reader.quizCorrectFeedback),
    [input, lang, t.reader.quizCorrectFeedback],
  );

  // Persist state in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_INPUT_KEY, JSON.stringify(input));
    } catch {
      // ignore
    }
  }, [input]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTE_KEY, note);
    } catch {
      // ignore
    }
  }, [note]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(VOICE_KEY, JSON.stringify(voiceSettings));
    } catch {
      // ignore
    }
  }, [voiceSettings]);

  // Listen for hash changes if user pastes a #c= link manually
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeStoryHash(window.location.hash);
      if (decoded) {
        setLang(decoded.lang);
        setInput(decoded.input);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync HTML lang, dir="rtl" for Arabic, canonical, hreflang, og:url, and dynamic JSON-LD
  useEffect(() => {
    const meta = getLanguageMeta(lang);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;

    const canonicalUrl = getCanonicalUrl(lang);
    document.title = t.seo.title;
    upsertMeta('name', 'description', t.seo.description);
    upsertMeta('name', 'keywords', t.seo.keywords);
    upsertMeta('property', 'og:title', t.seo.title);
    upsertMeta('property', 'og:description', t.seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', t.seo.title);
    upsertMeta('name', 'twitter:description', t.seo.description);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', `${CANONICAL_ORIGIN}/`, 'x-default');
    SUPPORTED_LANGUAGES.forEach((l) => {
      upsertLink('alternate', getCanonicalUrl(l.code), l.code);
    });

    const ldPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'CuentoCue',
          url: canonicalUrl,
          inLanguage: meta.code,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          description: t.seo.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'CreativeWork',
          name: story.title,
          url: canonicalUrl,
          inLanguage: meta.code,
          audience: {
            '@type': 'PeopleAudience',
            suggestedMinAge: 2,
            suggestedMaxAge: 10,
          },
          description: t.seo.description,
        },
        {
          '@type': 'HowTo',
          name: t.editorial.howToHeading,
          inLanguage: meta.code,
          step: t.editorial.howToSteps.map((stepText, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            text: stepText,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: meta.code,
          mainEntity: t.editorial.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    let ldScript = document.getElementById('cuentocue-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'cuentocue-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(ldPayload);
  }, [lang, t, story.title]);

  const handleLanguageChange = (nextLang: LanguageCode) => {
    // If user still had previous language's default names, refresh defaults neatly; otherwise keep custom names!
    const prevDefaults = getDefaultStoryInput(lang);
    const nextDefaults = getDefaultStoryInput(nextLang);
    setInput((curr) => ({
      ...curr,
      childName: curr.childName === prevDefaults.childName ? nextDefaults.childName : curr.childName,
      friendName:
        curr.friendName === prevDefaults.friendName ? nextDefaults.friendName : curr.friendName,
      plushieName:
        curr.plushieName === prevDefaults.plushieName ? nextDefaults.plushieName : curr.plushieName,
      plushieType:
        curr.plushieType === prevDefaults.plushieType ? nextDefaults.plushieType : curr.plushieType,
      petName: curr.petName === prevDefaults.petName ? nextDefaults.petName : curr.petName,
      petType: curr.petType === prevDefaults.petType ? nextDefaults.petType : curr.petType,
      favoritePlace:
        curr.favoritePlace === prevDefaults.favoritePlace
          ? nextDefaults.favoritePlace
          : curr.favoritePlace,
      magicObject:
        curr.magicObject === prevDefaults.magicObject ? nextDefaults.magicObject : curr.magicObject,
      sillyPhrase:
        curr.sillyPhrase === prevDefaults.sillyPhrase ? nextDefaults.sillyPhrase : curr.sillyPhrase,
    }));
    setLang(nextLang);
  };

  const handlePreset = (presetKey: 'bedtimeBunny' | 'spaceExplorer' | 'sillyPicnic') => {
    setInput(getPresetStoryInput(presetKey, lang));
  };

  const handleResetDefaults = () => {
    setInput(getDefaultStoryInput(lang));
    setNote('');
  };

  const handleSelectTwist = (choice: TwistChoice) => {
    setInput((curr) => ({ ...curr, twistChoice: choice }));
  };

  const shareUrl = useMemo(() => {
    const hash = encodeStoryHash(input, lang);
    return `${getCanonicalUrl(lang)}${hash}`;
  }, [input, lang]);

  const whatsappUrl = useMemo(() => {
    const text = `${story.title} — ${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [story.title, shareUrl]);

  const handleCopyLink = async () => {
    const hash = encodeStoryHash(input, lang);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', hash);
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleSaveFavorite = () => {
    const record: SavedStoryRecord = {
      id: `story-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lang,
      title: story.title,
      input: { ...input },
      note: note.trim() || undefined,
    };
    setFavorites((prev) => [record, ...prev].slice(0, 50));
  };

  const handleLoadFavorite = (record: SavedStoryRecord) => {
    setLang(record.lang);
    setInput(record.input);
    setNote(record.note ?? '');
  };

  const handleDeleteFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExportJson = () => {
    const json = buildExportJson(favorites, input, note, voiceSettings);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuentocue-stories-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseImportedJson(text, lang);
      if (!parsed) {
        setImportNotice({ type: 'error', text: t.builder.importError });
        return;
      }
      setFavorites(parsed.favorites);
      if (parsed.activeInput) setInput(parsed.activeInput);
      if (typeof parsed.note === 'string') setNote(parsed.note);
      if (parsed.voiceSettings) {
        setVoiceSettings((prev) => ({ ...prev, ...parsed.voiceSettings }));
      }
      setImportNotice({ type: 'success', text: t.builder.importSuccess });
      window.setTimeout(() => setImportNotice(null), 4000);
    } catch {
      setImportNotice({ type: 'error', text: t.builder.importError });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConsent = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(GDPR_KEY, choice);
    } catch {
      // ignore
    }
    setGdprVisible(false);
  };

  const legalPageIds: LegalPageId[] = ['about', 'privacy', 'cookies', 'legal', 'contact'];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="no-print bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href={lang === 'en' ? '/' : `/?lang=${lang}`}
            className="text-xl font-bold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            CuentoCue
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#builder"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.builder}
            </a>
            <a
              href="#storybook"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.storybook}
            </a>
            <a
              href="#guide"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.guide}
            </a>
            <a
              href="#faq"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.faq}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Control (Instant 10-Language Switcher) */}
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="cc-lang-select" className="sr-only">
              {t.nav.languageLabel}
            </label>
            <Globe className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <select
              id="cc-lang-select"
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
              className="px-2.5 py-1.5 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] min-h-[38px] cursor-pointer whitespace-nowrap shrink-0"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Hero & Presets Toolbar */}
        <section className="no-print bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
          <div className="max-w-4xl space-y-2.5">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              {t.hero.h1}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
              <span>{t.hero.presetsLabel}</span>
            </span>
            <button
              type="button"
              onClick={() => handlePreset('bedtimeBunny')}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-indigo-50 text-[#1E40AF] hover:bg-indigo-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              {t.hero.presetBedtimeBunny}
            </button>
            <button
              type="button"
              onClick={() => handlePreset('spaceExplorer')}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-50 text-[#059669] hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              {t.hero.presetSpaceExplorer}
            </button>
            <button
              type="button"
              onClick={() => handlePreset('sillyPicnic')}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-50 text-[#D97706] hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              {t.hero.presetSillyPicnic}
            </button>
          </div>

          <p className="text-xs text-slate-500 border-t border-slate-100 pt-3 leading-relaxed">
            {t.hero.transparencyNotice}
          </p>
        </section>

        {/* Two-Zone Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <StoryBuilderForm
              input={input}
              note={note}
              t={t}
              onChange={setInput}
              onNoteChange={setNote}
              onReset={handleResetDefaults}
            />
          </div>

          <div className="lg:col-span-7">
            <StoryReaderStage
              story={story}
              input={input}
              note={note}
              lang={lang}
              t={t}
              voiceSettings={voiceSettings}
              onVoiceSettingsChange={setVoiceSettings}
              onSelectTwist={handleSelectTwist}
            />
          </div>
        </div>

        {/* Save, Print, WhatsApp, Share Link, JSON Export/Import & Local Favorites */}
        <SavedLibraryBar
          t={t}
          favorites={favorites}
          copiedLink={copiedLink}
          importNotice={importNotice}
          whatsappUrl={whatsappUrl}
          onSaveFavorite={handleSaveFavorite}
          onPrint={handlePrint}
          onCopyLink={handleCopyLink}
          onExportJson={handleExportJson}
          onImportFile={handleImportFile}
          onLoadFavorite={handleLoadFavorite}
          onDeleteFavorite={handleDeleteFavorite}
        />

        {/* Static Architecture SVG Diagram */}
        <CuentoCueSvg t={t.diagram} />

        {/* Reserved CLS-Safe AdSense Slot 1 */}
        <AdSlot slotId="1001001001" />

        {/* Editorial SEO Guide, FAQ & Contextual Affiliate Section */}
        <EditorialSeoSection t={t} />

        {/* Reserved CLS-Safe AdSense Slot 2 */}
        <AdSlot slotId="1001001002" />
      </main>

      {/* Clean Footer with Legal & Trust Pages */}
      <footer className="no-print bg-white border-t border-slate-200 mt-10 pb-14 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">{t.footer.tagline}</p>
            <p className="text-xs text-slate-500">{t.footer.copyright}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            {legalPageIds.map((pid) => (
              <button
                key={pid}
                type="button"
                onClick={() => setActiveLegalPage(pid)}
                className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer min-h-[36px]"
              >
                {t.footer.legalLinks[pid]}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setGdprVisible(true)}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer min-h-[36px]"
            >
              {t.footer.cookieSettingsBtn}
            </button>
          </div>
        </div>
      </footer>

      <LegalModal
        activePage={activeLegalPage}
        t={t}
        onSelectPage={setActiveLegalPage}
        onClose={() => setActiveLegalPage(null)}
      />

      <GdprBanner
        visible={gdprVisible}
        t={t.gdpr}
        onAcceptAll={() => handleConsent('all')}
        onEssentialOnly={() => handleConsent('essential')}
        onOpenCookies={() => setActiveLegalPage('cookies')}
      />
    </div>
  );
}
