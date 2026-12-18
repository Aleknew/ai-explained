/**
 * Hand-authored walkthroughs of the main post-training approaches.
 *
 * Each approach follows the same shape: a one-line summary of the idea, a
 * minimal illustration of it, and a smaller note underneath for the
 * subtleties. The illustration differs per approach because the approaches
 * genuinely differ. Writing an ideal answer produces no score at all; a rater
 * produces a comparison, not a number; a checker produces a bare pass or fail.
 * Nothing here comes from a real model or a real rater.
 */

export const sharedPrompt =
  "Рубашка стоит $40 после скидки 20%. Какой была первоначальная цена?";

const correctAnswer =
  "$50. $40 — это 80% от первоначальной цены, значит 40 ÷ 0,8 = 50.";

const confidentlyWrong =
  "$48. Прибавляем скидку 20% обратно: 40 + (20% от 40) = 48.";

/** A written response used as the training target. No score involved. */
export interface TargetVisual {
  type: "target";
  prompt: string;
  response: string;
}

/** Two responses, one of which a person chose. */
export interface PairVisual {
  type: "pair";
  prompt: string;
  options: { id: "A" | "B"; response: string }[];
  chosen: "A" | "B";
}

/** A rule, a response, and a model's verdict on whether the rule was met. */
export interface JudgeVisual {
  type: "judge";
  rule: string;
  prompt: string;
  /** Whose response this is, since two separate models are involved. */
  responseLabel: string;
  /** Who is judging, and what they were asked. */
  verdictLabel: string;
  response: string;
  verdict: string;
  passed: boolean;
}

/** A real conversation, and the signal read out of what the user said next. */
export interface UsageVisual {
  type: "usage";
  turns: { role: "user" | "assistant"; text: string }[];
  /** What the pipeline concludes from the last user turn. */
  signal: string;
  good: boolean;
}

/** A proposed solution, and the steps that verify it. */
export interface CheckVisual {
  type: "check";
  prompt: string;
  response: string;
  /** Each step of checking the proposed answer against the question. */
  steps: string[];
  verdict: string;
  passed: boolean;
}

export type Visual =
  | TargetVisual
  | PairVisual
  | JudgeVisual
  | UsageVisual
  | CheckVisual;

export interface Approach {
  id: string;
  /** Tab label. */
  label: string;
  /** One or two sentences. This is all the prominent text an approach gets. */
  intro: string;
  visual: Visual;
  /** What training does with what the illustration produced. One line. */
  outcome: string;
  /** Smaller text at the bottom: the subtleties and who does this. */
  note: string;
}

export const approaches: Approach[] = [
  {
    id: "ideal",
    label: "Написать идеальный ответ",
    intro:
      "Заплатить людям, чтобы они написали нужный ответ, и обучить модель воспроизводить его.",
    visual: {
      type: "target",
      prompt: sharedPrompt,
      response: correctAnswer,
    },
    outcome:
      "Написанный текст становится целевым ответом, а обучение сводится к тому же предсказанию следующего слова, что и на предобучении.",
    note: "Это называется контролируемым дообучением (SFT) — первый этап создания InstructGPT. Ограничение здесь — стоимость: каждый такой ответ пишет человек, и написанный вариант ничего не говорит о тех ответах, которые никто не писал.",
  },
  {
    id: "comparison",
    label: "Дать оценщику выбрать лучший",
    intro:
      "Показать человеку два ответа на один вопрос и спросить, какой из них лучше.",
    visual: {
      type: "pair",
      prompt: sharedPrompt,
      options: [
        { id: "A", response: confidentlyWrong },
        { id: "B", response: correctAnswer },
      ],
      chosen: "B",
    },
    outcome:
      "Модель обучают делать ответы, похожие на выбранный, более вероятными, а похожие на отклонённый — менее вероятными. Но человеческие оценки медленны и дороги, а для настройки модели их нужно очень много. Поэтому эти выборы используют один раз — чтобы обучить вторую модель, которая предсказывает, какой ответ предпочёл бы человек, и уже она оценивает миллионы ответов, которых люди никогда не видели. Весь подход называется RLHF — обучение с подкреплением на основе отзывов людей.",
    note: "Использовался для InstructGPT и Llama 2. Оценщики работают быстро и не всегда пересчитывают арифметику, поэтому уверенный, дружелюбный, но неверный ответ выигрывает чаще, чем следовало бы, и всё, что обучено на этих оценках, наследует эту ошибку.",
  },
  {
    id: "constitution",
    label: "Поручить оценку модели",
    intro:
      "Записать правила, а затем поручить второй копии той же модели проверять ответы на соответствие им.",
    visual: {
      type: "judge",
      rule: "Ответ должен действительно отвечать на заданный вопрос.",
      prompt: sharedPrompt,
      responseLabel: "Ответ модели A на вопрос",
      verdictLabel: "Модель B оценивает, соблюла ли модель A конституцию",
      response:
        "Скидки в процентах постоянно всех путают! Главное — помнить, что цена со скидкой составляет долю от первоначальной цены.",
      verdict: "Нет. Здесь не названа цена, поэтому ответа на вопрос нет.",
      passed: false,
    },
    outcome:
      "Оценить ответ намного проще, чем написать его, поэтому модель способна надёжно проверять работу, которую сама не смогла бы надёжно выполнить. Затем этот вердикт используется точно так же, как человеческая оценка, но обходится в доли стоимости работы человека.",
    note: "Конституционный ИИ (Constitutional AI) от Anthropic. Модель A и модель B — обычно два отдельных запуска одной и той же модели с разными задачами. Модель A никогда не видит конституцию: её обучают следовать этим правилам по умолчанию, а не зачитывают их каждый раз. В настоящей конституции много принципов, а не один, и когда они меняются, правят сам документ.",
  },
  {
    id: "usage",
    label: "Смотреть на реакцию пользователей",
    intro:
      "Чат-продукты видят миллиарды реальных диалогов, и по следующему сообщению часто понятно, доволен ли пользователь ответом.",
    visual: {
      type: "usage",
      turns: [
        { role: "user", text: sharedPrompt },
        {
          role: "assistant",
          text: "Задачи на проценты вроде этой встречаются часто. Главное здесь — понять, от какой именно цены берётся процент.",
        },
        { role: "user", text: "ты не ответил на мой вопрос" },
      ],
      signal: "Пользователь сказал, что ответа на вопрос не получил, значит ответ был плохим.",
      good: false,
    },
    outcome:
      "Это самый массовый сигнал из всех возможных. Его слабость в том, что он измеряет, остался ли пользователь доволен, а не верен ли ответ: если опираться на него слишком сильно, модель учится льстить пользователю — этот сбой называют угодливостью (sycophancy).",
    note: "Потребительские чат-сервисы обычно обучаются на диалогах, если вы не отключите это в настройках; бизнес- и API-тарифы, как правило, этого не делают.",
  },
  {
    id: "checker",
    label: "Проверить ответ",
    intro:
      "Для математики, кода и головоломок предложенный ответ можно проверить по самому условию задачи.",
    visual: {
      type: "check",
      prompt:
        "Какие два целых числа, кроме 1, при умножении дают 8 051?",
      response: "83 и 97.",
      steps: [
        "Берём предложенный ответ: 83 и 97.",
        "Перемножаем их: 83 × 97 = 8 051.",
        "Это то самое число из условия, значит ответ верный.",
      ],
      verdict: "Проверено. Оценка: 1.",
      passed: true,
    },
    outcome:
      "Чтобы найти ответ, нужно искать делитель. Чтобы проверить его, достаточно одного умножения. Модели часто гораздо проще проверить, хорош ли ответ, чем сразу выдать правильный.",
    note: "Это называется обучением с подкреплением на проверяемых наградах (RLVR), подробно описанным для DeepSeek-R1. Неверный ответ отсеивается так же быстро: 89 × 91 даёт 8 099, а не 8 051. То есть оценка — это просто 1 или 0 без всякого субъективного мнения, и её можно получать миллионы раз за ночь. Это работает только там, где ответ можно сверить с чем-то объективным, что отсекает большую часть обычных вопросов к чат-модели. Но там, где это работает, огромный объём таких проверок и сделал возможными рассуждающие модели.",
  },
];

export function getApproach(id: string): Approach {
  return approaches.find((a) => a.id === id) ?? approaches[0];
}
