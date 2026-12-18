export interface Chapter {
  id: number;
  slug: string;
  title: string;
  /** Title shown in search results and link previews, phrased the way people
   * search for the topic. Falls back to `title`. */
  searchTitle?: string;
  subtitle: string;
  prerequisites: number[];
  description: string;
  ready?: boolean;
  polishing?: boolean;
  section?: "appendix" | "intro";
}

export const chapters: Chapter[] = [
  {
    id: 0,
    slug: "introduction",
    title: "Введение",
    subtitle: "Что это за курс и как им пользоваться",
    prerequisites: [],
    description:
      "Интерактивный учебник о том, как на самом деле устроен современный ИИ. Цель — дать живое, интуитивное понимание без необходимости знать математику или программирование.",
    ready: true,
    section: "intro",
  },
  {
    id: 1,
    slug: "computation",
    title: "Вычисления",
    searchTitle: "Вычисления: что такое ИИ-модель?",
    subtitle: "Всё есть числа",
    prerequisites: [],
    description:
      "Текст, изображения и звук — это числа. Мышление — это функция. Модели — это машины с регуляторами. Главная задача — подобрать правильные настройки.",
    ready: true,
  },
  {
    id: 2,
    slug: "optimization",
    title: "Оптимизация",
    searchTitle: "Оптимизация: как ИИ учится с помощью градиентного спуска",
    subtitle: "Сила постепенных улучшений",
    prerequisites: [1],
    description:
      "Эволюция, A/B-тестирование и градиентный спуск — это один и тот же алгоритм. Секрет создания сложных систем: небольшие изменения, проверка реальностью, сохранение удачного и отказ от лишнего.",
    ready: true,
  },
  {
    id: 3,
    slug: "neurons",
    title: "Нейронные сети",
    searchTitle: "Нейронные сети: интерактивное объяснение",
    subtitle: "Создаём мозг",
    prerequisites: [2],
    description:
      "Нейрон — это плавный логический вентиль. Соберите их в слои, и они смогут вычислить что угодно, а обратное распространение ошибки позволяет обучать все веса сразу.",
    ready: true,
  },
  {
    id: 4,
    slug: "vectors",
    title: "Векторы",
    searchTitle: "Векторы и скалярное произведение в ИИ",
    subtitle: "Описываем мир числами",
    prerequisites: [3],
    description:
      "Вектор — это просто список чисел, но с его помощью можно описать положение, цвет, животных и что угодно ещё. Скалярное произведение измеряет сходство, а отдельный нейрон оказывается детектором образов, построенным на его основе.",
    ready: true,
  },
  {
    id: 5,
    slug: "embeddings",
    title: "Эмбеддинги",
    searchTitle: "Векторные представления слов (эмбеддинги), интерактивно",
    subtitle: "От слов к смыслам",
    prerequisites: [4],
    description:
      "От one-hot-кодирования к обученным представлениям. Словесные аналогии, семантическая структура и геометрия смысла.",
    ready: true,
  },
  {
    id: 6,
    slug: "next-word-prediction",
    title: "Предсказание следующего слова",
    searchTitle: "Предсказание следующего слова: как LLM генерируют текст",
    subtitle: "Понимание через предсказание",
    prerequisites: [5],
    description:
      "Чтобы точно предсказывать следующее слово, нужно понимать грамматику, факты и здравый смысл. От n-грамм к нейросетям — предсказание ТРЕБУЕТ понимания.",
    ready: true,
  },
  {
    id: 7,
    slug: "attention",
    title: "Внимание",
    searchTitle: "Механизм внимания в трансформерах: интерактивное объяснение",
    subtitle: "Учим слова смотреть друг на друга",
    prerequisites: [6],
    description:
      "Внимание — возможность для каждого слова выбирать, на какие другие слова ориентироваться — стало прорывом современного ИИ. И оно строится из уже знакомых вещей: эмбеддингов, скалярного произведения и нейросетей.",
    ready: true,
  },
  {
    id: 8,
    slug: "positions",
    title: "Позиционное кодирование",
    searchTitle: "Позиционное кодирование в трансформерах",
    subtitle: "Где я нахожусь?",
    prerequisites: [7],
    description:
      "Механизм внимания слеп к порядку слов — он не знает, где в предложении стоит каждое слово. Штрафы за расстояние, повороты векторов и элегантная геометрия RoPE решают эту проблему.",
    ready: true,
  },
  {
    id: 9,
    slug: "transformers",
    title: "Трансформеры",
    searchTitle: "Трансформеры: как устроены LLM внутри",
    subtitle: "Единая архитектура для всего",
    prerequisites: [8],
    description:
      "Трансформер соединяет внимание и нейронные сети воедино. Обучаясь лишь предсказывать следующее слово, он осваивает грамматику, повествование и здравый смысл — из одного только предсказания.",
    ready: true,
  },
  {
    id: 10,
    slug: "post-training",
    title: "Постобучение",
    searchTitle: "Постобучение: от базовой модели к ассистенту",
    subtitle: "Учим модель быть полезной",
    prerequisites: [9],
    description:
      "Трансформер, обученный предсказывать следующее слово, не отвечает на вопросы, а продолжает документы. Второй, гораздо меньший этап обучения направляет его к ответам, которые нам действительно нужны.",
    ready: true,
  },
  {
    id: 11,
    slug: "conversations",
    title: "Диалоги",
    searchTitle: "Диалоги: как работают ИИ-чат-боты",
    subtitle: "Один длинный документ, притворяющийся чатом",
    prerequisites: [10],
    description:
      "Чат — это промпт и продолжение текста с метками, кто сейчас говорит. На каждом ходу назад отправляется весь диалог целиком, модель ничего не помнит между ними, а в самом начале есть скрытое сообщение, которого вы никогда не видите.",
    ready: true,
  },
  {
    id: 12,
    slug: "reasoning",
    title: "Рассуждения",
    searchTitle: "Рассуждения: как работают рассуждающие ИИ-модели",
    subtitle: "Мышление вслух для себя",
    prerequisites: [11],
    description:
      "У модели, отвечающей с ходу, нет черновика. Рассуждающие модели сначала записывают ход мыслей в скрытых токенах, которых вы не видите, и благодаря этому гораздо лучше справляются со всем, что требует больше одного шага.",
    ready: true,
  },
  {
    id: 13,
    slug: "agents",
    title: "Агенты",
    searchTitle: "Агенты: как работают ИИ-агенты",
    subtitle: "Переходим от слов к делу",
    prerequisites: [11],
    description:
      "Оберните модель в программу, которая умеет вызывать инструменты, подгружать инструкции и сохранять заметки, — и из собеседника она превратится в деятеля. Инструменты, навыки и память, сделанные из обычного текста.",
    ready: true,
  },
  {
    id: 14,
    slug: "society",
    title: "ИИ и общество",
    searchTitle: "ИИ и общество: предвзятость, правда и энергопотребление",
    subtitle: "Как меняется форма мира",
    prerequisites: [13],
    description:
      "Печатный станок, фабрика и автомобиль каждый раз меняли общество так, как никто не планировал. ИИ делает то же самое: влияет на справедливость, обучение, распределение власти и на то, что люди считают правдой.",
    ready: true,
  },
  {
    id: 15,
    slug: "risk",
    title: "Катастрофические риски",
    searchTitle: "Катастрофические риски: может ли ИИ пойти не так?",
    subtitle: "Может ли всё пойти совсем плохо?",
    prerequisites: [14],
    description:
      "ИИ, помогающий создать оружие. ИИ, который незаметно оказывается у руля. ИИ, желающий не того, о чём мы просили. Реалистичные сценарии катастрофы и свидетельства, которые у нас уже есть.",
    ready: true,
  },
  {
    id: 16,
    slug: "matrix-math",
    title: "Матричная математика",
    subtitle: "Мышление через повороты",
    prerequisites: [4],
    description:
      "Каждый слой — это преобразование пространства: поворот, растяжение, сгиб. Геометрия многомерных пространств объясняет, как нейросети преобразуют векторы смыслов.",
  },
  {
    id: 17,
    slug: "training",
    title: "Как заставить обучение работать",
    subtitle: "Почему обучение почти не работает само по себе",
    prerequisites: [3],
    description:
      "Обычный градиентный спуск в глубокой сети почти не работает. Функции активации (ReLU, Swish), регуляризация, dropout, расписания скорости обучения и Adam — выстраданные приёмы, сделавшие современное обучение возможным.",
  },
  {
    id: 18,
    slug: "mixture-of-experts",
    title: "Смесь экспертов",
    subtitle: "Будите только нужных специалистов",
    prerequisites: [9],
    description:
      "Маршрутизатор направляет каждый запрос к профильным подсетям. Триллион параметров, но на каждый запрос активна лишь малая часть. Умнее без потери скорости.",
  },
  {
    id: 19,
    slug: "long-context",
    title: "Длинный контекст",
    subtitle: "Память на миллион слов",
    prerequisites: [9],
    description:
      "Сложность внимания растёт как квадрат длины входа — как же модели читают целые книги? KV-кэширование, разреженное внимание и масштабирование позиций расширяют память от предложений до библиотек.",
  },
  {
    id: 20,
    slug: "inference",
    title: "Инференс и железо",
    subtitle: "Как запускать модели быстро",
    prerequisites: [9],
    description:
      "GPU, CUDA, FlashAttention, KV-кэширование, спекулятивное декодирование, пропускная способность памяти — инженерия, которая делает запуск моделей достаточно дешёвым.",
  },
  {
    id: 21,
    slug: "interpretability",
    title: "Интерпретируемость",
    subtitle: "Заглядываем внутрь разума",
    prerequisites: [9],
    description:
      "Модели больше не чёрные ящики. Разреженные автоэнкодеры, визуализация признаков и трассировка схем раскрывают смысл отдельных нейронов — иногда внутри буквально находится нейрон моста Золотые Ворота.",
  },
  {
    id: 22,
    slug: "reinforcement-learning",
    title: "Обучение с подкреплением",
    subtitle: "Обучение на опыте",
    prerequisites: [2],
    description:
      "Что делать, если нет готовых правильных ответов, а есть только награды? RL учится методом проб, ошибок и последствий — это алгоритм, благодаря которому роботы ходят, агенты играют в игры, а модели совершенствуют сами себя.",
  },
  {
    id: 23,
    slug: "self-play",
    title: "Самообучение в игре",
    subtitle: "Становиться сильнее, побеждая себя",
    prerequisites: [22],
    description:
      "AlphaZero освоила шахматы и го, не увидев ни одной человеческой партии — просто играя сама с собой миллионы раз. Та же идея теперь учит рассуждающие модели думать.",
  },
  {
    id: 24,
    slug: "alignment",
    title: "Выравнивание (Alignment)",
    subtitle: "Учим ИИ отличать хорошее от плохого",
    prerequisites: [10, 22],
    description:
      "RLHF превращает генератор текста в полезного ассистента. Но если оптимизировать слишком усердно, модель научится говорить то, что вам хочется услышать, а не правду.",
  },
  {
    id: 25,
    slug: "synthetic-data",
    title: "Дистилляция и синтетические данные",
    subtitle: "Модели учат модели",
    prerequisites: [9],
    description:
      "Обучите маленькую модель подражать большой. Обучите сильную модель на ошибках более слабой. Модели могут обучать другие модели — и иногда ученик превосходит учителя.",
  },
  {
    id: 26,
    slug: "vision",
    title: "Понимание изображений",
    subtitle: "Учим машины видеть",
    prerequisites: [9],
    description:
      "Разрежьте картинку на фрагменты, представьте их как токены и подайте в трансформер. CLIP, ViT и приём, позволяющий одной архитектуре читать текст и видеть изображения.",
  },
  {
    id: 27,
    slug: "image-generation",
    title: "Генерация изображений",
    subtitle: "Рисуем картинки",
    prerequisites: [9],
    description:
      "Диффузионные модели начинают с чистого шума и постепенно прорисовывают картину. Латентное пространство — это карта всех возможных изображений, и между любыми двумя из них можно проложить путь.",
  },
  {
    id: 28,
    slug: "world-models",
    title: "Модели мира",
    subtitle: "Симуляция реальности",
    prerequisites: [27],
    description:
      "Sora и Veo не просто анимируют кадры — они усваивают физику. Genie генерирует интерактивные игровые миры, которых никогда не видела. Генеративное видео как обученный симулятор реальности.",
  },
  {
    id: 29,
    slug: "audio",
    title: "Аудио",
    subtitle: "Слушать, говорить и петь",
    prerequisites: [9],
    description:
      "Звук — это просто числа во времени. Whisper расшифровывает любой язык. Клонирование голоса копирует вас за секунды. Музыкальные модели сочиняют треки. Аудио укладывается в ИИ так же, как текст — со своими сюрпризами.",
  },
  {
    id: 30,
    slug: "hallucination",
    title: "Галлюцинации и заземление",
    subtitle: "Когда модель выдумывает",
    prerequisites: [9],
    description:
      "Модели звучат уверенно, даже когда ошибаются. Обучение предсказанию следующего слова почти гарантирует это. Почему возникают галлюцинации, почему их трудно заметить и что действительно помогает их уменьшить.",
  },
  {
    id: 31,
    slug: "context",
    title: "Управление контекстом",
    subtitle: "Подача нужной информации",
    prerequisites: [5, 9],
    description:
      "Интеллект модели зависит от того, что вы кладёте перед ней, не меньше, чем от её весов. Поиск (retrieval), конструирование промптов, системы памяти — искусство подавать нужные факты в нужный момент.",
  },
  {
    id: 32,
    slug: "appendix-pytorch",
    title: "PyTorch с нуля",
    searchTitle: "PyTorch с нуля для начинающих",
    subtitle: "Практическое введение в код, стоящий за ИИ",
    prerequisites: [],
    description:
      "Установите PyTorch, выполните первые операции с тензорами и обучите простую нейросеть. Самостоятельное руководство для читателей, которые хотят перейти от понимания к созданию моделей.",
    section: "appendix",
    ready: true,
  },
  {
    id: 33,
    slug: "glossary",
    title: "Глоссарий",
    searchTitle: "Глоссарий по ИИ",
    subtitle: "Все термины учебника в одном месте",
    prerequisites: [],
    description:
      "Каждый технический термин, используемый в учебнике, с кратким определением и ссылками на главы, где он встречается.",
    section: "appendix",
    ready: true,
  },
];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}

export function getMainChapters(): Chapter[] {
  return chapters.filter((c) => !c.section);
}

export function getIntroChapter(): Chapter | undefined {
  return chapters.find((c) => c.section === "intro");
}

export function getAppendixChapters(): Chapter[] {
  return chapters.filter((c) => c.section === "appendix");
}

/**
 * How prose refers to a chapter, e.g. "Глава 6". This is the single place the
 * wording lives, so changing how cross-references read is one edit here rather
 * than a sweep through every `content.mdx`. The number is a chapter's 1-based
 * position among the main chapters, derived from ordering so it stays correct if
 * chapters are reordered.
 */
export function getChapterRefLabel(chapter: Chapter): string {
  if (chapter.section === "appendix") return `Приложение ${getAppendixLabel(chapter)}`;
  if (chapter.section === "intro") return chapter.title;
  const idx = getMainChapters().findIndex((c) => c.id === chapter.id);
  return idx === -1 ? chapter.title : `Глава ${idx + 1}`;
}

export function getAppendixLabel(chapter: Chapter): string {
  const appendixes = getAppendixChapters();
  const idx = appendixes.findIndex((c) => c.id === chapter.id);
  return `П${idx + 1}`;
}

export function getAdjacentChapters(slug: string): {
  prev: Chapter | undefined;
  next: Chapter | undefined;
} {
  const chapter = chapters.find((c) => c.slug === slug);
  // Navigate within the same section. The intro chapter is paired with the
  // main chapters so readers can move from the introduction into chapter 1
  // and back, but appendix chapters navigate among themselves.
  const pool =
    chapter?.section === "appendix"
      ? getAppendixChapters()
      : [...(getIntroChapter() ? [getIntroChapter()!] : []), ...getMainChapters()];
  const readyPool = pool.filter((c) => c.ready);
  const idx = readyPool.findIndex((c) => c.slug === slug);
  return {
    prev: idx > 0 ? readyPool[idx - 1] : undefined,
    next: idx < readyPool.length - 1 ? readyPool[idx + 1] : undefined,
  };
}
