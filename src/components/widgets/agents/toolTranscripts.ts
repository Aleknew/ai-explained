/**
 * Hand-authored agent loops.
 *
 * Every turn below is a message in one conversation. The model writes the
 * replies and the tool calls; the tools write the results. The product shows
 * the human only the messages between them and the model, which is why an
 * agent looks like it acts when it only ever writes.
 */

export type TurnRole =
  | "system"
  | "user"
  | "assistant"
  | "tool-call"
  | "tool-result";

export interface Turn {
  role: TurnRole;
  /** Display name of the tool, for call and result turns. */
  tool?: string;
  text: string;
}

export interface Scenario {
  id: string;
  /** Tab label. */
  label: string;
  turns: Turn[];
  /** Smaller text at the bottom, carrying whatever is not obvious. */
  takeaway: string;
}

function offered(text: string): Turn {
  return {
    role: "system",
    text: `У тебя есть следующие инструменты.\n\n${text}`,
  };
}

export const scenarios: Scenario[] = [
  {
    id: "search",
    label: "Поиск информации",
    turns: [
      offered(
        `  get_weather(location, hours)  прогноз погоды для места
  get_time(place)               местное время в городе
  web_search(query)             поиск в интернете`
      ),
      {
        role: "user",
        text: "Сегодня днём в Бристоле будет дождь? Я еду домой на велосипеде в 6.",
      },
      {
        role: "tool-call",
        tool: "Служба погоды",
        text: 'get_weather(location="Bristol, UK", hours=12)',
      },
      {
        role: "tool-result",
        tool: "Служба погоды",
        text: "15:00 облачно, вероятность дождя 10%\n17:00 облачно, вероятность дождя 25%\n18:00 дождь, 70%\n20:00 дождь, 60%",
      },
      {
        role: "assistant",
        text: "Возьми дождевик. Сейчас сухо, но около шести вечера погода испортится — вероятность дождя 70% как раз к твоему выезду. Если выедешь на 45 минут раньше, скорее всего доберёшься сухим.",
      },
    ],
    takeaway:
      "Прогноза погоды никогда не было в весах модели. Он пришёл в виде текста, и модель прочитала его точно так же, как прочитала ваш вопрос. Модель и не вызывала ничего напрямую: она написала сообщение, а обвязка выполнила вызов от её имени.",
  },
  {
    id: "websearch",
    label: "Поиск в интернете",
    turns: [
      offered(
        `  web_search(query)  поиск в интернете, возвращает заголовки и ссылки
  fetch_page(url)    открыть одну страницу и вернуть её текст
  get_time(place)    местное время в городе`
      ),
      {
        role: "user",
        text: "Клифтонский висячий мост открыт для машин в эти выходные?",
      },
      {
        role: "tool-call",
        tool: "Поиск в интернете",
        text: 'web_search("Clifton Suspension Bridge закрытие эти выходные")',
      },
      {
        role: "tool-result",
        tool: "Поиск в интернете",
        text: '1. Информация о движении — Clifton Suspension Bridge Trust\n   cliftonbridge.org.uk/visit/traffic\n2. Посещение моста: часы работы и парковка\n   cliftonbridge.org.uk/visit\n3. Мост закрыт на четыре ночи — Bristol Post, 2019\n   bristolpost.co.uk/news/bridge-closure-8814',
      },
      {
        role: "tool-call",
        tool: "Чтение страницы",
        text: 'fetch_page("cliftonbridge.org.uk/visit/traffic")',
      },
      {
        role: "tool-result",
        tool: "Чтение страницы",
        text: "Информация о движении\n\nПлановое обслуживание. Мост будет закрыт для транспорта с 06:00 субботы до 18:00 воскресенья. Пешеходы и велосипедисты могут проходить свободно. Объезд обозначен через Камберленд-Бейсин.",
      },
      {
        role: "assistant",
        text: "Для машин — нет. На странице моста сообщается, что он закрыт для транспорта с 6 утра субботы до 6 вечера воскресенья из-за плановых работ, объезд — через Камберленд-Бейсин. Пешком или на велосипеде пройти можно.",
      },
    ],
    takeaway:
      "Поиск возвращает только заголовки и ссылки, а не готовые ответы, поэтому модель открывает страницу, которая с наибольшей вероятностью содержит ответ. Как только текст страницы вставлен в переписку, он становится обычным контекстом, и модель читает его так же, как сам вопрос.",
  },
  {
    id: "code",
    label: "Запуск кода",
    turns: [
      offered(
        `  run_python(code)   запустить короткую программу, возвращает её вывод
  web_search(query)  поиск в интернете`
      ),
      {
        role: "user",
        text: "У меня три платежа по £1 249,99 и один на £874. Сколько это всего и сколько составит НДС 20%?",
      },
      {
        role: "tool-call",
        tool: "Песочница Python",
        text: 'run_python("total = 3 * 1249.99 + 874\nprint(total, total * 0.2)")',
      },
      {
        role: "tool-result",
        tool: "Песочница Python",
        text: "4623.97 924.794",
      },
      {
        role: "assistant",
        text: "Итого £4 623,97. НДС 20% от этой суммы составляет £924,79, то есть вместе с НДС получается £5 548,76.",
      },
    ],
    takeaway:
      "Модель пишет программу вместо того, чтобы считать в уме, а затем просто считывает числа из вывода. Именно поэтому модели стали гораздо лучше справляться с арифметикой, хотя саму арифметику внутри них никто не улучшал: вычисления перенесли в инструмент, который не ошибается.",
  },
  {
    id: "chained",
    label: "Один инструмент за другим",
    turns: [
      offered(
        `  search_email(query, limit)     найти письма, возвращает id и темы
  read_email(id)                 прочитать одно письмо
  send_email(to, subject, body)  отправить сообщение`
      ),
      {
        role: "user",
        text: "Счёт от Bramley в итоге оплатили?",
      },
      {
        role: "tool-call",
        tool: "Поиск по почте",
        text: 'search_email(query="Bramley счёт", limit=5)',
      },
      {
        role: "tool-result",
        tool: "Поиск по почте",
        text: 'msg_4471  12 авг  "Re: Счёт 2214" от accounts@bramley.co.uk\nmsg_4102  28 июл  "Счёт 2214 во вложении" кому accounts@bramley.co.uk\nmsg_3980  14 июл  "Смета на июльские работы" от accounts@bramley.co.uk',
      },
      {
        role: "tool-call",
        tool: "Чтение писем",
        text: 'read_email(id="msg_4471")',
      },
      {
        role: "tool-result",
        tool: "Чтение писем",
        text: '"Оплата в размере £2 400 ушла 12-го числа, приносим извинения за задержку. Деньги должны поступить вам в пятницу."',
      },
      {
        role: "assistant",
        text: "Да. В Bramley ответили 12 августа, что платёж на £2 400 ушёл в тот же день, извинились за задержку и сообщили, что деньги должны прийти в пятницу.",
      },
    ],
    takeaway:
      "Никто не планировал эту последовательность заранее. Модель написала один вызов, прочитала результат, а затем написала второй вызов, используя id, которого вообще не существовало до первого ответа. Именно такой цикл пошаговых решений чаще всего и называют агентом.",
  },
];

export function getScenario(id: string): Scenario {
  return scenarios.find((s) => s.id === id) ?? scenarios[0];
}

/** Who wrote a turn. */
export function senderLabel(turn: Turn): string {
  switch (turn.role) {
    case "system":
      return "Системный промпт";
    case "user":
      return "Человек";
    case "assistant":
    case "tool-call":
      return "Модель";
    case "tool-result":
      return turn.tool ?? "Инструмент";
  }
}

/** Which of the three actors wrote a turn, for colouring their name. */
export function senderKind(
  turn: Turn
): "human" | "model" | "tool" | "system" {
  if (turn.role === "system") return "system";
  if (turn.role === "user") return "human";
  if (turn.role === "tool-result") return "tool";
  return "model";
}

/**
 * Whether a turn appears in the chat window. The traffic between the model and
 * the tools is in the same transcript as everything else; the product just
 * does not show it.
 */
export function isVisibleToUser(turn: Turn): boolean {
  return turn.role === "user" || turn.role === "assistant";
}
