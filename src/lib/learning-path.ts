/**
 * Groups the main chapters into "parts" for the home page's learning path.
 * Each part names what the reader will understand by the end of it.
 */
export interface LearningPart {
  title: string;
  promise: string;
  /** Hex colour used for this part's illustrations and accents. */
  accent: string;
  /** A darker shade of `accent`, readable as text on a white background. */
  ink: string;
  slugs: string[];
}

export const learningPath: LearningPart[] = [
  {
    title: "Строительные блоки",
    promise: "Как машина из чисел может научиться делать то, чему её никто явно не учил.",
    accent: "#3b82f6",
    ink: "#1d4ed8",
    slugs: ["computation", "optimization", "neurons"],
  },
  {
    title: "Смысл как числа",
    promise: "Как слова превращаются в то, с чем компьютер может рассуждать, и почему предсказание следующего слова требует понимания.",
    accent: "#8b5cf6",
    ink: "#6d28d9",
    slugs: ["vectors", "embeddings", "next-word-prediction"],
  },
  {
    title: "Трансформер",
    promise: "Архитектура, лежащая в основе каждого современного чат-бота, собранная из уже знакомых деталей.",
    accent: "#f59e0b",
    ink: "#b45309",
    slugs: ["attention", "positions", "transformers"],
  },
  {
    title: "От модели к ассистенту",
    promise: "Как машина для продолжения текста превращается в помощника, который ведёт диалог, рассуждает и решает задачи.",
    accent: "#10b981",
    ink: "#047857",
    slugs: ["post-training", "conversations", "reasoning", "agents"],
  },
  {
    title: "ИИ в мире",
    promise: "Как ИИ меняет общество вокруг нас и какие реалистичные пути ведут к серьёзным рискам.",
    accent: "#f43f5e",
    ink: "#be123c",
    slugs: ["society", "risk"],
  },
];

/** The part containing `slug`, with its 1-based number, if it's in one. */
export function getPartOf(slug: string): { part: LearningPart; number: number } | undefined {
  const i = learningPath.findIndex((p) => p.slugs.includes(slug));
  return i === -1 ? undefined : { part: learningPath[i], number: i + 1 };
}
