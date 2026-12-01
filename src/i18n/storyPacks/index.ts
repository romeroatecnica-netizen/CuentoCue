import type { LanguageCode } from '../../types/story';
import { storyPackAr, storyPackHi, storyPackRu } from './pack_ar_hi_ru';
import { storyPackEn, storyPackEs } from './pack_en_es';
import { storyPackDe, storyPackFr, storyPackPt } from './pack_fr_de_pt';
import { storyPackJa, storyPackZh } from './pack_zh_ja';
import type { StoryLocalePack } from './types';

export const STORY_PACKS: Record<LanguageCode, StoryLocalePack> = {
  en: storyPackEn,
  es: storyPackEs,
  fr: storyPackFr,
  de: storyPackDe,
  pt: storyPackPt,
  ar: storyPackAr,
  hi: storyPackHi,
  ru: storyPackRu,
  zh: storyPackZh,
  ja: storyPackJa,
};
