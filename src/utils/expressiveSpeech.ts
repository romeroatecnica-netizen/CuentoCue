import type { LanguageCode, StoryToneId } from '../types/story';

export type EmotionCueKind =
  | 'title'
  | 'dialogue'
  | 'exclamation'
  | 'question'
  | 'calm'
  | 'narrative';

export interface ExpressiveSegment {
  id: string;
  text: string;
  isTitle: boolean;
  kind: EmotionCueKind;
  rate: number;
  pitch: number;
  pauseAfterMs: number;
  chime?: 'chapter' | 'sparkle';
}

const NATURAL_VOICE_RE =
  /natural|online|neural|wavenet|studio|enhanced|premium|siri|google|ava|aria|jenny|elena|lucia|alvaro|elvira|dalia|denise|amelie|katja|raquel|nanami|xiaoxiao|yunxi|swara|svetlana/i;

const ROBOTIC_VOICE_RE = /espeak|festival|compact/i;

export function isNaturalVoice(voice: SpeechSynthesisVoice): boolean {
  if (ROBOTIC_VOICE_RE.test(voice.name)) return false;
  return NATURAL_VOICE_RE.test(voice.name) || voice.localService === false;
}

export function scoreVoice(voice: SpeechSynthesisVoice, lang: LanguageCode): number {
  const prefix = lang.toLowerCase();
  const vLang = voice.lang.toLowerCase();
  let score = 0;

  if (vLang === prefix || vLang.startsWith(`${prefix}-`) || vLang.startsWith(`${prefix}_`)) {
    score += 100;
  } else if (vLang.startsWith(prefix)) {
    score += 80;
  }

  if (NATURAL_VOICE_RE.test(voice.name)) {
    score += 40;
  }
  if (voice.localService === false) {
    score += 20;
  }
  if (ROBOTIC_VOICE_RE.test(voice.name)) {
    score -= 50;
  }
  if (voice.default) {
    score += 5;
  }

  return score;
}

export function rankVoices(
  voices: SpeechSynthesisVoice[],
  lang: LanguageCode,
): SpeechSynthesisVoice[] {
  return [...voices].sort((a, b) => {
    const diff = scoreVoice(b, lang) - scoreVoice(a, lang);
    if (diff !== 0) return diff;
    return a.name.localeCompare(b.name);
  });
}

export function splitStorySentences(text: string): string[] {
  const clean = text.trim();
  if (!clean) return [];

  const result: string[] = [];
  // Match sentence endings across Latin, CJK, Hindi (।), Arabic (؟) plus optional closing quotes
  const regex = /[^.!?。！？।؟]+(?:[.!?。！？।؟]+(?:["”»」』’)\]]*)?)?/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(clean)) !== null) {
    const piece = match[0].trim();
    if (piece.length > 0) {
      result.push(piece);
    }
  }

  return result.length > 0 ? result : [clean];
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Number(val.toFixed(2))));
}

export function buildChapterSegments(params: {
  chapterPrefix: string;
  chapterIndex: number;
  totalChapters: number;
  chapterTitle: string;
  chapterText: string;
  tone: StoryToneId;
  baseRate: number;
  basePitch: number;
  expressiveMode: boolean;
}): ExpressiveSegment[] {
  const {
    chapterPrefix,
    chapterIndex,
    totalChapters,
    chapterTitle,
    chapterText,
    tone,
    baseRate,
    basePitch,
    expressiveMode,
  } = params;

  const titleText = `${chapterPrefix} ${chapterIndex}: ${chapterTitle}`;
  const sentences = splitStorySentences(chapterText);

  if (!expressiveMode) {
    return [
      {
        id: `ch-${chapterIndex}-title`,
        text: titleText,
        isTitle: true,
        kind: 'title',
        rate: clamp(baseRate, 0.65, 1.35),
        pitch: clamp(basePitch, 0.75, 1.4),
        pauseAfterMs: 280,
        chime: 'chapter',
      },
      ...sentences.map((s, idx) => ({
        id: `ch-${chapterIndex}-s-${idx}`,
        text: s,
        isTitle: false,
        kind: 'narrative' as EmotionCueKind,
        rate: clamp(baseRate, 0.65, 1.35),
        pitch: clamp(basePitch, 0.75, 1.4),
        pauseAfterMs: 180,
      })),
    ];
  }

  const segments: ExpressiveSegment[] = [
    {
      id: `ch-${chapterIndex}-title`,
      text: titleText,
      isTitle: true,
      kind: 'title',
      rate: clamp(baseRate * 0.94, 0.65, 1.35),
      pitch: clamp(basePitch * 1.03, 0.75, 1.4),
      pauseAfterMs: 380,
      chime: 'chapter',
    },
  ];

  sentences.forEach((sentence, idx) => {
    const isLastSentenceInStory =
      chapterIndex === totalChapters && idx === sentences.length - 1;
    const isFinalChapter = chapterIndex === totalChapters;
    const hasDialogue = /["«„「『“”]/.test(sentence);
    const hasExclamation = /[!！]["”»」』’)\]]*$/.test(sentence);
    const hasQuestion = /[?？؟]["”»」』’)\]]*$/.test(sentence);

    let kind: EmotionCueKind = 'narrative';
    let rateMul = 1.0;
    let pitchMul = 1.0;
    let pauseAfterMs = 240;
    let chime: 'chapter' | 'sparkle' | undefined;

    if (tone === 'bedtime' && (isLastSentenceInStory || (isFinalChapter && idx >= sentences.length - 2))) {
      kind = 'calm';
      rateMul = 0.87;
      pitchMul = 0.94;
      pauseAfterMs = 430;
    } else if (hasDialogue) {
      kind = 'dialogue';
      rateMul = tone === 'bedtime' ? 0.95 : 1.03;
      pitchMul = tone === 'bedtime' ? 1.04 : 1.09;
      pauseAfterMs = 290;
      chime = 'sparkle';
    } else if (hasExclamation) {
      kind = 'exclamation';
      rateMul = tone === 'bedtime' ? 0.98 : 1.06;
      pitchMul = tone === 'bedtime' ? 1.04 : 1.09;
      pauseAfterMs = 300;
    } else if (hasQuestion) {
      kind = 'question';
      rateMul = 0.97;
      pitchMul = 1.07;
      pauseAfterMs = 330;
    } else if (tone === 'bedtime') {
      kind = idx === sentences.length - 1 ? 'calm' : 'narrative';
      rateMul = idx === sentences.length - 1 ? 0.89 : 0.93;
      pitchMul = idx === sentences.length - 1 ? 0.96 : 0.98;
      pauseAfterMs = 320;
    } else if (tone === 'silly') {
      kind = 'narrative';
      // Subtle bouncy variation across alternating sentences
      rateMul = idx % 2 === 0 ? 1.04 : 0.99;
      pitchMul = idx % 2 === 0 ? 1.05 : 1.01;
      pauseAfterMs = 210;
    } else {
      kind = 'narrative';
      rateMul = idx === 0 ? 0.98 : 1.02;
      pitchMul = idx === 0 ? 1.02 : 1.0;
      pauseAfterMs = 230;
    }

    segments.push({
      id: `ch-${chapterIndex}-s-${idx}`,
      text: sentence,
      isTitle: false,
      kind,
      rate: clamp(baseRate * rateMul, 0.65, 1.35),
      pitch: clamp(basePitch * pitchMul, 0.75, 1.4),
      pauseAfterMs,
      chime,
    });
  });

  return segments;
}
