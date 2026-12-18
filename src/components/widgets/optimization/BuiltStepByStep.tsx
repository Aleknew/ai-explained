"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { WidgetTabs } from "../shared/WidgetTabs";

interface Stage {
  icon: string;
  name: string;
  when: string;
  change: string;
  better: string;
}

interface Story {
  id: StoryId;
  label: string;
  /** Labels for a stage's two lines; the first stage uses startLabel instead of changeLabel */
  startLabel: string;
  changeLabel: string;
  betterLabel: string;
  /** Show each stage's change as a quotation (for stories about wording) */
  changeIsQuote?: boolean;
  stages: Stage[];
}

type StoryId = "eye" | "airplane" | "phone" | "medicine" | "english";

const INVENTION_LABELS = {
  startLabel: "Отправная точка: ",
  changeLabel: "Небольшое изменение: ",
  betterLabel: "Что стало лучше: ",
};

const STORIES: Story[] = [
  {
    id: "eye",
    label: "Глаз",
    ...INVENTION_LABELS,
    stages: [
      {
        icon: "🟤",
        name: "Светочувствительное пятно",
        when: "Более 500 млн лет назад",
        change: "Несколько клеток кожи начинают реагировать на свет",
        better: "Животное может отличать день от ночи или заметить тень, промелькнувшую над ним",
      },
      {
        icon: "🥣",
        name: "Чашеобразное углубление",
        when: "Много поколений спустя",
        change: "Светочувствительное пятно слегка углубляется в ямку",
        better: "Свет с разных направлений падает на разные клетки, поэтому животное понимает, с какой стороны появилась тень",
      },
      {
        icon: "🕳️",
        name: "Глаз-камера-обскура",
        when: "Много поколений спустя",
        change: "Отверстие ямки сужается",
        better: "Узкое отверстие проецирует грубое, размытое изображение, как в камере-обскуре",
      },
      {
        icon: "💧",
        name: "Закрытый глаз с жидкостью",
        when: "Много поколений спустя",
        change: "Поверх отверстия вырастает прозрачный слой кожи",
        better: "Грязь и паразиты не попадают внутрь, а жидкость начинает преломлять свет",
      },
      {
        icon: "🔍",
        name: "Глаз с хрусталиком",
        when: "Много поколений спустя",
        change: "Прозрачная оболочка утолщается, превращаясь в линзу",
        better: "Свет фокусируется в чёткое изображение",
      },
      {
        icon: "👁️",
        name: "Современный глаз",
        when: "Сегодня",
        change: "Мышцы для изменения формы хрусталика и радужка для регулировки зрачка",
        better: "Фокусируется вблизи и вдали, работает и при свете звёзд, и под ослепляющим солнцем",
      },
    ],
  },
  {
    id: "airplane",
    label: "Самолёт",
    ...INVENTION_LABELS,
    stages: [
      {
        icon: "🪁",
        name: "Воздушный змей",
        when: "1899",
        change: "Братья Райт скручивают концы крыльев воздушного змея",
        better: "Перекос крыльев позволяет управлять им влево и вправо",
      },
      {
        icon: "🛩️",
        name: "Первый планер",
        when: "1900",
        change: "Они увеличивают змея до размеров, способных поднять человека",
        better: "Он летит, но подъёмная сила оказывается намного меньше, чем предсказывали опубликованные таблицы",
      },
      {
        icon: "🛩️",
        name: "Больший планер",
        when: "1901",
        change: "Более широкие крылья с более глубоким профилем",
        better: "Всё ещё разочаровывающе. Они начинают подозревать, что известные таблицы подъёмной силы неверны",
      },
      {
        icon: "🌬️",
        name: "Аэродинамическая труба",
        when: "Конец 1901",
        change: "Они строят аэродинамическую трубу и испытывают около 200 мини-крыльев разной формы",
        better: "Теперь у них есть собственные точные измерения того, какие формы создают лучшую подъёмную силу",
      },
      {
        icon: "🛩️",
        name: "Переработанный планер",
        when: "1902",
        change: "Более длинные и узкие крылья по данным трубы, плюс подвижный руль направления",
        better: "Сотни управляемых полётов. Проблема управления решена",
      },
      {
        icon: "✈️",
        name: "Flyer",
        when: "1903",
        change: "Добавляют лёгкий двигатель и пропеллеры собственной конструкции",
        better: "Первый управляемый полёт с двигателем: 12 секунд и 36 метров",
      },
      {
        icon: "✈️",
        name: "Flyer III",
        when: "1905",
        change: "Множество мелких доработок управления и балансировки",
        better: "Полёты дольше получаса с кренами, поворотами и разворотами по кругу",
      },
    ],
  },
  {
    id: "phone",
    label: "Телефон",
    ...INVENTION_LABELS,
    stages: [
      {
        icon: "☎️",
        name: "Телефон",
        when: "1876",
        change: "Передача голоса по проводу",
        better: "Можно говорить с другим человеком, но только по одному аппарату, напрямую соединённому с вашим",
      },
      {
        icon: "🔌",
        name: "Ручной коммутатор",
        when: "1878",
        change: "Все телефоны города подключаются к центральной станции, где оператор вручную соединяет кабели на панели",
        better: "Достаточно назвать оператору любого абонента сети, и вас соединят",
      },
      {
        icon: "⚙️",
        name: "Автоматическая станция",
        when: "1892",
        change: "Замена оператора механическими переключателями, которыми управляет звонящий — сначала кнопками, затем диском",
        better: "Звонки соединяются сами, днём и ночью, без участия оператора",
      },
      {
        icon: "📞",
        name: "Автомобильный телефон",
        when: "1946",
        change: "Замена провода радиоканалом",
        better: "Можно звонить в пути — из блока, установленного в багажнике машины",
      },
      {
        icon: "🧱",
        name: "Портативный «кирпич»",
        when: "1983",
        change: "Радиопередатчик уменьшается настолько, что его можно держать в руке",
        better: "Можно звонить на ходу (примерно 30 минут от одного заряда)",
      },
      {
        icon: "📱",
        name: "Раскладушка",
        when: "1996",
        change: "Меньше деталей, складной корпус, крошечный экран",
        better: "Помещается в карман, можно отправлять короткие текстовые сообщения",
      },
      {
        icon: "⌨️",
        name: "BlackBerry",
        when: "2002",
        change: "Экран побольше и мини-клавиатура",
        better: "Можно читать и писать электронную почту где угодно",
      },
      {
        icon: "📱",
        name: "iPhone",
        when: "2007",
        change: "Замена клавиатуры сенсорным экраном",
        better: "Вся передняя панель становится экраном, способным показать что угодно, включая веб",
      },
    ],
  },
  {
    id: "medicine",
    label: "Медицина",
    startLabel: "Во что верили люди: ",
    changeLabel: "Новое понимание: ",
    betterLabel: "Что делали врачи: ",
    stages: [
      {
        icon: "🔮",
        name: "Духи и боги",
        when: "Древние времена",
        change: "Болезнь — это наказание богов или происки злых духов",
        better: "Молитвы, амулеты, жертвоприношения и ритуалы для изгнания духов",
      },
      {
        icon: "⚖️",
        name: "Четыре сока (гуморы)",
        when: "~400 г. до н. э.",
        change: "У болезней есть естественные причины: дисбаланс четырёх жидкостей тела (крови, флегмы, жёлтой и чёрной желчи)",
        better: "Кровопускания, очищения и особые диеты для восстановления баланса, что нередко приносило больше вреда, чем пользы",
      },
      {
        icon: "🌫️",
        name: "Дурной воздух",
        when: "Средневековье — XIX век",
        change: "Болезни вроде холеры распространяются через зловонный воздух — «миазмы»",
        better: "Уборка улиц и строительство канализации, что действительно снизило заболеваемость, хотя причина была понята неверно",
      },
      {
        icon: "🚰",
        name: "Грязная вода",
        when: "1854",
        change: "Холера передаётся через питьевую воду, загрязнённую сточными водами",
        better: "Джон Сноу снял рукоятку с уличной водоразборной колонки в центре вспышки в Лондоне, и города начали очищать водоснабжение",
      },
      {
        icon: "🦠",
        name: "Микробы",
        when: "1860–1880-е годы",
        change: "Крошечные живые организмы вызывают болезни, и у каждой болезни свой возбудитель",
        better: "Хирурги начали мыть руки и стерилизовать инструменты, а первые лабораторные вакцины защитили от таких болезней, как бешенство",
      },
      {
        icon: "💊",
        name: "Антибиотики",
        when: "1928 — 1940-е годы",
        change: "Некоторые плесневые грибки вырабатывают вещества, такие как пенициллин, которые убивают бактерии, не вредя человеку",
        better: "Массовое производство пенициллина позволило лечить инфекции, которые раньше были смертельными",
      },
      {
        icon: "🧬",
        name: "Гены и ДНК",
        when: "С 1953 по наши дни",
        change: "Гены, записанные в ДНК, — это инструкции по построению организма, а у вирусов есть собственные гены",
        better: "Тестирование на наследственные болезни и создание вакцин напрямую по генам вируса, как вакцины от COVID в 2020 году",
      },
    ],
  },
  {
    id: "english",
    label: "Английский язык",
    startLabel: "Как говорили люди: ",
    changeLabel: "Как говорили люди: ",
    betterLabel: "Что произошло: ",
    changeIsQuote: true,
    stages: [
      {
        icon: "📜",
        name: "Древнеанглийский",
        when: "~1000",
        change: "“Fæder ūre, þū þe eart on heofonum”",
        better: "Это первая строка молитвы «Отче наш». Никто не проектировал древнеанглийский: он сложился из языков германских племён, меняясь от говорящего к говорящему",
      },
      {
        icon: "📜",
        name: "Среднеанглийский",
        when: "1389",
        change: "“Oure fadir that art in heuenes”",
        better: "Каждое поколение слегка меняло звуки и написание, а слова вроде “þū þe” уступили место “that”",
      },
      {
        icon: "📖",
        name: "Ранненовоанглийский",
        when: "1611",
        change: "“Our Father which art in heaven”",
        better: "Правописание стабилизировалось, во многом благодаря печатному станку",
      },
      {
        icon: "💬",
        name: "Современный английский",
        when: "Сегодня",
        change: "“Our Father in heaven”",
        better: "“Art” и “which” вышли из повседневной речи, поэтому исчезли и отсюда",
      },
    ],
  },
];

const STORY_TABS = STORIES.map((s) => ({ id: s.id, label: s.label }));

export function BuiltStepByStep() {
  const [storyId, setStoryId] = useState<StoryId>("eye");
  const [stageIndex, setStageIndex] = useState(0);

  const story = STORIES.find((s) => s.id === storyId)!;
  const stage = story.stages[stageIndex];
  const isFirst = stageIndex === 0;
  const isLast = stageIndex === story.stages.length - 1;

  const changeStory = useCallback((id: StoryId) => {
    setStoryId(id);
    setStageIndex(0);
  }, []);

  const reset = useCallback(() => {
    setStoryId("eye");
    setStageIndex(0);
  }, []);

  return (
    <WidgetContainer
      title="Создано шаг за шагом"
      description="Проследите, как сложные вещи возникали постепенно"
      onReset={reset}
    >
      <WidgetTabs tabs={STORY_TABS} activeTab={storyId} onTabChange={changeStory} />

      {/* Timeline of stages: click any one to jump to it */}
      <div className="mb-4 flex items-center">
        {story.stages.map((s, i) => (
          <div key={i} className="flex flex-1 items-center last:flex-none">
            <button
              onClick={() => setStageIndex(i)}
              aria-label={s.name}
              title={s.name}
              className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 text-lg transition-all hover:scale-110 hover:border-accent ${
                i === stageIndex
                  ? "scale-110 border-accent bg-accent/15"
                  : i < stageIndex
                    ? "border-accent/40 bg-surface"
                    : "border-border bg-surface opacity-60 hover:opacity-100"
              }`}
            >
              {s.icon}
            </button>
            {i < story.stages.length - 1 && (
              <div
                className={`h-0.5 flex-1 transition-colors ${
                  i < stageIndex ? "bg-accent/40" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* The selected stage */}
      {/* Tall enough for the longest step, so the Back/Next buttons below stay
          put as you step through (phone text wraps more, so it's taller). */}
      <div className="min-h-[11.5rem] rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm sm:min-h-[9.5rem]">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <span className="font-semibold text-foreground">
            {stageIndex + 1}. {stage.name}
          </span>
          <span className="shrink-0 font-mono text-xs text-muted">{stage.when}</span>
        </div>
        <div className="space-y-1.5">
          <div>
            <span className="font-semibold text-foreground">
              {isFirst ? story.startLabel : story.changeLabel}
            </span>
            <span className={story.changeIsQuote ? "italic text-foreground" : "text-muted"}>
              {stage.change}
            </span>
          </div>
          <div>
            <span className="font-semibold text-foreground">
              {story.betterLabel}
            </span>
            <span className="text-muted">{stage.better}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          onClick={() => setStageIndex((i) => i - 1)}
          disabled={isFirst}
          className="rounded-md bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground disabled:opacity-40 disabled:hover:text-muted"
        >
          ← Назад
        </button>
        <span className="text-xs text-muted">
          Шаг {stageIndex + 1} из {story.stages.length}
        </span>
        <button
          onClick={() => setStageIndex((i) => i + 1)}
          disabled={isLast}
          className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Следующий шаг →
        </button>
      </div>
    </WidgetContainer>
  );
}
