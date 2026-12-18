"use client";

import { useState } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { WidgetTabs } from "../shared/WidgetTabs";

interface Example {
  id: string;
  label: string;
  inputHuman: string;
  inputNumbers: string;
  functionLabel: string;
  outputNumbers: string;
  outputHuman: string;
}

const EXAMPLES: Example[] = [
  {
    id: "recognize",
    label: "Распознать изображение",
    inputHuman: "Фото кота",
    inputNumbers: "[142, 87, 203, 55, 191, 12, 88, ...]  (786 432 значения пикселей)",
    functionLabel: "f(пиксели) \u2192 метка",
    outputNumbers: "[0.97, 0.02, 0.01, ...]",
    outputHuman: '"Кот" (уверенность 97%)',
  },
  {
    id: "translate",
    label: "Перевести текст",
    inputHuman: '"Hello, how are you?"',
    inputNumbers: "[72, 101, 108, 108, 111, 44, 32, 104, ...]",
    functionLabel: "f(английский) \u2192 французский",
    outputNumbers: "[66, 111, 110, 106, 111, 117, 114, ...]",
    outputHuman: '"Bonjour, comment allez-vous?"',
  },
  {
    id: "answer",
    label: "Ответить на вопрос",
    inputHuman: '"Какая столица у Франции?"',
    inputNumbers: "[87, 104, 97, 116, 32, 105, 115, ...]",
    functionLabel: "f(вопрос) \u2192 ответ",
    outputNumbers: "[80, 97, 114, 105, 115, ...]",
    outputHuman: '"Париж"',
  },
  {
    id: "generate",
    label: "Сгенерировать изображение",
    inputHuman: '"Закат над океаном"',
    inputNumbers: "[65, 32, 115, 117, 110, 115, 101, 116, ...]",
    functionLabel: "f(текст) \u2192 пиксели",
    outputNumbers: "[255, 147, 41, 252, 139, 38, ...]  (786 432 значения)",
    outputHuman: "Красивый закат (512\u00d7512 пикселей)",
  },
];

function Arrow() {
  return (
    <div className="flex shrink-0 items-center text-muted">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="hidden sm:block"
      >
        <path
          d="M5 12h14m0 0l-4-4m4 4l-4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="block sm:hidden"
      >
        <path
          d="M12 5v14m0 0l-4-4m4 4l4-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

type ExampleId = "recognize" | "translate" | "answer" | "generate";

const FUNCTION_TABS: { id: ExampleId; label: string }[] = EXAMPLES.map((ex) => ({
  id: ex.id as ExampleId,
  label: ex.label,
}));

export function FunctionMachine() {
  const [selectedId, setSelectedId] = useState<ExampleId>("recognize");
  const selected = EXAMPLES.find((ex) => ex.id === selectedId)!;

  return (
    <WidgetContainer
      title="Машина функций"
      description="Любой вид «мышления» — это превращение одного набора чисел в другой"
      onReset={() => setSelectedId("recognize")}
    >
      <WidgetTabs tabs={FUNCTION_TABS} activeTab={selectedId} onTabChange={setSelectedId} />

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-2">
        {/* Input */}
        <div className="w-full flex-1 rounded-lg border border-border bg-surface p-3">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted">
            Вход
          </p>
          <p className="mb-2 text-sm font-medium text-foreground">
            {selected.inputHuman}
          </p>
          <p className="break-all font-mono text-[11px] leading-relaxed text-muted">
            {selected.inputNumbers}
          </p>
        </div>

        <Arrow />

        {/* Function box */}
        <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-accent/40 bg-accent/5 px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-accent">
            Функция
          </p>
          <p className="font-mono text-sm font-semibold text-accent">
            {selected.functionLabel}
          </p>
          <p className="mt-1 text-[10px] text-accent/60">
            (это то, что нам нужно построить)
          </p>
        </div>

        <Arrow />

        {/* Output */}
        <div className="w-full flex-1 rounded-lg border border-border bg-surface p-3">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted">
            Выход
          </p>
          <p className="mb-2 text-sm font-medium text-foreground">
            {selected.outputHuman}
          </p>
          <p className="break-all font-mono text-[11px] leading-relaxed text-muted">
            {selected.outputNumbers}
          </p>
        </div>
      </div>
    </WidgetContainer>
  );
}
