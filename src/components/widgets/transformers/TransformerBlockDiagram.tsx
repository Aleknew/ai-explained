"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface ChapterLink {
  label: string;
  href: string;
}

interface BlockInfo {
  id: string;
  tabLabel: string;
  diagramLabel: string;
  description: string;
  chapterLinks: ChapterLink[];
  color: string;
  border: string;
}

const BLOCKS: BlockInfo[] = [
  {
    id: "tokenization",
    tabLabel: "Токенизация",
    diagramLabel: "Токенизатор",
    description:
      "Разбивает исходный текст на токены.\n\n Частые слова получают собственный токен, а редкие собираются из кусочков (например, «неразрушимый» → «не», «разруш», «имый»).",
    chapterLinks: [{ label: "Глава 5: Эмбеддинги", href: "/embeddings" }],
    color: "#e9d5ff",
    border: "#9333ea",
  },
  {
    id: "embedding",
    tabLabel: "Эмбеддинг",
    diagramLabel: "Эмбеддинг токенов",
    description:
      "Преобразует каждый токен в вектор, отражающий его смысл.\n\n Похожие слова получают близкие векторы. Направления в этом пространстве тоже несут смысл — например, направление от «король» к «королева» похоже на направление от «мужчина» к «женщина».\n\n Отображение токенов в векторы эмбеддингов обучается, как и любая другая часть нейросети.",
    chapterLinks: [{ label: "Глава 5: Эмбеддинги", href: "/embeddings" }],
    color: "#d1fae5",
    border: "#059669",
  },
  {
    id: "attention",
    tabLabel: "Внимание",
    diagramLabel: "Multi-Head Attention",
    description:
      "Находит связанные слова и извлекает из них информацию.\n\n Каждый токен отображается в вектор запроса (query), вектор ключа (key) и вектор значения (value). Если ключ другого токена совпадает с запросом текущего, мы подтягиваем его вектор значения. С помощью Softmax от скалярного произведения query и key мы определяем, сколько информации взять из каждого значения.\n\n Каузальная маска гарантирует, что токен обращает внимание только на предшествующие ему токены.\n\n Этот шаг также включает позиционное кодирование, чтобы учитывать порядок слов.\n\n В одном блоке внимания может быть несколько «голов» — то есть мы запускаем внимание несколько раз с разными ключами, запросами и значениями, чтобы моделировать разные типы связей между словами.",
    chapterLinks: [
      { label: "Глава 7: Внимание", href: "/attention" },
      { label: "Глава 8: Позиционное кодирование", href: "/positions" },
    ],
    color: "#fed7aa",
    border: "#f97316",
  },
  {
    id: "addresidual1",
    tabLabel: "+ Residual",
    diagramLabel: "Сложение (Residual)",
    description:
      "Всё просто: прибавляем результат блока внимания к предыдущему эмбеддингу токена.\n\n Это гарантирует, что каждый слой трансформера добавляет новую информацию к уже накопленным знаниям.",
    chapterLinks: [],
    color: "#fecaca",
    border: "#dc2626",
  },
  {
    id: "layernorm1",
    tabLabel: "LayerNorm",
    diagramLabel: "LayerNorm",
    description:
      "Всё просто: масштабируем значения эмбеддинга так, чтобы среднее стало равно 0, а разброс — 1.\n\n Без этого значения в эмбеддинге могли бы стать слишком большими или слишком маленькими, что затруднило бы обучение модели.",
    chapterLinks: [],
    color: "#fef08a",
    border: "#ca8a04",
  },
  {
    id: "feedforward",
    tabLabel: "Feed-Forward",
    diagramLabel: "Сеть Feed-Forward",
    description:
      "«Обдумываем» и обрабатываем то, что узнали от других токенов.\n\n У каждого слоя трансформера есть своя двухслойная нейросеть, которая применяется к каждому токену отдельно.",
    chapterLinks: [{ label: "Глава 3: Нейросети", href: "/neurons" }],
    color: "#bfdbfe",
    border: "#3b82f6",
  },
  {
    id: "addresidual2",
    tabLabel: "+ Residual",
    diagramLabel: "Сложение (Residual)",
    description:
      "Всё просто: прибавляем результат сети Feed-Forward к уже имеющемуся эмбеддингу токена.\n\n Благодаря этому сеть Feed-Forward вычисляет лишь поправку к уже известному и не обязана сохранять старую информацию.\n\n Остаточные связи (residuals) также упрощают обучение сети.",
    chapterLinks: [],
    color: "#fecaca",
    border: "#dc2626",
  },
  {
    id: "layernorm2",
    tabLabel: "LayerNorm",
    diagramLabel: "LayerNorm",
    description:
      "Всё просто: масштабируем значения эмбеддинга так, чтобы среднее стало равно 0, а разброс — 1.\n\n Без этого значения в эмбеддинге могли бы стать слишком большими или слишком маленькими, что затруднило бы обучение модели.\n\n То же самое, что и LayerNorm после внимания, только на этот раз после сети Feed-Forward.",
    chapterLinks: [],
    color: "#fef08a",
    border: "#ca8a04",
  },
  {
    id: "stacking",
    tabLabel: "× N слоёв",
    diagramLabel: "Ещё слои трансформера",
    description:
      "Обычный трансформер состоит из множества слоёв, поставленных друг на друга.\n\n Каждый слой вычисляет всё более глубокий эмбеддинг для каждого токена, вбирая всё больше контекста от других токенов.\n\n Разработчики новейших моделей вроде GPT-5 не раскрывают точное число слоёв, но в GPT-3 их было 96.",
    chapterLinks: [],
    color: "#f3f4f6",
    border: "#9ca3af",
  },
  {
    id: "output",
    tabLabel: "Выход",
    diagramLabel: "Вероятности след. токена",
    description:
      "Если трансформер используется для предсказания следующего слова, то в самом конце мы определяем наиболее вероятный следующий токен.\n\n Работает это очень похоже на механизм внимания: мы берём представление последнего токена, вычисляем его скалярное произведение с эмбеддингом каждого слова в словаре и применяем Softmax, чтобы получить вероятности всех возможных следующих токенов.",
    chapterLinks: [{ label: "Глава 6: Предсказание след. слова", href: "/next-word-prediction" }],
    color: "#fce7f3",
    border: "#db2777",
  },
];

const TRANSFORMER_BLOCK_IDS = new Set([
  "attention",
  "addresidual1",
  "layernorm1",
  "feedforward",
  "addresidual2",
  "layernorm2",
]);

// ---------------------------------------------------------------------------
// SVG layout
// ---------------------------------------------------------------------------

const W = 420;
const H = 810;
const CX = 230;
const BW = 210;
const BH = 44;
const ARR = "#888";
const RX = 72;

// Y positions bottom-to-top (output near top, text at bottom)
const Y: Record<string, number> = {
  text: 780,
  tokenization: 725,
  embedding: 665,
  // -- transformer block --
  attention: 560,
  addresidual1: 500,
  layernorm1: 440,
  feedforward: 350,
  addresidual2: 290,
  layernorm2: 230,
  // -- end block --
  stacking: 120,
  output: 35,
};

const TB_TOP = Y.layernorm2 - BH / 2 - 18;
const TB_BOT = Y.attention + BH / 2 + 18;

// ---------------------------------------------------------------------------
// SVG primitives
// ---------------------------------------------------------------------------

function DiagramBox({
  id,
  cx,
  cy,
  w,
  h,
  label,
  fill,
  stroke,
  selected,
  onClick,
}: {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  label: string;
  fill: string;
  stroke: string;
  selected: boolean;
  onClick: (id: string) => void;
}) {
  return (
    <g onClick={() => onClick(id)} style={{ cursor: "pointer" }}>
      <rect
        x={cx - w / 2}
        y={cy - h / 2}
        width={w}
        height={h}
        rx={8}
        fill={fill}
        stroke={selected ? "#6366f1" : stroke}
        strokeWidth={selected ? 3 : 2}
      />
      {selected && (
        <rect
          x={cx - w / 2 - 4}
          y={cy - h / 2 - 4}
          width={w + 8}
          height={h + 8}
          rx={12}
          fill="none"
          stroke="#6366f1"
          strokeWidth={1.5}
          opacity={0.3}
        />
      )}
      <text
        x={cx}
        y={cy + 1}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={14}
        fontWeight={600}
        fill="#333"
        className="pointer-events-none select-none"
      >
        {label}
      </text>
    </g>
  );
}

function DiagramArrow({
  x,
  y1,
  y2,
  color = ARR,
}: {
  x: number;
  y1: number;
  y2: number;
  color?: string;
}) {
  const dir = y2 < y1 ? -1 : 1;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={color} strokeWidth={2} />
      <polygon
        points={`${x},${y2} ${x - 5},${y2 - dir * 8} ${x + 5},${y2 - dir * 8}`}
        fill={color}
      />
    </g>
  );
}

function ResidualPath({
  id,
  fromY,
  toY,
  mainX,
  sideX,
  selected,
  onClick,
}: {
  id: string;
  fromY: number;
  toY: number;
  mainX: number;
  sideX: number;
  selected: boolean;
  onClick: (id: string) => void;
}) {
  const color = "#ef4444";
  const sw = selected ? 3 : 2;
  const boxLeft = mainX - BW / 2;
  const arrowLen = 8;

  return (
    <g onClick={() => onClick(id)} style={{ cursor: "pointer" }}>
      {/* Path: from main line, left, up, then right stopping before the arrowhead */}
      <path
        d={`M ${mainX} ${fromY} L ${sideX} ${fromY} L ${sideX} ${toY} L ${boxLeft - arrowLen} ${toY}`}
        fill="none"
        stroke={color}
        strokeWidth={sw}
      />
      {/* Right-pointing arrowhead, tip touching the left edge of the box */}
      <polygon
        points={`${boxLeft},${toY} ${boxLeft - arrowLen},${toY - 5} ${boxLeft - arrowLen},${toY + 5}`}
        fill={color}
      />
    </g>
  );
}

// ---------------------------------------------------------------------------
// Mobile popup: speech bubble anchored to the selected box.
// ---------------------------------------------------------------------------

function MobilePopup({
  block,
  tabIdx,
  total,
  boxY,
  onPrev,
  onNext,
  onClose,
}: {
  block: BlockInfo;
  tabIdx: number;
  total: number;
  boxY: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}) {
  // Box is in the upper half → popup appears below it (arrow on top).
  // Box is in the lower half → popup appears above it (arrow on bottom).
  const popupBelow = boxY < H / 2;
  const anchorYView = popupBelow ? boxY + BH / 2 + 10 : boxY - BH / 2 - 10;
  const anchorPct = (anchorYView / H) * 100;

  return (
    <div
      className={`lg:hidden absolute left-1/2 z-10 w-[min(96%,340px)] -translate-x-1/2 ${
        popupBelow ? "" : "-translate-y-full"
      }`}
      style={{ top: `${anchorPct}%` }}
      role="region"
      aria-label="Детали блока"
    >
      <div
        className="relative rounded-lg border-2 bg-white p-3 shadow-lg"
        style={{ borderColor: block.border }}
      >
        {/* Pointer triangle */}
        <div
          className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white ${
            popupBelow ? "-top-[8px] border-l-2 border-t-2" : "-bottom-[8px] border-b-2 border-r-2"
          }`}
          style={{ borderColor: block.border }}
          aria-hidden="true"
        />
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className="rounded-md px-2 py-0.5 text-xs font-bold"
            style={{
              backgroundColor: block.color,
              color: block.border,
              border: `1px solid ${block.border}`,
            }}
          >
            {block.diagramLabel}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-muted">
              {tabIdx + 1} из {total}
            </span>
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="-mr-2 -mt-2 rounded-md p-2 text-muted transition-colors hover:bg-foreground/5 hover:text-foreground sm:-mr-1 sm:-mt-1 sm:p-1"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                aria-hidden="true"
                className="block"
              >
                <path
                  d="M3 3 L11 11 M11 3 L3 11"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </button>
          </div>
        </div>
        {block.description.split(/\n\s*\n/).map((para, i) => (
          <p key={i} className="mb-2 text-xs leading-relaxed text-foreground/80 last:mb-0">
            {para}
          </p>
        ))}
        {block.chapterLinks.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {block.chapterLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-block py-1 font-medium text-accent underline decoration-accent/30 hover:decoration-accent sm:py-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        <div className="mt-3 flex items-center justify-between gap-2">
          {onPrev ? (
            <button
              onClick={onPrev}
              className="rounded-md bg-accent px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-accent/90"
            >
              ← Назад
            </button>
          ) : (
            <span />
          )}
          {onNext ? (
            <button
              onClick={onNext}
              className="rounded-md bg-accent px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-accent/90"
            >
              Следующий блок →
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function TransformerBlockDiagram() {
  const [tabId, setTabId] = useState<string>(BLOCKS[0].id);
  // Mobile popup is dismissable via its close icon; reopens whenever a box is clicked.
  const [popupOpen, setPopupOpen] = useState(true);

  const tabIdx = BLOCKS.findIndex((b) => b.id === tabId);
  const block = BLOCKS[tabIdx >= 0 ? tabIdx : 0];

  const handleBoxClick = useCallback((id: string) => {
    setTabId(id);
    setPopupOpen(true);
  }, []);

  // Clicking a residual path selects the corresponding Add Residual block
  const handleResidualClick = useCallback((id: string) => {
    setTabId(id === "res1" ? "addresidual1" : "addresidual2");
    setPopupOpen(true);
  }, []);

  const handleReset = useCallback(() => {
    setTabId(BLOCKS[0].id);
    setPopupOpen(true);
  }, []);

  const advanceTo = useCallback((id: string) => {
    setTabId(id);
    setPopupOpen(true);
  }, []);

  return (
    <WidgetContainer
      title="Трансформер — блок за блоком"
      description="Нажмите на любой блок, чтобы узнать о нём подробнее, затем нажмите «Следующий блок»."
      onReset={handleReset}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        {/* SVG diagram (with mobile popup overlay anchored to selected box) */}
        <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:shrink-0">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block w-full"
            style={{ height: "auto" }}
          >
            {/* ── Transformer block background ── */}
            <rect
              x={52}
              y={TB_TOP}
              width={CX + BW / 2 + 16 - 52}
              height={TB_BOT - TB_TOP}
              rx={12}
              fill="var(--color-surface, #f8f8f8)"
              stroke="var(--color-border, #e0e0e0)"
              strokeWidth={1.5}
            />
            <text
              x={36}
              y={(TB_TOP + TB_BOT) / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={20}
              fontWeight={700}
              fill="#bbb"
              className="select-none"
            >
              N×
            </text>
            <text
              x={52}
              y={TB_TOP - 8}
              textAnchor="start"
              fontSize={14}
              fontWeight={600}
              fill="#333"
              className="select-none"
            >
              Блок трансформера
            </text>

            {/* ── Arrows (bottom to top) ── */}
            <DiagramArrow x={CX} y1={Y.text - 8} y2={Y.tokenization + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.tokenization - BH / 2 - 2} y2={Y.embedding + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.embedding - BH / 2 - 2} y2={Y.attention + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.attention - BH / 2 - 2} y2={Y.addresidual1 + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.addresidual1 - BH / 2 - 2} y2={Y.layernorm1 + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.layernorm1 - BH / 2 - 2} y2={Y.feedforward + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.feedforward - BH / 2 - 2} y2={Y.addresidual2 + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.addresidual2 - BH / 2 - 2} y2={Y.layernorm2 + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.layernorm2 - BH / 2 - 2} y2={Y.stacking + BH / 2 + 2} />
            <DiagramArrow x={CX} y1={Y.stacking - BH / 2 - 2} y2={Y.output + BH / 2 + 2} />

            {/* ── Boxes ── */}
            {BLOCKS.map((b) => (
              <DiagramBox
                key={b.id}
                id={b.id}
                cx={CX}
                cy={Y[b.id]}
                w={TRANSFORMER_BLOCK_IDS.has(b.id) ? BW : BW - 14}
                h={BH}
                label={b.diagramLabel}
                fill={b.color}
                stroke={b.border}
                selected={tabId === b.id}
                onClick={handleBoxClick}
              />
            ))}

            {/* ── Residual skip connections (rendered after boxes so arrowheads are visible) ── */}
            <ResidualPath
              id="res1"
              fromY={(Y.embedding + Y.attention) / 2}
              toY={Y.addresidual1}
              mainX={CX}
              sideX={RX}
              selected={tabId === "addresidual1"}
              onClick={handleResidualClick}
            />
            <ResidualPath
              id="res2"
              fromY={(Y.layernorm1 + Y.feedforward) / 2}
              toY={Y.addresidual2}
              mainX={CX}
              sideX={RX}
              selected={tabId === "addresidual2"}
              onClick={handleResidualClick}
            />

            {/* ── Input label ── */}
            <text
              x={CX}
              y={Y.text + 6}
              textAnchor="middle"
              fontSize={14}
              fontWeight={600}
              fill="#666"
              className="select-none"
            >
              &quot;Кот сидел на коврике&quot;
            </text>
          </svg>

          {/* Mobile-only popup: speech bubble pointing to the selected box */}
          {popupOpen && (
            <MobilePopup
              block={block}
              tabIdx={tabIdx}
              total={BLOCKS.length}
              boxY={Y[block.id]}
              onPrev={tabIdx > 0 ? () => advanceTo(BLOCKS[tabIdx - 1].id) : undefined}
              onNext={tabIdx < BLOCKS.length - 1 ? () => advanceTo(BLOCKS[tabIdx + 1].id) : undefined}
              onClose={() => setPopupOpen(false)}
            />
          )}
        </div>

        {/* Info panel — desktop only */}
        <div className="hidden flex-1 flex-col lg:flex">
          <div className="flex-1 rounded-lg border border-border bg-surface p-5">
            <div className="mb-1 text-sm text-muted">
              {tabIdx + 1} из {BLOCKS.length}
            </div>
            <div
              className="mb-3 inline-block rounded-md px-3 py-1.5 font-bold"
              style={{
                backgroundColor: block.color,
                color: block.border,
                border: `1.5px solid ${block.border}`,
              }}
            >
              {block.diagramLabel}
            </div>
            {block.description.split(/\n\s*\n/).map((para, i) => (
              <p key={i} className="mb-3 text-sm leading-relaxed text-foreground/80">
                {para}
              </p>
            ))}
            {block.chapterLinks.length > 0 && (
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {block.chapterLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="inline-block py-1 font-medium text-accent underline decoration-accent/30 hover:decoration-accent sm:py-0"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="mt-4 flex items-center gap-3">
            {tabIdx > 0 && (
              <button
                onClick={() => {
                  const prev = BLOCKS[tabIdx - 1];
                  if (prev) setTabId(prev.id);
                }}
                className="rounded-lg bg-accent px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-accent/90"
              >
                ← Назад
              </button>
            )}
            {tabIdx < BLOCKS.length - 1 && (
              <button
                onClick={() => {
                  const next = BLOCKS[tabIdx + 1];
                  if (next) setTabId(next.id);
                }}
                className="rounded-lg bg-accent px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-accent/90"
              >
                Следующий блок →
              </button>
            )}
          </div>
        </div>
      </div>
    </WidgetContainer>
  );
}
