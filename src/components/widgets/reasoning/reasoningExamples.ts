/**
 * Hand-authored reasoning traces.
 *
 * The traces are written to look like what reasoning models actually produce:
 * plain first-person working, false starts included, not a tidy proof. They
 * are illustrations, not transcripts from a real model.
 */

export interface ReasoningExample {
  id: string;
  label: string;
  question: string;
  /** The hidden working, one line per step. */
  trace: string[];
  answer: string;
}

export const reasoningExamples: ReasoningExample[] = [
  {
    id: "bat",
    label: "Бита и мяч",
    question:
      "Бита и мяч вместе стоят $1,10. Бита стоит на $1,00 дороже мяча. Сколько стоит мяч?",
    trace: [
      "Мяч = x, бита = x + 1,00.",
      "Тогда x + (x + 1,00) = 1,10, откуда 2x = 0,10, значит x = 0,05.",
      "Очевидный ответ — 10 центов, но проверим: если мяч стоит 0,10, то бита — 1,10, а вместе 1,20. Многовато.",
      "Проверим 0,05: бита — 1,05, сумма — 1,10, а разница ровно 1,00. Сходится.",
    ],
    answer: "5 центов. Тогда бита стоит $1,05 — на $1,00 больше, а вместе они дают $1,10.",
  },
  {
    id: "letters",
    label: "Подсчёт букв",
    question: "Сколько раз буква r встречается в слове strawberry?",
    trace: [
      "Я не вижу буквы напрямую. Слово приходит как один или два токена, поэтому нужно выписать его по буквам и пронумеровать по ходу дела.",
      "1: s\n2: t\n3: r\n4: a\n5: w\n6: b\n7: e\n8: r\n9: r\n10: y",
      "Теперь выберем буквы r: 3, 8 и 9.",
      "Итого три штуки.",
    ],
    answer: "Три раза. В слове s-t-r-a-w-b-e-r-r-y одна r в середине и ещё две подряд ближе к концу.",
  },
  {
    id: "recipe",
    label: "Масштабирование рецепта",
    question:
      "На блюдо из риса на 4 человек нужно 300 г риса и 25 минут готовки. Что понадобится на 6 человек?",
    trace: [
      "6 человек — это в 1,5 раза больше, чем 4, значит риса нужно 300 × 1,5 = 450 г.",
      "Сделать то же самое со временем? 25 × 1,5 = 37,5 минуты.",
      "Нет, это ошибка. Рис варится, впитывая воду, и время варки зависит от толщины слоя в кастрюле, а не от общего объёма.",
      "Так что время останется примерно тем же. Может, на пару минут дольше, если в кастрюле станет тесно.",
    ],
    answer:
      "450 г риса и примерно те же 25 минут. Время варки здесь не растёт пропорционально количеству, хотя может понадобиться кастрюля пошире.",
  },
];

export function getReasoningExample(id: string): ReasoningExample {
  return (
    reasoningExamples.find((e) => e.id === id) ?? reasoningExamples[0]
  );
}
