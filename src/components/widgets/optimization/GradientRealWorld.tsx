"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { WidgetTabs } from "../shared/WidgetTabs";

interface Example {
  id: string;
  label: string;
  errorOnly: string;
  withGradient: string;
  why: string;
}

const EXAMPLES: Example[] = [
  {
    id: "runner",
    label: "Тренер по бегу",
    errorOnly: "«Ваше время — 14.2 секунды.»",
    withGradient: "«Ваше время — 14.2 секунды — попробуйте делать шаг чуть длиннее.»",
    why: "Время показывает, насколько вы отстаёте. Совет тренера подсказывает, в какую сторону меняться. Вам не нужно угадывать, что попробовать дальше.",
  },
  {
    id: "writer",
    label: "Отзыв на рассказ",
    errorOnly: "«Я бы поставил 3 звезды из 5.»",
    withGradient: "«Я бы поставил 3 из 5 — середина запутана, и я потерял нить, кто именно говорит.»",
    why: "Оценка показывает величину ошибки. Конкретный отзыв точно указывает, что именно исправить. Вы можете сразу заняться проблемой, а не менять всё наугад.",
  },
  {
    id: "chef",
    label: "Отзыв о ресторане",
    errorOnly: "«Еда нормальная, но не вау.»",
    withGradient: "«Еда нормальная — хотелось бы острее, а соус слишком густой.»",
    why: "«Нормально, но не вау» даёт оценку, но не направление. «Острее и жиже соус» точно говорит, какие регуляторы и в какую сторону крутить.",
  },
  {
    id: "teacher",
    label: "Результаты экзамена",
    errorOnly: "«Вы набрали 72%.»",
    withGradient: "«Вы набрали 72% — больше всего баллов потеряно на задачах по алгебре.»",
    why: "Балл показывает размер ошибки. Понимание, где именно потеряны баллы, подсказывает, на чём сосредоточиться при подготовке.",
  },
];

type ExampleId = "runner" | "writer" | "chef" | "teacher";

const GRADIENT_TABS: { id: ExampleId; label: string }[] = EXAMPLES.map((e) => ({
  id: e.id as ExampleId,
  label: e.label,
}));

const ERROR_COLOR = "#ef4444";
const GRADIENT_COLOR = "#3b82f6";

export function GradientRealWorld() {
  const [selectedId, setSelectedId] = useState<ExampleId>("runner");

  const reset = useCallback(() => {
    setSelectedId("runner");
  }, []);

  const ex = EXAMPLES.find((e) => e.id === selectedId)!;

  return (
    <WidgetContainer
      title="Градиенты в реальной жизни"
      description="Знать ошибку — хорошо, но знать, в какую сторону меняться, — намного лучше"
      onReset={reset}
    >
      <WidgetTabs tabs={GRADIENT_TABS} activeTab={selectedId} onTabChange={setSelectedId} />

      <div className="space-y-3">
        {/* Error only */}
        <div className="rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm">
          <div className="mb-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: ERROR_COLOR }}>
            Только ошибка
          </div>
          <div className="text-muted italic">{ex.errorOnly}</div>
        </div>

        {/* With gradient */}
        <div className="rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm">
          <div className="mb-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: GRADIENT_COLOR }}>
            Ошибка + градиент
          </div>
          <div className="text-muted italic">{ex.withGradient}</div>
        </div>

        {/* Why it matters */}
        <div className="text-xs text-muted">
          {ex.why}
        </div>
      </div>
    </WidgetContainer>
  );
}
