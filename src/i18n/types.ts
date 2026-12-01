import type { LegalPageId, StoryThemeId, StoryToneId } from '../types/story';

export interface EditorialSectionItem {
  heading: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AffiliateItem {
  title: string;
  description: string;
  searchQuery: string;
  ctaLabel: string;
}

export interface LegalPageContent {
  title: string;
  updatedLabel: string;
  paragraphs: string[];
}

export interface TranslationBundle {
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  nav: {
    builder: string;
    storybook: string;
    guide: string;
    faq: string;
    languageLabel: string;
  };
  hero: {
    h1: string;
    subtitle: string;
    transparencyNotice: string;
    presetsLabel: string;
    presetBedtimeBunny: string;
    presetSpaceExplorer: string;
    presetSillyPicnic: string;
  };
  builder: {
    sectionTitle: string;
    themeLabel: string;
    toneLabel: string;
    variantLabel: string;
    variantOption: string;
    regenerateBtn: string;
    castHeading: string;
    childName: string;
    friendName: string;
    plushieName: string;
    plushieType: string;
    petName: string;
    petType: string;
    favoritePlace: string;
    magicObject: string;
    sillyPhrase: string;
    saveFavoriteBtn: string;
    savedCountLabel: string;
    printBtn: string;
    copyLinkBtn: string;
    copiedLinkBtn: string;
    whatsappBtn: string;
    exportJsonBtn: string;
    importJsonBtn: string;
    importSuccess: string;
    importError: string;
    noteLabel: string;
    notePlaceholder: string;
    resetBtn: string;
    validationFallbackNote: string;
  };
  themes: Record<StoryThemeId, { title: string; summary: string }>;
  tones: Record<StoryToneId, { title: string; summary: string }>;
  narrator: {
    heading: string;
    voiceLabel: string;
    defaultVoiceOption: string;
    noVoiceNotice: string;
    rateLabel: string;
    pitchLabel: string;
    playBtn: string;
    pauseBtn: string;
    resumeBtn: string;
    stopBtn: string;
    prevChapterBtn: string;
    nextChapterBtn: string;
    ambientLabel: string;
    ambientOn: string;
    ambientOff: string;
    ambientVolumeLabel: string;
    sleepTimerLabel: string;
    sleepOff: string;
    minutesShort: string;
    sleepRemaining: string;
    sleepFinishedNotice: string;
    narratingStatus: string;
    readyStatus: string;
    pausedStatus: string;
    expressiveModeLabel: string;
    soundCuesLabel: string;
    naturalVoiceLabel: string;
    emotionCueLabels: {
      title: string;
      dialogue: string;
      exclamation: string;
      question: string;
      calm: string;
      narrative: string;
    };
  };
  reader: {
    chapterPrefix: string;
    readingTimeLabel: string;
    wordsLabel: string;
    twistHeading: string;
    twistChooseHint: string;
    twistSelectedLabel: string;
    quizHeading: string;
    quizCorrectFeedback: string;
    quizTryAgainFeedback: string;
    printColoringTitle: string;
    printColoringSubtitle: string;
    printCastSummary: string;
    printFooterCredit: string;
  };
  library: {
    heading: string;
    emptyState: string;
    loadBtn: string;
    deleteBtn: string;
    savedBadge: string;
  };
  diagram: {
    heading: string;
    caption: string;
    stage1Title: string;
    stage1Line1: string;
    stage1Line2: string;
    stage2Title: string;
    stage2Line1: string;
    stage2Line2: string;
    stage3Title: string;
    stage3Line1: string;
    stage3Line2: string;
  };
  editorial: {
    heading: string;
    intro: string;
    sections: EditorialSectionItem[];
    howToHeading: string;
    howToSteps: string[];
    faqHeading: string;
    faqs: FaqItem[];
  };
  affiliate: {
    heading: string;
    disclosure: string;
    items: AffiliateItem[];
  };
  footer: {
    tagline: string;
    copyright: string;
    legalLinks: Record<LegalPageId, string>;
    cookieSettingsBtn: string;
  };
  legalPages: Record<LegalPageId, LegalPageContent>;
  gdpr: {
    message: string;
    acceptAll: string;
    essentialOnly: string;
    learnMore: string;
  };
  common: {
    close: string;
  };
}
