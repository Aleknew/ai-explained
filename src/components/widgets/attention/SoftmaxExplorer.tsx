"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

/* ------------------------------------------------------------------ */
/*  Math                                                              */
/* ------------------------------------------------------------------ */

function softmax(scores: number[]): number[] {
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/* ------------------------------------------------------------------ */
/*  Presets                                                           */
/* ------------------------------------------------------------------ */

interface Preset {
  label: string;
  scores: number[];
  description: string;
}

const LABELS = ["A", "B", "C", "D"];
const COLORS = [
  "bg-blue-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-purple-500",
];
const COLORS_LIGHT = [
  "bg-blue-200 dark:bg-blue-800",
  "bg-amber-200 dark:bg-amber-800",
  "bg-emerald-200 dark:bg-emerald-800",
  "bg-purple-200 dark:bg-purple-800",
];

const PRESETS: Preset[] = [
  {
    label: "Оценка 1",
    scores: [1, 0, 0, 0],
    description:
      "A получает 1, а остальные — 0. Даже при этом A достаётся лишь около 47%, а каждый ноль всё ещё удерживает примерно 18%. Когда оценки малы, Softmax остаётся плоским, и даже токен с нулевой оценкой сохраняет долю.",
  },
  {
    label: "Оценка 9",
    scores: [9, 0, 0, 0],
    description:
      "Та же картина, но теперь A получает 9. На этот раз A забирает почти весь вес, а нули исчезают. Большие оценки позволяют победителю доминировать — поэтому модели масштабируют оценки вверх перед Softmax.",
  },
  {
    label: "Все равны",
    scores: [2, 2, 2, 2],
    description:
      "Когда все оценки одинаковы, Softmax делит вес поровну — по 25% каждому. Никто не кричит громче остальных.",
  },
  {
    label: "Умеренный, остальные молчат",
    scores: [3, 0, 0, 0],
    description:
      "A уверен лишь умеренно, но все остальные молчат. A побеждает по умолчанию — получает большую часть веса, хотя его оценка не так велика.",
  },
  {
    label: "Умеренный против громкого",
    scores: [3, 8, 0, 0],
    description:
      "A уверенно лидировал, но теперь B кричит гораздо громче. B заглушает A и забирает почти весь вес. Умеренный голос едва слышен.",
  },
  {
    label: "Близкая гонка",
    scores: [3, 2.5, 2, 0],
    description:
      "A немного впереди, но B и C отстают несильно. Softmax распределяет вес между всеми тремя — единого победителя нет.",
  },
  {
    label: "Два конкурента",
    scores: [5, 5, 0, 0],
    description:
      "A и B идут вровень и оба намного выше C и D. Softmax даёт им примерно по 50% — ничья на вершине.",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function SoftmaxExplorer() {
  const [scores, setScores] = useState<number[]>([3, 1, 1, 0]);

  const weights = softmax(scores);

  const handleReset = useCallback(() => {
    setScores([3, 1, 1, 0]);
  }, []);

  const handleSlider = (idx: number, val: number) => {
    setScores((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  };

  const maxWeight = Math.max(...weights);

  return (
    <WidgetContainer
      title="Исследователь Softmax"
      description="Двигайте ползунки, чтобы менять исходные оценки, и смотрите, как Softmax превращает их в веса."
      onReset={handleReset}
    >
      <div className="flex flex-col gap-5">
        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => setScores([...p.scores])}
              className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium text-muted transition-colors hover:bg-foreground/10 hover:text-foreground"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Sliders + bars. Phones: label, slider and weight on one line with the
            bar underneath, so the slider gets real width. */}
        <div className="grid gap-4">
          {scores.map((score, i) => {
            const w = weights[i];
            const barPct = Math.max(w / maxWeight * 100, 2);
            return (
              <div key={i} className="grid grid-cols-[1.5rem_1fr_3.5rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[2rem_1fr_4rem_1fr] sm:gap-3">
                {/* Label */}
                <span className="text-center font-mono text-sm font-bold text-foreground">
                  {LABELS[i]}
                </span>

                {/* Slider */}
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={-2}
                    max={10}
                    step={0.5}
                    value={score}
                    onChange={(e) => handleSlider(i, parseFloat(e.target.value))}
                    className="w-full accent-accent"
                  />
                  <span className="w-8 text-right font-mono text-xs text-muted">
                    {score.toFixed(1)}
                  </span>
                </div>

                {/* Weight */}
                <span className="text-right font-mono text-sm font-bold">
                  {(w * 100).toFixed(1)}%
                </span>

                {/* Bar */}
                <div className={`col-span-2 col-start-2 h-3 rounded sm:col-span-1 sm:col-start-auto sm:h-6 ${COLORS_LIGHT[i]}`}>
                  <div
                    className={`h-full rounded ${COLORS[i]} transition-all duration-150`}
                    style={{ width: `${barPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Formula — shown but not emphasized */}
        <div className="rounded border border-border bg-foreground/[0.02] px-4 py-2.5 text-center">
          <span className="text-xs text-muted">Формула, если интересно: </span>
          <span className="font-mono text-xs text-foreground/70">
            вес(i) = e<sup className="text-[10px] sm:text-[9px]">оценка(i)</sup> / Σ e<sup className="text-[10px] sm:text-[9px]">оценка(j)</sup>
          </span>
        </div>

        {/* Contextual description */}
        {(() => {
          const preset = PRESETS.find(
            (p) => p.scores.every((s, i) => Math.abs(s - scores[i]) < 0.01)
          );
          if (preset) {
            return (
              <div className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3 text-sm text-foreground">
                {preset.description}
              </div>
            );
          }
          return null;
        })()}
      </div>
    </WidgetContainer>
  );
}
