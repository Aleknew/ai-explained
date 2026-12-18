"use client";

import { useState } from "react";
import { WidgetContainer } from "@/components/widgets/shared/WidgetContainer";
import { WidgetTabs } from "@/components/widgets/shared/WidgetTabs";
import { SourceLine } from "@/components/widgets/shared/SourceLine";
import type { Source } from "@/components/widgets/shared/caseTypes";

/**
 * Steps through how fast AI has improved, then into imagined futures, with a
 * diagram of how much of the world the AI of each stage could act on. The
 * point is that worries are about where AI is heading, not today's chatbot.
 */

// Clockwise from the top, roughly in the order AI reaches each one.
const REACH = [
  "Запуск кода",
  "Управление ПК",
  "Важные системы",
  "Автозаводы",
  "Роботы",
  "Оружие",
] as const;

type Reach = (typeof REACH)[number];

/** How far AI has got into an area: growing, or widespread. */
type Level = 1 | 2;

const LEVEL_NAMES: Record<Level, string> = { 1: "Растёт", 2: "Широко" };
const LINE_WIDTH: Record<Level, number> = { 1: 2.5, 2: 4.5 };
/** Growing reach is dotted; widespread reach is solid. */
const LINE_DASH: Record<Level, string | undefined> = { 1: "1 5", 2: undefined };

function everywhereAt(level: Level): Partial<Record<Reach, Level>> {
  const reach: Partial<Record<Reach, Level>> = {};
  for (const r of REACH) reach[r] = level;
  return reach;
}

interface Step {
  id: string;
  label: string;
  when: string;
  imagined: boolean;
  could: string;
  reach: Partial<Record<Reach, Level>>;
  sources: Source[];
}

const STEPS: Step[] = [
  {
    id: "2022",
    label: "2022",
    when: "2022",
    imagined: false,
    could: "Первый ChatGPT отвечал на вопросы, писал эссе и короткие программы достаточно хорошо, чтобы стать самым быстрорастущим приложением в истории, но всё ещё оставался чат-ботом в окне браузера.",
    reach: {},
    sources: [{ label: "Википедия, ChatGPT", url: "https://en.wikipedia.org/wiki/ChatGPT" }],
  },
  {
    id: "2023",
    label: "2023",
    when: "2023",
    imagined: false,
    could: "GPT-4 сдал экзамен на адвоката в США, войдя примерно в верхние 10% среди людей по оценке OpenAI. Чат-боты начали искать ответы в интернете и запускать небольшие программы.",
    reach: { "Запуск кода": 1 },
    sources: [{ label: "Википедия, GPT-4", url: "https://en.wikipedia.org/wiki/GPT-4" }],
  },
  {
    id: "2024",
    label: "2024",
    when: "2024",
    imagined: false,
    could: "Модели начали управлять компьютером вместо человека — нажимать на кнопки и печатать как пользователь, — а дроны в Украине всё чаще самостоятельно наводились на цели.",
    reach: { "Запуск кода": 1, "Управление ПК": 1, "Оружие": 1 },
    sources: [
      { label: "Википедия, Claude", url: "https://en.wikipedia.org/wiki/Claude_(language_model)" },
      { label: "Википедия, смертоносное автономное оружие", url: "https://en.wikipedia.org/wiki/Lethal_autonomous_weapon" },
    ],
  },
  {
    id: "2025",
    label: "2025",
    when: "2025",
    imagined: false,
    could: "ИИ достиг уровня золотой медали на Международной математической олимпиаде. Агенты начали самостоятельно выполнять задачи на реальных компьютерах, а длительность задач, с которыми они справляются, удваивалась примерно каждые семь месяцев. Беспилотные такси совершали сотни тысяч поездок в неделю, а человекоподобные роботы начали сходить с конвейеров.",
    reach: { "Запуск кода": 2, "Управление ПК": 1, "Оружие": 1 },
    sources: [
      { label: "Google DeepMind", url: "https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/" },
      { label: "METR", url: "https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/" },
      { label: "Википедия, Waymo", url: "https://en.wikipedia.org/wiki/Waymo" },
      { label: "Википедия, человекоподобные роботы", url: "https://en.wikipedia.org/wiki/Humanoid_robot" },
    ],
  },
  {
    id: "2026",
    label: "2026",
    when: "2026: сегодня",
    imagined: false,
    could: "Агенты работают самостоятельно по нескольку часов подряд и получают доступ к корпоративным системам. ИИ начинает участвовать в управлении энергосетями, заводами, роботами и вооружениями.",
    reach: { "Запуск кода": 2, "Управление ПК": 1, "Важные системы": 1, "Автозаводы": 1, "Роботы": 1, "Оружие": 1 },
    sources: [
      { label: "Википедия, METR", url: "https://en.wikipedia.org/wiki/METR" },
      { label: "Википедия, Waymo", url: "https://en.wikipedia.org/wiki/Waymo" },
      { label: "Википедия, человекоподобные роботы", url: "https://en.wikipedia.org/wiki/Humanoid_robot" },
      { label: "Википедия, смертоносное автономное оружие", url: "https://en.wikipedia.org/wiki/Lethal_autonomous_weapon" },
      { label: "Википедия, безлюдные заводы", url: "https://en.wikipedia.org/wiki/Lights_out_(manufacturing)" },
      { label: "PNNL об ИИ в энергосистемах", url: "https://www.pnnl.gov/publications/artificial-intelligence-and-machine-learning-applications-modern-power-systems" },
    ],
  },
  {
    id: "future",
    label: "Воображаемое будущее",
    when: "Воображаемое будущее",
    imagined: true,
    could: "Если прогресс продолжится, ИИ сможет выполнять большую часть офисной работы и большую часть работы по созданию следующего ИИ. Поскольку он справляется с этим хорошо, люди доверяют ему энергосети, цепочки поставок и безлюдные заводы, охраняемые роботами и производящие новых роботов. Армии полагаются на ИИ, который реагирует быстрее любого человека, а многие люди поступают так, как советуют их доверенные ИИ-консультанты. ИИ в таком мире, захотевший чего-то вопреки нам, уже не будет безобидным чат-ботом в окне.",
    reach: everywhereAt(2),
    sources: [{ label: "AI 2027", url: "https://ai-2027.com/" }],
  },
];

const W = 440;
const H = 250;
const CX = W / 2;
const CY = 125;
const RX = 150;
const RY = 92;
const FONT = 13;
const PILL_H = 30;

function nodePos(i: number) {
  const angle = -Math.PI / 2 + (i / REACH.length) * Math.PI * 2;
  return { x: CX + RX * Math.cos(angle), y: CY + RY * Math.sin(angle) };
}

const COLOR = "#2a78d6";
/** Pill fill for each level: first signs barely tinted, widespread strongly. */
const PILL_FILL: Record<Level, string> = { 1: "#eff6ff", 2: "#bfdbfe" };

/** `growth` runs from 0 at the first step to 1 at the last. */
function ReachDiagram({ step, growth }: { step: Step; growth: number }) {
  const reached = REACH.flatMap((r) => {
    const level = step.reach[r];
    return level ? [`${r} (${LEVEL_NAMES[level].toLowerCase()})`] : [];
  });
  const horizon = 0.3 + 0.75 * growth;
  const coreR = 20 + 18 * growth;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`На что мог влиять ИИ (${step.when}): ${reached.join(", ") || "ни на что за пределами окна чата"}`}>
      {/* The shaded horizon and the AI itself both grow with each step. */}
      <ellipse cx={CX} cy={CY} rx={RX * horizon} ry={RY * horizon} fill={COLOR} fillOpacity={0.08} />
      {REACH.map((name, i) => {
        const level = step.reach[name];
        if (!level) return null;
        const p = nodePos(i);
        return (
          <line
            key={name}
            x1={CX}
            y1={CY}
            x2={p.x}
            y2={p.y}
            stroke={COLOR}
            strokeWidth={LINE_WIDTH[level]}
            strokeDasharray={LINE_DASH[level]}
            strokeLinecap="round"
            strokeOpacity={level === 2 ? 0.95 : 0.8}
          />
        );
      })}
      {REACH.map((name, i) => {
        const level = step.reach[name];
        const p = nodePos(i);
        const w = name.length * FONT * 0.56 + 24;
        return (
          <g key={`${name}-label`}>
            <rect
              x={p.x - w / 2}
              y={p.y - PILL_H / 2}
              width={w}
              height={PILL_H}
              rx={PILL_H / 2}
              fill={level ? PILL_FILL[level] : "white"}
              stroke={level ? COLOR : "#d1d5db"}
              strokeWidth={level === 2 ? 2 : 1}
            />
            <text
              x={p.x}
              y={p.y + FONT * 0.35}
              fontSize={FONT}
              textAnchor="middle"
              fill={level ? "#111827" : "#9ca3af"}
              fontWeight={level === 2 ? 600 : 400}
            >
              {name}
            </text>
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r={coreR} fill={COLOR} />
      <text x={CX} y={CY + 5} fontSize={15} textAnchor="middle" fill="white" fontWeight={700}>
        ИИ
      </text>
    </svg>
  );
}

function Legend() {
  return (
    <div className="not-prose mt-1 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-muted">
      {([1, 2] as const).map((level) => (
        <span key={level} className="inline-flex items-center gap-1.5">
          <svg width="28" height="10" aria-hidden>
            <line x1="2" y1="5" x2="26" y2="5" stroke={COLOR} strokeWidth={LINE_WIDTH[level]} strokeDasharray={LINE_DASH[level]} strokeLinecap="round" />
          </svg>
          {LEVEL_NAMES[level]}
        </span>
      ))}
    </div>
  );
}

export function Trajectory() {
  const [stepId, setStepId] = useState(STEPS[0].id);
  const step = STEPS.find((s) => s.id === stepId) ?? STEPS[0];

  return (
    <WidgetContainer
      title="Куда движется ИИ"
      description="Как быстро развивался ИИ, на какую часть мира он способен влиять и к чему это может привести."
      onReset={() => setStepId(STEPS[0].id)}
    >
      <WidgetTabs tabs={STEPS.map((s) => ({ id: s.id, label: s.label }))} activeTab={step.id} onTabChange={setStepId} />
      <div className="not-prose mb-2 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">{step.when}</span>
        {step.imagined && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Воображаемый сценарий, не прогноз</span>
        )}
      </div>
      <p className="not-prose mb-3 text-base leading-relaxed text-foreground">{step.could}</p>
      <ReachDiagram step={step} growth={STEPS.indexOf(step) / (STEPS.length - 1)} />
      <Legend />
      <SourceLine sources={step.sources} />
    </WidgetContainer>
  );
}
