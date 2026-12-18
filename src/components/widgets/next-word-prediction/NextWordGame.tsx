"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

const SENTENCES = [
  { text: "Кот сидел на", answers: ["коврике", "полу", "стуле", "кровати", "диване", "окне", "подоконнике"], note: "Просто — наверняка вы легко угадали!" },
  { text: "Столица Франции —", answers: ["Париж"], note: "Только один верный ответ. Чтобы его предсказать, нужно ЗНАТЬ этот факт." },
  { text: "Она открыла письмо и начала", answers: ["читать", "плакать", "улыбаться", "смеяться", "дрожать"], note: "Много подходящих вариантов — для точного предсказания нужно понимать эмоции и контекст." },
  { text: "Учёный открыл новый", answers: ["вид", "элемент", "ген", "метод", "закон", "вирус", "минерал"], note: "Нужно знать, что именно открывают учёные." },
  { text: "Я не мог поверить, насколько это", answers: ["быстро", "красиво", "просто", "сложно", "странно", "здорово", "легко", "трудно"], note: "Подойдёт почти что угодно — некоторые контексты очень открытые." },
  { text: "Два плюс два равно", answers: ["четыре", "четырём", "4"], note: "Математика! Предсказателю следующего слова нужно понимать и арифметику." },
  { text: "Собака погналась за", answers: ["кошкой", "котом", "мячом", "зайцем", "белкой", "машиной", "палкой"], note: "Здравый смысл о том, за кем гоняются собаки." },
  { text: "В 1969 году человек впервые ступил на", answers: ["Луну", "луну"], note: "Знание истории — просто из задачи предсказания текста!" },
];

export function NextWordGame() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const resetState = useCallback(() => {
    setCurrentIdx(0);
    setGuess("");
    setChecked(false);
    setScore(0);
    setFinished(false);
  }, []);

  const sentence = SENTENCES[currentIdx];
  const isCorrect = sentence
    ? sentence.answers.some((a) => a.toLowerCase() === guess.trim().toLowerCase())
    : false;

  const handleCheck = () => {
    if (!guess.trim()) return;
    setChecked(true);
    if (isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= SENTENCES.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setGuess("");
      setChecked(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (!checked) {
        handleCheck();
      } else if (!finished) {
        handleNext();
      }
    }
  };

  return (
    <WidgetContainer
      title="Угадай следующее слово"
      description="Сможете ли вы предсказать, что будет дальше? Посмотрим, что для этого нужно."
      onReset={resetState}
    >
      {finished ? (
        <div className="space-y-4 text-center">
          <div className="text-2xl font-bold text-foreground">
            {score} / {SENTENCES.length}
          </div>
          <div className="text-sm text-muted">
            Вы угадали {score} из {SENTENCES.length}.
          </div>
          <div className="mx-auto max-w-md rounded-lg bg-surface px-4 py-3 text-left text-sm text-foreground">
            Чтобы хорошо предсказывать следующее слово, нужно понимать{" "}
            <span className="font-semibold">грамматику</span>,{" "}
            <span className="font-semibold">факты о мире</span>,{" "}
            <span className="font-semibold">эмоции</span> и{" "}
            <span className="font-semibold">здравый смысл</span>. Модель, которая
            хорошо справляется с этим, неизбежно выучила очень многое о языке — и о
            мире.
          </div>
          <button
            onClick={resetState}
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
          >
            Сыграть ещё раз
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs text-muted">
            <span>
              Вопрос {currentIdx + 1} из {SENTENCES.length}
            </span>
            <span className="font-mono">
              Счёт: {score}/{currentIdx + (checked ? 1 : 0)}
            </span>
          </div>

          {/* Sentence */}
          <div className="rounded-lg bg-surface px-4 py-3 text-base text-foreground">
            {sentence.text}{" "}
            <span className="inline-block w-20 border-b-2 border-accent text-center font-mono text-accent">
              {checked ? guess.trim() || "___" : "___"}
            </span>
          </div>

          {/* Input area */}
          {!checked ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Введите ваш вариант..."
                className="flex-1 rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent/30"
                autoFocus
              />
              <button
                onClick={handleCheck}
                disabled={!guess.trim()}
                className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark disabled:opacity-40"
              >
                Проверить
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Result */}
              {isCorrect ? (
                <div className="flex items-center gap-2 rounded-md bg-green-50 px-3 py-2 text-sm font-medium text-green-700">
                  <span className="text-lg">&#10003;</span> Отлично! &laquo;{guess.trim()}&raquo; —
                  прекрасное предсказание.
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="rounded-md bg-error/10 px-3 py-2 text-sm text-error">
                    Варианта &laquo;{guess.trim()}&raquo; нет в нашем списке. Частые ответы:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sentence.answers.map((a) => (
                      <span
                        key={a}
                        className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Note */}
              <div className="text-xs text-muted italic">{sentence.note}</div>

              {/* Next button */}
              <button
                onClick={handleNext}
                className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
              >
                {currentIdx + 1 >= SENTENCES.length ? "Посмотреть результаты" : "Далее"}
              </button>
            </div>
          )}
        </div>
      )}
    </WidgetContainer>
  );
}
