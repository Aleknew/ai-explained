/**
 * Hand-authored memory.
 *
 * Conversations separated by weeks. A memory is written in one and fetched in
 * another, and nothing about the model changes in between: the only thing
 * carrying anything across is a line of text in a store the harness can read.
 */

export type MemoryTurnRole =
  | "system"
  | "user"
  | "assistant"
  | "memory-write"
  | "memory-search"
  | "memory-result"
  | "tool-call"
  | "tool-result";

export interface MemoryTurn {
  role: MemoryTurnRole;
  /** Display name of the tool, for call and result turns. */
  tool?: string;
  text: string;
}

export interface Conversation {
  /** When this conversation happens, shown above it. */
  when: string;
  turns: MemoryTurn[];
}

export interface MemoryScenario {
  id: string;
  /** Tab label. */
  label: string;
  conversations: Conversation[];
  /** Smaller text at the bottom. */
  takeaway: string;
}

const memorySkill: MemoryTurn = {
  role: "system",
  text: `Если человек сообщает что-то, что пригодится в будущих диалогах, сохрани это с помощью save_memory(note). Прежде чем отвечать на то, что может зависеть от сказанного ранее, проверь через search_memory(query).

  save_memory(note)     сохранить короткую заметку
  search_memory(query)  найти заметки, сохранённые ранее

  [остальные инструменты и навыки здесь опущены]
`,
};

export const memoryScenarios: MemoryScenario[] = [
  {
    id: "preference",
    label: "То, что вы упомянули однажды",
    conversations: [
      {
        when: "Вторник",
        turns: [
          memorySkill,
          {
            role: "user",
            text: "Поможешь спланировать поездку в Лиссабон? Только учти: до девяти утра я никакой, так что никаких ранних вылетов.",
          },
          {
            role: "memory-search",
            text: 'search_memory("поездки, перелёты, предпочтения")',
          },
          { role: "memory-result", text: "Подходящих записей не найдено." },
          {
            role: "memory-write",
            text: 'save_memory("Не хочет вылетать раньше 09:00.")',
          },
          { role: "memory-result", text: "Сохранено." },
          {
            role: "tool-call",
            tool: "Поиск авиабилетов",
            text: 'search_flights(from="Бристоль", to="Лиссабон", when="четверг")',
          },
          {
            role: "tool-result",
            tool: "Поиск авиабилетов",
            text: "07:05, 13:20, 16:05",
          },
          {
            role: "assistant",
            text: "Запомнил — не раньше девяти. Значит, рейс на 07:05 отпадает, на четверг остаются 13:20 и 16:05. Посмотреть цены?",
          },
        ],
      },
      {
        when: "Три недели спустя, в новом диалоге",
        turns: [
          memorySkill,
          { role: "user", text: "Подбери мне рейс в Берлин на следующую пятницу." },
          {
            role: "memory-search",
            text: 'search_memory("перелёты, предпочтения в поездках")',
          },
          {
            role: "memory-result",
            text: "Не хочет вылетать раньше 09:00.  (сохранено 3 недели назад)",
          },
          {
            role: "tool-call",
            tool: "Поиск авиабилетов",
            text: 'search_flights(from="Бристоль", to="Берлин", when="пятница")',
          },
          {
            role: "tool-result",
            tool: "Поиск авиабилетов",
            text: "07:15, 11:40, 18:25",
          },
          {
            role: "assistant",
            text: "В пятницу есть три рейса: 07:15, 11:40 и 18:25. Вы раньше упоминали, что предпочитаете не летать до девяти, поэтому я выбрал 11:40, если вы не против.",
          },
        ],
      },
    ],
    takeaway:
      "Второй диалог — это совершенно новая стенограмма. Модель ничего не помнит о первом, и за три недели между ними в ней ничего не изменилось. Рейсы, которые она называет, взяты из поиска, выполненного прямо сейчас. Единственное, что пересекло этот промежуток времени, — одна строка текста, записанная одним вызовом инструмента и прочитанная другим.",
  },
  {
    id: "mistake",
    label: "Ошибка в первый раз",
    conversations: [
      {
        when: "Понедельник",
        turns: [
          memorySkill,
          {
            role: "user",
            text: "Набросай короткое сообщение Артёму — поблагодари за то, что подменил на прошлой неделе.",
          },
          { role: "memory-search", text: 'search_memory("Артём")' },
          { role: "memory-result", text: "Подходящих записей не найдено." },
          {
            role: "assistant",
            text: "Вот вариант:\n\n«Привет, Артем! Спасибо, что подменил на прошлой неделе, очень выручил. С меня должок».",
          },
          {
            role: "user",
            text: "Он Артём, именно через «ё». Он правда это замечает.",
          },
          {
            role: "memory-write",
            text: 'save_memory("Коллегу зовут Артём, через «ё». Всегда писать с «ё», даже если в запросе написано через «е».")',
          },
          { role: "memory-result", text: "Сохранено." },
          {
            role: "assistant",
            text: "Прошу прощения, поправил:\n\n«Привет, Артём! Спасибо, что подменил на прошлой неделе, очень выручил. С меня должок».",
          },
        ],
      },
      {
        when: "Месяц спустя",
        turns: [
          memorySkill,
          {
            role: "user",
            text: "Спроси Артема, не сможет ли он поменяться со мной сменами в четверг.",
          },
          { role: "memory-search", text: 'search_memory("Артем")' },
          {
            role: "memory-result",
            text: "Коллегу зовут Артём, через «ё». Всегда писать с «ё», даже если в запросе написано через «е».  (сохранено месяц назад)",
          },
          {
            role: "assistant",
            text: "«Привет, Артём! Не получится поменяться со мной в четверг? Могу взамен взять любой твой день».",
          },
        ],
      },
    ],
    takeaway:
      "Модель искала в памяти оба раза, потому что заранее не знала, есть ли там заметка. В первый раз ничего не было, поэтому она ошиблась в букве, получила поправку и записала её. Месяц спустя она написала имя правильно, даже когда в запросе оно было через «е», потому что так было сказано в заметке.",
  },
];

export function getMemoryScenario(id: string): MemoryScenario {
  return memoryScenarios.find((s) => s.id === id) ?? memoryScenarios[0];
}

export function senderLabel(turn: MemoryTurn): string {
  switch (turn.role) {
    case "system":
      return "Системный промпт";
    case "user":
      return "Человек";
    case "assistant":
    case "memory-write":
    case "memory-search":
    case "tool-call":
      return "Модель";
    case "memory-result":
      return "Хранилище памяти";
    case "tool-result":
      return turn.tool ?? "Инструмент";
  }
}

export function senderKind(
  turn: MemoryTurn
): "human" | "model" | "tool" | "system" {
  switch (turn.role) {
    case "system":
      return "system";
    case "user":
      return "human";
    case "memory-result":
    case "tool-result":
      return "tool";
    default:
      return "model";
  }
}

/** Only the human's own messages and the model's replies reach the chat window. */
export function isVisible(turn: MemoryTurn): boolean {
  return turn.role === "user" || turn.role === "assistant";
}

export function isMonospace(turn: MemoryTurn): boolean {
  return !isVisible(turn);
}
