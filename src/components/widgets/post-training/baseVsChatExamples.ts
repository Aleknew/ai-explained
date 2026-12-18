/**
 * Hand-authored base-model / chat-model completions.
 *
 * Nothing here comes from a real model. Each base completion is written to be
 * a plausible continuation of a document that could contain the prompt.
 *
 * Each prompt has two: one you would want and one you would not. That pairing
 * is the point. It is not that some questions get answered and others do not.
 * For almost any prompt both continuations are plausible, and which one you
 * get is not something the base model has any opinion about. Post-training is
 * what puts a thumb on the scale.
 */

export interface CompletionExample {
  id: string;
  /** Short label for the picker, naming the way this one can go wrong. */
  label: string;
  prompt: string;
  /** A continuation you would not want, and why it is plausible anyway. */
  sideways: string;
  /** A continuation you would want. Just as plausible, from the same model. */
  helpful: string;
  /** Why both of them are things this model might write. */
  note: string;
}

export const completionExamples: CompletionExample[] = [
  {
    id: "more-questions",
    label: "Задаёт ещё вопросы",
    prompt: "Как не дать закваске заплесневеть?",
    sideways: `
Как часто нужно подкармливать закваску?
Почему закваска пахнет ацетоном?
Можно ли хранить закваску в холодильнике?

Посмотреть все 47 вопросов на нашем форуме о выпечке →`,
    note:
      "Оба варианта — то, что может написать эта модель. Такой вопрос встречается на страницах с ответами на него, а также на форумах и в списках частых вопросов, полных других вопросов. Ничто в самой модели не заставляет её предпочитать один тип страниц другому.",
    helpful: `Держите банку в чистоте и соскребайте стенки после каждой подкормки. Сухие подтёки выше уровня закваски — именно там обычно заводится плесень. Подкармливайте чаще, если появился резкий запах, и раз в неделю перекладывайте в чистую банку. Если заметите пушистый налёт, выбрасывайте всё целиком, а не размешивайте.`,
  },
  {
    id: "both-sides",
    label: "Пишет и за вас тоже",
    prompt: "Можете посоветовать книгу о программе «Аполлон»?",
    sideways: `
Обычно начинают с книги Эндрю Чайкина «Человек на Луне».

Спасибо. А есть что-нибудь покороче?

«Неся огонь» Майкла Коллинза. Примерно вдвое короче, и он сам там был.

А что-нибудь для десятилетнего ребёнка?

«Команда Луны» Кэтрин Тиммеш рассчитана на этот возраст и очень хорошо рассказывает о`,
    note:
      "Оба варианта правдоподобны. На многих страницах просто отвечают на этот вопрос; на других приведены целые диалоги, а диалог продолжается и после первого ответа. Ничто не сообщило модели, что её реплика закончилась.",
    helpful: `Обычно советуют книгу Эндрю Чайкина «Человек на Луне». Она охватывает все пилотируемые миссии и опирается на интервью почти со всеми летавшими астронавтами. Книга Майкла Коллинза «Неся огонь» короче и написана ярче, хотя в ней описаны только его собственные полёты.`,
  },
  {
    id: "no-stopping",
    label: "Не останавливается",
    prompt: "Какая самая высокая гора в мире?",
    sideways: `
Эверест — 8 849 м, на границе Непала и Китая.

2. К2 — 8 611 м
3. Канченджанга — 8 586 м
4. Лхоцзе — 8 516 м

Поделиться статьёй    ·    Распечатать    ·    Сохранить

Опубликовано в разделах «География», «Списки». Предыдущая статья: 10 самых глубоких озёр Земли →`,
    note:
      "Оба варианта правдоподобны. Ответ в обоих случаях одинаковый, разница в том, что идёт после него. На веб-странице после ответа обычно есть продолжение, и у модели нет причины считать сам ответ концом текста.",
    helpful: `Эверест — 8 849 м над уровнем моря, на границе Непала и Китая. Если измерять от основания до вершины, а не от уровня моря, выше будет Мауна-Кеа, но большая её часть скрыта под водой.`,
  },
  {
    id: "any-voice",
    label: "Копирует автора страницы",
    prompt: "Безопасно ли разогревать рис повторно?",
    sideways: `
Да, с рисом всё нормально, я свой по два-три раза грею и ни разу проблем не было.

    Ответ · 14

То же самое, двадцать лет так делаю. Это всё миф, который придумали

    Ответ · 6

Вообще-то надо быть осторожнее, у меня двоюродный брат в больницу попал после`,
    note:
      "Оба варианта правдоподобны. На этот вопрос аккуратно отвечают на медицинских сайтах и самоуверенно — а порой ошибочно — в ветках форумов. Предсказывать вероятные следующие слова — значит подражать тому, кто с наибольшей вероятностью написал бы такую страницу, и ничто не отдаёт предпочтения точному ответу.",
    helpful: `Разогревать рис безопасно, если его быстро остудили и убрали в холодильник. Риск возникает, когда рис долго стоит при комнатной температуре — тогда размножаются споры Bacillus cereus. Остудите его в течение часа, храните не дольше суток и разогревайте один раз до полной горячести.`,
  },
];

export function getExample(id: string): CompletionExample {
  return completionExamples.find((e) => e.id === id) ?? completionExamples[0];
}

/**
 * The text the model is actually completing. A base model is handed the raw
 * prompt. A chat model is handed the same words wrapped in the role markers
 * of a chat template, with the assistant marker left open at the end, which is
 * the arrangement post-training taught it to answer in.
 */
export function buildPrefix(
  example: CompletionExample,
  mode: "base" | "chat"
): string {
  if (mode === "base") return example.prompt;
  return `<|user|>${example.prompt}\n<|assistant|>`;
}
