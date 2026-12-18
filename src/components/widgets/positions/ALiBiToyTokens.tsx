"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { SliderControl } from "../shared/SliderControl";
import { useIsPhone } from "../shared/useMediaQuery";
import { keepInHorizontalView } from "../shared/keepInHorizontalView";

/* ------------------------------------------------------------------ */
/*  Data — one real sentence: "The dog chased the cat and bit it"      */
/* ------------------------------------------------------------------ */

interface Token {
  label: string;
  key: number[];
  query: number[];
  color: string;
}

// "it" sends a query of 10 in the noun dimension; nouns answer with key = 1,
// so the dot product is 10 for a noun and 0 for everything else.
const DOG: Token = {
  label: "пёс", key: [1], query: [0],
  color: "text-blue-600 dark:text-blue-400",
};
const CAT: Token = {
  label: "кота", key: [1], query: [0],
  color: "text-amber-600 dark:text-amber-400",
};
const IT: Token = {
  label: "его", key: [0], query: [10],
  color: "text-purple-600 dark:text-purple-400",
};

// Filler words carry no noun signal (key 0), so "it" never attends to them.
const filler = (label: string): Token => ({
  label, key: [0], query: [0],
  color: "text-foreground/40",
});

// "it" refers to the cat (the one that got bitten). The cat sits 3 positions
// back and the dog 6, so a distance penalty tips attention toward the cat.
const TOKENS: Token[] = [filler("Наш"), DOG, filler("догнал"), filler("там"), CAT, filler("и"), filler("цапнул"), IT];

/* ------------------------------------------------------------------ */
/*  Math                                                              */
/* ------------------------------------------------------------------ */

function dot(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}

function softmax(scores: number[]): number[] {
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/* ------------------------------------------------------------------ */
/*  Formatting                                                        */
/* ------------------------------------------------------------------ */

function pct(n: number): string {
  if (n > 0.995) return "100%";
  if (n < 0.005) return "≈0%";
  return `${(n * 100).toFixed(1)}%`;
}

/* ------------------------------------------------------------------ */
/*  Arrow helpers                                                     */
/* ------------------------------------------------------------------ */

const HIGHLIGHT_HUE = 240;

function weightToStroke(w: number): string {
  const alpha = 0.3 + w * 0.55;
  return `hsla(${HIGHLIGHT_HUE}, 75%, 55%, ${alpha})`;
}

function weightToPill(w: number): string {
  const alpha = 0.3 + w * 0.7;
  return `hsla(${HIGHLIGHT_HUE}, 80%, 50%, ${alpha})`;
}

interface Arrow {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  weight: number;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function ALiBiToyTokens() {
  const [slope, setSlope] = useState(1);
  const [arrows, setArrows] = useState<Arrow[]>([]);

  const rowRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<number, HTMLElement>>(new Map());
  const scrollRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const compact = useIsPhone();

  const tokens = TOKENS;
  const itIdx = tokens.length - 1; // "it" is always last
  const selected = itIdx; // always show attention from "it"

  const handleReset = useCallback(() => {
    setSlope(1);
  }, []);

  // Per-token math, broken out so we can render each row separately
  const dots = tokens.map((t) => dot(tokens[selected].query, t.key));
  const distances = tokens.map((_, i) => itIdx - i);
  const penalties = distances.map((d) => slope * d);
  const penalizedScores = tokens.map((_, i) => dots[i] - penalties[i]);
  const weights = softmax(penalizedScores);

  // Find the two nouns for the description card
  const nounInfo = tokens
    .map((t, i) => ({ label: t.label, distance: itIdx - i, idx: i }))
    .filter((t) => t.label === "кота" || t.label === "пёс")
    .sort((a, b) => a.distance - b.distance);
  const closer = nounInfo[0];
  const farther = nounInfo[1];

  let description = "";
  let descriptionTone: "neutral" | "low" | "medium" | "high" = "neutral";
  if (closer && farther) {
    if (slope < 0.05) {
      description = `Штрафа за расстояние нет, поэтому «его» уделяет одинаковое внимание токенам «${closer.label}» и «${farther.label}», хотя «${closer.label}» ближе.`;
      descriptionTone = "low";
    } else if (slope < 0.25) {
      description = `Штраф за расстояние невелик, поэтому «его» уделяет почти одинаковое внимание токенам «${closer.label}» и «${farther.label}».`;
      descriptionTone = "low";
    } else if (slope < 0.7) {
      description = `Средний штраф за расстояние: «его» обращает чуть больше внимания на «${closer.label}», так как этот токен ближе, чем «${farther.label}».`;
      descriptionTone = "medium";
    } else {
      description = `Высокий штраф за расстояние: «его» смотрит в основном на «${closer.label}» и игнорирует «${farther.label}».`;
      descriptionTone = "high";
    }
  }

  // Measure card positions and compute arrows
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const row = rowRef.current;
      if (!row) return;
      const rowRect = row.getBoundingClientRect();
      const fromEl = cardRefs.current.get(selected);
      if (!fromEl) { setArrows([]); return; }

      const fromRect = fromEl.getBoundingClientRect();
      const fromX = fromRect.left + fromRect.width / 2 - rowRect.left;
      const fromY = fromRect.top - rowRect.top;

      const newArrows: Arrow[] = [];
      for (let i = 0; i < tokens.length; i++) {
        if (i === selected) continue;
        const w = weights[i];
        if (w < 0.01) continue;
        const toEl = cardRefs.current.get(i);
        if (!toEl) continue;
        const toRect = toEl.getBoundingClientRect();
        newArrows.push({
          fromX, fromY,
          toX: toRect.left + toRect.width / 2 - rowRect.left,
          toY: toRect.top - rowRect.top,
          weight: w,
        });
      }
      setArrows(newArrows);
    });

    return () => cancelAnimationFrame(raf);
  }, [selected, weights, tokens]);

  // When the sentence doesn't fit (phones), keep "it" and the closer noun on
  // screen: they're what the widget is about.
  const closerIdx = closer?.idx;
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller || closerIdx === undefined) return;
    keepInHorizontalView(scroller, [cardRefs.current.get(itIdx), cardRefs.current.get(closerIdx)], {
      leftInset: labelRef.current?.offsetWidth ?? 0,
      behavior: "auto",
    });
  }, [compact, itIdx, closerIdx]);

  const arcPad = 50;

  return (
    <WidgetContainer
      title="ALiBi: штрафы за расстояние"
      description="Двигайте наклон, чтобы увидеть, как линейный штраф за расстояние смещает внимание к более близким токенам"
      onReset={handleReset}
    >
      <div className="flex flex-col gap-5">
        {/* Slope slider */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-900 dark:bg-blue-950/30">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            Наклон штрафа за расстояние (m)
          </div>
          <SliderControl
            label=""
            value={slope}
            min={0}
            max={1.5}
            step={0.1}
            onChange={setSlope}
            formatValue={(v) => v.toFixed(1)}
          />
          <div className="mt-1 text-[11px] text-blue-700/70 dark:text-blue-400/70">
            {slope === 0
              ? "Нет штрафа — внимание не видит позиций. Оба существительных получают одинаковые оценки."
              : `оценка = q · k − ${slope.toFixed(1)} × расстояние`}
          </div>
        </div>

        {/* Token row with arrow overlay */}
        <div className="overflow-x-auto" ref={scrollRef}>
          <div className="relative inline-flex min-w-full justify-center" ref={rowRef}>
            {/* SVG overlay for curved arrows */}
            {arrows.length > 0 && (
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                style={{ zIndex: 10 }}
              >
                <defs>
                  <marker
                    id="alibi-arrowhead"
                    markerWidth="6"
                    markerHeight="5"
                    refX="5"
                    refY="2.5"
                    orient="auto"
                  >
                    <polygon
                      points="0 0, 6 2.5, 0 5"
                      fill={`hsla(${HIGHLIGHT_HUE}, 75%, 55%, 0.7)`}
                    />
                  </marker>
                </defs>
                {arrows.map((a, i) => {
                  const dx = Math.abs(a.toX - a.fromX);
                  const arcHeight = Math.min(arcPad + dx * 0.1, 80);
                  const midX = (a.fromX + a.toX) / 2;
                  const midY = Math.min(a.fromY, a.toY) - arcHeight;
                  const strokeWidth = 1.5 + a.weight * 1.5;
                  return (
                    <path
                      key={i}
                      d={`M ${a.fromX} ${a.fromY} Q ${midX} ${midY} ${a.toX} ${a.toY}`}
                      fill="none"
                      stroke={weightToStroke(a.weight)}
                      strokeWidth={strokeWidth}
                      markerEnd="url(#alibi-arrowhead)"
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>
            )}

            {/* Grid: row labels on left, one column per token */}
            <div
              className="grid items-center gap-x-1 gap-y-1.5"
              style={{
                paddingTop: `${arcPad + 8}px`,
                gridTemplateColumns: compact
                  ? `minmax(76px, max-content) repeat(${tokens.length}, 48px)`
                  : `minmax(110px, max-content) repeat(${tokens.length}, 72px)`,
              }}
            >
              {/* Row 0: token labels. The first column (row labels) stays put
                  while the tokens scroll under it. */}
              <div ref={labelRef} className="sticky left-0 z-[11] bg-[var(--color-widget-bg)] self-stretch" />
              {tokens.map((tok, i) => {
                const isSelected = i === selected;
                return (
                  <div key={`tok-${i}`} className="flex justify-center">
                    <div
                      ref={(el) => {
                        if (el) cardRefs.current.set(i, el);
                        else cardRefs.current.delete(i);
                      }}
                      className={`rounded-md border px-1.5 py-1 sm:px-2 sm:py-1.5 ${
                        isSelected
                          ? "ring-2 ring-accent ring-offset-1 border-border bg-surface"
                          : "border-border bg-surface"
                      }`}
                    >
                      <span className={`text-sm font-bold sm:text-base ${tok.color}`}>
                        {tok.label}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Row label: Dot product */}
              <div className="sticky left-0 z-[11] bg-[var(--color-widget-bg)] pr-2 text-right text-xs font-semibold sm:text-sm text-foreground/80">
                Скал. произв.
                <div className="text-[10px] font-normal leading-tight text-muted">
                  запрос · ключ
                </div>
              </div>
              {tokens.map((_, i) => (
                <div
                  key={`dot-${i}`}
                  className="text-center font-mono text-sm sm:text-base font-semibold text-foreground"
                >
                  {dots[i]}
                </div>
              ))}

              {/* Row label: Distance */}
              <div className="sticky left-0 z-[11] bg-[var(--color-widget-bg)] pr-2 text-right text-xs font-semibold sm:text-sm text-foreground/80">
                Дистанция
                <div className="text-[10px] font-normal leading-tight text-muted">
                  шагов от «его»
                </div>
              </div>
              {tokens.map((_, i) => (
                <div
                  key={`dist-${i}`}
                  className="text-center font-mono text-sm sm:text-base font-semibold text-foreground"
                >
                  {distances[i]}
                </div>
              ))}

              {/* Row label: Distance penalty */}
              <div className="sticky left-0 z-[11] bg-[var(--color-widget-bg)] pr-2 text-right text-xs font-semibold sm:text-sm text-red-600 dark:text-red-400">
                Штраф за дист.
                <div className="text-[10px] font-normal leading-tight text-muted">
                  − наклон × дист.
                </div>
              </div>
              {tokens.map((_, i) => {
                const p = penalties[i];
                if (p < 0.05) {
                  return (
                    <div
                      key={`pen-${i}`}
                      className="text-center font-mono text-sm sm:text-base text-muted"
                    >
                      0
                    </div>
                  );
                }
                return (
                  <div
                    key={`pen-${i}`}
                    className="text-center font-mono text-sm sm:text-base font-semibold text-red-500"
                  >
                    −{p.toFixed(1)}
                  </div>
                );
              })}

              {/* Row label: Score */}
              <div className="sticky left-0 z-[11] bg-[var(--color-widget-bg)] pr-2 text-right text-xs font-semibold sm:text-sm text-foreground/80">
                Итоговый балл
                <div className="text-[10px] font-normal leading-tight text-muted">
                  скал. − штраф
                </div>
              </div>
              {tokens.map((_, i) => (
                <div
                  key={`score-${i}`}
                  className="text-center font-mono text-sm sm:text-base font-bold text-foreground"
                >
                  {penalizedScores[i].toFixed(1)}
                </div>
              ))}

              {/* Row label: Attention */}
              <div className="sticky left-0 z-[11] bg-[var(--color-widget-bg)] pr-2 text-right text-xs font-semibold sm:text-sm text-accent">
                Внимание
                <div className="text-[10px] font-normal leading-tight text-muted">
                  после Softmax
                </div>
              </div>
              {tokens.map((_, i) => {
                const isSelected = i === selected;
                const weight = weights[i];
                const isTarget = weight > 0.01 && !isSelected;
                return (
                  <div
                    key={`att-${i}`}
                    className="flex justify-center"
                  >
                    {isTarget ? (
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: weightToPill(weight) }}
                      >
                        {pct(weight)}
                      </span>
                    ) : (
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? "text-accent" : "text-muted"
                        }`}
                      >
                        {isSelected ? "запрос" : pct(weight)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Plain-language description that adapts to slope */}
        {description && (
          <div
            className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
              descriptionTone === "low"
                ? "border-border bg-surface text-foreground"
                : descriptionTone === "medium"
                ? "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100"
                : "border-blue-300 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950/30 dark:text-blue-100"
            }`}
          >
            {description}
          </div>
        )}
      </div>
    </WidgetContainer>
  );
}
