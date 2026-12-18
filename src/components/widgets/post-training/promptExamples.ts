/**
 * Hand-authored prompt and completion pairs.
 *
 * Most of them are not questions. A prompt is any piece of text at all, and
 * the completion is whatever plausibly comes next. The question at the end is
 * there to make the point that asking something is not a special mode: it is
 * one more piece of text to carry on from.
 */

export interface PromptExample {
  id: string;
  /** What kind of text this is, so the variety is visible at a glance. */
  kind: string;
  prompt: string;
  completion: string;
}

export const promptExamples: PromptExample[] = [
  {
    id: "fact",
    kind: "Оборванная фраза",
    prompt: "Столица Франции —",
    completion:
      " Париж, расположенный на реке Сене на севере страны.",
  },
  {
    id: "recipe",
    kind: "Список",
    prompt: "Ингредиенты: 200 г пшеничной муки, 2 яйца,",
    completion: " 300 мл молока, щепотка соли и сливочное масло для жарки.",
  },
  {
    id: "code",
    kind: "Код",
    prompt: "def add(a, b):",
    completion: "\n    return a + b",
  },
  {
    id: "letter",
    kind: "Письмо",
    prompt:
      "Уважаемая госпожа Уитфилд,\n\nБлагодарю за Ваше письмо от 14 марта. Пишу, чтобы",
    completion:
      " подтвердить, что работа будет завершена до конца месяца.",
  },
  {
    id: "story",
    kind: "История",
    prompt: "В деревне у подножия горы жила девочка, которая",
    completion: " ничего на свете не боялась, чем очень тревожила свою мать.",
  },
  {
    id: "question",
    kind: "Вопрос",
    prompt: "Как не дать закваске заплесневеть?",
    completion:
      " Держите банку в чистоте, соскребайте стенки после каждой подкормки и выбрасывайте всё целиком, если заметите пушистый налёт.",
  },
];
