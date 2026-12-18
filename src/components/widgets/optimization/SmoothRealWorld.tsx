"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

interface Example {
  id: string;
  label: string;
  smooth: boolean;
  tweak: string;
  result: string;
  why: string;
}

const SMOOTH_EXAMPLES: Example[] = [
  {
    id: "runner",
    label: "Бегун",
    smooth: true,
    tweak: "Бегун пробует делать шаг чуть длиннее",
    result: "Его время меняется на долю секунды",
    why: "Небольшое изменение техники даёт небольшое изменение результата — и бегун сразу понимает, помогла ли правка.",
  },
  {
    id: "writer",
    label: "Писатель",
    smooth: true,
    tweak: "Писатель добавляет чуть больше деталей в сцену",
    result: "Читатели оценивают рассказ чуть выше или чуть ниже",
    why: "Небольшое изменение текста даёт небольшое изменение в том, насколько он нравится читателям — и автор понимает, что работает.",
  },
  {
    id: "evolution",
    label: "Эволюция",
    smooth: true,
    tweak: "Мутация делает ноги животного чуть длиннее",
    result: "Оно бегает чуть быстрее или чуть медленнее",
    why: "Малые генетические изменения дают малые изменения выживаемости — так естественный отбор получает полезную обратную связь.",
  },
  {
    id: "chef",
    label: "Повар",
    smooth: true,
    tweak: "Повар добавляет щепотку соли в рецепт",
    result: "Гости находят блюдо чуть вкуснее или чуть пересоленным",
    why: "Крошечное изменение рецепта даёт крошечное изменение вкуса — так повар может постепенно подобрать идеальную меру.",
  },
];

const NON_SMOOTH_EXAMPLES: Example[] = [
  {
    id: "lock",
    label: "Кодовый замок",
    smooth: false,
    tweak: "Вы пробуете код, который отличается от верного всего на одну цифру",
    result: "Замок остаётся закрыт — точно так же, как при полностью неверном коде",
    why: "То, что вы близко, не даёт никакой обратной связи. Единственный способ найти код — перебрать все комбинации или угадать.",
  },
  {
    id: "game",
    label: "Покупка игры",
    smooth: false,
    tweak: "Вам интересна игра, но вы не уверены, понравится ли она",
    result: "Нельзя купить её наполовину и постепенно разобраться — вы либо тратите деньги, либо нет",
    why: "Нет способа сделать маленькое изменение и получить небольшой отклик. Либо всё, либо ничего.",
  },
  {
    id: "nofeedback",
    label: "Игра без подсказок",
    smooth: false,
    tweak: "Вы слегка меняете стратегию в игре, которая говорит только «вы выиграли» или «вы проиграли»",
    result: "Вы получаете тот же выигрыш или проигрыш — без понятия, была ли новая стратегия почти верной или совсем провальной",
    why: "Не зная, насколько вы близки, нельзя понять, какие правки помогли. Приходится гадать вслепую вместо того, чтобы улучшаться шаг за шагом.",
  },
];

const GOOD_COLOR = "#22c55e";
const ERROR_COLOR = "#ef4444";

export function SmoothRealWorld() {
  const [selected, setSelected] = useState<Example>(SMOOTH_EXAMPLES[0]);

  const reset = useCallback(() => {
    setSelected(SMOOTH_EXAMPLES[0]);
  }, []);

  const color = selected.smooth ? GOOD_COLOR : ERROR_COLOR;

  return (
    <WidgetContainer
      title="Гладкое против негладкого в реальной жизни"
      description="Оптимизация работает только тогда, когда малые изменения дают полезную обратную связь"
      onReset={reset}
    >
      {/* Two rows of buttons */}
      <div className="mb-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-24 shrink-0 text-xs font-bold uppercase tracking-wide" style={{ color: GOOD_COLOR }}>Гладкое</span>
          {SMOOTH_EXAMPLES.map((e) => (
            <button
              key={e.id}
              onClick={() => setSelected(e)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                selected.id === e.id
                  ? "text-white"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
              style={selected.id === e.id ? { backgroundColor: GOOD_COLOR } : undefined}
            >
              {e.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-24 shrink-0 text-xs font-bold uppercase tracking-wide" style={{ color: ERROR_COLOR }}>Негладкое</span>
          {NON_SMOOTH_EXAMPLES.map((e) => (
            <button
              key={e.id}
              onClick={() => setSelected(e)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                selected.id === e.id
                  ? "text-white"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
              style={selected.id === e.id ? { backgroundColor: ERROR_COLOR } : undefined}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selected example */}
      <div className="space-y-2 rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm">
        <div className="flex gap-2">
          <span className="mt-0.5 shrink-0 font-bold" style={{ color }}>→</span>
          <div>
            <span className="font-semibold text-foreground">Небольшая правка: </span>
            <span className="text-muted">{selected.tweak}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="mt-0.5 shrink-0 font-bold" style={{ color }}>→</span>
          <div>
            <span className="font-semibold text-foreground">Результат: </span>
            <span className="text-muted">{selected.result}</span>
          </div>
        </div>
        <div className="text-xs text-muted italic">
          {selected.why}
        </div>
      </div>
    </WidgetContainer>
  );
}
