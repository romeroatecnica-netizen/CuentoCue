import type { PlotVariant, StoryInput, StoryThemeId, StoryToneId } from '../../types/story';

export interface ThemeNarrativeBits {
  setting: string;
  companion: string;
  obstacle: string;
  wonder: string;
  twistOptionA: string;
  twistOptionB: string;
  twistResultA: string;
  twistResultB: string;
}

export interface ToneNarrativeBits {
  openingMood: string;
  actionStyle: string;
  endingNote: string;
}

export interface VariantNarrativeBits {
  titlePattern: string;
  subtitlePattern: string;
  chapterTitles: [string, string, string, string, string];
  ch1: string;
  ch2: string;
  ch3: string;
  ch4: string;
  ch5: string;
}

export interface StoryLocalePack {
  defaults: Omit<StoryInput, 'theme' | 'tone' | 'plotVariant' | 'twistChoice'>;
  presets: {
    bedtimeBunny: StoryInput;
    spaceExplorer: StoryInput;
    sillyPicnic: StoryInput;
  };
  themes: Record<StoryThemeId, ThemeNarrativeBits>;
  tones: Record<StoryToneId, ToneNarrativeBits>;
  variants: Record<PlotVariant, VariantNarrativeBits>;
  twistPrompt: string;
  quiz: {
    question: string;
    optionMagic: string;
    optionDistractor1: string;
    optionDistractor2: string;
  };
}
