export type LanguageCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type StoryThemeId =
  | 'space'
  | 'forest'
  | 'bedtime'
  | 'detective'
  | 'kitchen'
  | 'ocean'
  | 'toybox'
  | 'garden';

export type StoryToneId = 'bedtime' | 'silly' | 'brave';

export type TwistChoice = 'A' | 'B';

export type PlotVariant = 1 | 2 | 3;

export type LegalPageId = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface StoryInput {
  theme: StoryThemeId;
  tone: StoryToneId;
  plotVariant: PlotVariant;
  twistChoice: TwistChoice;
  childName: string;
  friendName: string;
  plushieName: string;
  plushieType: string;
  petName: string;
  petType: string;
  favoritePlace: string;
  magicObject: string;
  sillyPhrase: string;
}

export interface StoryChapter {
  index: number;
  title: string;
  text: string;
  isTwistCheckpoint?: boolean;
}

export interface StoryQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  encouragement: string;
}

export interface GeneratedStory {
  id: string;
  title: string;
  subtitle: string;
  readingMinutes: number;
  wordCount: number;
  chapters: StoryChapter[];
  twistPrompt: string;
  twistOptionA: string;
  twistOptionB: string;
  quiz: StoryQuiz;
}

export interface SavedStoryRecord {
  id: string;
  createdAt: string;
  lang: LanguageCode;
  title: string;
  input: StoryInput;
  note?: string;
}

export interface VoiceSettings {
  voiceURI: string;
  rate: number;
  pitch: number;
  ambientEnabled: boolean;
  ambientVolume: number;
  expressiveMode: boolean;
  storyChimes: boolean;
}
