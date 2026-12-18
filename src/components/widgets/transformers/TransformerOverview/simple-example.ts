// Minimal data for the bird's-eye overview widget.
// This is intentionally separate from the astronaut example used by
// TransformerInAction — the overview's job is to convey "stacked layers + attention flow",
// not the meaning-tracking that TransformerInAction does.

import type { LayerId } from "@/components/widgets/transformers/TransformerInAction/types";

export interface OverviewToken {
  token: string;
  /**
   * Very short phrase showing what this token's vector "means" after each layer.
   * Keyed by layer id; only L0/L1/L2 are populated for this widget.
   */
  reps: Record<"L0" | "L1" | "L2", string>;
}

export interface OverviewAttentionPull {
  fromTokenIndex: number;
  toTokenIndex: number;
  weight: number;
  /** Stable id so multiple heads at the same layer can be distinguished if needed. */
  headId: string;
}

export interface OverviewLayer {
  id: LayerId;
  label: string;
  /** Pulls that the heads at this layer perform. Empty for L0 and Predict. */
  attention: OverviewAttentionPull[];
}

export interface OverviewExample {
  tokens: OverviewToken[];
  layers: OverviewLayer[];
  /** Top-k next-word predictions shown on the Predict cell. */
  predictions: { token: string; probability: number }[];
  /** Short text shown in the rep-box when the Predict cell is selected. */
  predictRep: string;
}

// Индексы токенов: 0=этот, 1=пёс, 2=ловил, 3=свой
const tokens: OverviewToken[] = [
  { token: "этот",  reps: { L0: "этот",             L1: "этот",                                       L2: "этот" } },
  { token: "пёс",   reps: { L0: "пёс",              L1: "конкретный пёс",                             L2: "конкретный пёс" } },
  { token: "ловил", reps: { L0: "ловил",            L1: "ловил (действие пса)",                       L2: "ловил (действие пса)" } },
  { token: "свой",  reps: { L0: "свой",             L1: "принадлежащий тому, кто ловит",              L2: "принадлежащий конкретному псу, который ловит" } },
];

const layers: OverviewLayer[] = [
  { id: "L0", label: "Вход", attention: [] },
  {
    id: "L1",
    label: "Предыдущий токен",
    attention: [
      { fromTokenIndex: 0, toTokenIndex: 1, weight: 1.0, headId: "prev" },
      { fromTokenIndex: 1, toTokenIndex: 2, weight: 1.0, headId: "prev" },
      { fromTokenIndex: 2, toTokenIndex: 3, weight: 1.0, headId: "prev" },
    ],
  },
  {
    id: "L2",
    label: "Связь местоимений",
    attention: [
      // свой (3) ← пёс (1) — подхватывает существительное «конкретный пёс»
      { fromTokenIndex: 1, toTokenIndex: 3, weight: 0.5, headId: "refers" },
      // свой (3) ← ловил (2) — подхватывает существительное через «действие пса»
      { fromTokenIndex: 2, toTokenIndex: 3, weight: 0.5, headId: "refers" },
    ],
  },
  { id: "Predict", label: "Прогноз", attention: [] },
];

export const simpleOverviewExample: OverviewExample = {
  tokens,
  layers,
  predictions: [
    { token: "хвост", probability: 0.42 },
    { token: "мяч", probability: 0.21 },
    { token: "поводок", probability: 0.11 },
  ],
  predictRep: "хвост",
};
