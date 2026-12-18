/**
 * Published estimates of the chance of AI catastrophe from widely respected
 * researchers, leaders and forecasting studies. People define "catastrophe"
 * differently, so each entry says what its number is a chance of.
 */

import type { Source } from "@/components/widgets/shared/caseTypes";

export interface Estimate {
  who: string;
  role: string;
  /** The estimate as the person stated it, e.g. "10–20%" or "non-zero". */
  label: string;
  /** Low and high ends in percent, for drawing; absent when no number was given. */
  range?: [number, number];
  /** What the estimate is about, as a full sentence in the person's own framing. */
  statement: string;
  year: number;
  sources: Source[];
}

export const estimates: Estimate[] = [
  {
    who: "Пол Кристиано",
    role: "Исследователь выравнивания (alignment); бывший глава направления безопасности ИИ в Институте безопасности ИИ США",
    label: "22%",
    range: [22, 22],
    statement: "Вероятность захвата власти ИИ и 46% вероятности того, что человечество необратимо испортит своё будущее вскоре после появления мощного ИИ.",
    year: 2023,
    sources: [{ label: "Christiano, My views on doom", url: "https://www.lesswrong.com/posts/xWMqsvHapP3nwdSW8/my-views-on-doom" }],
  },
  {
    who: "Дарио Амодей",
    role: "Генеральный директор Anthropic",
    label: "10–25%",
    range: [10, 25],
    statement: "Вероятность того, что что-то пойдёт «действительно катастрофически не так в масштабе человеческой цивилизации».",
    year: 2025,
    sources: [{ label: "Axios", url: "https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent" }],
  },
  {
    who: "Йошуа Бенжио",
    role: "Лауреат премии Тьюринга (главной награды в информатике); один из основателей глубокого обучения",
    label: "Около 20%",
    range: [20, 20],
    statement: "Вероятность катастрофического исхода из-за ИИ.",
    year: 2023,
    sources: [{ label: "Википедия, P(doom)", url: "https://en.wikipedia.org/wiki/P(doom)" }],
  },
  {
    who: "Джеффри Хинтон",
    role: "Лауреат Нобелевской премии и премии Тьюринга; один из основателей глубокого обучения",
    label: "10–20%",
    range: [10, 20],
    statement: "Вероятность того, что ИИ уничтожит человечество примерно в течение 30 лет.",
    year: 2024,
    sources: [{ label: "Википедия, P(doom)", url: "https://en.wikipedia.org/wiki/P(doom)" }],
  },
  {
    who: "Илон Маск",
    role: "Генеральный директор Tesla и SpaceX; основатель xAI",
    label: "10–20%",
    range: [10, 20],
    statement: "Вероятность того, что с ИИ всё пойдёт плохо, хотя он считает, что вероятный хороший исход перевешивает этот риск.",
    year: 2024,
    sources: [{ label: "TechRadar", url: "https://www.techradar.com/pro/top-ai-researcher-says-ai-will-end-humanity-and-we-should-stop-developing-it-now-but-dont-worry-elon-musk-disagrees" }],
  },
  {
    who: "Исследователи ИИ (опрос)",
    role: "2 778 исследователей, публиковавшихся на ведущих конференциях по ИИ",
    label: "5% (медианный ответ)",
    range: [5, 5],
    statement: "Медианная оценка среди 2 778 исследователей ИИ вероятности того, что ИИ приведёт к вымиранию человечества или аналогичной необратимой потере контроля.",
    year: 2023,
    sources: [{ label: "Опрос AI Impacts 2023", url: "https://wiki.aiimpacts.org/ai_timelines/predictions_of_human-level_ai_timelines/ai_timeline_surveys/2023_expert_survey_on_progress_in_ai" }],
  },
  {
    who: "Демис Хассабис",
    role: "Генеральный директор Google DeepMind; лауреат Нобелевской премии",
    label: "«Ненулевая»",
    statement: "Оценка вероятности катастрофических исходов, которые, по его словам, заслуживают самого серьёзного внимания.",
    year: 2025,
    sources: [{ label: "Axios", url: "https://www.axios.com/2025/12/05/ai-deepmind-hassabis-gemini" }],
  },
  {
    who: "Ян Лекун",
    role: "Лауреат премии Тьюринга; один из основателей глубокого обучения",
    label: "Не беспокоится «совсем»",
    range: [0, 0],
    statement: "По поводу уничтожения человечества ИИ. Предупреждения о том, что «ИИ может всех нас убить», он называет «невероятно разрушительными».",
    year: 2026,
    sources: [{ label: "Fortune", url: "https://fortune.com/2026/10/01/ai-godfather-yann-lecun-has-zero-concerns-about-human-extinction-says-anthropic-ceo-dario-amodei-is-deuded/" }],
  },
];
