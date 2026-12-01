import { isSupportedLanguage } from '../constants/seo';
import { STORY_PACKS } from '../i18n/storyPacks';
import type {
  GeneratedStory,
  LanguageCode,
  PlotVariant,
  SavedStoryRecord,
  StoryInput,
  StoryThemeId,
  StoryToneId,
  TwistChoice,
  VoiceSettings,
} from '../types/story';

const VALID_THEMES: StoryThemeId[] = [
  'space',
  'forest',
  'bedtime',
  'detective',
  'kitchen',
  'ocean',
  'toybox',
  'garden',
];

const VALID_TONES: StoryToneId[] = ['bedtime', 'silly', 'brave'];

export function getDefaultStoryInput(lang: LanguageCode): StoryInput {
  const pack = STORY_PACKS[lang] ?? STORY_PACKS.en;
  return {
    theme: 'bedtime',
    tone: 'bedtime',
    plotVariant: 1,
    twistChoice: 'A',
    ...pack.defaults,
  };
}

export function getPresetStoryInput(
  preset: 'bedtimeBunny' | 'spaceExplorer' | 'sillyPicnic',
  lang: LanguageCode,
): StoryInput {
  const pack = STORY_PACKS[lang] ?? STORY_PACKS.en;
  return { ...pack.presets[preset] };
}

function fillTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, key: string) => vars[key] ?? '');
}

function cleanField(value: string, fallback: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function normalizeStoryInput(input: Partial<StoryInput>, lang: LanguageCode): StoryInput {
  const defaults = getDefaultStoryInput(lang);
  const theme = VALID_THEMES.includes(input.theme as StoryThemeId)
    ? (input.theme as StoryThemeId)
    : defaults.theme;
  const tone = VALID_TONES.includes(input.tone as StoryToneId)
    ? (input.tone as StoryToneId)
    : defaults.tone;
  const plotVariant: PlotVariant =
    input.plotVariant === 1 || input.plotVariant === 2 || input.plotVariant === 3
      ? input.plotVariant
      : 1;
  const twistChoice: TwistChoice = input.twistChoice === 'B' ? 'B' : 'A';

  return {
    theme,
    tone,
    plotVariant,
    twistChoice,
    childName: typeof input.childName === 'string' ? input.childName.slice(0, 60) : defaults.childName,
    friendName: typeof input.friendName === 'string' ? input.friendName.slice(0, 60) : defaults.friendName,
    plushieName: typeof input.plushieName === 'string' ? input.plushieName.slice(0, 60) : defaults.plushieName,
    plushieType: typeof input.plushieType === 'string' ? input.plushieType.slice(0, 60) : defaults.plushieType,
    petName: typeof input.petName === 'string' ? input.petName.slice(0, 60) : defaults.petName,
    petType: typeof input.petType === 'string' ? input.petType.slice(0, 60) : defaults.petType,
    favoritePlace: typeof input.favoritePlace === 'string' ? input.favoritePlace.slice(0, 80) : defaults.favoritePlace,
    magicObject: typeof input.magicObject === 'string' ? input.magicObject.slice(0, 80) : defaults.magicObject,
    sillyPhrase: typeof input.sillyPhrase === 'string' ? input.sillyPhrase.slice(0, 80) : defaults.sillyPhrase,
  };
}

export function generateStory(
  rawInput: StoryInput,
  lang: LanguageCode,
  encouragement: string,
): GeneratedStory {
  const pack = STORY_PACKS[lang] ?? STORY_PACKS.en;
  const d = pack.defaults;

  const child = cleanField(rawInput.childName, d.childName);
  const friend = cleanField(rawInput.friendName, d.friendName);
  const plushie = cleanField(rawInput.plushieName, d.plushieName);
  const plushieType = cleanField(rawInput.plushieType, d.plushieType);
  const pet = cleanField(rawInput.petName, d.petName);
  const petType = cleanField(rawInput.petType, d.petType);
  const place = cleanField(rawInput.favoritePlace, d.favoritePlace);
  const magicObject = cleanField(rawInput.magicObject, d.magicObject);
  const sillyPhrase = cleanField(rawInput.sillyPhrase, d.sillyPhrase);

  const themeBits = pack.themes[rawInput.theme];
  const toneBits = pack.tones[rawInput.tone];
  const variantBits = pack.variants[rawInput.plotVariant];
  const twistOutcome = rawInput.twistChoice === 'B' ? themeBits.twistResultB : themeBits.twistResultA;

  const vars: Record<string, string> = {
    child,
    friend,
    plushie,
    plushieType,
    pet,
    petType,
    place,
    magicObject,
    sillyPhrase,
    setting: themeBits.setting,
    companion: themeBits.companion,
    obstacle: themeBits.obstacle,
    wonder: themeBits.wonder,
    openingMood: toneBits.openingMood,
    actionStyle: toneBits.actionStyle,
    endingNote: toneBits.endingNote,
    twistOutcome,
  };

  const chapterTexts = [
    fillTemplate(variantBits.ch1, vars),
    fillTemplate(variantBits.ch2, vars),
    fillTemplate(variantBits.ch3, vars),
    fillTemplate(variantBits.ch4, vars),
    fillTemplate(variantBits.ch5, vars),
  ];

  const chapters = chapterTexts.map((text, idx) => ({
    index: idx + 1,
    title: fillTemplate(variantBits.chapterTitles[idx], vars),
    text,
    isTwistCheckpoint: idx === 2,
  }));

  // Count words for space-delimited scripts, or CJK/Japanese characters divided cleanly
  const combined = chapterTexts.join(' ');
  const isCjk = lang === 'zh' || lang === 'ja';
  const wordCount = isCjk
    ? combined.replace(/\s+/g, '').length
    : combined.trim().split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = isCjk ? 240 : rawInput.tone === 'bedtime' ? 105 : 130;
  const readingMinutes = Math.max(2, Math.round(wordCount / wordsPerMinute));

  // Deterministic quiz option rotation based on plotVariant so correct answer isn't always first
  const optMagic = fillTemplate(pack.quiz.optionMagic, vars);
  const optD1 = pack.quiz.optionDistractor1;
  const optD2 = pack.quiz.optionDistractor2;
  let options: string[];
  let correctIndex: number;

  if (rawInput.plotVariant === 1) {
    options = [optMagic, optD1, optD2];
    correctIndex = 0;
  } else if (rawInput.plotVariant === 2) {
    options = [optD1, optMagic, optD2];
    correctIndex = 1;
  } else {
    options = [optD1, optD2, optMagic];
    correctIndex = 2;
  }

  return {
    id: `${rawInput.theme}-${rawInput.tone}-${rawInput.plotVariant}-${rawInput.twistChoice}`,
    title: fillTemplate(variantBits.titlePattern, vars),
    subtitle: fillTemplate(variantBits.subtitlePattern, vars),
    readingMinutes,
    wordCount,
    chapters,
    twistPrompt: fillTemplate(pack.twistPrompt, vars),
    twistOptionA: themeBits.twistOptionA,
    twistOptionB: themeBits.twistOptionB,
    quiz: {
      question: fillTemplate(pack.quiz.question, vars),
      options,
      correctIndex,
      encouragement,
    },
  };
}

interface EncodedSharePayload {
  v: 1;
  l: LanguageCode;
  i: StoryInput;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let idx = 0; idx < bytes.length; idx += 1) {
    binary += String.fromCharCode(bytes[idx]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let idx = 0; idx < binary.length; idx += 1) {
    bytes[idx] = binary.charCodeAt(idx);
  }
  return bytes;
}

export function encodeStoryHash(input: StoryInput, lang: LanguageCode): string {
  const payload: EncodedSharePayload = {
    v: 1,
    l: lang,
    i: input,
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  return `#c=${toBase64Url(bytes)}`;
}

export function decodeStoryHash(
  hash: string,
): { lang: LanguageCode; input: StoryInput } | null {
  if (!hash || !hash.startsWith('#c=')) return null;
  const raw = hash.slice(3).trim();
  if (!raw || raw.length > 4096) return null;

  try {
    const bytes = fromBase64Url(raw);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<EncodedSharePayload>;
    if (parsed.v !== 1 || !parsed.i || typeof parsed.i !== 'object') {
      return null;
    }
    const lang: LanguageCode = isSupportedLanguage(parsed.l) ? parsed.l : 'en';
    return {
      lang,
      input: normalizeStoryInput(parsed.i, lang),
    };
  } catch {
    return null;
  }
}

export interface BackupPayload {
  app: 'CuentoCue';
  version: 1;
  exportedAt: string;
  favorites: SavedStoryRecord[];
  activeInput: StoryInput;
  note: string;
  voiceSettings: VoiceSettings;
}

export function buildExportJson(
  favorites: SavedStoryRecord[],
  activeInput: StoryInput,
  note: string,
  voiceSettings: VoiceSettings,
): string {
  const payload: BackupPayload = {
    app: 'CuentoCue',
    version: 1,
    exportedAt: new Date().toISOString(),
    favorites,
    activeInput,
    note,
    voiceSettings,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseImportedJson(
  rawText: string,
  fallbackLang: LanguageCode,
): {
  favorites: SavedStoryRecord[];
  activeInput?: StoryInput;
  note?: string;
  voiceSettings?: Partial<VoiceSettings>;
} | null {
  try {
    const parsed = JSON.parse(rawText) as Partial<BackupPayload>;
    if (!parsed || parsed.app !== 'CuentoCue' || !Array.isArray(parsed.favorites)) {
      return null;
    }

    const favorites: SavedStoryRecord[] = parsed.favorites
      .filter((item): item is SavedStoryRecord => Boolean(item && typeof item === 'object' && item.input))
      .slice(0, 100)
      .map((item) => {
        const recordLang: LanguageCode = isSupportedLanguage(item.lang) ? item.lang : fallbackLang;
        return {
          id: typeof item.id === 'string' ? item.id : `fav-${Date.now()}`,
          createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
          lang: recordLang,
          title: typeof item.title === 'string' ? item.title.slice(0, 120) : 'Saved Story',
          input: normalizeStoryInput(item.input, recordLang),
          note: typeof item.note === 'string' ? item.note.slice(0, 300) : undefined,
        };
      });

    return {
      favorites,
      activeInput: parsed.activeInput ? normalizeStoryInput(parsed.activeInput, fallbackLang) : undefined,
      note: typeof parsed.note === 'string' ? parsed.note.slice(0, 300) : undefined,
      voiceSettings: parsed.voiceSettings && typeof parsed.voiceSettings === 'object' ? parsed.voiceSettings : undefined,
    };
  } catch {
    return null;
  }
}
