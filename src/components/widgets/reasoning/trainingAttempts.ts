/**
 * Hand-authored attempts at one problem.
 *
 * Reasoning models are trained by letting the model try the same problem many
 * times, checking only the final answer, and pushing the whole attempt up or
 * down accordingly. Nobody marks the working. These four attempts are written
 * so the habits that survive are visible in the ones that got there.
 */

export interface Attempt {
  id: string;
  /** The model's hidden thinking messages, one line per step. */
  trace: string[];
  answer: string;
  correct: boolean;
  /** What this attempt did that the others did not. */
  note: string;
}

export const problem =
  "Я задумал двузначное число. Оно делится на 7, а сумма его цифр равна 11. Что это за число?";

export const correctAnswer = "56";

/** What the checker does, which is all it does. */
export const check = "56 ÷ 7 = 8 и 5 + 6 = 11.";

export const attempts: Attempt[] = [
  {
    id: "digit-sum",
    trace: [
      "Двузначные числа, сумма цифр которых равна 11: 29, 38, 47, 56, 65, 74, 83, 92.",
      "Вот весь список. Возьму 65.",
    ],
    answer: "65",
    correct: false,
    note: "Забыла проверить, делится ли число на 7. У каждого числа в списке сумма цифр равна 11, и модель выбрала одно из них, так и не проверив вторую часть условия.",
  },
  {
    id: "gave-up",
    trace: [
      "Кратные 7: 7, 14, 21, 28, 35, 42, 49.",
      "Суммы цифр: 7, 5, 3, 10, 8, 6, 13. Ни одна не равна 11.",
      "Значит, такого числа нет.",
    ],
    answer: "такого числа нет",
    correct: false,
    note: "Выписала недостаточно чисел, кратных 7. Остановилась на 49 и не дошла до 56, которое и было бы правильным ответом.",
  },
  {
    id: "checked",
    trace: [
      "Переберём все двузначные числа, кратные 7, и каждый раз сложим цифры.",
      "14 → 5. 21 → 3. 28 → 10. 35 → 8. 42 → 6. 49 → 13. 56 → 11.",
      "56 подходит. Проверим дальше на случай, если есть ещё: 63 → 9, 70 → 7, 77 → 14, 84 → 12, 91 → 10, 98 → 17.",
      "Больше ни одно не даёт 11, значит 56 — единственный ответ.",
    ],
    answer: "56",
    correct: true,
    note: "Проверила все двузначные числа, кратные 7, и продолжила перебор до конца, чтобы убедиться, что 56 — единственное решение.",
  },
];

/** Training pushes an attempt up when the answer checks out, and down when it does not. */
export function direction(attempt: Attempt): "up" | "down" {
  return attempt.correct ? "up" : "down";
}

export function countCorrect(list: Attempt[] = attempts): number {
  return list.filter((a) => a.correct).length;
}
