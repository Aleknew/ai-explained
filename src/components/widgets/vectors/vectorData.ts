// Shared data and utilities for vector chapter widgets

export interface VectorItem {
  name: string;
  emoji: string;
  values: number[];
}

export interface VectorDomain {
  id: string;
  label: string;
  properties: string[];
  items: VectorItem[];
}

// --- Utility functions ---

export function vecDot(a: number[], b: number[]): number {
  return a.reduce((s, x, i) => s + x * b[i], 0);
}

export function vecMagnitude(v: number[]): number {
  return Math.sqrt(v.reduce((s, x) => s + x * x, 0));
}

export function vecNormalize(v: number[]): number[] {
  const m = vecMagnitude(v);
  if (m < 0.001) return v.map(() => 0);
  return v.map((x) => x / m);
}

// --- Domain data ---

// All vectors are pre-normalized to unit length (dot product with self = 1)
const ANIMALS: VectorItem[] = [
  { name: "Медведь",  emoji: "\u{1F43B}", values: [0.51, 0.48, 0.45, 0.28, 0.23, 0.42] },
  { name: "Кролик",   emoji: "\u{1F430}", values: [0.07, 0.01, 0.45, 0.71, 0.52, 0.11] },
  { name: "Акула",    emoji: "\u{1F988}", values: [0.55, 0.65, 0.00, 0.00, 0.51, 0.14] },
  { name: "Мышь",     emoji: "\u{1F42D}", values: [0.03, 0.06, 0.38, 0.51, 0.76, 0.13] },
  { name: "Орёл",     emoji: "\u{1F985}", values: [0.30, 0.51, 0.04, 0.02, 0.81, 0.04] },
  { name: "Слон",     emoji: "\u{1F418}", values: [0.67, 0.21, 0.03, 0.27, 0.10, 0.65] },
  { name: "Змея",     emoji: "\u{1F40D}", values: [0.20, 0.84, 0.00, 0.02, 0.50, 0.05] },
  { name: "Кошка",    emoji: "\u{1F431}", values: [0.11, 0.21, 0.54, 0.61, 0.50, 0.18] },
  { name: "Собака",   emoji: "\u{1F415}", values: [0.31, 0.14, 0.49, 0.63, 0.38, 0.31] },
];

const RPG_CHARACTERS: VectorItem[] = [
  { name: "Воин",     emoji: "\u{2694}\u{FE0F}",  values: [0.61, 0.20, 0.14, 0.58, 0.41, 0.27] },
  { name: "Маг",      emoji: "\u{1F9D9}",  values: [0.14, 0.64, 0.54, 0.20, 0.07, 0.47] },
  { name: "Разбойник",emoji: "\u{1F5E1}\u{FE0F}",  values: [0.31, 0.25, 0.38, 0.25, 0.59, 0.53] },
  { name: "Целитель", emoji: "\u{2728}",  values: [0.11, 0.59, 0.66, 0.15, 0.22, 0.37] },
  { name: "Паладин",  emoji: "\u{1F6E1}\u{FE0F}",  values: [0.53, 0.39, 0.33, 0.59, 0.26, 0.20] },
  { name: "Следопыт", emoji: "\u{1F3F9}",  values: [0.40, 0.23, 0.30, 0.34, 0.57, 0.50] },
];

const FOODS: VectorItem[] = [
  { name: "Пицца",     emoji: "\u{1F355}", values: [0.49, 0.12, 0.43, 0.52, 0.41, 0.35] },
  { name: "Салат",     emoji: "\u{1F957}", values: [0.11, 0.05, 0.21, 0.16, 0.90, 0.32] },
  { name: "Мороженое", emoji: "\u{1F368}", values: [0.04, 0.72, 0.11, 0.30, 0.08, 0.61] },
  { name: "Суши",      emoji: "\u{1F363}", values: [0.49, 0.24, 0.41, 0.16, 0.61, 0.37] },
  { name: "Бургер",    emoji: "\u{1F354}", values: [0.53, 0.21, 0.47, 0.50, 0.30, 0.33] },
  { name: "Фрукты",    emoji: "\u{1F34E}", values: [0.04, 0.59, 0.08, 0.08, 0.76, 0.21] },
  { name: "Торт",      emoji: "\u{1F370}", values: [0.20, 0.61, 0.27, 0.41, 0.10, 0.58] },
];

const INSTRUMENTS: VectorItem[] = [
  { name: "Гитара",   emoji: "\u{1F3B8}", values: [0.44, 0.38, 0.47, 0.25, 0.53, 0.31] },
  { name: "Пианино",  emoji: "\u{1F3B9}", values: [0.31, 0.50, 0.56, 0.12, 0.37, 0.43] },
  { name: "Барабаны", emoji: "\u{1FA98}", values: [0.65, 0.14, 0.21, 0.62, 0.27, 0.24] },
  { name: "Скрипка",  emoji: "\u{1F3BB}", values: [0.18, 0.54, 0.51, 0.09, 0.42, 0.48] },
  { name: "Труба",    emoji: "\u{1F3BA}", values: [0.60, 0.35, 0.28, 0.42, 0.39, 0.32] },
  { name: "Флейта",   emoji: "\u{1FA88}", values: [0.10, 0.51, 0.48, 0.07, 0.55, 0.44] },
];

export const ANIMAL_DOMAIN: VectorDomain = {
  id: "animals",
  label: "Животные",
  properties: ["размер", "страшное", "пушистое", "ласковое", "быстрое", "упитанное"],
  items: ANIMALS,
};

export const RPG_DOMAIN: VectorDomain = {
  id: "rpg",
  label: "Персонажи RPG",
  properties: ["сила", "магия", "мудрость", "защита", "скорость", "скрытность"],
  items: RPG_CHARACTERS,
};

export const FOOD_DOMAIN: VectorDomain = {
  id: "foods",
  label: "Еда",
  properties: ["пикантная", "сладкая", "сытная", "жирная", "полезная", "насыщенная"],
  items: FOODS,
};

export const INSTRUMENT_DOMAIN: VectorDomain = {
  id: "instruments",
  label: "Инструменты",
  properties: ["громкость", "мелодичность", "диапазон", "ритмичность", "портативность", "сложность"],
  items: INSTRUMENTS,
};

export const VECTOR_DOMAINS: VectorDomain[] = [
  ANIMAL_DOMAIN,
  RPG_DOMAIN,
  FOOD_DOMAIN,
  INSTRUMENT_DOMAIN,
];

// --- Similarity labels ---

/** Labels for the arrows tab — full -1 to 1 range */
export function directionSimilarityLabel(sim: number): { text: string; color: string } {
  if (sim > 0.999) return { text: "Идентичны!", color: "#22c55e" };
  if (sim > 0.97) return { text: "Почти идентичны!", color: "#22c55e" };
  if (sim > 0.9) return { text: "Очень похожи", color: "#22c55e" };
  if (sim > 0.75) return { text: "Довольно похожи", color: "#86efac" };
  if (sim > 0.5) return { text: "Отчасти похожи", color: "#94a3b8" };
  if (sim > 0.25) return { text: "Не очень похожи", color: "#94a3b8" };
  if (sim > -0.25) return { text: "Совсем разные", color: "#f97316" };
  if (sim > -0.5) return { text: "Расходятся", color: "#ef4444" };
  if (sim > -0.9) return { text: "Почти противоположны", color: "#ef4444" };
  if (sim > -0.97) return { text: "Сильно противоположны", color: "#ef4444" };
  return { text: "Абсолютно противоположны!", color: "#ef4444" };
}

/** Labels for domain item comparisons — compressed scale for positive-only vectors */
export function itemSimilarityLabel(sim: number): { text: string; color: string } {
  if (sim > 0.999) return { text: "Идентичны!", color: "#22c55e" };
  if (sim > 0.95) return { text: "Очень похожи", color: "#22c55e" };
  if (sim > 0.88) return { text: "Довольно похожи", color: "#86efac" };
  if (sim > 0.78) return { text: "Отчасти похожи", color: "#94a3b8" };
  if (sim > 0.65) return { text: "Немного похожи", color: "#94a3b8" };
  if (sim > 0.5) return { text: "Не очень похожи", color: "#f97316" };
  if (sim > 0.38) return { text: "Довольно разные", color: "#f97316" };
  return { text: "Совсем разные", color: "#ef4444" };
}

/** Color for individual product values in comparison columns */
export function productColor(product: number, maxProduct: number): string {
  if (maxProduct === 0) return "#888";
  const t = Math.max(0, Math.min(1, product / maxProduct));
  const r = Math.round(220 - 140 * t);
  const g = Math.round(80 + 120 * t);
  const b = Math.round(80 - 20 * t);
  return `rgb(${r},${g},${b})`;
}
