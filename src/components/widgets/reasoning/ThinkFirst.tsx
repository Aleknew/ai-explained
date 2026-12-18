"use client";

import { useState } from "react";
import { ChatMessage } from "@/components/widgets/shared/ChatMessage";
import { WidgetContainer } from "@/components/widgets/shared/WidgetContainer";
import { WidgetTabs } from "@/components/widgets/shared/WidgetTabs";
import { getReasoningExample, reasoningExamples } from "./reasoningExamples";

export function ThinkFirst() {
  const [exampleId, setExampleId] = useState(reasoningExamples[0].id);
  const example = getReasoningExample(exampleId);

  return (
    <WidgetContainer
      title="Размышление перед ответом"
      description="Сначала модель пишет сама себе — в сообщении, которое человек никогда не видит."
      onReset={() => setExampleId(reasoningExamples[0].id)}
    >
      <WidgetTabs
        tabs={reasoningExamples.map((e) => ({ id: e.id, label: e.label }))}
        activeTab={exampleId}
        onTabChange={setExampleId}
      />

      <div className="space-y-3">
        <ChatMessage
          sender="Человек"
          kind="human"
          hidden={false}
          text={example.question}
        />
        <ChatMessage
          sender="Модель, размышляет"
          kind="model"
          hidden
          text={example.trace.join("\n")}
        />
        <ChatMessage
          sender="Модель"
          kind="model"
          hidden={false}
          text={example.answer}
        />
      </div>

      <p className="mt-4 text-base leading-relaxed text-foreground">
        Сообщение в пунктирной рамке — это разговор модели с самой собой. Оно
        предсказывается токен за токеном точно так же, как и ответ, а затем модель
        перечитывает его перед тем, как написать сам ответ.
      </p>
    </WidgetContainer>
  );
}
