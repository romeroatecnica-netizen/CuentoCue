import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Music,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getLanguageMeta } from '../constants/seo';
import type { TranslationBundle } from '../i18n/types';
import type {
  GeneratedStory,
  LanguageCode,
  StoryInput,
  TwistChoice,
  VoiceSettings,
} from '../types/story';
import { AmbientLullabyEngine } from '../utils/ambientAudio';
import {
  buildChapterSegments,
  type EmotionCueKind,
  type ExpressiveSegment,
  isNaturalVoice,
  rankVoices,
  splitStorySentences,
} from '../utils/expressiveSpeech';

interface StoryReaderStageProps {
  story: GeneratedStory;
  input: StoryInput;
  note: string;
  lang: LanguageCode;
  t: TranslationBundle;
  voiceSettings: VoiceSettings;
  onVoiceSettingsChange: (next: VoiceSettings) => void;
  onSelectTwist: (choice: TwistChoice) => void;
}

type SpeechPlaybackState = 'idle' | 'playing' | 'paused';
const SLEEP_PRESETS = [0, 5, 10, 15, 20] as const;

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function StoryReaderStage({
  story,
  input,
  note,
  lang,
  t,
  voiceSettings,
  onVoiceSettingsChange,
  onSelectTwist,
}: StoryReaderStageProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const [playbackState, setPlaybackState] = useState<SpeechPlaybackState>('idle');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [activeSegmentId, setActiveSegmentId] = useState<string | null>(null);
  const [activeEmotionCue, setActiveEmotionCue] = useState<EmotionCueKind | null>(null);

  // Sleep timer in seconds
  const [sleepMinutes, setSleepMinutes] = useState<number>(0);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number>(0);
  const [sleepFinished, setSleepFinished] = useState<boolean>(false);

  // Quiz state
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);

  const sessionTokenRef = useRef<number>(0);
  const pauseTimerRef = useRef<number | null>(null);
  const ambientRef = useRef<AmbientLullabyEngine | null>(null);

  useEffect(() => {
    setSelectedQuizIdx(null);
  }, [story.id, lang]);

  // Discover Speech Synthesis voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechSupported(false);
      return;
    }
    setSpeechSupported(true);

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  // Rank voices prioritizing natural/neural voices matching the current language
  const sortedVoices = useMemo(() => rankVoices(voices, lang), [voices, lang]);

  const clearPendingPause = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    sessionTokenRef.current += 1;
    clearPendingPause();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlaybackState('idle');
    setActiveSegmentId(null);
    setActiveEmotionCue(null);
  }, [clearPendingPause]);

  const speakFromChapter = useCallback(
    (startIndex: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      const clamped = Math.max(0, Math.min(story.chapters.length - 1, startIndex));

      sessionTokenRef.current += 1;
      const myToken = sessionTokenRef.current;
      clearPendingPause();

      window.speechSynthesis.cancel();
      setSleepFinished(false);
      setActiveChapterIdx(clamped);
      setPlaybackState('playing');

      // Resolve selected voice or best ranked voice for the active language
      const langMeta = getLanguageMeta(lang);
      const selectedVoice = voiceSettings.voiceURI
        ? voices.find((v) => v.voiceURI === voiceSettings.voiceURI)
        : sortedVoices[0];

      // Build queue of expressive prosody segments across remaining chapters
      const queue: Array<{ chapterIdx: number; segment: ExpressiveSegment }> = [];
      for (let cIdx = clamped; cIdx < story.chapters.length; cIdx += 1) {
        const ch = story.chapters[cIdx];
        const segs = buildChapterSegments({
          chapterPrefix: t.reader.chapterPrefix,
          chapterIndex: ch.index,
          totalChapters: story.chapters.length,
          chapterTitle: ch.title,
          chapterText: ch.text,
          tone: input.tone,
          baseRate: voiceSettings.rate,
          basePitch: voiceSettings.pitch,
          expressiveMode: voiceSettings.expressiveMode,
        });
        segs.forEach((segment) => queue.push({ chapterIdx: cIdx, segment }));
      }

      const speakQueueAt = (qIdx: number) => {
        if (sessionTokenRef.current !== myToken) return;
        if (qIdx >= queue.length) {
          setPlaybackState('idle');
          setActiveSegmentId(null);
          setActiveEmotionCue(null);
          return;
        }

        const { chapterIdx, segment } = queue[qIdx];
        setActiveChapterIdx(chapterIdx);
        setActiveSegmentId(segment.id);
        setActiveEmotionCue(segment.kind);

        if (voiceSettings.storyChimes && ambientRef.current) {
          if (segment.chime === 'chapter') {
            ambientRef.current.playChapterChime(voiceSettings.ambientVolume);
          } else if (segment.chime === 'sparkle' && voiceSettings.expressiveMode) {
            ambientRef.current.playMagicSparkle(voiceSettings.ambientVolume);
          }
        }

        const utterance = new SpeechSynthesisUtterance(segment.text);
        utterance.lang = langMeta.bcp47;
        utterance.rate = segment.rate;
        utterance.pitch = segment.pitch;

        if (selectedVoice && (voiceSettings.voiceURI || selectedVoice.lang.toLowerCase().startsWith(lang))) {
          utterance.voice = selectedVoice;
          utterance.lang = selectedVoice.lang;
        }

        utterance.onend = () => {
          if (sessionTokenRef.current !== myToken) return;
          pauseTimerRef.current = window.setTimeout(() => {
            speakQueueAt(qIdx + 1);
          }, segment.pauseAfterMs);
        };

        utterance.onerror = () => {
          if (sessionTokenRef.current !== myToken) return;
          setPlaybackState('idle');
          setActiveSegmentId(null);
          setActiveEmotionCue(null);
        };

        window.speechSynthesis.speak(utterance);
      };

      speakQueueAt(0);
    },
    [
      story.chapters,
      clearPendingPause,
      lang,
      voiceSettings.voiceURI,
      voiceSettings.rate,
      voiceSettings.pitch,
      voiceSettings.expressiveMode,
      voiceSettings.storyChimes,
      voiceSettings.ambientVolume,
      voices,
      sortedVoices,
      t.reader.chapterPrefix,
      input.tone,
    ],
  );

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      sessionTokenRef.current += 1;
      clearPendingPause();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      ambientRef.current?.dispose();
      ambientRef.current = null;
    };
  }, [clearPendingPause]);

  // Manage ambient Web Audio lullaby engine
  useEffect(() => {
    if (!ambientRef.current) {
      ambientRef.current = new AmbientLullabyEngine();
    }
    if (voiceSettings.ambientEnabled) {
      ambientRef.current.start(voiceSettings.ambientVolume);
    } else {
      ambientRef.current.stop();
    }
  }, [voiceSettings.ambientEnabled, voiceSettings.ambientVolume]);

  // Manage Sleep Timer countdown
  useEffect(() => {
    if (sleepMinutes <= 0 || sleepRemainingSec <= 0) return;

    const interval = window.setInterval(() => {
      setSleepRemainingSec((prev) => {
        if (prev <= 1) {
          stopSpeech();
          onVoiceSettingsChange({ ...voiceSettings, ambientEnabled: false });
          setSleepMinutes(0);
          setSleepFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [sleepMinutes, sleepRemainingSec, stopSpeech, onVoiceSettingsChange, voiceSettings]);

  const handleTogglePlayPause = () => {
    if (!speechSupported) return;
    if (playbackState === 'playing') {
      clearPendingPause();
      window.speechSynthesis.pause();
      setPlaybackState('paused');
    } else if (playbackState === 'paused') {
      window.speechSynthesis.resume();
      setPlaybackState('playing');
    } else {
      speakFromChapter(activeChapterIdx);
    }
  };

  const handleSelectSleepPreset = (mins: number) => {
    setSleepFinished(false);
    setSleepMinutes(mins);
    setSleepRemainingSec(mins * 60);
  };

  const handleStepChapter = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(story.chapters.length - 1, activeChapterIdx + delta));
    setActiveChapterIdx(nextIdx);
    if (playbackState === 'playing') {
      speakFromChapter(nextIdx);
    }
  };

  return (
    <section
      id="storybook"
      aria-labelledby="story-title-heading"
      className="space-y-5"
    >
      {/* Pleasant Expressive Voice Narrator & Sleep Timer Control Bar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#1E40AF] shrink-0" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">{t.narrator.heading}</h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            {playbackState === 'playing' && activeEmotionCue && (
              <span className="text-[#1E40AF]">
                {t.narrator.emotionCueLabels[activeEmotionCue]} ·
              </span>
            )}
            <span
              className={
                playbackState === 'playing'
                  ? 'text-[#059669]'
                  : playbackState === 'paused'
                    ? 'text-[#D97706]'
                    : 'text-slate-500'
              }
            >
              {playbackState === 'playing'
                ? t.narrator.narratingStatus
                : playbackState === 'paused'
                  ? t.narrator.pausedStatus
                  : t.narrator.readyStatus}
            </span>
          </div>
        </div>

        {(!speechSupported || voices.length === 0) && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {t.narrator.noVoiceNotice}
          </p>
        )}

        {/* Playback Controls + Expressive Mode & Story Chimes */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!speechSupported}
              onClick={handleTogglePlayPause}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-[#1E40AF] hover:bg-indigo-900 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              {playbackState === 'playing' ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>{t.narrator.pauseBtn}</span>
                </>
              ) : playbackState === 'paused' ? (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{t.narrator.resumeBtn}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{t.narrator.playBtn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={playbackState === 'idle'}
              onClick={stopSpeech}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.narrator.stopBtn}</span>
            </button>

            <button
              type="button"
              disabled={activeChapterIdx === 0}
              onClick={() => handleStepChapter(-1)}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.narrator.prevChapterBtn}</span>
            </button>

            <button
              type="button"
              disabled={activeChapterIdx >= story.chapters.length - 1}
              onClick={() => handleStepChapter(1)}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              <span>{t.narrator.nextChapterBtn}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onVoiceSettingsChange({
                  ...voiceSettings,
                  expressiveMode: !voiceSettings.expressiveMode,
                })
              }
              aria-pressed={voiceSettings.expressiveMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                voiceSettings.expressiveMode
                  ? 'bg-indigo-50 border-[#1E40AF] text-[#1E40AF]'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.narrator.expressiveModeLabel}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onVoiceSettingsChange({
                  ...voiceSettings,
                  storyChimes: !voiceSettings.storyChimes,
                })
              }
              aria-pressed={voiceSettings.storyChimes}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                voiceSettings.storyChimes
                  ? 'bg-amber-50 border-[#D97706] text-[#D97706]'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.narrator.soundCuesLabel}</span>
            </button>
          </div>
        </div>

        {/* Voice, Rate & Pitch Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div>
            <label htmlFor="cc-voice-select" className="block text-xs font-medium text-slate-700 mb-1">
              {t.narrator.voiceLabel}
            </label>
            <select
              id="cc-voice-select"
              value={voiceSettings.voiceURI}
              onChange={(e) =>
                onVoiceSettingsChange({ ...voiceSettings, voiceURI: e.target.value })
              }
              className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] min-h-[40px]"
            >
              <option value="">{t.narrator.defaultVoiceOption}</option>
              {sortedVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {isNaturalVoice(v) ? `★ [${t.narrator.naturalVoiceLabel}] ` : ''}
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="cc-rate-slider">{t.narrator.rateLabel}</label>
              <span className="tabular-nums text-slate-900 font-semibold">
                {voiceSettings.rate.toFixed(2)}x
              </span>
            </div>
            <input
              id="cc-rate-slider"
              type="range"
              min={0.75}
              max={1.2}
              step={0.05}
              value={voiceSettings.rate}
              onChange={(e) =>
                onVoiceSettingsChange({ ...voiceSettings, rate: Number(e.target.value) })
              }
              className="w-full accent-[#1E40AF] h-2 bg-slate-200 rounded-lg cursor-pointer mt-2"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="cc-pitch-slider">{t.narrator.pitchLabel}</label>
              <span className="tabular-nums text-slate-900 font-semibold">
                {voiceSettings.pitch.toFixed(2)}
              </span>
            </div>
            <input
              id="cc-pitch-slider"
              type="range"
              min={0.85}
              max={1.25}
              step={0.05}
              value={voiceSettings.pitch}
              onChange={(e) =>
                onVoiceSettingsChange({ ...voiceSettings, pitch: Number(e.target.value) })
              }
              className="w-full accent-[#1E40AF] h-2 bg-slate-200 rounded-lg cursor-pointer mt-2"
            />
          </div>
        </div>

        {/* Ambient Lullaby & Sleep Timer Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onVoiceSettingsChange({
                  ...voiceSettings,
                  ambientEnabled: !voiceSettings.ambientEnabled,
                })
              }
              aria-pressed={voiceSettings.ambientEnabled}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                voiceSettings.ambientEnabled
                  ? 'bg-emerald-50 border-[#059669] text-[#059669]'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {voiceSettings.ambientEnabled ? (
                <Music className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {voiceSettings.ambientEnabled ? t.narrator.ambientOn : t.narrator.ambientOff}
              </span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="cc-ambient-vol" className="text-xs text-slate-600 whitespace-nowrap">
                {t.narrator.ambientVolumeLabel}
              </label>
              <input
                id="cc-ambient-vol"
                type="range"
                min={0.05}
                max={0.8}
                step={0.05}
                value={voiceSettings.ambientVolume}
                onChange={(e) =>
                  onVoiceSettingsChange({
                    ...voiceSettings,
                    ambientVolume: Number(e.target.value),
                  })
                }
                className="w-20 accent-[#059669] cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
              <span>{t.narrator.sleepTimerLabel}:</span>
            </span>
            <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
              {SLEEP_PRESETS.map((mins) => {
                const active = sleepMinutes === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => handleSelectSleepPreset(mins)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                      active
                        ? 'bg-white text-[#D97706] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mins === 0 ? t.narrator.sleepOff : `${mins} ${t.narrator.minutesShort}`}
                  </button>
                );
              })}
            </div>
            {sleepRemainingSec > 0 && (
              <span className="text-xs font-semibold text-[#D97706] tabular-nums whitespace-nowrap">
                {t.narrator.sleepRemaining}: {formatTimer(sleepRemainingSec)}
              </span>
            )}
          </div>
        </div>

        {sleepFinished && (
          <p className="text-xs font-medium text-[#059669] bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            {t.narrator.sleepFinishedNotice}
          </p>
        )}
      </div>

      {/* Main Printable Storybook Article */}
      <article className="print-book bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <header className="border-b border-slate-100 pb-5 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span>{t.themes[input.theme].title}</span>
            <span aria-hidden="true">·</span>
            <span>{t.tones[input.tone].title}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.reader.readingTimeLabel}: ~{story.readingMinutes} {t.narrator.minutesShort}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {story.wordCount} {t.reader.wordsLabel}
            </span>
          </div>

          <h2
            id="story-title-heading"
            className="font-story text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight [text-wrap:balance]"
          >
            {story.title}
          </h2>
          <p className="text-sm text-slate-600">{story.subtitle}</p>
          {note.trim() && (
            <p className="text-xs text-slate-500 pt-1">
              {t.builder.noteLabel}: {note}
            </p>
          )}
        </header>

        {/* Chapters with Sentence-Level Highlighting */}
        <div className="space-y-6">
          {story.chapters.map((chapter, idx) => {
            const isSpeakingThis = playbackState !== 'idle' && activeChapterIdx === idx;
            const chapterLabel = `${t.reader.chapterPrefix} ${chapter.index}`;
            const sentences = splitStorySentences(chapter.text);
            const titleId = `ch-${chapter.index}-title`;

            return (
              <div
                key={chapter.index}
                className={`print-chapter rounded-xl p-4 sm:p-5 transition-colors border ${
                  isSpeakingThis
                    ? 'bg-emerald-50/40 border-[#059669]'
                    : 'bg-slate-50/40 border-slate-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => speakFromChapter(idx)}
                    className="text-start group cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {chapterLabel}
                    </span>
                    <h3
                      className={`font-story text-lg font-semibold transition-colors ${
                        activeSegmentId === titleId
                          ? 'text-[#059669] underline decoration-2 underline-offset-4'
                          : 'text-slate-900 group-hover:text-[#1E40AF]'
                      }`}
                    >
                      {chapter.title}
                    </h3>
                  </button>
                  {isSpeakingThis && (
                    <span className="no-print text-xs font-semibold text-[#059669]">
                      {t.narrator.narratingStatus}
                    </span>
                  )}
                </div>

                <p className="font-story text-base sm:text-[17px] leading-[1.75] text-slate-800 max-w-[70ch]">
                  {sentences.map((sentence, sIdx) => {
                    const segId = `ch-${chapter.index}-s-${sIdx}`;
                    const isSentenceActive = activeSegmentId === segId;
                    return (
                      <span
                        key={segId}
                        className={
                          isSentenceActive
                            ? 'bg-emerald-100/80 text-slate-950 rounded px-1 -mx-0.5 transition-colors'
                            : 'transition-colors'
                        }
                      >
                        {sentence}{' '}
                      </span>
                    );
                  })}
                </p>

                {/* Interactive Twist Checkpoint inside Chapter 3 */}
                {chapter.isTwistCheckpoint && (
                  <div className="no-print mt-4 pt-4 border-t border-slate-200/80 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97706]">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.reader.twistHeading}</span>
                      </span>
                      <span className="text-xs text-slate-500">{t.reader.twistChooseHint}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-800">{story.twistPrompt}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(['A', 'B'] as TwistChoice[]).map((choice) => {
                        const chosen = input.twistChoice === choice;
                        const label = choice === 'A' ? story.twistOptionA : story.twistOptionB;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => onSelectTwist(choice)}
                            aria-pressed={chosen}
                            className={`text-start px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors min-h-[44px] cursor-pointer ${
                              chosen
                                ? 'bg-amber-50 border-[#D97706] text-slate-900 font-semibold'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="block text-[11px] text-slate-500 mb-0.5 tabular-nums">
                              {choice}
                              {chosen ? ` · ${t.reader.twistSelectedLabel}` : ''}
                            </span>
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* End-of-Story Comprehension / Silly Question */}
        <div className="no-print border-t border-slate-200 pt-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">{t.reader.quizHeading}</h3>
          <p className="text-sm text-slate-700">{story.quiz.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {story.quiz.options.map((opt, idx) => {
              const isSelected = selectedQuizIdx === idx;
              const isCorrect = idx === story.quiz.correctIndex;
              return (
                <button
                  key={`${idx}-${opt}`}
                  type="button"
                  onClick={() => setSelectedQuizIdx(idx)}
                  aria-pressed={isSelected}
                  className={`text-start px-3 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors min-h-[44px] cursor-pointer ${
                    isSelected
                      ? isCorrect
                        ? 'bg-emerald-50 border-[#059669] text-[#059669] font-semibold'
                        : 'bg-amber-50 border-[#D97706] text-amber-900 font-medium'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {selectedQuizIdx !== null && (
            <p
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                selectedQuizIdx === story.quiz.correctIndex ? 'text-[#059669]' : 'text-[#D97706]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {selectedQuizIdx === story.quiz.correctIndex
                  ? t.reader.quizCorrectFeedback
                  : t.reader.quizTryAgainFeedback}
              </span>
            </p>
          )}
        </div>

        {/* Printable Coloring & Drawing Box (visible in @media print) */}
        <div className="hidden print-only border-t border-slate-300 pt-6 mt-6 space-y-3">
          <h3 className="font-story text-lg font-semibold text-slate-900">
            {t.reader.printColoringTitle}
          </h3>
          <p className="text-xs text-slate-600">{t.reader.printColoringSubtitle}</p>
          <p className="text-xs text-slate-500">
            {t.reader.printCastSummary}: {input.childName} · {input.friendName} ·{' '}
            {input.plushieName} · {input.petName}
          </p>
          <div className="w-full h-[220px] border-2 border-dashed border-slate-400 rounded-xl" />
          <p className="text-[11px] text-slate-500 pt-2">{t.reader.printFooterCredit}</p>
        </div>
      </article>
    </section>
  );
}
