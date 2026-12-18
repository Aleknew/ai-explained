"use client";

import { useState, useMemo, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { WidgetTabs } from "../shared/WidgetTabs";

type InputType = "image" | "text" | "sound";

interface SizeOption {
  label: string;
  count: number;
}

interface DepthOption {
  label: string;
  values: number;
}

interface InputConfig {
  label: string;
  sizeLabel: string;
  depthLabel: string;
  sizes: SizeOption[];
  depths: DepthOption[];
  defaultSize: number;
  defaultDepth: number;
  explain: (size: SizeOption, depth: DepthOption) => string;
}

const INPUT_CONFIGS: Record<InputType, InputConfig> = {
  image: {
    label: "Изображение",
    sizeLabel: "Размер изображения",
    depthLabel: "Глубина цвета",
    sizes: [
      { label: "2\u00d72", count: 4 },
      { label: "3\u00d73", count: 9 },
      { label: "4\u00d74", count: 16 },
      { label: "8\u00d78", count: 64 },
      { label: "28\u00d728 (MNIST)", count: 784 },
      { label: "256\u00d7256", count: 65536 },
      { label: "512\u00d7512", count: 262144 },
      { label: "Фото 1080p", count: 2073600 },
    ],
    depths: [
      { label: "Чёрно-белое", values: 2 },
      { label: "Оттенки серого (256)", values: 256 },
      { label: "Полный цвет (RGB)", values: 16777216 },
    ],
    defaultSize: 0,
    defaultDepth: 0,
    explain: (size, depth) =>
      `${size.count.toLocaleString()} пикселей, у каждого ${depth.values.toLocaleString()} возможных значений`,
  },
  text: {
    label: "Текст",
    sizeLabel: "Длина текста",
    depthLabel: "Набор символов",
    sizes: [
      { label: "1 символ", count: 1 },
      { label: "5 символов", count: 5 },
      { label: "10 символов", count: 10 },
      { label: "Пост (280 симв.)", count: 280 },
      { label: "Абзац (500 симв.)", count: 500 },
      { label: "Страница (2 000 симв.)", count: 2000 },
    ],
    depths: [
      { label: "Только цифры (0\u20139)", values: 10 },
      { label: "Строчные буквы (a\u2013z)", values: 26 },
      { label: "Символы клавиатуры", values: 95 },
      { label: "Unicode (все языки)", values: 65536 },
    ],
    defaultSize: 0,
    defaultDepth: 0,
    explain: (size, depth) =>
      `${size.count.toLocaleString()} символов, для каждого ${depth.values.toLocaleString()} вариантов`,
  },
  sound: {
    label: "Звук",
    sizeLabel: "Длительность",
    depthLabel: "Качество",
    sizes: [
      { label: "0.1 секунды", count: 4410 },
      { label: "1 секунда", count: 44100 },
      { label: "5 секунд", count: 220500 },
      { label: "30 секунд", count: 1323000 },
      { label: "3 минуты (песня)", count: 7938000 },
    ],
    depths: [
      { label: "Низкое (256 уровней)", values: 256 },
      { label: "CD-качество (65 536 уровней)", values: 65536 },
    ],
    defaultSize: 0,
    defaultDepth: 0,
    explain: (size, depth) =>
      `${size.count.toLocaleString()} отсчётов, у каждого ${depth.values.toLocaleString()} возможных уровней`,
  },
};

const COMPARISONS = [
  { label: "Песчинок на Земле", exponent: 19 },
  { label: "Звёзд в наблюдаемой Вселенной", exponent: 24 },
  { label: "Атомов в теле человека", exponent: 28 },
  { label: "Атомов на Земле", exponent: 50 },
  { label: "Атомов в наблюдаемой Вселенной", exponent: 80 },
  { label: "Возможных шахматных партий", exponent: 120 },
];

function formatBigNumber(count: number, values: number): { mantissa: string; exponent: number } {
  const log10Total = count * Math.log10(values);
  const exponent = Math.floor(log10Total);
  const mantissa = Math.pow(10, log10Total - exponent);
  return { mantissa: mantissa.toFixed(2), exponent };
}

const INPUT_TYPE_TABS: { id: InputType; label: string }[] = [
  { id: "image", label: "Изображение" },
  { id: "text", label: "Текст" },
  { id: "sound", label: "Звук" },
];

export function LookupTableExplosion() {
  const [inputType, setInputType] = useState<InputType>("image");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [depthIdx, setDepthIdx] = useState(0);
  const config = INPUT_CONFIGS[inputType];
  const size = config.sizes[sizeIdx];
  const depth = config.depths[depthIdx];

  const resetState = useCallback(() => {
    setSizeIdx(0);
    setDepthIdx(0);
  }, []);

  const switchType = (type: InputType) => {
    setInputType(type);
    setSizeIdx(INPUT_CONFIGS[type].defaultSize);
    setDepthIdx(INPUT_CONFIGS[type].defaultDepth);
  };

  const { mantissa, exponent } = useMemo(
    () => formatBigNumber(size.count, depth.values),
    [size.count, depth.values]
  );

  const intensity = Math.min(exponent / 100, 1);

  return (
    <WidgetContainer
      title="Взрыв таблицы поиска"
      description="Сколько записей потребовалось бы для таблицы поиска?"
      onReset={resetState}
    >
      {/* Type selector */}
      <WidgetTabs
        tabs={INPUT_TYPE_TABS}
        activeTab={inputType}
        onTabChange={switchType}
      />

      {/* Size selector */}
      <div className="mb-3">
        <p className="mb-1.5 text-xs font-medium text-muted">{config.sizeLabel}</p>
        <div className="flex flex-wrap gap-1.5">
          {config.sizes.map((s, i) => (
            <button
              key={i}
              onClick={() => setSizeIdx(i)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:py-1 ${
                sizeIdx === i
                  ? "bg-accent text-white"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Depth selector */}
      <div className="mb-4">
        <p className="mb-1.5 text-xs font-medium text-muted">{config.depthLabel}</p>
        <div className="flex flex-wrap gap-1.5">
          {config.depths.map((d, i) => (
            <button
              key={i}
              onClick={() => setDepthIdx(i)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:py-1 ${
                depthIdx === i
                  ? "bg-accent text-white"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Explanation */}
      <p className="mb-3 text-center text-xs text-muted">
        {config.explain(size, depth)}
      </p>

      {/* Big number */}
      <div className="text-center">
        <p className="mb-1 text-xs text-muted">
          {depth.values.toLocaleString()}<sup className="max-sm:text-[10px]">{size.count.toLocaleString()}</sup> возможных входов =
        </p>
        <p
          className="font-mono text-3xl font-bold transition-colors duration-300"
          style={{
            color: `color-mix(in srgb, var(--color-foreground) ${Math.round((1 - intensity) * 100)}%, var(--color-error) ${Math.round(intensity * 100)}%)`,
          }}
        >
          {exponent <= 6 ? (
            <>{Math.pow(depth.values, size.count).toLocaleString()}</>
          ) : (
            <>
              {mantissa} &times; 10<sup>{exponent.toLocaleString()}</sup>
            </>
          )}
        </p>
        <p className="mt-1 text-xs text-muted">записей в таблице требуется</p>
      </div>

      {/* Comparisons */}
      <div className="mt-4 space-y-1.5">
        {COMPARISONS.map((comp) => {
          const exceeded = exponent >= comp.exponent;
          return (
            <div
              key={comp.label}
              className={`flex items-center justify-between rounded-md px-3 py-1.5 text-xs transition-all duration-300 ${
                exceeded
                  ? "bg-error/10 text-error font-medium"
                  : "bg-surface text-muted"
              }`}
            >
              <span>{comp.label}</span>
              <span className="font-mono">
                ~10<sup className="max-sm:text-[10px]">{comp.exponent}</sup>
                {exceeded && " \u2713"}
              </span>
            </div>
          );
        })}
      </div>

      {exponent > 80 && (
        <p className="mt-3 text-center text-xs font-medium text-error">
          Больше записей, чем атомов в наблюдаемой Вселенной!
        </p>
      )}
    </WidgetContainer>
  );
}
