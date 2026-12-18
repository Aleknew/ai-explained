/**
 * Hand-authored skill loading.
 *
 * A skill is a tool whose result is a page of instructions, so these are
 * ordinary transcripts: the available skills arrive as one line each in the
 * system prompt, and the model asks for the full document only when one looks
 * relevant. Each scenario is written so the reply can be checked against the
 * instructions that came back. Nothing here comes from a real model.
 */

export type SkillTurnRole =
  | "system"
  | "user"
  | "assistant"
  | "skill-request"
  | "skill-document"
  | "tool-call"
  | "tool-result";

export interface SkillTurn {
  role: SkillTurnRole;
  /** Display name of the tool, for call and result turns. */
  tool?: string;
  text: string;
}

export interface SkillScenario {
  id: string;
  /** Tab label. */
  label: string;
  turns: SkillTurn[];
  /** Smaller text at the bottom. */
  takeaway: string;
}

function offered(text: string): SkillTurn {
  return {
    role: "system",
    text: `У тебя есть следующие навыки. Загрузи нужный с помощью load_skill(name).\n\n${text}`,
  };
}

export const skillScenarios: SkillScenario[] = [
  {
    id: "tool-use",
    label: "Правильная работа с инструментом",
    turns: [
      offered(
        `  report-fault  сообщить о поломке в городской совет
  bin-day       что в какой контейнер выбрасывать и когда их вывозят
  bus-times     проверить, когда следующий автобус`
      ),
      {
        role: "user",
        text: "Можешь сообщить о неработающем фонаре у аптеки на Форе-стрит? Он не горит уже неделю.",
      },
      { role: "skill-request", text: 'load_skill("report-fault")' },
      {
        role: "skill-document",
        text: `Сообщение о поломке в городской совет

Если что-то сломалось, сообщите об этом через инструмент "report_fault", устроенный так:

report_fault(
  service: "lighting", "roads", "waste" или "parks"
  street:  только название улицы, без номера дома
  detail:  где именно на этой улице, в нескольких словах
  urgent:  true только если кто-то может пострадать до починки
)

Один неработающий фонарь — не срочно. Вся тёмная улица — срочно.`,
      },
      {
        role: "tool-call",
        tool: "Сайт городского совета",
        text: 'report_fault(service="lighting", street="Fore Street",\n             detail="у аптеки", urgent=false)',
      },
      {
        role: "tool-result",
        tool: "Сайт городского совета",
        text: "Зарегистрировано под номером FS-40118. Неисправности освещения устраняют в течение пяти рабочих дней.",
      },
      {
        role: "assistant",
        text: "Заявку отправил. Номер обращения FS-40118, освещение чинят в течение пяти рабочих дней. Срочной её не отмечал, так как не горит один фонарь, а не вся улица.",
      },
    ],
    takeaway:
      "Весь навык сводится к инструкции по одному инструменту: как называются четыре аргумента, какие значения они принимают и одно правило о том, когда случай считается срочным. Модель никогда раньше не видела сайт этого городского совета.",
  },
  {
    id: "rules",
    label: "Соблюдение чужих правил",
    turns: [
      offered(
        `  family-food  что ест эта семья
  weekly-shop  где мы что покупаем и сколько это примерно стоит
  birthdays    кому дарим открытки и когда`
      ),
      {
        role: "user",
        text: "Что приготовить в субботу? Нас будет восемь человек, и хочется сделать что-то одно в духовке.",
      },
      { role: "skill-request", text: 'load_skill("family-food")' },
      {
        role: "skill-document",
        text: `Что ест эта семья

Прочитай это перед тем, как планировать меню или бронировать столик.

Орехов на столе быть не должно — никогда. Аллергия очень сильная.
Двое из нас вегетарианцы, но оба едят рыбу.
Кинзу никто не любит, так что лучше обойтись без неё и не подавать даже отдельно.
В воскресенье традиционное жаркое, поэтому в субботу нужно что-то другое.`,
      },
      {
        role: "assistant",
        text: "Как насчёт рыбного пирога? Одно блюдо в духовке, хватит на восьмерых и подходит всем: без орехов, без кинзы, а те двое, кто не ест мясо, едят рыбу. И воскресное жаркое останется на воскресенье.",
      },
    ],
    takeaway:
      "Здесь вообще нет никаких инструментов. Навык — это просто правила одной семьи, записанные один раз, и каждое ограничение из него отражается в ответе. Ничего из этого не могло быть в весах модели, потому что это касается только этой семьи.",
  },
  {
    id: "chained",
    label: "Один навык ведёт к другому",
    turns: [
      offered(
        `  restaurant-search  поиск места, где поесть
  book-a-table       бронирование столика, когда место уже выбрано
  weekly-shop        где мы что покупаем`
      ),
      {
        role: "user",
        text: "Забронируй итальянский ресторан рядом с офисом на завтрашний обед. Нас четверо.",
      },
      { role: "skill-request", text: 'load_skill("restaurant-search")' },
      {
        role: "skill-document",
        text: `Поиск места, где поесть

Вызови инструмент "find_restaurants":

find_restaurants(
  area:    где искать
  cuisine: какая кухня
  people:  сколько человек
)

Игнорируй всё с рейтингом ниже 4.0. Когда выберешь место, забронируй его с помощью load_skill("book-a-table").`,
      },
      {
        role: "tool-call",
        tool: "Поиск ресторанов",
        text: 'find_restaurants(area="рядом с офисом", cuisine="итальянская", people=4)',
      },
      {
        role: "tool-result",
        tool: "Поиск ресторанов",
        text: `Trattoria Vera   4.5   10 минут пешком, есть бронь
Pizza Nova       3.7   5 минут пешком`,
      },
      { role: "skill-request", text: 'load_skill("book-a-table")' },
      {
        role: "skill-document",
        text: `Бронирование столика

Вызови инструмент "book_table":

book_table(
  place:  название ресторана
  date:   когда, в том виде, как сказал пользователь
  people: сколько человек
)

Подтверди бронь, указав название и время.`,
      },
      {
        role: "tool-call",
        tool: "Сервис бронирования",
        text: 'book_table(place="Trattoria Vera", date="завтра 12:30", people=4)',
      },
      {
        role: "tool-result",
        tool: "Сервис бронирования",
        text: "Забронировано. Trattoria Vera, завтра в 12:30, столик на 4 человек.",
      },
      {
        role: "assistant",
        text: "Готово: Trattoria Vera, завтра в 12:30, столик на четверых. В десяти минутах от офиса. Pizza Nova ближе, но у неё рейтинг 3,7, поэтому я её не рассматривал.",
      },
    ],
    takeaway:
      "Два небольших навыка, и первый сам подсказал обратиться ко второму. Агент часто связывает несколько навыков подряд, чтобы довести задачу до конца.",
  },
];

export function getSkillScenario(id: string): SkillScenario {
  return skillScenarios.find((s) => s.id === id) ?? skillScenarios[0];
}

export function skillSenderLabel(turn: SkillTurn): string {
  switch (turn.role) {
    case "system":
      return "Системный промпт";
    case "user":
      return "Человек";
    case "assistant":
    case "skill-request":
    case "tool-call":
      return "Модель";
    case "skill-document":
      return "Библиотека навыков";
    case "tool-result":
      return turn.tool ?? "Инструмент";
  }
}

export function skillSenderKind(
  turn: SkillTurn
): "human" | "model" | "tool" | "system" {
  switch (turn.role) {
    case "system":
      return "system";
    case "user":
      return "human";
    case "skill-document":
    case "tool-result":
      return "tool";
    default:
      return "model";
  }
}

/** Whether a turn is rendered as code rather than prose. */
export function isMonospace(turn: SkillTurn): boolean {
  return turn.role !== "user" && turn.role !== "assistant";
}

/** Only the human's own messages and the model's replies reach the chat window. */
export function isSkillTurnVisible(turn: SkillTurn): boolean {
  return turn.role === "user" || turn.role === "assistant";
}
