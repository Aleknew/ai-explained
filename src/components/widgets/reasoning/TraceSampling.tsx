"use client";

import { useState } from "react";
import { ChatMessage } from "@/components/widgets/shared/ChatMessage";
import { WidgetContainer } from "@/components/widgets/shared/WidgetContainer";
import { WidgetTabs } from "@/components/widgets/shared/WidgetTabs";
import { attempts, correctAnswer, problem } from "./trainingAttempts";

export function TraceSampling() {
  const [attemptId, setAttemptId] = useState(attempts[0].id);
  const attempt = attempts.find((a) => a.id === attemptId) ?? attempts[0];

  return (
    <WidgetContainer
      title="Как обучается ход рассуждений"
      description="Одна и та же задача и три попытки её решить. Проверяется только итоговый ответ."
      onReset={() => setAttemptId(attempts[0].id)}
    >
      <WidgetTabs
        tabs={attempts.map((a, i) => ({ id: a.id, label: `Попытка ${i + 1}` }))}
        activeTab={attemptId}
        onTabChange={setAttemptId}
      />

      <div className="space-y-3">
        <ChatMessage sender="Человек" kind="human" hidden={false} text={problem} />
        <ChatMessage
          sender="Модель, размышляет"
          kind="model"
          hidden
          text={attempt.trace.join("\n")}
        />
        <ChatMessage
          sender="Модель"
          kind="model"
          hidden={false}
          text={attempt.answer}
        />
      </div>

      <div
        className={`mt-5 overflow-hidden rounded-lg border-2 ${
          attempt.correct
            ? "border-success bg-success/10"
            : "border-error bg-error/10"
        }`}
      >
        <div
          className={`px-4 py-3 text-lg font-bold ${
            attempt.correct ? "text-success" : "text-error"
          }`}
        >
          <span aria-hidden className="mr-2">
            {attempt.correct ? "✓" : "✕"}
          </span>
          {attempt.correct ? "Верно" : "Неверно"}
          <span className="ml-2 text-base font-medium text-foreground">
            {attempt.correct
              ? `ответ — ${correctAnswer}`
              : `правильный ответ — ${correctAnswer}`}
          </span>
        </div>
        <p className="border-t border-widget-border/60 px-4 py-3 text-base leading-relaxed text-foreground">
          {attempt.note}
        </p>
      </div>

      <p className="mt-4 text-base leading-relaxed text-foreground">
        Проверяющий алгоритм вообще не читает сообщения с размышлениями. Он лишь
        смотрит, дала ли модель правильный ответ в конце. В математических задачах
        проверить ответ обычно намного проще, чем найти его.
      </p>
    </WidgetContainer>
  );
}
