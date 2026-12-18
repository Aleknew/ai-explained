"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

interface WordEntry {
  word: string;
  size: number;       // log10(length in cm)
  alive: number;      // 0-10
  dangerous: number;  // 0-10
}

const WORDS: WordEntry[] = [
  // Animals
  { word: "муравей",   size: -0.7,  alive: 9.5, dangerous: 0.5 },
  { word: "мышь",      size: 0.9,   alive: 9.5, dangerous: 0.3 },
  { word: "кошка",     size: 1.65,  alive: 9.5, dangerous: 1.5 },
  { word: "собака",    size: 1.78,  alive: 9.5, dangerous: 2.5 },
  { word: "лошадь",    size: 2.38,  alive: 9.5, dangerous: 2 },
  { word: "медведь",   size: 2.3,   alive: 9.5, dangerous: 8 },
  { word: "слон",      size: 2.78,  alive: 9.5, dangerous: 4 },

  // Food
  { word: "хлеб",      size: 1.48,  alive: 0.3, dangerous: 0 },
  { word: "яблоко",    size: 0.9,   alive: 0.5, dangerous: 0 },
  { word: "торт",      size: 1.4,   alive: 0.3, dangerous: 0 },

  // Vehicles
  { word: "велосипед", size: 2.23, alive: 0.3, dangerous: 1 },
  { word: "машина",    size: 2.65, alive: 0.3, dangerous: 4 },
  { word: "грузовик",  size: 2.85, alive: 0.3, dangerous: 5 },
  { word: "самолёт",   size: 3.54, alive: 0.3, dangerous: 6 },

  // Instruments
  { word: "флейта",    size: 1.81, alive: 0.3, dangerous: 0 },
  { word: "гитара",    size: 2.0,  alive: 0.3, dangerous: 0 },
  { word: "пианино",   size: 2.18, alive: 0.3, dangerous: 0 },

  // Objects
  { word: "книга",     size: 1.4,  alive: 0.3, dangerous: 0 },
  { word: "нож",       size: 1.4,  alive: 0.3, dangerous: 7 },
];

const AXES = [
  { id: "size" as const, label: "Размер", left: "Крошечный", right: "Огромный", min: -1, max: 3.8 },
  { id: "alive" as const, label: "Живое", left: "Неживое", right: "Живое", min: -0.5, max: 10.5 },
  { id: "dangerous" as const, label: "Опасность", left: "Безопасное", right: "Опасное", min: -0.5, max: 10.5 },
];

function labelWidth(word: string): number {
  return word.length * 6.5 + 10;
}

function layoutLabels(
  items: { word: string; x: number }[],
  lineY: number,
): { word: string; x: number; labelY: number }[] {
  const SHELF_GAP = 18;
  const MIN_STEM = 16;
  const H_PAD = 4;
  const sorted = [...items].sort((a, b) => a.x - b.x);
  const shelves: [number, number][][] = [];
  const results: { word: string; x: number; labelY: number }[] = [];

  for (const item of sorted) {
    const w = labelWidth(item.word);
    const left = item.x - w / 2;
    const right = item.x + w / 2;
    let placed = false;
    for (let s = 0; s < shelves.length; s++) {
      const overlaps = shelves[s].some(
        ([sl, sr]) => left - H_PAD < sr && right + H_PAD > sl
      );
      if (!overlaps) {
        shelves[s].push([left, right]);
        results.push({ word: item.word, x: item.x, labelY: lineY - MIN_STEM - s * SHELF_GAP });
        placed = true;
        break;
      }
    }
    if (!placed) {
      const s = shelves.length;
      shelves.push([[left, right]]);
      results.push({ word: item.word, x: item.x, labelY: lineY - MIN_STEM - s * SHELF_GAP });
    }
  }
  return results;
}

export function WordNumberLine() {
  const [axisIdx, setAxisIdx] = useState(0);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(600);

  const axis = AXES[axisIdx];

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) setContainerWidth(entry.contentRect.width);
    });
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const resetState = useCallback(() => {
    setAxisIdx(0);
    setHoveredWord(null);
  }, []);

  const PADDING = 50;
  const lineWidth = containerWidth - PADDING * 2;
  const LINE_Y = 180;

  const xPositions = useMemo(() => {
    return WORDS.map((entry) => {
      const value = entry[axis.id];
      const t = (value - axis.min) / (axis.max - axis.min);
      return PADDING + Math.max(0, Math.min(1, t)) * lineWidth;
    });
  }, [axis, lineWidth]);

  const labelLayout = useMemo(() => {
    const items = WORDS.map((entry, i) => ({ word: entry.word, x: xPositions[i] }));
    return layoutLabels(items, LINE_Y);
  }, [xPositions]);

  const minLabelY = useMemo(() => {
    if (labelLayout.length === 0) return LINE_Y - 30;
    return Math.min(...labelLayout.map((l) => l.labelY)) - 16;
  }, [labelLayout]);

  const svgHeight = LINE_Y + 35;
  const labelYOffset = minLabelY < 10 ? 10 - minLabelY : 0;

  const layoutMap = useMemo(() => {
    const map = new Map<string, { x: number; labelY: number }>();
    for (const l of labelLayout) map.set(l.word, { x: l.x, labelY: l.labelY + labelYOffset });
    return map;
  }, [labelLayout, labelYOffset]);

  const adjustedLineY = LINE_Y + labelYOffset;
  const totalHeight = svgHeight + labelYOffset;

  return (
    <WidgetContainer
      title="Слова на числовой прямой"
      description="Каждому слову соответствует одно число. Переключайте оси, чтобы увидеть, как одно измерение отражает одно свойство, но смешивает всё остальное."
      onReset={resetState}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {AXES.map((a, i) => (
          <button
            key={a.id}
            onClick={() => setAxisIdx(i)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              i === axisIdx
                ? "bg-accent text-white"
                : "bg-surface text-muted hover:text-foreground"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div ref={containerRef} className="w-full">
        <svg width={containerWidth} height={totalHeight} className="overflow-visible">
          {/* Main line */}
          <line
            x1={PADDING} y1={adjustedLineY}
            x2={containerWidth - PADDING} y2={adjustedLineY}
            stroke="var(--color-border)" strokeWidth={2}
          />
          {/* Arrows */}
          <polygon
            points={`${PADDING - 6},${adjustedLineY} ${PADDING + 2},${adjustedLineY - 4} ${PADDING + 2},${adjustedLineY + 4}`}
            fill="var(--color-border)"
          />
          <polygon
            points={`${containerWidth - PADDING + 6},${adjustedLineY} ${containerWidth - PADDING - 2},${adjustedLineY - 4} ${containerWidth - PADDING - 2},${adjustedLineY + 4}`}
            fill="var(--color-border)"
          />

          {/* Axis labels */}
          <text x={PADDING} y={adjustedLineY + 22} textAnchor="start" className="fill-muted text-[11px]">
            ← {axis.left}
          </text>
          <text x={containerWidth - PADDING} y={adjustedLineY + 22} textAnchor="end" className="fill-muted text-[11px]">
            {axis.right} →
          </text>

          {/* Words */}
          {WORDS.map((entry, i) => {
            const dotX = xPositions[i];
            const layout = layoutMap.get(entry.word);
            if (!layout) return null;
            const { labelY } = layout;
            const isHovered = hoveredWord === entry.word;

            return (
              <g
                key={entry.word}
                onMouseEnter={() => setHoveredWord(entry.word)}
                onMouseLeave={() => setHoveredWord(null)}
                className="cursor-default"
              >
                <line
                  x1={dotX} y1={adjustedLineY - 4}
                  x2={dotX} y2={labelY + 5}
                  stroke={isHovered ? "var(--color-accent)" : "var(--color-border)"}
                  strokeWidth={isHovered ? 1.5 : 0.75}
                  opacity={isHovered ? 1 : 0.5}
                />
                <circle
                  cx={dotX} cy={adjustedLineY}
                  r={isHovered ? 5 : 3.5}
                  fill={isHovered ? "var(--color-accent)" : "var(--color-foreground)"}
                  opacity={isHovered ? 1 : 0.7}
                />
                <text
                  x={dotX} y={labelY}
                  textAnchor="middle"
                  className={`text-[11px] pointer-events-none select-none ${isHovered ? "font-bold" : "font-medium"}`}
                  fill={isHovered ? "var(--color-accent)" : "var(--color-foreground)"}
                  opacity={isHovered ? 1 : 0.8}
                >
                  {entry.word}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 rounded-lg bg-surface p-3 text-xs text-muted">
        {axisIdx === 0 ? (
          <>Обратите внимание: слон оказывается рядом с грузовиком и машиной — все они большие, но больше у них нет ничего общего. Одно число не может отделить «большое животное» от «большой машины».</>
        ) : axisIdx === 1 ? (
          <>Теперь животные отделились от предметов. Но слон и мышь стали соседями — хотя они совершенно разного размера.</>
        ) : (
          <>Опасные объекты собираются вместе: медведь, нож, самолёт. Но опасное животное и опасное оружие — совершенно разные вещи.</>
        )}
      </div>
    </WidgetContainer>
  );
}
