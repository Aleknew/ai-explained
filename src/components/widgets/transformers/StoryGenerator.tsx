"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { SliderControl } from "../shared/SliderControl";

const PROMPTS = [
  "Давным-давно",
  "Маленький робот",
  "В волшебном лесу",
];

const STORIES: Record<string, Record<string, string[]>> = {
  "Давным-давно": {
    low: ["жила", "была", "маленькая", "девочка", "Лиля.", "Она", "жила", "в", "небольшом", "доме", "с", "мамой", "и", "папой.", "Однажды", "Лиля", "пошла", "в", "парк.", "Она", "увидела", "большой", "красный", "мяч.", "Она", "взяла", "его", "и", "стала", "играть.", "Ей", "было", "очень", "весело."],
    medium: ["жил", "любопытный", "лисёнок", "Рыжик.", "Он", "любил", "исследовать", "луг", "возле", "своей", "норы.", "Однажды", "утром", "он", "нашёл", "блестящий", "камешек", "у", "реки.", "Тот", "мягко", "светился", "на", "солнце.", "Рыжик", "принёс", "его", "домой", "и", "показал", "друзьям.", "Все", "были", "в", "восторге!"],
    high: ["жил", "танцующий", "чайник", "по", "имени", "Профессор", "Пузырьков.", "Каждый", "вторник", "он", "летал", "над", "радужными", "горами", "в", "поисках", "потерянных", "носков.", "Облака", "шептали", "тайны", "о", "невидимых", "бутербродах.", "Пингвин-библиотекарь", "присоединился", "к", "его", "походу.", "Вместе", "они", "выяснили,", "что", "луна", "сделана", "из", "сыра!"],
  },
  "Маленький робот": {
    low: ["был", "совсем", "крошечным.", "Он", "жил", "в", "большом", "доме.", "Ему", "нравилось", "помогать", "своему", "другу.", "Однажды", "он", "пошёл", "в", "магазин.", "Купил", "немного", "еды.", "Вернулся", "домой", "и", "приготовил", "ужин.", "Друг", "был", "рад.", "Они", "поели", "вместе.", "Это", "был", "хороший", "день."],
    medium: ["моргнул", "крошечными", "синими", "глазками.", "Его", "собрала", "добрая", "изобретательница", "Майя.", "Каждое", "утро", "робот", "поливал", "сад", "и", "напевал", "весёлую", "песенку.", "Казалось,", "цветы", "росли", "быстрее,", "когда", "он", "пел.", "Майя", "улыбалась", "и", "называла", "его", "своим", "лучшим", "творением."],
    high: ["решил", "стать", "пиратом.", "Он", "построил", "корабль", "из", "картона", "и", "мечтаний.", "Океаном", "служила", "обычная", "лужа,", "но", "робот", "не", "смутился.", "Рядом", "плыли", "рыбы", "из", "оригами.", "Разразилась", "гроза", "из", "конфетти!", "Робот", "провозгласил", "себя", "императором", "всех", "резиновых", "уточек."],
  },
  "В волшебном лесу": {
    low: ["жил", "маленький", "зайчик.", "Зайчик", "был", "мягкий", "и", "белый.", "Он", "любил", "прыгать", "между", "деревьев.", "Однажды", "он", "нашёл", "красивый", "цветок.", "Сорвал", "его", "и", "принёс", "домой.", "Маме", "понравился", "цветок.", "Они", "поставили", "его", "в", "вазу."],
    medium: ["деревья", "шептали", "древние", "истории.", "Молодой", "оленёнок", "внимательно", "слушал.", "Старейший", "дуб", "рассказал", "ему", "о", "скрытом", "водопаде", "в", "глубине", "чащи.", "Оленёнок", "решил", "найти", "его.", "Он", "шёл", "сквозь", "папоротники", "и", "мох,", "пока", "не", "услышал", "шум", "бегущей", "воды."],
    high: ["грибы", "проводили", "заседания", "парламента", "каждую", "среду.", "Рассеянный", "волшебник", "случайно", "повернул", "гравитацию", "набок.", "Белки", "сдавали", "налоги", "на", "калькуляторах", "из", "желудей.", "Река", "текла", "вверх", "в", "небо", "из", "мармелада.", "Никто", "не", "удивлялся,", "почему", "бабочки", "носят", "цилиндры.", "Это", "было", "совершенно", "нормально."],
  },
};

function getTemperatureKey(temp: number): string {
  if (temp <= 0.6) return "low";
  if (temp <= 1.3) return "medium";
  return "high";
}

export function StoryGenerator() {
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const [temperature, setTemperature] = useState(0.5);
  const [generatedWords, setGeneratedWords] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const stopRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tempKey = getTemperatureKey(temperature);

  const cleanup = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const handleGenerate = useCallback(() => {
    stopRef.current = false;
    setGeneratedWords([]);
    setIsGenerating(true);
    setIsDone(false);

    const words = STORIES[prompt]?.[getTemperatureKey(temperature)] || [];
    let index = 0;

    intervalRef.current = setInterval(() => {
      if (stopRef.current || index >= words.length) {
        cleanup();
        setIsGenerating(false);
        if (!stopRef.current) {
          setIsDone(true);
        }
        return;
      }
      setGeneratedWords((prev) => [...prev, words[index]]);
      index++;
    }, 150);
  }, [prompt, temperature, cleanup]);

  const handleStop = useCallback(() => {
    stopRef.current = true;
    cleanup();
    setIsGenerating(false);
  }, [cleanup]);

  const handleReset = useCallback(() => {
    stopRef.current = true;
    cleanup();
    setPrompt(PROMPTS[0]);
    setTemperature(0.5);
    setGeneratedWords([]);
    setIsGenerating(false);
    setIsDone(false);
  }, [cleanup]);

  const handlePromptChange = useCallback(
    (p: string) => {
      stopRef.current = true;
      cleanup();
      setPrompt(p);
      setGeneratedWords([]);
      setIsGenerating(false);
      setIsDone(false);
    },
    [cleanup],
  );

  return (
    <WidgetContainer
      title="Генератор историй"
      description="Наблюдайте за авторегрессионной генерацией с управлением температурой"
      onReset={handleReset}
    >
      {/* Prompt selector */}
      <div className="mb-4 flex flex-wrap gap-2">
        {PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => handlePromptChange(p)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              prompt === p
                ? "bg-accent text-white"
                : "bg-surface text-muted hover:text-foreground"
            }`}
          >
            &ldquo;{p}&rdquo;
          </button>
        ))}
      </div>

      {/* Temperature slider */}
      <div className="mb-2">
        <SliderControl
          label="Температура"
          value={temperature}
          min={0}
          max={2}
          step={0.1}
          onChange={setTemperature}
          formatValue={(v) => v.toFixed(1)}
        />
      </div>
      <div className="mb-4 flex justify-between px-1 text-[10px] text-muted">
        <span>Надёжно и предсказуемо</span>
        <span>Креативно и смело</span>
      </div>

      {/* Generate / Stop buttons */}
      <div className="mb-4 flex gap-2">
        {!isGenerating ? (
          <button
            onClick={handleGenerate}
            className="rounded-md bg-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent/90"
          >
            {isDone ? "Сгенерировать снова" : "Сгенерировать"}
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="rounded-md bg-red-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-red-600"
          >
            Стоп
          </button>
        )}
      </div>

      {/* Story display */}
      <div className="min-h-[120px] rounded-lg border border-border bg-surface p-4">
        <span className="text-sm font-bold text-foreground">{prompt} </span>
        <span className="text-sm text-foreground">
          {generatedWords.join(" ")}
        </span>
        {isGenerating && (
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-accent" />
        )}
      </div>

      {/* Post-generation info */}
      {isDone && (
        <div className="mt-3 space-y-2">
          <div className="rounded-md border border-border bg-surface/50 px-3 py-2 text-xs text-muted">
            Температура {temperature.toFixed(1)} даёт{" "}
            {tempKey === "low"
              ? "одну и ту же предсказуемую историю каждый раз"
              : tempKey === "medium"
                ? "сбалансированное сочетание связности и креативности"
                : "смелый, непредсказуемый текст"}
            . При температуре 0 история всегда одинакова. Выше температура = больше
            случайности = больше креативности (или бессмыслицы).
          </div>
          <div className="text-[10px] text-muted">
            Именно так ChatGPT и Claude генерируют текст &mdash; та же
            архитектура, только в гораздо большем масштабе.
          </div>
        </div>
      )}
    </WidgetContainer>
  );
}
