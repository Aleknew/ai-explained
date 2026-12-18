"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

const STORY_DATA: Record<string, { word: string; prob: number }[]> = {
  "Жила-была одна маленькая": [
    { word: "девочка", prob: 0.28 },
    { word: "принцесса", prob: 0.24 },
    { word: "собачка", prob: 0.12 },
    { word: "кошка", prob: 0.09 },
    { word: "лисичка", prob: 0.06 },
  ],
  "Жила-была одна маленькая девочка": [
    { word: "по имени", prob: 0.35 },
    { word: "которая", prob: 0.28 },
    { word: "с", prob: 0.1 },
    { word: "и", prob: 0.08 },
    { word: "в", prob: 0.05 },
  ],
  "Жила-была одна маленькая девочка по имени": [
    { word: "Лиза", prob: 0.18 },
    { word: "Аня", prob: 0.12 },
    { word: "Маша", prob: 0.1 },
    { word: "Соня", prob: 0.09 },
    { word: "Катя", prob: 0.08 },
  ],
  "Жила-была одна маленькая девочка по имени Лиза": [
    { word: "которая", prob: 0.32 },
    { word: ".", prob: 0.2 },
    { word: "и", prob: 0.12 },
    { word: "она", prob: 0.08 },
    { word: ",", prob: 0.07 },
  ],
  "Жила-была одна маленькая девочка по имени Лиза которая": [
    { word: "любила", prob: 0.25 },
    { word: "жила", prob: 0.18 },
    { word: "мечтала", prob: 0.12 },
    { word: "хотела", prob: 0.1 },
    { word: "умела", prob: 0.08 },
  ],
  "Жила-была одна маленькая девочка по имени Лиза которая любила": [
    { word: "играть", prob: 0.4 },
    { word: "читать", prob: 0.12 },
    { word: "животных", prob: 0.08 },
    { word: "цветы", prob: 0.06 },
    { word: "рисовать", prob: 0.05 },
  ],
  "Жила-была одна маленькая девочка по имени Лиза которая любила играть": [
    { word: "в саду", prob: 0.3 },
    { word: "с котятами", prob: 0.12 },
    { word: "на лугу", prob: 0.1 },
    { word: "с друзьями", prob: 0.08 },
    { word: "дома", prob: 0.07 },
  ],
  "Большой бурый пёс": [
    { word: "побежал", prob: 0.25 },
    { word: "залаял", prob: 0.18 },
    { word: "сидел", prob: 0.12 },
    { word: "прыгнул", prob: 0.1 },
    { word: "спал", prob: 0.08 },
  ],
  "Большой бурый пёс побежал": [
    { word: "в", prob: 0.22 },
    { word: "через", prob: 0.15 },
    { word: "к", prob: 0.12 },
    { word: "по", prob: 0.1 },
    { word: "вокруг", prob: 0.08 },
  ],
  "Большой бурый пёс побежал в": [
    { word: "парк", prob: 0.35 },
    { word: "сад", prob: 0.12 },
    { word: "лес", prob: 0.1 },
    { word: "дом", prob: 0.08 },
    { word: "двор", prob: 0.07 },
  ],
  "Большой бурый пёс побежал в парк": [
    { word: "к реке", prob: 0.18 },
    { word: "поиграть", prob: 0.12 },
    { word: "утром", prob: 0.1 },
    { word: "за мячом", prob: 0.08 },
    { word: "сразу", prob: 0.07 },
  ],
  "Был солнечный день и дети": [
    { word: "играли", prob: 0.3 },
    { word: "смеялись", prob: 0.15 },
    { word: "бегали", prob: 0.1 },
    { word: "гуляли", prob: 0.08 },
    { word: "радовались", prob: 0.06 },
  ],
  "Был солнечный день и дети играли": [
    { word: "во", prob: 0.35 },
    { word: "на", prob: 0.15 },
    { word: "вместе", prob: 0.12 },
    { word: "с", prob: 0.08 },
    { word: "весело", prob: 0.06 },
  ],
  "Был солнечный день и дети играли во": [
    { word: "дворе", prob: 0.45 },
    { word: "все", prob: 0.1 },
    { word: "мраке", prob: 0.08 },
    { word: "время", prob: 0.05 },
    { word: "всём", prob: 0.04 },
  ],
  "Был солнечный день и дети играли во дворе": [
    { word: "дома", prob: 0.25 },
    { word: "школы", prob: 0.18 },
    { word: "в мяч", prob: 0.12 },
    { word: "весь", prob: 0.08 },
    { word: "с собакой", prob: 0.06 },
  ],
};

const ATTENTION_HINTS: Record<
  string,
  { from: string; to: string; strength: string }[]
> = {
  "Жила-была одна маленькая девочка по имени Лиза которая любила играть": [
    { from: "любила", to: "Лиза", strength: "strong" },
    { from: "любила", to: "девочка", strength: "medium" },
    { from: "играть", to: "любила", strength: "strong" },
  ],
};

const PRESETS = [
  "Жила-была одна маленькая",
  "Большой бурый пёс",
  "Был солнечный день и дети",
];

export function StoryTransformer() {
  const [text, setText] = useState(PRESETS[0]);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);

  const predictions = STORY_DATA[text] || null;
  const words = text.split(" ");
  const wordCount = words.length;

  // Find attention hints for current text
  const currentAttentionHints = ATTENTION_HINTS[text] || [];

  // Determine which words are highlighted by attention when hovering
  const getAttentionTargets = (word: string): Set<string> => {
    const targets = new Set<string>();
    for (const hint of currentAttentionHints) {
      if (hint.from === word) {
        targets.add(hint.to);
      }
      if (hint.to === word) {
        targets.add(hint.from);
      }
    }
    return targets;
  };

  const attentionTargets = hoveredWord
    ? getAttentionTargets(hoveredWord)
    : new Set<string>();

  const handleSelectWord = (word: string) => {
    setText((prev) => prev + " " + word);
  };

  const handleReset = useCallback(() => {
    setText(PRESETS[0]);
    setHoveredWord(null);
  }, []);

  // Highlight last few words
  const highlightCount = 3;
  const splitIndex = Math.max(0, words.length - highlightCount);
  const normalWords = words.slice(0, splitIndex);
  const highlightedWords = words.slice(splitIndex);

  return (
    <WidgetContainer
      title="Трансформер-рассказчик"
      description="Посмотрите, как трансформер шаг за шагом предсказывает следующее слово"
      onReset={handleReset}
    >
      {/* Preset buttons */}
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => {
              setText(preset);
              setHoveredWord(null);
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              text.startsWith(preset) && text === preset
                ? "bg-accent text-white"
                : "bg-surface text-muted hover:text-foreground"
            }`}
          >
            {preset.length > 30 ? preset.slice(0, 30) + "..." : preset}
          </button>
        ))}
      </div>

      {/* Current text display */}
      <div className="mb-4 rounded-lg border border-border bg-surface p-4">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted">
          Текущий текст
        </div>
        <div className="flex flex-wrap gap-x-1.5 gap-y-1 leading-relaxed">
          {normalWords.map((word, i) => {
            const isAttentionTarget =
              hoveredWord !== null && attentionTargets.has(word);
            return (
              <span
                key={`${i}-${word}`}
                className={`text-sm transition-all ${
                  isAttentionTarget
                    ? "rounded bg-accent/20 px-0.5 font-semibold text-accent"
                    : "text-foreground"
                }`}
                onMouseEnter={() => setHoveredWord(word)}
                onMouseLeave={() => setHoveredWord(null)}
              >
                {word}
              </span>
            );
          })}
          {highlightedWords.map((word, i) => {
            const isAttentionTarget =
              hoveredWord !== null && attentionTargets.has(word);
            return (
              <span
                key={`h-${i}-${word}`}
                className={`text-sm font-semibold transition-all ${
                  isAttentionTarget
                    ? "rounded bg-accent/20 px-0.5 text-accent"
                    : "text-accent"
                }`}
                onMouseEnter={() => setHoveredWord(word)}
                onMouseLeave={() => setHoveredWord(null)}
              >
                {word}
              </span>
            );
          })}
          <span className="inline-block h-4 w-0.5 animate-pulse bg-accent" />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] text-muted">Слов: {wordCount}</span>
          {currentAttentionHints.length > 0 && (
            <span className="text-[10px] text-accent">
              Наведите на слова, чтобы увидеть паттерны внимания
            </span>
          )}
        </div>
      </div>

      {/* Predictions */}
      {predictions ? (
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted">
            Топ-5 предсказаний следующего слова (нажмите, чтобы продолжить)
          </div>
          <div className="flex flex-col gap-1.5">
            {predictions.map(({ word, prob }) => {
              const barWidth = prob * 100 * 2.5; // scale up for visibility
              return (
                <button
                  key={word}
                  onClick={() => handleSelectWord(word)}
                  className="group flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-left transition-colors hover:border-accent/40 hover:bg-accent/5"
                >
                  <span className="w-16 shrink-0 font-mono text-sm font-semibold text-foreground">
                    {word}
                  </span>
                  <div className="relative flex-1">
                    <div className="h-5 w-full rounded bg-foreground/5">
                      <div
                        className="h-full rounded bg-accent/60 transition-all group-hover:bg-accent"
                        style={{ width: `${Math.min(100, barWidth)}%` }}
                      />
                    </div>
                  </div>
                  <span className="w-12 shrink-0 text-right font-mono text-xs text-muted">
                    {(prob * 100).toFixed(0)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-surface/50 p-6 text-center">
          <div className="text-sm text-muted">
            Этот путь не предвычислен — выберите один из готовых промптов, чтобы начать заново!
          </div>
          <button
            onClick={() => {
              setText(PRESETS[0]);
              setHoveredWord(null);
            }}
            className="mt-3 rounded-md bg-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent/90"
          >
            Начать заново
          </button>
        </div>
      )}

      {/* Start Over button */}
      {predictions && text !== PRESETS[0] && (
        <div className="mt-3 flex justify-end">
          <button
            onClick={() => {
              setText(PRESETS[0]);
              setHoveredWord(null);
            }}
            className="rounded-md bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
          >
            Начать заново
          </button>
        </div>
      )}
    </WidgetContainer>
  );
}
